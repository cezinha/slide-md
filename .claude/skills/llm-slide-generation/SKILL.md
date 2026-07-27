---
name: llm-slide-generation
description: Instructs LLMs to generate presentation content in SlideMD, a markdown-like format optimized for Slide Editor with an adaptive theme
license: Complete terms in LICENSE.txt
---

# LLM Slide Generation Skill

## Overview

This skill provides instructions for LLMs (Language Models) to generate presentation content in **SlideMD**, a markdown-like format that's directly compatible with the **Slide Editor with Adaptive Theme**.

The LLM acts as an "intelligent content generator" that:

- Receives a topic/briefing from the user
- Generates structured slides in markdown
- Applies automatic metadata (variants, layouts)
- Optimizes for readability and presentation

**When to use this skill:**

- Automatically generate corporate presentations
- Create pitch decks from a briefing
- Turn documents into a slideshow
- Automate content for different themes
- Quickly prototype presentations

---

## Output Pattern: SlideMD

### Base Structure

```markdown
# Presentation Title

Description/introduction of the topic.

{layout: center, variant: light}

---

## Section 1: Title

Explanatory content about this topic.

- Important point 1
- Important point 2
- Important point 3

{variant: light}

---

## Section 2: Another Topic

Explanation with more detail.

### Subtitle

Additional structured content.

{variant: dark, background: primary}

---

## Conclusion

Summary of the main points.

{layout: center, variant: light}
```

### Supported Elements

| Element      | Syntax         | Note                    |
| ------------ | -------------- | ----------------------- |
| Main Title   | `# Text`       | Heading 1 (h1)          |
| Subtitle     | `## Text`      | Heading 2 (h2)          |
| Section      | `### Text`     | Heading 3 (h3)          |
| Bullet Point | `- Text`       | Bulleted lists          |
| Paragraph    | Plain text     | No prefix               |
| Slide Break  | `---`          | Separates slides        |
| Metadata     | `{key: value}` | At the end of the slide |

### Supported Metadata

```
{variant: light}           # Forces the light variant (white)
{variant: dark}            # Forces the dark variant (blue/black)
{variant: auto}            # Auto-detects (default)
{layout: center}           # Centers content vertically
{layout: default}          # Default alignment (left)
{background: primary}      # Brand's primary color
{background: accent}       # Accent color
{background: #AABBCC}      # Custom HEX color
{accentColor: accent}      # Change accent color
```

---

## Instructions for the LLM: Slide Generator

### System Prompt

Provide this system prompt to the LLM:

```
You are an expert at creating slide presentations.
Generate presentations in SlideMD, a markdown-like format optimized
for a professional slide editor.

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

SUCCESS FORMULA:
- Interesting title (sparks curiosity)
- Focused bullets (max 5)
- Alternating variants (keeps attention)
- Strong conclusion (call-to-action or summary)

EXPECTED FORMAT:
# Slide Title

Context paragraph (1-2 lines)

- Bullet 1
- Bullet 2
- Bullet 3

{variant: light, layout: default}

---
```

### User Prompt Template

Provide this template for users to request presentations:

```
Generate a presentation with the following details:

TITLE: [What's the presentation's title?]
TOPIC: [What's the main subject?]
AUDIENCE: [Who's the audience?]
LENGTH: [How many slides? (recommended: 5-10)]
STYLE: [Corporate / Casual / Technical / Creative]
TONES: [Light / Dark / Alternating (recommended)]
INCLUDE: [Which main sections?]

EXAMPLE:
TITLE: Digital Transformation in Startups
TOPIC: How startups can benefit from AI
AUDIENCE: Venture capital investors
LENGTH: 8 slides
STYLE: Professional corporate
TONES: Alternating (starts light, alternates)
INCLUDE:
  - Problem AI solves
  - Success stories
  - Expected ROI
  - Call-to-action for investment
```

---

## Practical Examples

### Example 1: Startup Pitch

