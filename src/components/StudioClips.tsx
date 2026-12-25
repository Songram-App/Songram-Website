import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import projectClip from '../assets/videos/studio/project.mp4';
import projectPoster from '../assets/videos/studio/project.jpg';
import conductorClip from '../assets/videos/studio/conductor.mp4';
import conductorPoster from '../assets/videos/studio/conductor.jpg';
import beatClip from '../assets/videos/studio/beat.mp4';
import beatPoster from '../assets/videos/studio/beat.jpg';
import masterClip from '../assets/videos/studio/master.mp4';
import masterPoster from '../assets/videos/studio/master.jpg';
import drumsClip from '../assets/videos/studio/drums.mp4';
import drumsPoster from '../assets/videos/studio/drums.jpg';
import refineClip from '../assets/videos/studio/refine.mp4';
import refinePoster from '../assets/videos/studio/refine.jpg';

/** Moments from one real Studio session, in the order they happened. */
const CLIPS = [
  { src: projectClip, poster: projectPoster, title: 'Start a project', text: 'Name it, pick a tempo and key, and the Studio opens in your browser.' },
  { src: conductorClip, poster: conductorPoster, title: 'Ask the Conductor', text: 'Describe the sound you want. It sets the tempo and starts making your beat.' },
  { src: beatClip, poster: beatPoster, title: 'The beat lands', text: 'The generated beat drops onto your timeline, ready to play and edit.' },
  { src: masterClip, poster: masterPoster, title: 'Mix and master', text: 'Pick a master style and hear it live on the whole song.' },
  { src: drumsClip, poster: drumsPoster, title: 'Program drums', text: 'Tap a pattern into the Beat Maker and play it back straight away.' },
  { src: refineClip, poster: refinePoster, title: 'Refine with the Conductor', text: 'Ask for punchier drums and it makes the change, then tells you exactly what it did.' },
];

/** A silent looping clip that only plays while it is on screen. */
const Clip: React.FC<{ src: string; poster: string; label: string }> = ({ src, poster, label }) => {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reduced) void video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.4 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return <video ref={ref} className="block aspect-[16/10] w-full bg-black object-cover" src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} />;
};

const StudioClips: React.FC = () => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {CLIPS.map(({ src, poster, title, text }, i) => (
      <motion.article
        key={title}
        className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-primary-400/40"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
      >
        <div className="relative border-b border-white/10">
          <Clip src={src} poster={poster} label={`${title}: ${text}`} />
          <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[11px] text-primary-200 backdrop-blur">
            {String(i + 1).padStart(2, '0')}
          </span>
        </div>
        <div className="p-5">
          <h3 className="mb-1.5 text-base font-semibold text-white">{title}</h3>
          <p className="text-sm leading-relaxed text-gray-400">{text}</p>
        </div>
      </motion.article>
    ))}
  </div>
);

export default StudioClips;
