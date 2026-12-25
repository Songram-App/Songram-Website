import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { IoAdd, IoSearch } from 'react-icons/io5';
import SEO from '../components/SEO';
import Layout, { ClosingCta, PageHero } from '../components/Layout';

export const FAQ_CATEGORIES = ['Basics', 'Studio', 'AI', 'Plans & credits', 'Apps', 'Rights & privacy'] as const;
type FAQCategory = (typeof FAQ_CATEGORIES)[number];

export interface FAQItem {
  question: string;
  /** Plain text, used for search and for search engines. */
  answer: string;
  /** Shown instead of `answer` when the answer links somewhere. */
  rich?: React.ReactNode;
  category: FAQCategory;
  keywords?: string[];
}

const linkClass = 'text-primary-300 underline decoration-primary-300/40 underline-offset-4 hover:decoration-primary-300';

export const FAQ_ITEMS: FAQItem[] = [
  // Basics
  {
    question: 'What is Songram?',
    answer:
      'Songram is a music studio, a community and an AI co-producer in one place. You make songs in the Studio, finish them with AI that builds around your idea, and publish them to a feed where listeners discover, like, comment on and tip your music.',
    category: 'Basics',
    keywords: ['what is', 'about', 'platform'],
  },
  {
    question: 'How is Songram different from Suno or Udio?',
    answer:
      'Suno and Udio are built around generating whole songs from a prompt. Songram is built around your music: it adds the missing drums, bass, harmony, melody or texture around the idea you already have, inside a full studio where you stay in control of every part.',
    category: 'Basics',
    keywords: ['suno', 'udio', 'compare', 'difference'],
  },
  {
    question: 'Does Songram work with Apple Music?',
    answer:
      'Yes. Connect Apple Music, or sign in with it, to share songs, albums and playlists from your library to the feed, with lyrics. Apple Music subscribers hear full tracks in the feed; everyone else hears previews.',
    category: 'Basics',
    keywords: ['apple music', 'musickit', 'playlist', 'album', 'share', 'streaming'],
  },
  {
    question: 'Who is Songram for?',
    answer:
      'Songwriters, producers, vocalists, beatmakers, indie artists and anyone with an unfinished idea. Beginners can lean on the AI co-producer; experienced producers get a real multitrack DAW with MIDI, effects, mastering and stem separation.',
    category: 'Basics',
    keywords: ['beginner', 'producer', 'artist'],
  },
  {
    question: 'Do I need to know music production?',
    answer:
      'No. You can describe what you want in plain words and the AI co-producer makes the change in your project. As you learn, every part stays editable by hand.',
    category: 'Basics',
    keywords: ['beginner', 'easy', 'learn'],
  },
  {
    question: 'Does Songram replace musicians?',
    answer:
      'No. Songram is a collaborator. It helps you finish and expand your ideas while your taste and your performance stay at the center of the song.',
    category: 'Basics',
  },

  // Studio
  {
    question: 'What can the Studio do?',
    answer:
      'The Studio is a full multitrack DAW in your browser: arrange clips, record vocals, play and edit MIDI, program beats, sample sounds, mix with ten effects and master the whole song. The Studio guide walks through every part.',
    rich: (
      <>
        The Studio is a full multitrack DAW in your browser: arrange clips, record vocals, play and edit MIDI, program beats, sample sounds,
        mix with ten effects and master the whole song. The{' '}
        <Link to="/studio" className={linkClass}>
          Studio guide
        </Link>{' '}
        walks through every part.
      </>
    ),
    category: 'Studio',
    keywords: ['daw', 'features', 'guide', 'editor'],
  },
  {
    question: 'Does Songram support MIDI?',
    answer:
      'Yes. Play on the on-screen keys with pitch and mod wheels, or connect a USB or Bluetooth MIDI keyboard. Edit notes in the piano roll, pick from a full General MIDI instrument bank, turn recorded audio into MIDI, or turn a MIDI track into an audio track that sounds the same.',
    category: 'Studio',
    keywords: ['midi', 'keyboard', 'piano roll', 'instrument', 'convert'],
  },
  {
    question: 'Can I record vocals and instruments?',
    answer:
      'Yes. Studio Capture records over your song with the backing turned down and places each take where you sang it. You can punch in over a loop, block room noise, and sing through the voice pad to record as a different voice.',
    category: 'Studio',
    keywords: ['record', 'vocals', 'microphone', 'punch in'],
  },
  {
    question: 'Is mastering free?',
    answer: 'Yes, mastering never costs credits. Free masters with the Balanced style. Basic and Premium add every style, the strength control and the master EQ.',
    category: 'Studio',
    keywords: ['master', 'mastering', 'free', 'loudness'],
  },
  {
    question: 'Can I separate stems?',
    answer: 'Yes, on Basic and Premium. Stem separation splits any audio into vocals, drums, bass and other parts, each on its own track, for 500 credits.',
    category: 'Studio',
    keywords: ['stems', 'split', 'vocals', 'acapella'],
  },
  {
    question: 'Can I work on a song with other people?',
    answer:
      'Yes, on Premium. A Premium member can invite up to 4 people into a project, 5 including themselves, and edit it together live, with each change showing up as it happens. The people invited can join on any plan, Free included. Anyone can also send a project link so someone can listen.',
    category: 'Studio',
    keywords: ['collaborate', 'collaboration', 'share', 'together'],
  },
  {
    question: 'Can I export my music?',
    answer:
      'Yes. Ask the Conductor to export the song, or download generated parts as WAV files. Published songs also live on your profile, where you can share them.',
    category: 'Studio',
    keywords: ['export', 'download', 'wav', 'bounce'],
  },
  {
    question: 'What audio formats can I use?',
    answer: 'WAV, FLAC and MP3 work best. MIDI files (.mid) import straight onto MIDI tracks.',
    category: 'Studio',
    keywords: ['format', 'mp3', 'wav', 'flac', 'upload'],
  },

  // AI
  {
    question: 'What does the AI co-producer do?',
    answer:
      'It listens to your arrangement and adds parts that fit its key, tempo and feel. You can also talk or type to the Conductor, for example "make the drums tighter", and it makes the edit in your project. The Conductor is on Basic and Premium.',
    category: 'AI',
    keywords: ['ai', 'conductor', 'co-producer', 'assistant', 'voice'],
  },
  {
    question: 'Can Songram make a whole song from scratch?',
    answer:
      'It can generate an instrumental from a prompt to get you started. Songram shines when you then make it yours: record over it, rearrange it, and let the co-producer fill in what is missing.',
    category: 'AI',
    keywords: ['generate', 'prompt', 'from scratch', 'instrumental'],
  },
  {
    question: 'Can AI write lyrics and make cover art?',
    answer:
      'Yes. The Lyrics Assistant helps you write and rework lyrics, and AI cover art creates an album cover for your song. You can also upload your own artwork.',
    category: 'AI',
    keywords: ['lyrics', 'cover', 'album art', 'artwork'],
  },

  // Plans & credits
  {
    question: 'How much does Songram cost?',
    answer:
      'Free is $0 with 50 credits every day, the full Studio and Balanced mastering. Basic is $10 a month with 4,000 credits, the Conductor by text or voice, stem separation, every mastering style and no ads. Premium is $20 a month with 10,000 credits, 20% off every AI action and live collaboration for up to 5 people. Plan credits do not carry over. See Pricing for everything each plan includes.',
    rich: (
      <>
        Free is $0 with 50 credits every day, the full Studio and Balanced mastering. Basic is $10 a month with 4,000 credits, the Conductor by
        text or voice, stem separation, every mastering style and no ads. Premium is $20 a month with 10,000 credits, 20% off every AI action
        and live collaboration for up to 5 people. Plan credits do not carry over. See{' '}
        <Link to="/pricing" className={linkClass}>
          Pricing
        </Link>{' '}
        for everything each plan includes.
      </>
    ),
    category: 'Plans & credits',
    keywords: ['price', 'cost', 'plan', 'subscription', 'free'],
  },
  {
    question: 'What are credits?',
    answer:
      'Credits pay for AI work. An AI instrumental or a Conductor message costs 5 credits, the Lyrics Assistant 50, AI cover art 300 and stem separation 500. Premium pays 20% less. Free gets 50 credits a day and paid plans get theirs each month; unused plan credits do not carry over. Editing, mixing and mastering in the Studio never cost credits.',
    category: 'Plans & credits',
    keywords: ['credits', 'cost', 'usage'],
  },
  {
    question: 'Can I buy more credits?',
    answer: 'Yes, on any plan. Top-ups work out to 375 credits per dollar, and top-up credits never expire. Credits have no cash value.',
    category: 'Plans & credits',
    keywords: ['top up', 'buy credits', 'more credits'],
  },
  {
    question: 'Can I tip artists, or get tips for my songs?',
    answer:
      'Yes. Listeners can tip a song they love. To receive tips on your own songs, set up payouts through Stripe from the publish screen; tips then go to your account.',
    category: 'Plans & credits',
    keywords: ['tip', 'tips', 'payout', 'earn', 'stripe', 'money'],
  },

  // Apps
  {
    question: 'Where can I use Songram?',
    answer:
      'In any modern browser at songram.app. Apps for macOS, Windows, iPhone, iPad and Android are coming soon, and your projects will follow you across devices.',
    category: 'Apps',
    keywords: ['browser', 'desktop', 'mac', 'windows', 'devices'],
  },
  {
    question: 'Is there a mobile app?',
    answer:
      'The iPhone, iPad and Android apps are on their way to the App Store and Google Play. They bring the feed, your songs and a pocket studio with them.',
    category: 'Apps',
    keywords: ['mobile', 'ios', 'iphone', 'android', 'app store', 'play store'],
  },
  {
    question: 'Is there a desktop app?',
    answer: 'Desktop apps for macOS and Windows are coming soon. Until then, the full Studio runs in your browser.',
    category: 'Apps',
    keywords: ['desktop', 'download', 'mac', 'windows', 'offline'],
  },

  // Rights & privacy
  {
    question: 'Do I own the music I make?',
    answer: 'You keep ownership of the songs you make on the Basic and Premium plans, and you can use them commercially.',
    category: 'Rights & privacy',
    keywords: ['own', 'ownership', 'copyright', 'commercial', 'license'],
  },
  {
    question: 'Can I upload songs I did not make?',
    answer: 'Only upload audio you own or have permission to use.',
    category: 'Rights & privacy',
    keywords: ['copyright', 'upload', 'sample'],
  },
  {
    question: 'Is my music private?',
    answer: 'Yes. Projects stay private until you publish a song or share a project link.',
    category: 'Rights & privacy',
    keywords: ['private', 'privacy', 'public'],
  },
  {
    question: 'How do I report content or delete my account?',
    answer:
      'You can report or block any song or person from the app, and we act on reports within 24 hours. To delete your account, follow the steps on the Support page.',
    rich: (
      <>
        You can report or block any song or person from the app, and we act on reports within 24 hours. To delete your account, follow the
        steps on the{' '}
        <Link to="/support" className={linkClass}>
          Support page
        </Link>
        .
      </>
    ),
    category: 'Rights & privacy',
    keywords: ['report', 'block', 'delete account', 'abuse'],
  },
];

