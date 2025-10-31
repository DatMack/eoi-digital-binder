import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { getDoc, saveDocRevision } from '../lib/eoiRepo';
import type { DocumentRecord } from '../types/docs';
import EditToolbar from '../components/EditToolbar';

type Sel = { line?: string | null; customer?: string | null; product?: string | null };
const LS_KEY = 'binder:lastSelection';

export default function EoiDetail() {
  const [doc, setDoc] = useState<DocumentRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState('');

  const navigate = useNavigate();
  const location = useLocation() as any;
  const selection: Sel | undefined = location?.state;
  const params = useParams();
  const id = params.id || 'eoi-extruder-op-info';

  // Load doc
  useEffect(() => {
    let alive = true;
    setLoading(true);
    getDoc(id).then((d) => {
      if (!alive) return;
      if (d) {
        setDoc(d);
        setDraft(d.markdown);
      }
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [id]);

  const currentRev = useMemo(() => {
    if (!doc) return null;
    return doc.revisions.find((r) => r.id === doc.currentRevisionId) ?? null;
  }, [doc]);

  const isDirty = useMemo(() => !!doc && draft !== doc.markdown, [doc, draft]);

  // Warn on tab close / hard refresh only if editing AND dirty
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (edit && isDirty) {
        e.preventDefault();
        e.returnValue = ''; // Required for Chrome
      }
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [edit, isDirty]);

  // Warn on browser Back only if editing AND dirty; cancel if user says no
  useEffect(() => {
    const onPopState = () => {
      if (edit && isDirty) {
        const ok = confirm('Leave without saving changes?');
        if (!ok) {
          navigate(1); // cancel back
        }
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [edit, isDirty, navigate]);

  // Save revision
  const onSave = async () => {
    if (!doc || !isDirty) return;
    setSaving(true);
    try {
      const updated = await saveDocRevision(doc.id, draft, {
        author: 'J. Schloss',
        notes: note || 'Update',
      });
      setDoc(updated);
      setDraft(updated.markdown);
      setEdit(false);
      setNote('');
    } finally {
      setSaving(false);
    }
  };

  // Centralized Exit (Edit → Exit, or Esc)
  const handleExitEdit = () => {
    if (edit && isDirty) {
      if (!confirm('Leave without saving changes?')) return;
      // Reset draft and note to last saved version
      if (doc) setDraft(doc.markdown);
      setNote('');
    }
    setEdit(false);
  };

  /** Back behavior (with isDirty guard + reset before leaving):
   * - If editing & dirty, confirm and reset; then navigate.
   * - If browser has history, go back.
   * - Else restore to binder with last selection.
   */
  const handleBack = () => {
    if (edit && isDirty) {
      if (!confirm('Leave without saving changes?')) return;
      if (doc) setDraft(doc.markdown);
      setNote('');
      setEdit(false);
    }

    if (window.history.length > 1) {
      navigate(-1);
      return;
    }

    let line: string | null | undefined = selection?.line ?? null;
    let customer: string | null | undefined = selection?.customer ?? null;

    if (!line || !customer) {
      try {
        const raw = localStorage.getItem(LS_KEY);
        if (raw) {
          const ls = JSON.parse(raw) as { line?: string | null; customer?: string | null };
          line = line || ls.line || null;
          customer = customer || ls.customer || null;
        }
      } catch {}
    }
    navigate('/binder', { state: { line, customer } });
  };

  if (loading) return <p>Loading document…</p>;
  if (!doc) return <p>Document not found.</p>;

  return (
    <section>
      <div className="binder-header">
        <h1>{doc.title}</h1>
        {currentRev && (
          <div className="rev-chip" title={currentRev.notes ?? ''}>
            Rev {currentRev.number}
          </div>
        )}
      </div>

      <EditToolbar
        onBack={handleBack}
        edit={edit}
        setEdit={setEdit}
        note={note}
        setNote={setNote}
        onSave={onSave}
        saving={saving}
        isDirty={isDirty}
        onExitRequested={handleExitEdit}
      />

      <div className="doc-shell">
        {!edit ? (
          <article
            className="markdown-preview"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(draft) }}
          />
        ) : (
          <textarea
            className="markdown-editor"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            spellCheck={false}
          />
        )}
      </div>

      <div className="doc-shell" style={{ marginTop: '0.75rem' }}>
        <h3 style={{ marginBottom: '.25rem' }}>Revision History</h3>
        <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
          {doc.revisions
            .slice()
            .reverse()
            .map((r) => (
              <li key={r.id}>
                Rev {r.number} — {new Date(r.createdAt).toLocaleString()} — {r.author}
                {r.notes ? ` — ${r.notes}` : ''}
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

/** Minimal Markdown renderer */
function renderMarkdown(md: string): string {
  const lines = md.split(/\r?\n/);
  let html = '';
  let inList = false;

  const inline = (t: string) =>
    t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
     .replace(/_(.+?)_/g, '<em>$1</em>');

  const closeListIfOpen = () => {
    if (inList) {
      html += '</ul>\n';
      inList = false;
    }
  };

  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '');
    if (/^#{1,6}\s+/.test(line)) {
      closeListIfOpen();
      const m = line.match(/^(#{1,6})\s+(.*)$/)!;
      const level = m[1].length;
      html += `<h${level}>${inline(m[2])}</h${level}>\n`;
      continue;
    }
    if (/^---\s*$/.test(line)) {
      closeListIfOpen();
      html += '<hr/>\n';
      continue;
    }
    if (/^[-–•]\s+/.test(line)) {
      if (!inList) {
        html += '<ul>\n';
        inList = true;
      }
      const item = line.replace(/^[-–•]\s+/, '');
      html += `<li>${inline(item)}</li>\n`;
      continue;
    }
    if (line.trim() === '') {
      closeListIfOpen();
      html += '<br/>\n';
      continue;
    }
    closeListIfOpen();
    html += `<p>${inline(line)}</p>\n`;
  }

  closeListIfOpen();
  return html;
}