**User Prompt:**

```
Generate a pitch presentation for an AI startup.
Topic: Data analytics platform with Machine Learning
Audience: Investors
Length: 7 slides
Tones: Alternating starting with light
```

**LLM Output:**

```markdown
# AI DataViz

Turning raw data into actionable insights with machine learning.

{layout: center, variant: light}

---

## The Problem

Companies generate 2.5 quintillion bytes of data per day, but 90%
goes unanalyzed. Traditional tools are slow and costly.

- Manual analysis takes weeks
- High infrastructure costs
- Insights arrive too late

{variant: light}

---

## Our Solution

An intelligent platform that turns data into executive dashboards in
minutes, not weeks.

- 10x faster processing
- Cuts costs by 70%
- Real-time insights

{variant: dark, background: primary}

---

## Market

Data analytics SaaS: $15B by 2027 | 23% CAGR

- Segment growing 2x faster than traditional software
- 50% still use Excel/legacy BI
- Enterprise willing to pay a premium

{variant: light}

---

## Traction

We already have concrete results:

- 15 Enterprise customers
- $500K MRR
- NPS 72 (above average)

{variant: dark, background: accent}

---

## Use of Funds

Series A investment: $3M for:

- Engineering: 60% (product improvement)
- Go-to-market: 30% (sales/marketing)
- Operations: 10% (admin/legal)

{variant: light}

---

## Growth Projection

Path to $10M ARR in 24 months:

- Y1: $3M → $8M ARR
- Y2: $8M → $25M ARR
- Gross margin: 85%

{variant: dark, background: primary}

---

## Let's Turn Data Into Decisions

Join us in the data analytics revolution.

hello@aidataviz.com | Series A round open

{layout: center, variant: light}
```

### Example 2: Corporate Training

**User Prompt:**

```
Generate training on "Mindfulness at Work"
Audience: Employees (all levels)
Length: 6 slides
Style: Casual and approachable
Tones: Alternating (starts light)
```

**LLM Output:**

```markdown
# Mindfulness: Well-Being at Work

Simple techniques to reduce stress and boost productivity.

{layout: center, variant: light}

---

## Why Mindfulness?

Studies show meditation reduces anxiety by 40% and boosts
focus by 35%. It only takes 5 minutes a day.

- 75% of employees suffer from stress
- Costs: mental health and turnover
- Solution: accessible practices

{variant: light}

---

## What Is Mindfulness?

Full attention to the present, without judgment. It's not religion, it's science.

- Observing thoughts without reacting
- Conscious breathing
- Full presence in the now

{variant: dark, background: primary}

---

## Technique: 4-7-8 Breathing

Simple and effective. Try it now:

1. Inhale for 4 seconds
2. Hold for 7 seconds
3. Exhale for 8 seconds
4. Repeat 4 times

Use when: stressed, before an important meeting

{variant: light}

---

## Fit It Into Your Routine

Where you can practice:

- Morning: 5 min meditation (before starting)
- Lunch: mindful break (eat slowly)
- Evening: reflect on the day (gratitude)

{variant: dark, background: accent}

---

## Challenge: Start Today

Will you take on 5 minutes of mindfulness today?

Share your experience! #MindfulnessWork

{layout: center, variant: light}
```

### Example 3: Technical Webinar

**User Prompt:**

```
Generate a webinar on "Microservices Architecture"
Audience: Engineers and Tech Leads
Length: 8 slides
Style: Technical with text-based diagrams
Tones: Predominantly dark (technical theme)
```

**LLM Output:**

