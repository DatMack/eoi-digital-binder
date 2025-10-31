import { useEffect } from 'react';

const NOTE_MAX = 180;

export type EditToolbarProps = {
  onBack: () => void;
  edit: boolean;
  setEdit: (val: boolean) => void;
  note: string;
  setNote: (val: string) => void;
  onSave: () => void;
  saving: boolean;
  isDirty: boolean;

  /** Parent handles Exit (confirm + reset). */
  onExitRequested: () => void;
};

export default function EditToolbar({
  onBack,
  edit,
  setEdit,
  note,
  setNote,
  onSave,
  saving,
  isDirty,
  onExitRequested,
}: EditToolbarProps) {
  const remaining = NOTE_MAX - note.length;

  // ⌘/Ctrl+S to save, Esc to exit (parent handles confirm/reset)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const metaOrCtrl = e.metaKey || e.ctrlKey;
      if (metaOrCtrl && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (edit && isDirty && !saving) onSave();
      }
      if (e.key === 'Escape' && edit) {
        e.preventDefault();
        onExitRequested();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [edit, isDirty, saving, onSave, onExitRequested]);

  return (
    <div className="toolbar-root toolbar--transparent">
      <div className="toolbar-inner toolbar-inner--left">
        {/* Left cluster: Back + Edit */}
        <div className="cluster-left">
          <button
            className="btn btn-glass"
            onClick={onBack}
            aria-label="Back"
          >
            <span className="icon">←</span> Back
          </button>

          <button
            className={`btn btn-glass ${edit ? 'btn-primary' : ''}`}
            onClick={() => {
              if (edit) {
                onExitRequested(); // confirm + reset handled by parent
              } else {
                setEdit(true);
              }
            }}
            aria-label={edit ? 'Exit Edit Mode' : 'Enter Edit Mode'}
          >
            {edit ? 'Exit Edit Mode' : 'Edit'}
          </button>

          {isDirty && (
            <span className="chip-warning" title="You have unsaved changes">
              <span className="dot" /> Unsaved changes
            </span>
          )}
        </div>

        {/* Middle: note input (only in edit) */}
        <div className="cluster-middle">
          {edit && (
            <div className="note-wrap">
              <input
                className="input input-glass"
                placeholder="Revision note (optional)"
                value={note}
                maxLength={NOTE_MAX}
                onChange={(e) => setNote(e.target.value)}
                aria-label="Revision note (optional)"
              />
              <span className={`note-count ${remaining < 0 ? 'over' : ''}`}>{remaining}</span>
            </div>
          )}
        </div>

        {/* Right: Save (only in edit) */}
        <div className="cluster-right">
          {edit && (
            <button
              className={`btn btn-glass ${isDirty && !saving ? 'btn-success' : 'btn-disabled'}`}
              onClick={onSave}
              disabled={!isDirty || saving}
              aria-label="Save Revision"
            >
              {saving ? 'Saving…' : 'Save Revision'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}