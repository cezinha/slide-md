export type Block =
  | { type: 'heading-1' | 'heading-2' | 'heading-3' | 'paragraph'; content: string }
  | { type: 'list'; items: string[] }
  | { type: 'component'; component: string; props: Record<string, unknown> }
  | { type: 'component-error'; component: string; message: string };

export interface SlideMetadata {
  [key: string]: string;
}

export interface Slide {
  id: number;
  blocks: Block[];
  metadata: SlideMetadata;
}