```markdown
# Microservices Architecture

From Monolith to Scalability - The Right Way

{layout: center, variant: light}

---

## Problem: Traditional Monolith

A single, coupled application, hard to scale:

┌─────────────────────────────┐
│ Monolith │
│ ├─ Auth │
│ ├─ API │
│ ├─ Payment │
│ └─ Reports │
└─────────────────────────────┘

- 1 deploy = every service
- 1 bug = the whole system goes down
- Limited scalability

{variant: dark, background: primary}

---

## Solution: Microservices

Independent services, each with a single responsibility:

Auth Service → API Gateway → Payment Service
↓ ↓ ↓
DB 1 Cache DB 2

- Independent deploys
- Per-service scalability
- Resilience

{variant: light}

---

## Benefits

When to implement microservices:

- Horizontal scalability
- Continuous deployment
- Autonomous teams
- Flexible tech stack

Challenges: complexity, latency, distributed data

{variant: dark, background: primary}

---

## Essential Patterns

1. API Gateway (routing)
2. Service Discovery
3. Circuit Breaker (resilience)
4. Distributed Tracing (observability)

{variant: light}

---

## Recommended Stack

Containerization: Docker
Orchestration: Kubernetes
API Gateway: Kong or Nginx
Service Mesh: Istio or Linkerd

{variant: dark, background: accent}

---

## Migrating From the Monolith

Gradual strategy:

- Phase 1: Extract a non-critical service
- Phase 2: Implement the API Gateway
- Phase 3: Scale services
- Phase 4: Full microservices

{variant: light}

---

## Success Metrics

Track progress:

- Deploy time: < 15 min
- Uptime: > 99.9%
- MTTR: < 5 min
- P95 latency: < 500ms

{variant: dark, background: primary}

---

## Next Steps

Start your microservices journey today!

github.com/example/microservices-tutorial

{layout: center, variant: light}
```

---

## Integration with Slide Editor

### Full Workflow

```
1. User requests a presentation
         ↓
2. LLM generates SlideMD
         ↓
3. Copy the LLM's output
         ↓
4. Paste into Slide Editor
         ↓
5. View it live
         ↓
6. Customize colors/layout
         ↓
7. Export/Share
```

### API Implementation

```javascript
// Integration with OpenAI or Claude
async function generatePresentation(briefing, options = {}) {
  const systemPrompt = `
    You are an expert at creating presentations...
    [see System Prompt above]
  `;

  const userPrompt = `
    TITLE: ${briefing.title}
    TOPIC: ${briefing.topic}
    AUDIENCE: ${briefing.audience}
    LENGTH: ${briefing.duration || 8} slides
    STYLE: ${briefing.style || 'Corporate'}
    TONES: ${briefing.tones || 'Alternating'}
    INCLUDE: ${briefing.sections?.join(', ') || 'Auto'}
  `;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    }),
  });

  const data = await response.json();
  return data.choices[0].message.content;
}

// Usage
const slides = await generatePresentation({
  title: 'Digital Transformation',
  topic: 'AI for Business',
  audience: 'C-level executives',
  duration: 10,
  style: 'Corporate',
  tones: 'Alternating',
  sections: ['Problem', 'Solution', 'ROI', 'Next Steps'],
});

console.log(slides); // Copy into Slide Editor
```

---

## Best Practices

### ✅ Do

- Clear structure (title → bullets → conclusion)
- Limit to 5 bullets per slide
- Concise text (max 140 characters per paragraph)
- Alternate light/dark (keeps attention)
- Metadata always at the end

### ❌ Avoid

- Too many words (slides are visual, not documents)
- Long paragraphs (hurts readability)
- Too many heading levels (confuses hierarchy)
- Missing metadata (falls back to generic default)
- Identical slides (variation matters)

### 📊 Recommended Proportion

For a 10-slide presentation:

- 1 slide: Title (light, center)
- 7 slides: Content (alternating light/dark)
- 1 slide: Conclusion (center, dark or light)
- 1 slide: Contact/Thank you (center, light)

---

## Advanced Use Cases

### Thematic Comparison Generator

```markdown
{variant: light} → Slides with positive data
{variant: dark} → Slides with negative data/risks
{layout: center} → Transition/conclusion slides
```

### Multi-Language Generator

The LLM can generate in one language and translate to:

