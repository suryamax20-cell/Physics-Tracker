import React, { useEffect, useRef, useState } from 'react';

interface EditNameModalProps {
  open: boolean;
  title: string;
  initialValue: string;
  onCancel: () => void;
  onSave: (newValue: string) => void;
}

export const EditNameModal: React.FC<EditNameModalProps> = ({
  open,
  title,
  initialValue,
  onCancel,
  onSave,
}) => {
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setValue(initialValue);
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [open, initialValue]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open) return null;

  const trimmed = value.trim();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <form
        className="w-full max-w-md rounded-2xl border border-white/15 bg-[#151827] p-6 shadow-2xl"
        onSubmit={(e) => {
          e.preventDefault();
          if (!trimmed) return;
          onSave(trimmed);
        }}
      >
        <h3 id="edit-modal-title" className="text-lg font-bold text-white">
          {title}
        </h3>
        <p className="mt-1 text-xs text-[#989db5]">
          Your updated name is saved automatically in this browser.
        </p>

        <div className="mt-4">
          <label htmlFor="edit-name-input" className="sr-only">
            Name
          </label>
          <input
            ref={inputRef}
            id="edit-name-input"
            type="text"
            maxLength={120}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            required
            className="w-full rounded-xl border border-white/15 bg-[#0c0e17] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-[#9a7bff] focus:ring-2 focus:ring-[#9a7bff]/25"
          />
        </div>

        <div className="mt-5 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[40px] cursor-pointer rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#d4d7e6] transition hover:bg-white/[0.08]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!trimmed}
            className="min-h-[40px] cursor-pointer rounded-xl bg-gradient-to-r from-[#8b6eff] to-[#52b7ff] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

interface ResetConfirmModalProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ResetConfirmModal: React.FC<ResetConfirmModalProps> = ({
  open,
  onCancel,
  onConfirm,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#151827] p-6 shadow-2xl">
        <h3 id="reset-modal-title" className="text-lg font-bold text-white">
          Reset all progress?
        </h3>
        <p className="mt-2 text-sm text-[#989db5]">
          This clears all completed subtopics, revision queue items, final revisions, and earned XP. Custom chapter and subtopic names will be preserved.
        </p>
        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[40px] cursor-pointer rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#d4d7e6] transition hover:bg-white/[0.08]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[40px] cursor-pointer rounded-xl border border-red-400/35 bg-red-500/15 px-4 py-2 text-xs font-semibold text-red-200 transition hover:bg-red-500/25"
          >
            Confirm Reset
          </button>
        </div>
      </div>
    </div>
  );
};
