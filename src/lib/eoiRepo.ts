import type { DocumentRecord, Revision } from '../types/docs';
import { initialEOI } from '../data/eois.ts';

let store: Record<string, DocumentRecord> = {
  [initialEOI.id]: structuredClone(initialEOI),
};

function nowISO() {
  return new Date().toISOString();
}

export async function getDoc(id: string): Promise<DocumentRecord | undefined> {
  // simulate async
  await new Promise(r => setTimeout(r, 50));
  return store[id] ? structuredClone(store[id]) : undefined;
}

export async function saveDocRevision(
  id: string,
  markdown: string,
  opts?: { author?: string; notes?: string }
): Promise<DocumentRecord> {
  const doc = store[id];
  if (!doc) throw new Error('Doc not found');

  const current = doc.revisions.find(r => r.id === doc.currentRevisionId);
  const nextNumber = (current?.number ?? 0) + 1;
  const rev: Revision = {
    id: `rev-${nextNumber}`,
    number: nextNumber,
    author: opts?.author ?? 'Editor',
    createdAt: nowISO(),
    notes: opts?.notes ?? 'Updated content',
  };

  doc.markdown = markdown;
  doc.revisions.push(rev);
  doc.currentRevisionId = rev.id;

  store[id] = structuredClone(doc);
  await new Promise(r => setTimeout(r, 80));
  return structuredClone(doc);
}