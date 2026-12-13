import {useEffect, useState, type MouseEvent} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {FORM_LINK, SOCIAL_LINKS, isPlaceholderFormLink} from './config';
import {FormLinkModal} from './components/FormLinkModal';
import {GoogleFormModal} from './components/GoogleFormModal';
import {SpunkyLogo} from './components/SpunkyLogo';
import {StudioImage} from './components/StudioImage';

const STORAGE_KEY = 'spunky_data_form_link';

interface DatasetItem {
  id: string;
  title: string;
  detail: string;
  useCase: string;
  image: string;
  alt: string;
}

interface PartnerOffering {
  title: string;
  description: string;
}

const DATASETS: DatasetItem[] = [
  {
    id: 'voice-pack',
    title: '1. VOICE PACK',
    detail: '100 hrs Pidgin, Yoruba, Hausa, Igbo - labelled, consented.',
    useCase: 'For: Speech, TTS, voice assistants',
    image: '/src/assets/images/dataset_voice_pack_1797159881524.jpg',
    alt: 'Black Nigerian audio creator recording voice data in an acoustic vocal booth',
  },
  {
    id: 'motion-pack',
    title: '2. MOTION PACK',
    detail: '500 dance + fight clips, multi-angle.',
    useCase: 'For: Video generation, games, motion models',
    image: '/src/assets/images/dataset_motion_pack_1797159883065.jpg',
    alt: 'Black dancer performing mid-motion inside a multi-angle studio rig',
  },
  {
    id: 'taste-pack',
    title: '3. TASTE PACK',
    detail: '1,000 editor-ranked AI videos.',
    useCase: 'For: Image/video models that need taste, not just pixels',
    image: '/src/assets/images/dataset_taste_pack_1797159881898.jpg',
    alt: 'Black creative director and video editor ranking visual outputs at a studio desk',
  },
];

const BRAND_OFFERINGS: PartnerOffering[] = [
  {
    title: 'Evaluation Retainer',
    description:
      '30 vetted editors / singers / photographers rank your model outputs this week.',
  },
  {
    title: 'Dataset License',
    description: 'One-time license, consent + audit trail included.',
  },
  {
    title: 'Custom Capture',
    description: 'We recruit and record your exact brief in Abuja.',
  },
];

