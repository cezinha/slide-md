import React, { useState } from 'react';

// ============================================================================
// LLM SLIDE GENERATOR
// ============================================================================

/**
 * Component that lets the user generate presentations using an LLM.
 * Integrates with the Claude API or OpenAI.
 */

const SYSTEM_PROMPT = `You are an expert at creating slide presentations.
Generate presentations in a markdown-like format optimized for a professional slide editor.

MANDATORY RULES:
1. Use a slide structure with "---" as the separator
2. Each slide starts with # (h1) or ## (h2) as a title
3. Use "- " for bullet points
4. At the end of each slide, add {variant: light} or {variant: dark}
5. Use {layout: center} for intro/conclusion slides
6. Maximum 5 bullet points per slide
7. Maximum 3 lines of paragraph per slide
8. Keep content concise and impactful

VARIANTS:
- LIGHT: Intro slides, thank-you slides, light content
- DARK: Slides with important data, highlights, emphasis

RECOMMENDED STRUCTURE:
1. Slide 1: Title + Intro (center, light)
2. Slides 2-N: Content alternating light/dark
3. Last: Conclusion/CTA (center, dark or light)

EXPECTED FORMAT:
# Slide Title

Context paragraph (1-2 lines)

- Bullet 1
- Bullet 2
- Bullet 3

{variant: light, layout: default}

---

Deliver ONLY the markdown, with no extra explanations.`;

/**
 * Calls the Claude API to generate slides
 */
async function generateSlidesWithClaude(briefing, apiKey) {
  const userPrompt = `
GENERATE A PRESENTATION WITH THE FOLLOWING DETAILS:

TITLE: ${briefing.title}
TOPIC: ${briefing.topic}
AUDIENCE: ${briefing.audience}
LENGTH: ${briefing.duration || 8} slides
STYLE: ${briefing.style || 'Corporate'}
TONES: ${briefing.tones || 'Alternating'}
${briefing.sections ? `INCLUDE: ${briefing.sections.join(', ')}` : 'INCLUDE: Auto-structure'}

Now generate the slide markdown-like:
  `;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        { role: 'user', content: userPrompt },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'Error calling the Claude API');
  }

  const data = await response.json();
  return data.content[0].text;
}

/**
 * Calls the OpenAI API to generate slides
 */
async function generateSlidesWithOpenAI(briefing, apiKey) {
  const userPrompt = `
GENERATE A PRESENTATION WITH THE FOLLOWING DETAILS:

TITLE: ${briefing.title}
TOPIC: ${briefing.topic}
AUDIENCE: ${briefing.audience}
LENGTH: ${briefing.duration || 8} slides
STYLE: ${briefing.style || 'Corporate'}
TONES: ${briefing.tones || 'Alternating'}
${briefing.sections ? `INCLUDE: ${briefing.sections.join(', ')}` : 'INCLUDE: Auto-structure'}

Now generate the slide markdown-like:
  `;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 4096,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'Error calling the OpenAI API');
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

/**
 * Validates whether the LLM output follows the expected format
 */
function validatePresentation(markdown) {
  const issues = [];
  const slides = markdown.split('\n---\n');

  if (slides.length < 2) {
    issues.push('Presentation needs at least 2 slides');
  }

  slides.forEach((slide, idx) => {
    // Check title
    if (!slide.trim().includes('# ') && !slide.trim().includes('## ')) {
      issues.push(`Slide ${idx + 1}: missing title`);
    }

    // Check metadata
    if (!slide.match(/\{[^}]+\}$/m)) {
      issues.push(`Slide ${idx + 1}: missing metadata at the end`);
    }

    // Check size
    const lines = slide.split('\n').length;
    if (lines > 25) {
      issues.push(`Slide ${idx + 1}: too long (${lines} lines, max 25)`);
    }

    // Check bullets
    const bullets = slide.split('\n').filter(l => l.trim().startsWith('- ')).length;
    if (bullets > 6) {
      issues.push(`Slide ${idx + 1}: ${bullets} bullets (max 6)`);
    }
  });

  return {
    valid: issues.length === 0,
    slideCount: slides.length,
    issues,
  };
}

// ============================================================================
// REACT COMPONENT
// ============================================================================

