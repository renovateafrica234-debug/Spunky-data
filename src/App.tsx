import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {
  FORM_LINK,
  SOCIAL_LINKS,
  isPlaceholderFormLink,
  toGoogleFormEmbedUrl,
} from './config';
import {GoogleFormModal} from './components/GoogleFormModal';
import {SpunkyLogo} from './components/SpunkyLogo';
import {StudioImage} from './components/StudioImage';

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

const PAY_TWICE_STEPS = [
  {
    step: '1. Capture Fee',
    description: 'Paid when clip is approved and sold.',
  },
  {
    step: '2. License Share',
    description: 'Paid again when dataset is licensed.',
  },
];

const NIGERIA_RATES = [
  {category: 'Voice', rate: '₦20k–50k per hour'},
  {category: 'Dance', rate: '₦15k–30k per clip'},
  {category: 'Fight', rate: '₦30k–60k per clip'},
  {category: 'Editing', rate: '₦25k–50k per video'},
  {category: 'Photo', rate: '₦20k–40k per set'},
  {category: 'License Share', rate: '30%–50%'},
];

const WHAT_BRANDS_GET = [
  {
    title: '1. Dataset License',
    description:
      'Buy ready Voice 100 hrs Pidgin, Yoruba, Hausa, Igbo; Motion 500 dance + fight clips; Taste 1,000 ranked videos — consented and labelled.',
  },
  {
    title: '2. Custom Capture',
    description: 'We shoot what your model needs in Abuja in 7–14 days.',
  },
  {
    title: '3. Evaluation Retainer',
    description:
      'Monthly African evaluation for accent, slang, dance, and behaviour.',
  },
];

const VIDEO_AI_CAPABILITIES = [
  {
    label: 'Amapiano dance',
    detail: 'Multi-angle footwork, tempo shifts, and full-body motion capture.',
  },
  {
    label: 'Nigerian fight choreo',
    detail: 'Staged stunt timing, physical contact, and dynamic framing.',
  },
  {
    label: 'Pidgin lip-sync',
    detail: 'Natural cadence, jaw motion, and tone-matched speech audio.',
  },
  {
    label: 'Dark skin in low light',
    detail: 'Calibrated studio exposure and true skin-tone retention.',
  },
];

export default function App() {
  const [isGoogleFormOpen, setIsGoogleFormOpen] = useState(false);

  const hasLiveLink = !isPlaceholderFormLink(FORM_LINK);
  const ctaHref = hasLiveLink ? FORM_LINK : SOCIAL_LINKS.instagram;
  const googleEmbedHref = hasLiveLink ? toGoogleFormEmbedUrl(FORM_LINK) : '';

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
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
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
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                >
                  <span>Join as Creator - DM DATA</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#work-with-us"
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

        {/* HOW YOU GET PAID - White, separate block */}
        <section
          id="how-you-get-paid"
          className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8"
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
              How You Get Paid
            </h2>
            <p className="mt-2 text-base text-neutral-600 sm:text-lg">
              Pay Twice — upfront capture fee plus recurring licensing revenue.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PAY_TWICE_STEPS.map((item) => (
              <article
                key={item.step}
                className="rounded-[28px] border border-neutral-200 bg-white p-7 transition-colors duration-150 hover:border-neutral-300 sm:p-8"
              >
                <h3 className="font-display text-xl font-bold tracking-tight text-neutral-950">
                  {item.step}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-[28px] border border-neutral-200 bg-white p-7 sm:p-8">
            <h3 className="font-display text-lg font-bold tracking-tight text-neutral-950">
              Nigeria Industry Rates
            </h3>

            <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {NIGERIA_RATES.map((item) => (
                <div
                  key={item.category}
                  className="flex items-baseline justify-between gap-4 border-b border-neutral-200 pb-3"
                >
                  <dt className="text-sm font-medium text-neutral-600">
                    {item.category}
                  </dt>
                  <dd className="font-display text-sm font-bold text-neutral-950 tabular-nums sm:text-base">
                    {item.rate}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-sm font-medium text-neutral-600">
              Rates confirmed before you record. Founding cohort paid on client
              booking.
            </p>
          </div>
        </section>

        {/* WHAT BRANDS GET - White, separate block */}
        <section
          id="what-brands-get"
          className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8"
        >
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
              What Brands Get
            </h2>
            <p className="mt-2 text-base text-neutral-600 sm:text-lg">
              Scraped data gets Africa wrong. Spunky Data gets Africa right
              &mdash; and pays the people it came from.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WHAT_BRANDS_GET.map((offer) => (
              <article
                key={offer.title}
                className="flex flex-col justify-between rounded-[28px] border border-neutral-200 bg-white p-7 transition-colors duration-150 hover:border-neutral-300 sm:p-8"
              >
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-neutral-950">
                    {offer.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                    {offer.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* BUILT FOR VIDEO AI LABS - White + Black pilot card */}
        <section
          id="video-ai-labs"
          className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8"
        >
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl text-balance">
              Built for Video AI Labs like Higgsfield
            </h2>
            <p className="mt-2 text-base text-neutral-600 sm:text-lg">
              Your model fails on African motion &mdash; Amapiano dance, Nigerian
              fight choreo, Pidgin lip-sync, dark skin in low light. Spunky
              fixes it with consented, verified data.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-[28px] border border-neutral-200 bg-white p-7 sm:p-8 lg:col-span-7">
              <dl className="divide-y divide-neutral-200">
                {VIDEO_AI_CAPABILITIES.map((item) => (
                  <div
                    key={item.label}
                    className="py-4 first:pt-0 last:pb-0"
                  >
                    <dt className="font-display text-base font-bold tracking-tight text-neutral-950 sm:text-lg">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-neutral-600 sm:text-base">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[28px] bg-neutral-950 p-7 text-white sm:min-h-[420px] sm:p-8 lg:col-span-5">
              <img
                src="/assets/aistudio/938364849_1519612456703677_7028605265866453492_n_c8d80103.webp"
                alt="Black creators performing Amapiano dance and fight choreography on a street at golden hour"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/45"
              />

              <div className="relative z-10">
                <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                  14-Day Pilot
                </h3>
                <p className="mt-3 text-base leading-relaxed tracking-[0.01em] text-neutral-100 sm:text-lg tabular-nums">
                  50 motion clips + 10 hrs voice + evaluation report.
                </p>
              </div>

              <div className="relative z-10 mt-8">
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 whitespace-nowrap transition-colors duration-150 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Book 14-Day Pilot - DM DATA</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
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
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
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
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-950 whitespace-nowrap transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                DM DATA to join.
              </a>
            </div>
          </div>
        </div>
      </footer>

      <GoogleFormModal
        isOpen={isGoogleFormOpen}
        formUrl={googleEmbedHref}
        onClose={() => setIsGoogleFormOpen(false)}
      />
    </div>
  );
}
