import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  IoAlbums,
  IoChatbubbles,
  IoColorWand,
  IoCut,
  IoDisc,
  IoFlag,
  IoGrid,
  IoLayers,
  IoLibrary,
  IoMic,
  IoMusicalNotes,
  IoOptions,
  IoPeople,
  IoSparkles,
  IoSpeedometer,
} from 'react-icons/io5';
import Layout, { APP_URL, ClosingCta, PageHero } from '../components/Layout';
import SEO from '../components/SEO';

interface Feature {
  title: string;
  text: string;
}

interface GuideSection {
  id: string;
  label: string;
  icon: React.ReactNode;
  title: string;
  intro: string;
  features: Feature[];
  tip?: string;
}

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: 'start',
    label: 'Getting started',
    icon: <IoDisc />,
    title: 'Open a project and bring in your idea',
    intro:
      'The Studio is a full multitrack DAW that runs right in your browser. Start from an empty project, or from a song you generated or recorded.',
    features: [
      { title: 'Drop files straight in', text: 'Drag audio or MIDI files onto the timeline. Each one lands on its own track, ready to play.' },
      { title: 'Saved as you go', text: 'Projects save to your account automatically, and Cmd/Ctrl + S saves at any moment. Pick up where you left off on any device.' },
      { title: 'Undo anything', text: 'Every edit can be undone and redone, so you can try bold ideas without worrying.' },
    ],
  },
  {
    id: 'arrange',
    label: 'Tracks & clips',
    icon: <IoLayers />,
    title: 'Shape the arrangement',
    intro: 'Move, trim and repeat clips on the timeline until the song feels right.',
    features: [
      { title: 'Split, trim and duplicate', text: 'Split a clip at the playhead with S, drag its edges to trim, and duplicate clips or whole tracks.' },
      { title: 'Loop in one click', text: 'Loop a clip to the end of the song, to match the length of another track, or repeat it a set number of times.' },
      { title: 'Fades with real curves', text: 'Drag a clip’s corner to fade it in or out, then choose the curve that sounds right.' },
      { title: 'Reverse and spectrogram', text: 'Flip a clip backwards for risers and textures, or view any track as a spectrogram to see its frequencies.' },
    ],
  },
  {
    id: 'sections',
    label: 'Sections & notes',
    icon: <IoFlag />,
    title: 'Map out the song',
    intro: 'Mark the intro, verse and chorus, and leave yourself notes on the timeline.',
    features: [
      { title: 'Section markers', text: 'Press M to drop a marker at the playhead. Jump between sections with [ and ], and loop the one you are in with Shift + L.' },
      { title: 'Notes on the timeline', text: 'Press Shift + M to pin a note at the playhead, like “double the vocal here”. A shows or hides them.' },
    ],
  },
  {
    id: 'record',
    label: 'Recording',
    icon: <IoMic />,
    title: 'Record vocals and instruments',
    intro: 'Studio Capture records over your song with the backing turned down, and puts every take exactly where you sang it.',
    features: [
      { title: 'Takes in the right place', text: 'Record while the song plays and the take lands at the moment you started, not at the beginning.' },
      { title: 'Punch in', text: 'Set a loop and record just that part, replacing only what sits inside it.' },
      { title: 'Sing as another voice', text: 'The voice pad turns your voice into a different character as you sing, and records it as you heard it.' },
      { title: 'Room noise blocking', text: 'Cut background hum and room noise from the microphone while you record.' },
    ],
  },
  {
    id: 'midi',
    label: 'MIDI & instruments',
    icon: <IoMusicalNotes />,
    title: 'Play and edit with MIDI',
    intro: 'Play parts on the on-screen keys or your own MIDI keyboard, then edit every note.',
    features: [
      { title: 'Keys with wheels', text: 'The MIDI keys panel has a pitch wheel that springs home and a mod wheel that stays, just like hardware.' },
      { title: 'Bring your own keyboard', text: 'Connect a USB or Bluetooth MIDI keyboard and play straight into the project.' },
      { title: 'A full instrument bank', text: 'Every MIDI track plays through a General MIDI sound bank: pianos, strings, synths, basses, drum kits and more. Change the instrument at any time.' },
      { title: 'Audio to MIDI', text: 'Turn a recorded melody into editable notes, from a whole clip or just a selection.' },
      { title: 'MIDI to audio', text: 'Right-click a MIDI track and convert it to an audio track that sounds the same, effects and all. The MIDI stays, muted, so you can still edit it.' },
    ],
  },
  {
    id: 'beats',
    label: 'Beat Maker',
    icon: <IoGrid />,
    title: 'Program drums on a grid',
    intro: 'Build patterns step by step with drum kits, then drop them into the song.',
    features: [
      { title: 'Step sequencer', text: 'Click steps on and off for kicks, snares, hats and percussion, at the project’s tempo.' },
      { title: 'Record with the song', text: 'Record a pattern while the arrangement plays and it lands right where it belongs.' },
    ],
  },
  {
    id: 'sampler',
    label: 'Sampler',
    icon: <IoAlbums />,
    title: 'Flip any sound into an instrument',
    intro: 'Load a loop or one-shot from the Sound Library, then play it across the keys.',
    features: [
      { title: 'Pick sounds by cover', text: 'Browse sounds as cover cards and drop one onto the sampler.' },
      { title: 'Change key and chop', text: 'Move a melody into the key of your song, and chop it into slices to play back in a new order.' },
      { title: 'Merge into a track', text: 'When it sounds right, merge your sampler takes into one clean track.' },
    ],
  },
  {
    id: 'library',
    label: 'Sound Library',
    icon: <IoLibrary />,
    title: 'Find the right sound fast',
    intro: 'A growing library of loops and one-shots, shown as a grid of covers.',
    features: [
      { title: 'Preview from the cover', text: 'Play any sound straight from its card before you use it.' },
      { title: 'Into the project in one move', text: 'Add a sound to a track or to the sampler without leaving the Studio.' },
    ],
  },
  {
    id: 'mix',
    label: 'Mixer & effects',
    icon: <IoOptions />,
    title: 'Mix every track',
    intro: 'Each track has its own level, pan, mute, solo and effects chain.',
    features: [
      { title: 'Ten built-in effects', text: 'EQ, compressor, reverb, delay, chorus, distortion, phaser, tremolo, auto-filter and bitcrusher.' },
      { title: 'Your order, your way', text: 'Reorder effects in the chain, or bypass the whole chain to hear the dry track.' },
    ],
  },
  {
    id: 'master',
    label: 'Mastering',
    icon: <IoSpeedometer />,
    title: 'Master the song as it plays',
    intro: 'Give the whole song a finished, release-ready sound, and hear every change live. Mastering never costs credits: Free uses the Balanced style, Basic and Premium every style.',
    features: [
      { title: 'Styles and strength', text: 'Choose a mastering style and how strongly to apply it.' },
      { title: 'Master EQ', text: 'Shape the final tone of the whole mix.' },
      { title: 'Compare', text: 'Switch between the mastered and original sound to be sure it is better.' },
    ],
    tip: 'Mastering settings save with the project, so the song you publish sounds like the one you heard.',
  },
  {
    id: 'ai',
    label: 'AI co-producer',
    icon: <IoSparkles />,
    title: 'An AI co-producer that follows your lead',
    intro: 'Songram’s AI works with the music you already made. It adds what is missing and leaves your idea at the center.',
    features: [
      { title: 'The Conductor', text: 'Talk or type to the Studio, for example “make the drums tighter” or “add a bass line in the chorus”, and it makes the edit for you. On Basic and Premium.' },
      { title: 'Parts that fit', text: 'Ask for drums, bass, harmony, melody or texture that match your song’s key, tempo and feel.' },
      { title: 'Sound Lab', text: 'Generate and shape music in real time, then record what you like straight onto a track.' },
      { title: 'Stem separation', text: 'Split any audio into vocals, drums, bass and other parts, each on its own track. On Basic and Premium.' },
      { title: 'Lyrics and covers', text: 'Write lyrics with the Lyrics Assistant and create album art with AI when you are ready to publish.' },
    ],
  },
  {
    id: 'together',
    label: 'Collaborate & publish',
    icon: <IoPeople />,
    title: 'Make it together, then share it',
    intro: 'Bring people into a project, and release the finished song to the Songram feed.',
    features: [
      { title: 'Live collaboration', text: 'On Premium, invite up to 4 people and edit the same project together, with changes showing up as they happen. Guests join on any plan.' },
      { title: 'Share a link', text: 'Send a project link so someone can listen or open it.' },
      { title: 'Publish', text: 'Add a cover and lyrics, then publish the song to your profile and the feed for listeners to discover.' },
    ],
  },
];