export function LLMSlideGenerator({ onSlidesGenerated, theme }) {
  const [step, setStep] = useState(1); // 1: Config, 2: Generating, 3: Preview, 4: Edit
  const [provider, setProvider] = useState('claude'); // 'claude' or 'openai'
  const [apiKey, setApiKey] = useState('');

  const [briefing, setBriefing] = useState({
    title: '',
    topic: '',
    audience: '',
    duration: 8,
    style: 'Corporate',
    tones: 'Alternating',
    sections: [],
  });

  const [generatedMarkdown, setGeneratedMarkdown] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [validationResult, setValidationResult] = useState(null);

  const variantStyle = theme?.themeDefinition?.variants[theme?.currentVariant] || {};

  // ========== STEP 1: CONFIG ==========
  const handleBriefingChange = (field, value) => {
    setBriefing(prev => ({ ...prev, [field]: value }));
  };

  const handleSectionToggle = (section) => {
    setBriefing(prev => {
      const newSections = prev.sections.includes(section)
        ? prev.sections.filter(s => s !== section)
        : [...prev.sections, section];
      return { ...prev, sections: newSections };
    });
  };

  const commonSections = [
    'Problem',
    'Solution',
    'Benefits',
    'Success Stories',
    'Competition',
    'Business Model',
    'Roadmap',
    'Budget',
    'Call-to-Action',
  ];

  const handleGenerateSlides = async () => {
    if (!apiKey.trim()) {
      setError(`Please provide your ${provider === 'claude' ? 'Claude' : 'OpenAI'} API key`);
      return;
    }

    if (!briefing.title.trim() || !briefing.topic.trim()) {
      setError('Please fill in the title and topic');
      return;
    }

    setLoading(true);
    setError('');
    setStep(2);

    try {
      let markdown;

      if (provider === 'claude') {
        markdown = await generateSlidesWithClaude(briefing, apiKey);
      } else {
        markdown = await generateSlidesWithOpenAI(briefing, apiKey);
      }

      setGeneratedMarkdown(markdown);

      // Validate
      const validation = validatePresentation(markdown);
      setValidationResult(validation);

      if (!validation.valid) {
        console.warn('Validation found issues:', validation.issues);
      }

      setStep(3);
    } catch (err) {
      setError(`Error: ${err.message}`);
      setStep(1);
    } finally {
      setLoading(false);
    }
  };

  const handleUseSlides = () => {
    if (onSlidesGenerated) {
      onSlidesGenerated(generatedMarkdown);
    }
  };

  const handleEditMarkdown = (newMarkdown) => {
    setGeneratedMarkdown(newMarkdown);
    const validation = validatePresentation(newMarkdown);
    setValidationResult(validation);
  };

  // ========== RENDERING ==========

  if (step === 1) {
    return (
      <div style={{
        backgroundColor: variantStyle.background,
        color: variantStyle.text?.primary,
        padding: '2rem',
        borderRadius: '0.75rem',
        maxWidth: '900px',
        margin: '0 auto',
      }}>
        <h2 style={{ margin: '0 0 1.5rem 0' }}>🤖 AI Slide Generator</h2>

        {/* Provider Selection */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
            LLM Provider:
          </label>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {['claude', 'openai'].map(prov => (
              <label key={prov} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="radio"
                  value={prov}
                  checked={provider === prov}
                  onChange={e => setProvider(e.target.value)}
                />
                <span>{prov === 'claude' ? 'Claude (Anthropic)' : 'GPT-4 (OpenAI)'}</span>
              </label>
            ))}
          </div>
        </div>

        {/* API Key */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
            {provider === 'claude' ? 'Claude API Key' : 'OpenAI API Key'}:
          </label>
          <input
            type="password"
            value={apiKey}
            onChange={e => setApiKey(e.target.value)}
            placeholder="sk-xxx... or sk-ant-xxx..."
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '0.375rem',
              border: `1px solid ${variantStyle.accents?.border}`,
              backgroundColor: variantStyle.components?.card?.background,
              color: variantStyle.text?.primary,
            }}
          />
          <small style={{ color: variantStyle.text?.tertiary, display: 'block', marginTop: '0.5rem' }}>
            Your key isn't saved. It's used only for this session.
          </small>
        </div>

        {/* Briefing */}
        <div style={{
          backgroundColor: variantStyle.components?.card?.background,
          padding: '1.5rem',
          borderRadius: '0.5rem',
          border: `1px solid ${variantStyle.accents?.border}`,
          marginBottom: '1.5rem',
        }}>
          <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>Presentation Details</h3>

          {/* Title */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>
              Title *
            </label>
            <input
              type="text"
              value={briefing.title}
              onChange={e => handleBriefingChange('title', e.target.value)}
              placeholder="E.g.: Digital Transformation"
              style={{
                width: '100%',
                padding: '0.5rem',
                borderRadius: '0.375rem',
                border: `1px solid ${variantStyle.accents?.border}`,
                backgroundColor: variantStyle.background,
              }}
            />
          </div>

          {/* Topic */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>
              Main Topic *
            </label>
            <textarea
              value={briefing.topic}
              onChange={e => handleBriefingChange('topic', e.target.value)}
              placeholder="E.g.: How startups can benefit from AI..."
              style={{
                width: '100%',
                padding: '0.5rem',
                borderRadius: '0.375rem',
                border: `1px solid ${variantStyle.accents?.border}`,
                backgroundColor: variantStyle.background,
                fontFamily: 'inherit',
                minHeight: '80px',
              }}
            />
          </div>

          {/* Audience */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>
              Target Audience
            </label>
            <input
              type="text"
              value={briefing.audience}
              onChange={e => handleBriefingChange('audience', e.target.value)}
              placeholder="E.g.: Venture capital investors"
              style={{
                width: '100%',
                padding: '0.5rem',
                borderRadius: '0.375rem',
                border: `1px solid ${variantStyle.accents?.border}`,
                backgroundColor: variantStyle.background,
              }}
            />
          </div>

          {/* Duration & Style */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>
                Number of Slides
              </label>
              <input
                type="number"
                value={briefing.duration}
                onChange={e => handleBriefingChange('duration', parseInt(e.target.value))}
                min="3"
                max="20"
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '0.375rem',
                  border: `1px solid ${variantStyle.accents?.border}`,
                  backgroundColor: variantStyle.background,
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>
                Style
              </label>
              <select
                value={briefing.style}
                onChange={e => handleBriefingChange('style', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '0.375rem',
                  border: `1px solid ${variantStyle.accents?.border}`,
                  backgroundColor: variantStyle.background,
                }}
              >
                <option>Corporate</option>
                <option>Casual</option>
                <option>Technical</option>
                <option>Creative</option>
              </select>
            </div>
          </div>

          {/* Tones */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>
              Background Tones
            </label>
            <select
              value={briefing.tones}
              onChange={e => handleBriefingChange('tones', e.target.value)}
              style={{
                width: '100%',
                padding: '0.5rem',
                borderRadius: '0.375rem',
                border: `1px solid ${variantStyle.accents?.border}`,
                backgroundColor: variantStyle.background,
              }}
            >
              <option>Alternating (starts light)</option>
              <option>Mostly Light</option>
              <option>Mostly Dark</option>
            </select>
          </div>

          {/* Sections */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
              Sections (select to include):
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              {commonSections.map(section => (
                <label
                  key={section}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem',
                    backgroundColor: variantStyle.background,
                    borderRadius: '0.375rem',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={briefing.sections.includes(section)}
                    onChange={() => handleSectionToggle(section)}
                  />
                  <span>{section}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {error && (
          <div style={{
            backgroundColor: '#FEE2E2',
            color: '#7F1D1D',
            padding: '1rem',
            borderRadius: '0.5rem',
            marginBottom: '1rem',
          }}>
            {error}
          </div>
        )}

        <button
          onClick={handleGenerateSlides}
          disabled={loading}
          style={{
            background: variantStyle.components?.button?.primary?.background,
            color: variantStyle.components?.button?.primary?.color,
            padding: '0.75rem 1.5rem',
            fontSize: '1rem',
            fontWeight: 600,
            border: 'none',
            borderRadius: '0.5rem',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1,
            width: '100%',
          }}
        >
          {loading ? '⏳ Generating presentation...' : '🚀 Generate Presentation'}
        </button>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div style={{
        backgroundColor: variantStyle.background,
        color: variantStyle.text?.primary,
        padding: '2rem',
        borderRadius: '0.75rem',
        textAlign: 'center',
        minHeight: '300px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
        <h2>Generating your presentation...</h2>
        <p style={{ color: variantStyle.text?.secondary }}>
          {provider === 'claude' ? 'Claude' : 'GPT-4'} is creating slides for you!
        </p>
        <div style={{
          display: 'inline-block',
          marginTop: '1rem',
          animation: 'spin 1s linear infinite',
        }}>
          ⏳
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div style={{
        backgroundColor: variantStyle.background,
        color: variantStyle.text?.primary,
        padding: '2rem',
        borderRadius: '0.75rem',
      }}>
        <h2 style={{ marginTop: 0 }}>✅ Presentation Generated!</h2>

        {validationResult && (
          <div style={{
            backgroundColor: validationResult.valid ? '#D1FAE5' : '#FEE2E2',
            color: validationResult.valid ? '#065F46' : '#7F1D1D',
            padding: '1rem',
            borderRadius: '0.5rem',
            marginBottom: '1rem',
          }}>
            <strong>
              {validationResult.valid ? '✅' : '⚠️'} {validationResult.slideCount} slides
              {validationResult.issues.length > 0 && ` - ${validationResult.issues.length} warnings`}
            </strong>
            {validationResult.issues.length > 0 && (
              <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
                {validationResult.issues.map((issue, idx) => (
                  <li key={idx} style={{ fontSize: '0.875rem' }}>{issue}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div style={{
          backgroundColor: variantStyle.components?.card?.background,
          border: `1px solid ${variantStyle.accents?.border}`,
          borderRadius: '0.5rem',
          padding: '1rem',
          marginBottom: '1rem',
          maxHeight: '400px',
          overflow: 'auto',
          fontFamily: 'Monaco, monospace',
          fontSize: '0.875rem',
          whiteSpace: 'pre-wrap',
          wordWrap: 'break-word',
        }}>
          {generatedMarkdown}
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            onClick={handleUseSlides}
            style={{
              background: variantStyle.components?.button?.primary?.background,
              color: variantStyle.components?.button?.primary?.color,
              padding: '0.75rem 1.5rem',
              fontWeight: 600,
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              flex: 1,
            }}
          >
            ✅ Use This Presentation
          </button>
          <button
            onClick={() => setStep(4)}
            style={{
              background: variantStyle.components?.button?.secondary?.background,
              color: variantStyle.components?.button?.secondary?.color,
              padding: '0.75rem 1.5rem',
              fontWeight: 600,
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              flex: 1,
            }}
          >
            ✏️ Edit Markdown
          </button>
        </div>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div style={{
        backgroundColor: variantStyle.background,
        color: variantStyle.text?.primary,
        padding: '2rem',
        borderRadius: '0.75rem',
      }}>
        <h2 style={{ marginTop: 0 }}>✏️ Edit Markdown</h2>

        <textarea
          value={generatedMarkdown}
          onChange={e => handleEditMarkdown(e.target.value)}
          style={{
            width: '100%',
            height: '400px',
            padding: '1rem',
            fontFamily: 'Monaco, monospace',
            fontSize: '0.875rem',
            border: `1px solid ${variantStyle.accents?.border}`,
            borderRadius: '0.5rem',
            backgroundColor: variantStyle.components?.card?.background,
            color: variantStyle.text?.primary,
            marginBottom: '1rem',
          }}
        />

        {validationResult && !validationResult.valid && (
          <div style={{
            backgroundColor: '#FEE2E2',
            color: '#7F1D1D',
            padding: '1rem',
            borderRadius: '0.5rem',
            marginBottom: '1rem',
            fontSize: '0.875rem',
          }}>
            ⚠️ {validationResult.issues.length} issues detected
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            onClick={handleUseSlides}
            style={{
              background: variantStyle.components?.button?.primary?.background,
              color: variantStyle.components?.button?.primary?.color,
              padding: '0.75rem 1.5rem',
              fontWeight: 600,
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              flex: 1,
            }}
          >
            ✅ Use Edited Presentation
          </button>
          <button
            onClick={() => setStep(3)}
            style={{
              background: variantStyle.components?.button?.secondary?.background,
              color: variantStyle.components?.button?.secondary?.color,
              padding: '0.75rem 1.5rem',
              fontWeight: 600,
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              flex: 1,
            }}
          >
            ← Back
          </button>
        </div>
      </div>
    );
  }
}

export default LLMSlideGenerator;
