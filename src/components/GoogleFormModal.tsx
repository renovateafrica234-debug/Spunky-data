import {useEffect, useState, type FormEvent} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {SOCIAL_LINKS, toGoogleFormEmbedUrl} from '../config';

interface GoogleFormModalProps {
  isOpen: boolean;
  formUrl: string;
  onSaveLink: (url: string) => void;
  onClose: () => void;
}

export function GoogleFormModal({
  isOpen,
  formUrl,
  onSaveLink,
  onClose,
}: GoogleFormModalProps) {
  const [urlInput, setUrlInput] = useState('');
  const [error, setError] = useState('');

  const embedUrl = toGoogleFormEmbedUrl(formUrl);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const normalized = toGoogleFormEmbedUrl(urlInput);
    if (!normalized) {
      setError('Enter a valid Google Form URL starting with https://');
      return;
    }
    setError('');
    onSaveLink(urlInput.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="google-form-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[24px] border border-neutral-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-neutral-200 px-5 py-4 sm:px-6">
          <div>
            <h2
              id="google-form-modal-title"
              className="font-display text-lg font-bold tracking-tight text-neutral-950 sm:text-xl"
            >
              Fill the DATA Form
            </h2>
            <p className="text-xs text-neutral-600 sm:text-sm">
              2 minutes. Get paid twice.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {embedUrl ? (
              <a
                href={formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-950 hover:text-neutral-950 sm:inline-flex"
              >
                <span>Open tab</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-950 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-white">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title="Fill the DATA Form"
              width="100%"
              height="760"
              loading="lazy"
              className="block h-[74vh] min-h-[500px] w-full border-0 bg-white"
            >
              Loading…
            </iframe>
          ) : (
            <div className="p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-neutral-700">
                Paste your Google Form link below (or set{' '}
                <span className="font-medium text-neutral-950">FORM_LINK</span> in{' '}
                <span className="font-medium text-neutral-950">src/config.ts</span>)
                to load the form inside this pop-up.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                <label
                  htmlFor="modal-google-form-url"
                  className="block text-xs font-medium text-neutral-700"
                >
                  Google Form URL
                </label>
                <input
                  id="modal-google-form-url"
                  type="url"
                  value={urlInput}
                  onChange={(e) => {
                    setUrlInput(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="https://docs.google.com/forms/d/e/.../viewform"
                  className="w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                />
                {error ? (
                  <p className="text-xs font-medium text-rose-600">{error}</p>
                ) : null}
                <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                  >
                    Load Google Form
                  </button>
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-50"
                  >
                    <span>DM @spunkynetwork</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