const SHORTCUTS: { group: string; keys: { keys: string[]; does: string }[] }[] = [
  {
    group: 'Playing',
    keys: [
      { keys: ['Space'], does: 'Play or pause' },
      { keys: ['Home'], does: 'Go to the start' },
      { keys: ['End'], does: 'Go to the end' },
      { keys: ['L'], does: 'Loop on or off' },
      { keys: ['Shift', 'L'], does: 'Loop the selected clip, or the section you are in' },
    ],
  },
  {
    group: 'Sections',
    keys: [
      { keys: ['M'], does: 'Add a section marker at the playhead' },
      { keys: ['['], does: 'Go to the section before' },
      { keys: [']'], does: 'Go to the next section' },
    ],
  },
  {
    group: 'Editing',
    keys: [
      { keys: ['S'], does: 'Split the selected clip at the playhead' },
      { keys: ['Delete'], does: 'Delete the selected clip' },
      { keys: ['Cmd/Ctrl', 'Z'], does: 'Undo' },
      { keys: ['Cmd/Ctrl', 'Shift', 'Z'], does: 'Redo' },
      { keys: ['Cmd/Ctrl', 'S'], does: 'Save' },
    ],
  },
  {
    group: 'View',
    keys: [
      { keys: ['+'], does: 'Zoom in' },
      { keys: ['−'], does: 'Zoom out' },
      { keys: ['Shift', 'M'], does: 'Add a note at the playhead' },
      { keys: ['A'], does: 'Show or hide notes' },
      { keys: ['?'], does: 'Show every shortcut in the Studio' },
    ],
  },
];