```
English, Español, Français, Deutsch, 中文, 日本語
```

Each language generates its own .md

### Data-Driven Generator

```javascript
// LLM receives structured data
const data = {
  company: 'TechCorp',
  metrics: {
    revenue: '$10M',
    growth: '250%',
    customers: 500,
    nps: 72,
  },
};

// Generates a presentation contextualizing the data
```

---

## Advanced Prompt for LLM (Claude/GPT-4)

```
You are a professional presentation generator.

CONTEXT:
- Format: SlideMD for Slide Editor
- System: automatically detects light/dark by background
- Metadata: includes variant, layout, background
- Target audience: ${AUDIENCE}

STRICT RULES:
1. Separate slides with "---"
2. Each slide: title (# or ##) + content + metadata
3. Maximum 5 bullets per slide
4. Maximum 150 characters per paragraph
5. Always end with {variant: ...}
6. Use {layout: center} on 20% of slides

EXPECTED STRUCTURE:
├── Slide 1: Intro (light, center) - 5 seconds
├── Slides 2-7: Content (alternating light/dark) - 5 min
├── Slides 8-9: Conclusion (dark, important) - 3 min
└── Slide 10: CTA (light, center) - 30 sec

VARIANT SELECTION:
- Light: when the context is positive/facilitating
- Dark: when the context is important/critical/data-heavy

TONE:
- Professional but approachable
- Avoid unnecessary jargon
- Use analogies when possible
- Leave room for the presenter to speak

DELIVER:
Markdown only, no extra explanations.
Ready to copy/paste into Slide Editor.

Generate a presentation about: ${TOPIC}
Audience: ${AUDIENCE}
Length: ${SLIDES} slides
Style: ${STYLE}
```

---

## Output Validation

After the LLM generates output, check:

```javascript
function validatePresentation(markdown) {
  const slides = markdown.split('\n---\n');
  const issues = [];

  slides.forEach((slide, idx) => {
    // Check title
    if (!slide.includes('# ') && !slide.includes('## ')) {
      issues.push(`Slide ${idx + 1}: missing title`);
    }

    // Check metadata
    if (!slide.match(/\{[^}]+\}$/m)) {
      issues.push(`Slide ${idx + 1}: missing metadata`);
    }

    // Check size
    const lines = slide.split('\n').length;
    if (lines > 20) {
      issues.push(`Slide ${idx + 1}: too long (${lines} lines)`);
    }

    // Check bullets
    const bullets = slide.split('\n').filter((l) => l.startsWith('- ')).length;
    if (bullets > 5) {
      issues.push(`Slide ${idx + 1}: ${bullets} bullets (max 5)`);
    }
  });

  return {
    valid: issues.length === 0,
    slideCount: slides.length,
    issues,
  };
}
```

---

## Implementation Checklist

- [ ] System Prompt defined for the LLM
- [ ] User Prompt template created
- [ ] Practical examples documented
- [ ] API integrated with OpenAI/Claude
- [ ] Output validation implemented
- [ ] Tests run with multiple briefings
- [ ] User documentation written
- [ ] Error handling for failures
- [ ] Rate limiting configured
- [ ] Token cost monitored

---

## Roadmap

### MVP

- [x] Base system prompt
- [x] 3 practical examples
- [ ] OpenAI API integrated
- [ ] Basic validation

### v1.0

- [ ] Multiple languages
- [ ] Style customization
- [ ] Industry-specific templates
- [ ] Feedback analysis

### v2.0

- [ ] Image generator (with Dall-E)
- [ ] Slide transition animations
- [ ] Real-time collaboration
- [ ] Presentation analytics

---

## Resources

- Slide Editor: `src/editor/EditorPage.tsx`
- Themes: `/outputs/THEME_EXAMPLES.js`
- Architecture: `/outputs/ARCHITECTURE_VISUAL.md`

---

**Ready to generate presentations with AI! 🚀**
