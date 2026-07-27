import type { Block, Slide, SlideMetadata } from './types.ts';

// ============================================================================
// COMPILER
// ============================================================================
export class SlideCompiler {
  parseMarkup(markup: string): Slide[] {
    const slides = markup.split('\n---\n');
    return slides.map((content, idx) => this.parseSlide(content, idx));
  }

  parseSlide(content: string, idx: number): Slide {
    const lines = content.split('\n');
    const blocks: Block[] = [];
    let listItems: string[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        blocks.push({ type: 'list', items: listItems });
        listItems = [];
      }
    };

    const metadataLinePattern = /^\{[^}]+\}$/;
    const componentOpenPattern = /^```component:([a-zA-Z0-9_-]+)\s*$/;

    let insideComponent = false;
    let componentName: string | null = null;
    let componentBuffer: string[] = [];

    for (const line of lines) {
      const trimmed = line.trim();

      // ---- Component block: ```component:name ... ``` with JSON inside ----
      if (insideComponent) {
        if (trimmed === '```') {
          // close the block: try to parse the accumulated JSON
          flushList();
          try {
            const props = JSON.parse(componentBuffer.join('\n'));
            blocks.push({ type: 'component', component: componentName as string, props });
          } catch (err) {
            blocks.push({
              type: 'component-error',
              component: componentName as string,
              message: `Invalid JSON in component "${componentName}": ${(err as Error).message}`,
            });
          }
          insideComponent = false;
          componentName = null;
          componentBuffer = [];
        } else {
          componentBuffer.push(line);
        }
        continue;
      }

      const componentMatch = trimmed.match(componentOpenPattern);
      if (componentMatch) {
        flushList();
        insideComponent = true;
        componentName = componentMatch[1];
        componentBuffer = [];
        continue;
      }

      // ---- Standard text blocks ----
      if (metadataLinePattern.test(trimmed)) {
        // Metadata line (e.g. {layout: center, background: primary})
        // is only used by extractMetadata, never becomes visible content.
        continue;
      } else if (line.startsWith('# ')) {
        flushList();
        blocks.push({ type: 'heading-1', content: line.slice(2).trim() });
      } else if (line.startsWith('## ')) {
        flushList();
        blocks.push({ type: 'heading-2', content: line.slice(3).trim() });
      } else if (line.startsWith('### ')) {
        flushList();
        blocks.push({ type: 'heading-3', content: line.slice(4).trim() });
      } else if (line.startsWith('- ')) {
        listItems.push(line.slice(2).trim());
      } else if (trimmed === '' && listItems.length > 0) {
        flushList();
      } else if (trimmed) {
        flushList();
        blocks.push({ type: 'paragraph', content: trimmed });
      }
    }
    flushList();

    const metadata = this.extractMetadata(content);
    return { id: idx, blocks, metadata };
  }

  extractMetadata(content: string): SlideMetadata {
    const match = content.match(/\{([^}]+)\}$/m);
    if (!match) return {};
    const metadata: SlideMetadata = {};
    match[1].split(',').forEach((pair) => {
      const [key, value] = pair.split(':').map((s) => s.trim());
      if (key) metadata[key] = value ?? '';
    });
    return metadata;
  }
}
