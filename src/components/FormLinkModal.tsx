import {useState, type FormEvent} from 'react';
import {ArrowUpRight, Check, Copy, X} from 'lucide-react';
import {SOCIAL_LINKS} from '../config';

interface FormLinkModalProps {
  isOpen: boolean;
  actionLabel: string;
  savedLink: string;
  onSaveLink: (url: string) => void;
  onClose: () => void;
}

export function FormLinkModal({
  isOpen,
  actionLabel,
  savedLink,
  onSaveLink,
  onClose,
}: FormLinkModalProps) {
  const [urlInput, setUrlInput] = useState(savedLink);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!/^https?:\/\/.+/i.test(trimmed)) {
      setError('Enter a valid URL starting with https:// or http://');
      return;
    }
    setError('');
    onSaveLink(trimmed);
  };

  const handleCopyKeyword = async () => {
    try {
      await navigator.clipboard.writeText('DATA');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="data-modal-title"
    >
      <div className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="data-modal-title"
              className="font-display text-xl font-bold tracking-tight text-neutral-950"
            >
              {actionLabel}
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              Connect your intake form URL once, or DM DATA on Instagram.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <label
            htmlFor="form-url-input"
            className="block text-xs font-medium text-neutral-700"
          >
            Paste your form link
          </label>
          <input
            id="form-url-input"
            type="url"
            value={urlInput}
            onChange={(e) => {
              setUrlInput(e.target.value);
              if (error) setError('');
            }}
            placeholder="https://forms.gle/..."
            className="w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
          />
          {error ? (
            <p className="text-xs font-medium text-rose-600">{error}</p>
          ) : null}
          <button
            type="submit"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            Save &amp; Open Form Link
          </button>
        </form>

        <div className="mt-6 border-t border-neutral-200 pt-5">
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={handleCopyKeyword}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-50"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Copied &ldquo;DATA&rdquo;</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy &ldquo;DATA&rdquo;</span>
                </>
              )}
            </button>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF8A5C] to-[#FF5A8A] px-4 py-2 text-sm font-semibold text-neutral-950 transition-opacity hover:opacity-90"
            >
              <span>DM @spunkynetwork</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
