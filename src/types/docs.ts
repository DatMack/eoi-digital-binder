export type SectionId =
  | 'overview'
  | 'safety'
  | 'blend'
  | 'extruder'
  | 'oven'
  | 'qc';

export interface Revision {
  id: string;
  number: number;
  author: string;
  createdAt: string; // ISO
  notes?: string;
}

export interface DocumentRecord {
  id: string;
  title: string;
  // For MVP we’ll use markdown so it edits cleanly in browser
  contentType: 'markdown';
  markdown: string;
  revisions: Revision[];
  currentRevisionId: string;
}