/** The questions that match a search, or a category when there is no search. */
export function filterFaq(items: FAQItem[], search: string, category: FAQCategory | 'All'): FAQItem[] {
  const words = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    if (words.length === 0) return category === 'All' || item.category === category;
    const text = [item.question, item.answer, item.category, ...(item.keywords ?? [])].join(' ').toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

const FAQPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<FAQCategory | 'All'>('All');
  const [open, setOpen] = useState<string | null>(FAQ_ITEMS[0].question);
  const items = useMemo(() => filterFaq(FAQ_ITEMS, search, category), [search, category]);
  const searching = search.trim().length > 0;

  return (
    <Layout>
      <SEO
        title="FAQ: how Songram works"
        description="Answers about the Songram Studio, the AI co-producer, plans and credits, the desktop and mobile apps, ownership and privacy."
        keywords="songram faq, ai music studio, online daw questions, songram pricing, songram credits"
        url="https://www.songram.app/faq"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ_ITEMS.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          }),
        }}
      />

      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Questions, <em>answered.</em>
          </>
        }
        intro="Everything about making music on Songram: the Studio, the AI, plans and credits, the apps, and your rights."
      >
        <label htmlFor="faq-search" className="sr-only">
          Search questions
        </label>
        <div className="flex max-w-xl items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3.5 transition-colors focus-within:border-primary-400/60">
          <IoSearch className="shrink-0 text-white/40" aria-hidden />
          <input
            id="faq-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search, for example “MIDI” or “credits”"
            className="w-full bg-transparent text-sm text-white placeholder-white/35 outline-none"
          />
        </div>
      </PageHero>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-8 sm:px-8 lg:grid-cols-[220px_1fr]">
        <div role="tablist" aria-label="Question topics" className="flex gap-2 overflow-x-auto pb-1 lg:sticky lg:top-28 lg:flex-col lg:self-start lg:overflow-visible">
          {(['All', ...FAQ_CATEGORIES] as const).map((name) => {
            const selected = !searching && category === name;
            return (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setSearch('');
                  setCategory(name);
                }}
                className={`shrink-0 rounded-full px-4 py-2 text-left text-sm transition-colors lg:rounded-xl ${
                  selected ? 'bg-white/[0.08] text-white' : 'text-white/55 hover:text-white'
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        <div>
          {searching && (
            <p className="mb-4 text-sm text-white/45" role="status">
              {items.length === 1 ? '1 answer' : `${items.length} answers`} for “{search.trim()}”
            </p>
          )}
          <ul className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {items.map((item) => {
              const expanded = open === item.question;
              const id = `faq-${FAQ_ITEMS.indexOf(item)}`;
              return (
                <li key={item.question}>
                  <h2>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={id}
                      onClick={() => setOpen(expanded ? null : item.question)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span className="text-[17px] font-medium text-white">{item.question}</span>
                      <IoAdd
                        aria-hidden
                        className={`shrink-0 text-xl text-white/50 transition-transform duration-200 ${expanded ? 'rotate-45 text-primary-300' : ''}`}
                      />
                    </button>
                  </h2>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        id={id}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 leading-relaxed text-white/60">{item.rich ?? item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
          {items.length === 0 && (
            <p className="py-10 text-white/50">
              No answers match that yet. Write to us at{' '}
              <a href="mailto:team@songram.app" className={linkClass}>
                team@songram.app
              </a>{' '}
              and we will help.
            </p>
          )}
        </div>
      </div>

      <ClosingCta title="Still curious? Try it." text="The Studio runs in your browser, with free credits every day." />
    </Layout>
  );
};

export default FAQPage;