export default function App() {
  const [customLink, setCustomLink] = useState<string>('');
  const [modalLabel, setModalLabel] = useState<string | null>(null);
  const [isGoogleFormOpen, setIsGoogleFormOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && !isPlaceholderFormLink(stored)) {
        setCustomLink(stored);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const activeFormUrl = !isPlaceholderFormLink(FORM_LINK)
    ? FORM_LINK
    : customLink || '#PASTE_YOUR_FORM_LINK_HERE';

  const hasLiveLink = !isPlaceholderFormLink(activeFormUrl);

  const handleCtaClick = (label: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!hasLiveLink) {
      e.preventDefault();
      setModalLabel(label);
    }
  };

  const handleSaveCustomLink = (url: string) => {
    setCustomLink(url);
    try {
      window.localStorage.setItem(STORAGE_KEY, url);
    } catch {
      // Ignore storage write errors
    }
    setModalLabel(null);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      {/* Top Bar Contract: [Brand wordmark] — [4 nav links] — [1 primary action] */}
      <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          <a
            href="#top"
            className="inline-flex shrink-0 items-center bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            aria-label="Spunky Data home"
          >
            <SpunkyLogo variant="nav" />
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-sm font-medium text-neutral-600 md:flex"
          >
            <a
              href="#manifesto"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-neutral-950 hover:underline hover:underline-offset-4"
            >
              Manifesto
            </a>
            <a
              href="#datasets"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-neutral-950 hover:underline hover:underline-offset-4"
            >
              Datasets
            </a>
            <a
              href="#creator-pay"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-neutral-950 hover:underline hover:underline-offset-4"
            >
              Creator Pay
            </a>
            <a
              href="#work-with-us"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-neutral-950 hover:underline hover:underline-offset-4"
            >
              Work With Us
            </a>
          </nav>

          <a
            href={activeFormUrl}
            target={hasLiveLink ? '_blank' : undefined}
            rel={hasLiveLink ? 'noopener noreferrer' : undefined}
            onClick={handleCtaClick('DM DATA')}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-full bg-neutral-950 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            DM DATA
          </a>
        </div>
      </header>

      <main id="top">
        {/* 1. HERO - White */}
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[1.02] tracking-tight text-neutral-950 text-balance">
                SPUNKY DATA
              </h1>
              <p className="mt-4 max-w-xl font-display text-xl font-bold leading-snug tracking-tight text-neutral-950 sm:text-2xl">
                Africa&apos;s Creator-Owned AI Training Data Company.
              </p>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-neutral-600 sm:text-lg">
                Your culture is training data. Get paid for it.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={activeFormUrl}
                  target={hasLiveLink ? '_blank' : undefined}
                  rel={hasLiveLink ? 'noopener noreferrer' : undefined}
                  onClick={handleCtaClick('Join as Creator - DM DATA')}
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                >
                  <span>Join as Creator - DM DATA</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={activeFormUrl}
                  target={hasLiveLink ? '_blank' : undefined}
                  rel={hasLiveLink ? 'noopener noreferrer' : undefined}
                  onClick={handleCtaClick('Work With Us - For Brands')}
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-950 whitespace-nowrap transition-colors duration-150 hover:border-neutral-950 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                >
                  Work With Us - For Brands
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md rounded-[28px] border border-neutral-200 bg-white p-3 lg:max-w-none">
                <StudioImage
                  src="/src/assets/images/hero_creator_headphones_1797159882279.jpg"
                  alt="Confident Black female creator wearing studio headphones beside a condenser microphone"
                  title="Spunky Data Studio"
                  className="rounded-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. MANIFESTO - Black card, curved */}
        <section
          id="manifesto"
          className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
        >
          <div className="rounded-[28px] bg-neutral-950 px-7 py-12 text-white sm:rounded-[36px] sm:px-14 sm:py-16">
            <h2 className="max-w-4xl font-display text-2xl font-bold leading-tight tracking-[0.005em] text-balance sm:text-4xl">
              We build in the dark so the work glows. No lanyards. No panels.
              Just builders, beats, and proof.
            </h2>
            <p className="mt-5 text-base font-medium tracking-[0.01em] text-neutral-300 sm:text-lg">
              Full of spirit. Built with grit. Spunky is standard.
            </p>
          </div>
        </section>

        {/* 3. 3 DATASETS - White, 3 curved cards side by side */}
        <section
          id="datasets"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
              3 Datasets
            </h2>
            <p className="mt-2 text-base text-neutral-600 sm:text-lg">
              Consented, labelled African training packs ready for frontier models.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DATASETS.map((dataset) => (
              <article
                key={dataset.id}
                className="flex flex-col rounded-[28px] border border-neutral-200 bg-white p-3 transition-colors duration-150 hover:border-neutral-300"
              >
                <StudioImage
                  src={dataset.image}
                  alt={dataset.alt}
                  title={dataset.title}
                  className="rounded-2xl"
                />
                <div className="flex flex-1 flex-col justify-between p-4 pt-5">
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-neutral-950">
                      {dataset.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-700 sm:text-base">
                      {dataset.detail}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-neutral-200 pt-4 text-xs font-medium text-neutral-500 sm:text-sm">
                    {dataset.useCase}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. CREATORS GET PAID TWICE - Pink/orange gradient */}
        <section
          id="creator-pay"
          className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8"
        >
          <div className="rounded-[28px] bg-gradient-to-br from-[#FF8A5C] to-[#FF5A8A] px-7 py-12 text-neutral-950 sm:rounded-[36px] sm:px-14 sm:py-16">
            <div className="max-w-3xl">
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">
                Creators Get Paid Twice.
              </h2>
              <p className="mt-3 font-display text-xl font-bold tracking-tight text-neutral-950/90 sm:text-2xl">
                Once to record. Once when it sells.
              </p>

              <ul className="mt-8 space-y-2.5 text-base font-semibold text-neutral-950 sm:text-lg">
                <li>&mdash; Consented. Verified. Fair.</li>
                <li>&mdash; No sale without consent. No dataset without audit trail.</li>
              </ul>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => setIsGoogleFormOpen(true)}
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-neutral-950 px-7 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                >
                  <span>Fill the DATA Form</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. WORK WITH SPUNKY DATA - White, 3 curved cards */}
        <section
          id="work-with-us"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
              Work With Spunky Data
            </h2>
            <p className="mt-2 text-base text-neutral-600 sm:text-lg">
              Direct cultural signal, vetted talent, and full consent provenance.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BRAND_OFFERINGS.map((offering) => (
              <article
                key={offering.title}
                className="flex flex-col justify-between rounded-[28px] border border-neutral-200 bg-white p-7 transition-colors duration-150 hover:border-neutral-300 sm:p-8"
              >
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-neutral-950">
                    {offering.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                    {offering.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <a
              href={activeFormUrl}
              target={hasLiveLink ? '_blank' : undefined}
              rel={hasLiveLink ? 'noopener noreferrer' : undefined}
              onClick={handleCtaClick('Book a Call - DM DATA')}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-neutral-950 px-7 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
            >
              <span>Book a Call - DM DATA</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      {/* 6. FOOTER - Black */}
      <footer className="bg-neutral-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-md space-y-4">
              <SpunkyLogo variant="footer" />
              <p className="text-sm leading-relaxed tracking-[0.01em] text-neutral-300 sm:text-base">
                Spunky Data - Bridging Founders, Creators &amp; Tech Builders across
                Africa.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-neutral-300 whitespace-nowrap transition-colors hover:text-white hover:underline hover:underline-offset-4"
              >
                Instagram {SOCIAL_LINKS.instagramHandle}
              </a>
              <a
                href={SOCIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-neutral-300 whitespace-nowrap transition-colors hover:text-white hover:underline hover:underline-offset-4"
              >
                {SOCIAL_LINKS.websiteLabel}
              </a>
              <a
                href={activeFormUrl}
                target={hasLiveLink ? '_blank' : undefined}
                rel={hasLiveLink ? 'noopener noreferrer' : undefined}
                onClick={handleCtaClick('DM DATA to join.')}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-950 whitespace-nowrap transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                DM DATA to join.
              </a>
            </div>
          </div>
        </div>
      </footer>

      <FormLinkModal
        isOpen={modalLabel !== null}
        actionLabel={modalLabel ?? 'DM DATA'}
        savedLink={customLink}
        onSaveLink={handleSaveCustomLink}
        onClose={() => setModalLabel(null)}
      />

      <GoogleFormModal
        isOpen={isGoogleFormOpen}
        formUrl={hasLiveLink ? activeFormUrl : ''}
        onSaveLink={(url) => {
          setCustomLink(url);
          try {
            window.localStorage.setItem(STORAGE_KEY, url);
          } catch {
            // Ignore storage write errors
          }
        }}
        onClose={() => setIsGoogleFormOpen(false)}
      />
    </div>
  );
}
