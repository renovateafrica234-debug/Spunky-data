import {useEffect, useState, type FormEvent} from 'react';
import {ArrowUpRight, CheckCircle2, X} from 'lucide-react';
import {SOCIAL_LINKS, toGoogleFormEmbedUrl} from '../config';

interface GoogleFormModalProps {
  isOpen: boolean;
  formUrl: string;
  onClose: () => void;
}

export function GoogleFormModal({
  isOpen,
  formUrl,
  onClose,
}: GoogleFormModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [track, setTrack] = useState('Voice Pack (Pidgin / Yoruba / Hausa / Igbo)');
  const [portfolio, setPortfolio] = useState('');
  const [consented, setConsented] = useState(false);
  const [submitted, setSubmitted] = useState(false);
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
    if (!name.trim() || !contact.trim()) {
      setError('Enter your name and email or WhatsApp number.');
      return;
    }
    if (!consented) {
      setError('Confirm consent terms to continue.');
      return;
    }
    setError('');
    setSubmitted(true);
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

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-950 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-white">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title="Fill the DATA Form"
              width="100%"
              height="760"
              loading="lazy"
              className="block h-[76vh] min-h-[520px] w-full border-0 bg-white"
            >
              Loading…
            </iframe>
          ) : submitted ? (
            <div className="p-7 text-neutral-950 sm:p-10">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#FF8A5C] to-[#FF5A8A] text-neutral-950">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">
                Request received.
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-600 sm:text-base">
                We have your details for{' '}
                <span className="font-semibold text-neutral-950">{track}</span>.
                Send &ldquo;DATA&rdquo; to{' '}
                <span className="font-semibold text-neutral-950">
                  {SOCIAL_LINKS.instagramHandle}
                </span>{' '}
                to lock your studio slot.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
                >
                  <span>DM DATA on Instagram</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-50"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="creator-name"
                    className="block text-xs font-semibold text-neutral-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="creator-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Adaobi Okafor"
                    className="mt-1.5 w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="creator-contact"
                    className="block text-xs font-semibold text-neutral-700"
                  >
                    Email or WhatsApp
                  </label>
                  <input
                    id="creator-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="name@email.com or +234..."
                    className="mt-1.5 w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="creator-track"
                  className="block text-xs font-semibold text-neutral-700"
                >
                  Dataset Track
                </label>
                <select
                  id="creator-track"
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 focus:border-neutral-950 focus:outline-none"
                >
                  <option value="Voice Pack (Pidgin / Yoruba / Hausa / Igbo)">
                    1. Voice Pack (Pidgin / Yoruba / Hausa / Igbo)
                  </option>
                  <option value="Motion Pack (Dance / Fight Clips)">
                    2. Motion Pack (Dance / Fight Clips)
                  </option>
                  <option value="Taste Pack (Editor / Singer / Photographer)">
                    3. Taste Pack (Editor / Singer / Photographer)
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="creator-portfolio"
                  className="block text-xs font-semibold text-neutral-700"
                >
                  Instagram or Portfolio Handle
                </label>
                <input
                  id="creator-portfolio"
                  type="text"
                  value={portfolio}
                  onChange={(e) => setPortfolio(e.target.value)}
                  placeholder="@yourhandle"
                  className="mt-1.5 w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-3 pt-1 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                <input
                  type="checkbox"
                  checked={consented}
                  onChange={(e) => setConsented(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-neutral-300 accent-neutral-950"
                />
                <span>
                  I confirm my submissions are original and I want double-payout
                  consent + audit-trail terms.
                </span>
              </label>

              {error ? (
                <p className="text-xs font-medium text-rose-600">{error}</p>
              ) : null}

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                >
                  Submit DATA Application
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