const CONTENTS = [...GUIDE_SECTIONS.map(({ id, label }) => ({ id, label })), { id: 'shortcuts', label: 'Keyboard shortcuts' }];

/** Which section is on screen, for the contents list. */
function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const Key: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <kbd className="inline-flex min-w-[2rem] items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] px-2 py-1 font-sans text-xs font-medium text-white/85 shadow-[inset_0_-1px_0_rgba(255,255,255,0.08)]">
    {children}
  </kbd>
);

const StudioGuidePage: React.FC = () => {
  const active = useActiveSection(CONTENTS.map((item) => item.id));

  return (
    <Layout>
      <SEO
        title="Songram Studio guide: what the DAW can do"
        description="A guide to the Songram Studio: multitrack arranging, recording, MIDI and instruments, Beat Maker, Sampler, mixing, mastering, an AI co-producer, live collaboration and keyboard shortcuts."
        keywords="songram studio, online daw, browser daw, ai co-producer, midi editor, beat maker, sampler, mastering"
        url="https://www.songram.app/studio"
      />

      <PageHero
        eyebrow="Studio guide"
        title={
          <>
            Everything the <em>Studio</em> can do.
          </>
        }
        intro="Songram Studio is a full music workspace: arrange, record, play MIDI, program beats, sample, mix and master, with an AI co-producer beside you the whole way. Here is a tour."
      >
        <div className="flex flex-wrap gap-3">
          <a href={APP_URL} className="btn-primary !px-6 !py-3">
            Open the Studio
          </a>
          <a href="#shortcuts" className="btn-secondary !px-6 !py-3">
            Keyboard shortcuts
          </a>
        </div>
      </PageHero>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-8 sm:px-8 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Guide contents" className="hidden lg:block">
          <ol className="sticky top-28 space-y-0.5 border-l border-white/10">
            {CONTENTS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`-ml-px block border-l py-1.5 pl-4 text-[13px] transition-colors ${
                    active === item.id ? 'border-primary-400 text-white' : 'border-transparent text-white/50 hover:text-white/80'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 space-y-20">
          {GUIDE_SECTIONS.map((section, index) => (
            <motion.section
              key={section.id}
              id={section.id}
              className="scroll-mt-28"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary-500/15 text-lg text-primary-300">{section.icon}</span>
                <span className="eyebrow">
                  {String(index + 1).padStart(2, '0')} · {section.label}
                </span>
              </div>
              <h2 className="section-heading mt-5">{section.title}</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-white/60">{section.intro}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {section.features.map((feature) => (
                  <div key={feature.title} className="surface p-5">
                    <h3 className="font-medium text-white">{feature.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/55">{feature.text}</p>
                  </div>
                ))}
              </div>
              {section.tip && (
                <p className="mt-4 flex items-start gap-2 text-sm text-white/55">
                  <IoColorWand className="mt-0.5 shrink-0 text-primary-300" aria-hidden />
                  {section.tip}
                </p>
              )}
            </motion.section>
          ))}

          <section id="shortcuts" className="scroll-mt-28">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary-500/15 text-lg text-primary-300">
                <IoCut />
              </span>
              <span className="eyebrow">{String(GUIDE_SECTIONS.length + 1).padStart(2, '0')} · Keyboard shortcuts</span>
            </div>
            <h2 className="section-heading mt-5">Work at the speed of your ideas</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-white/60">
              Press <Key>?</Key> in the Studio at any time to see these. On a Mac, use Cmd; on Windows and Linux, use Ctrl.
            </p>
            <div className="mt-8 grid gap-3 md:grid-cols-2">
              {SHORTCUTS.map((group) => (
                <div key={group.group} className="surface p-5">
                  <h3 className="eyebrow mb-3">{group.group}</h3>
                  <dl className="divide-y divide-white/[0.06]">
                    {group.keys.map((shortcut) => (
                      <div key={shortcut.does} className="flex items-center justify-between gap-4 py-2.5">
                        <dt className="text-sm text-white/70">{shortcut.does}</dt>
                        <dd className="flex shrink-0 items-center gap-1">
                          {shortcut.keys.map((key) => (
                            <Key key={key}>{key}</Key>
                          ))}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </section>

          <section className="surface flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <IoChatbubbles className="mt-1 shrink-0 text-xl text-primary-300" aria-hidden />
              <div>
                <h2 className="font-medium text-white">Still have a question?</h2>
                <p className="mt-1 text-sm text-white/55">The FAQ covers plans, credits, ownership and more, or write to us any time.</p>
              </div>
            </div>
            <div className="flex gap-2">
              <a href="/faq" className="btn-secondary">
                Read the FAQ
              </a>
              <a href="mailto:team@songram.app" className="btn-secondary">
                <IoMusicalNotes className="mr-1.5" aria-hidden /> Email us
              </a>
            </div>
          </section>
        </div>
      </div>

      <ClosingCta title="Open the Studio and make something." text="It runs in your browser, so you can start right now. Your work saves to your account." />
    </Layout>
  );
};

export default StudioGuidePage;
