import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { IoClose, IoPlay, IoPause, IoHeart, IoChatbubble, IoLogoApple, IoLogoAndroid, IoLogoWindows, IoPhonePortrait } from 'react-icons/io5';
import validator from 'validator';
import DawPreview from '../components/DawPreview';
import SEO from '../components/SEO';
import Layout, { ClosingCta } from '../components/Layout';

// Import videos from assets
import CreateSectionVideo from '../assets/videos/Create Section Video_compressed.mp4';
import HomeFeedVideo from '../assets/videos/Home Feed Section Video.mp4';
import SearchSectionVideo from '../assets/videos/Search Section Video.mp4';
import ProfileSectionVideo from '../assets/videos/Profile Section Video.mp4';
import StudioDemoVideo from '../assets/videos/songram-studio-demo.mp4';
import StudioDemoWebm from '../assets/videos/songram-studio-demo.webm';
import StudioDemoPoster from '../assets/videos/songram-studio-demo-poster.jpg';

const WelcomePage: React.FC = () => {
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [modalVideoIndex] = useState(0);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const featureAudioRef = useRef<HTMLAudioElement | null>(null);
  const [playingSongIndex, setPlayingSongIndex] = useState<number | null>(null);
  const [featureAudioPlaying, setFeatureAudioPlaying] = useState(false);
  
  const videos = [
    { src: CreateSectionVideo, name: 'Create' },
    { src: HomeFeedVideo, name: 'Discover' },
    { src: SearchSectionVideo, name: 'Search' },
    { src: ProfileSectionVideo, name: 'Profile' }
  ];

  useEffect(() => {
    const modalVideo = modalVideoRef.current;
    if (modalVideo && showVideoModal) {
      modalVideo.playbackRate = 1.0;
      modalVideo.play().catch(console.error);
    }
  }, [showVideoModal, modalVideoIndex]);

  const closeVideoModal = () => setShowVideoModal(false);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const email = formData.get('EMAIL') as string;

    if (!validator.isEmail(email)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setEmailError(null);
    setIsSubmitting(true);

    try {
      await fetch(form.action, { method: 'POST', body: formData, mode: 'no-cors' });
      setTimeout(() => { setIsSubmitting(false); setShowThankYou(true); }, 1000);
    } catch {
      setTimeout(() => { setIsSubmitting(false); setShowThankYou(true); }, 1000);
    }
  };

  const songCards = [
    {
      title: "Cloud Nine Cruise",
      artist: "Luna Waves",
      artistAvatar: "https://i.pravatar.cc/100?img=1",
      likes: "3.1K",
      plays: "47K",
      cover:
        "https://songramstorageprod.blob.core.windows.net/songram-website-media/Cloud Nine Cruise - album cover.jpg",
      audio:
        "https://songramstorageprod.blob.core.windows.net/songram-website-media/Cloud Nine Cruise - audio.wav",
    },
    {
      title: "Groove Ijo",
      artist: "Afro Beats",
      artistAvatar: "https://i.pravatar.cc/100?img=2",
      likes: "1.8K",
      plays: "23K",
      cover:
        "https://songramstorageprod.blob.core.windows.net/songram-website-media/Groove Ijo - album cover.jpg",
      audio: "https://songramstorageprod.blob.core.windows.net/songram-website-media/Groove Ijo- audio.wav",
    },
    {
      title: "Pink Sounds in Space",
      artist: "Cosmic Drift",
      artistAvatar: "https://i.pravatar.cc/100?img=3",
      likes: "4.2K",
      plays: "89K",
      cover:
        "https://songramstorageprod.blob.core.windows.net/songram-website-media/Pink Sounds in Space - audio.jpg",
      audio:
        "https://songramstorageprod.blob.core.windows.net/songram-website-media/Pink Sounds in Space - audio.wav",
    },
    {
      title: "Pulse Sight",
      artist: "Neon Echo",
      artistAvatar: "https://i.pravatar.cc/100?img=4",
      likes: "2.6K",
      plays: "35K",
      cover:
        "https://songramstorageprod.blob.core.windows.net/songram-website-media/Pulse Sight  - album cover.jpg",
      audio: "https://songramstorageprod.blob.core.windows.net/songram-website-media/Pulse Sight - audio.wav",
    },
  ];

  const handleFeatureSongPlay = (index: number) => {
    const audio = featureAudioRef.current;
    if (!audio) return;
    const song = songCards[index];

    if (playingSongIndex === index) {
      if (audio.paused) {
        void audio.play();
      } else {
        audio.pause();
      }
      return;
    }

    audio.src = song.audio;
    void audio
      .play()
      .then(() => setPlayingSongIndex(index))
      .catch(() => setPlayingSongIndex(null));
  };

  useEffect(() => {
    return () => {
      featureAudioRef.current?.pause();
    };
  }, []);

  return (
    <Layout>
      <SEO
        title="Songram | Music Creation & Social Platform for Artists"
        description="Turn ideas into complete songs instantly. AI generates vocals, beats & lyrics from your description. No music experience needed. Start free."
        keywords="AI song generator, create songs online, free music maker, AI music creator, make songs with AI, text to song, AI vocals"
        url="https://www.songram.app"
      />
      

      {/* Hero Section */}
      <section className={`pt-28 sm:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden min-h-[80vh] sm:min-h-[90vh] flex flex-col justify-center transition-all duration-300`}>
        {/* Animated floating album covers background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none [mask-image:linear-gradient(to_bottom,black_65%,transparent)]">
          {/* Gradient overlay to fade out images - lighter to show more */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D12]/50 via-[#0D0D12]/30 to-[#0D0D12]/80 z-10"></div>
          
          {/* Floating album covers - edge only */}
          <div className="absolute inset-0 opacity-50">
            {/* Left edge */}
            <div className="absolute top-[4%] left-[2%] md:left-[5%] animate-float-slow" style={{rotate: '-6deg'}}>
              <img 
                src="https://songramstorageprod.blob.core.windows.net/songram-website-media/Cloud Nine Cruise - album cover.jpg" 
                alt="" 
                className="w-44 h-44 md:w-56 md:h-56 rounded-2xl object-cover shadow-2xl blur-[3px]"
              />
            </div>
            <div className="absolute top-[48%] left-[4%] md:left-[7%] animate-float-medium" style={{rotate: '5deg'}}>
              <img 
                src="https://songramstorageprod.blob.core.windows.net/songram-website-media/Pink Sounds in Space - audio.jpg" 
                alt="" 
                className="w-40 h-40 md:w-52 md:h-52 rounded-2xl object-cover shadow-2xl blur-[3px]"
              />
            </div>

            {/* Right edge */}
            <div className="absolute top-[10%] right-[2%] md:right-[5%] animate-float-slower" style={{rotate: '7deg'}}>
              <img 
                src="https://songramstorageprod.blob.core.windows.net/songram-website-media/Groove Ijo - album cover.jpg" 
                alt="" 
                className="w-44 h-44 md:w-56 md:h-56 rounded-2xl object-cover shadow-2xl blur-[3px]"
              />
            </div>
            <div className="absolute top-[55%] right-[2%] md:right-[5%] animate-float-slow" style={{rotate: '-8deg'}}>
              <img 
                src="https://songramstorageprod.blob.core.windows.net/songram-website-media/Pulse Sight  - album cover.jpg" 
                alt="" 
                className="w-48 h-48 md:w-60 md:h-60 rounded-2xl object-cover shadow-2xl blur-[3px]"
              />
            </div>
          </div>
          
          {/* Gradient blobs for color */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-[100px] z-0"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-pink-500/15 rounded-full blur-[100px] z-0"></div>
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px] z-0"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-20 text-center">
          <motion.h1
            className="display-title mb-7 !leading-[0.98] sm:!text-7xl lg:!text-[6.5rem]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Instagram,
            <em className="block pb-[0.1em]">but for songs.</em>
          </motion.h1>
          
          <motion.p 
            className="text-lg sm:text-xl text-white/65 mb-10 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Make songs in a full studio, finish them with an AI co-producer that follows your lead, and share them with listeners who
            love new music.
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-3 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <a href="https://songram.app/login" className="btn-primary !px-7 !py-3 !text-[15px]">
              Start creating
            </a>
            <Link to="/studio" className="btn-secondary !px-7 !py-3 !text-[15px]">
              Explore the Studio
            </Link>
          </motion.div>
        </div>
      </section>

      {/* DAW Preview Section */}
      <section className="pt-24 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="eyebrow mb-4">Try the Studio</p>
              <h2 className="section-heading">
                Press play. <span className="text-gradient">It&apos;s all yours.</span>
              </h2>
              <p className="mt-4 text-white/60">
                A small taste of the real thing. Play the song, mute a part, move the faders, and drag a clip into the assistant.
              </p>
            </div>
            <div className="relative">
              <div className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 rounded-[3rem] bg-gradient-to-b from-primary-500/25 via-fuchsia-500/10 to-transparent blur-3xl" aria-hidden />
              <div className="relative rounded-[1.4rem] bg-gradient-to-b from-white/20 via-white/[0.06] to-white/[0.02] p-px shadow-[0_40px_120px_-30px_rgba(124,58,237,0.55)]">
                <DawPreview onRequestSignup={() => setShowSignupModal(true)} />
              </div>
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-2 text-xs text-white/55">
              {['Multitrack timeline', 'MIDI & piano roll', 'Beat Maker', 'Sampler', '10 effects', 'Mastering', 'AI co-producer'].map((chip) => (
                <li key={chip} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
                  {chip}
                </li>
              ))}
            </ul>
            <div className="mt-6 text-center">
              <Link to="/studio" className="text-sm font-medium text-primary-300 hover:text-primary-200">
                See everything the Studio can do →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Studio demo: a real session, recorded in the app */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8" aria-labelledby="studio-demo-title">
        <div className="mx-auto max-w-4xl">
          <motion.div className="mb-8 text-center" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="eyebrow mb-3">See it in action</p>
            <h2 id="studio-demo-title" className="display-title !text-3xl sm:!text-5xl">
              From an idea <em>to a mix</em> in a minute.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-400">
              A real session in the Songram Studio: ask the Conductor for a beat, then mix, master and refine it.
            </p>
          </motion.div>
          <motion.div
            className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_30px_80px_rgba(0,0,0,0.5)] sm:rounded-3xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <video
              className="block aspect-video w-full"
              poster={StudioDemoPoster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="A Songram Studio session: the Conductor makes a lo-fi beat, then the mix is mastered and refined"
            >
              <source src={StudioDemoWebm} type="video/webm" />
              <source src={StudioDemoVideo} type="video/mp4" />
            </video>
          </motion.div>
        </div>
      </section>

      {/* Human Element Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1 grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                {/* Waveform card — tall */}
                <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 flex flex-col aspect-[2/3] overflow-hidden">
                  <div className="flex-1 flex items-center gap-[2px]">
                    {[3,7,12,18,9,22,15,8,20,14,17,25,11,19,15,10,22,13,17,8].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-[2px]">
                        <div className="w-full rounded-full bg-primary-500/80" style={{height: `${h}px`}} />
                        <div className="w-full rounded-full bg-primary-500/30" style={{height: `${Math.round(h * 0.55)}px`}} />
                      </div>
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-500 uppercase tracking-wider mt-4">Your sound</span>
                  <h4 className="text-sm font-semibold text-white mt-1">Write the melody your way</h4>
                </div>
                {/* BPM card — square */}
                <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 flex flex-col aspect-square overflow-hidden">
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-white leading-none">128</div>
                      <div className="text-xs text-primary-400 tracking-widest uppercase mt-1.5">BPM</div>
                      <div className="mt-3 flex gap-1.5 justify-center">
                        {[1,1,1,0,1,1,0,1].map((on, i) => (
                          <div key={i} className={`w-1.5 h-1.5 rounded-full ${on ? 'bg-primary-500' : 'bg-zinc-700'}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] text-gray-500 uppercase tracking-wider">Your tempo</span>
                  <h4 className="text-sm font-semibold text-white mt-1">Set the pace</h4>
                </div>
              </div>
              <div className="space-y-3 sm:space-y-4 pt-8">
                {/* Key signature card — square */}
                <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-4 sm:p-5 flex flex-col min-h-[190px] sm:aspect-square sm:overflow-hidden">
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="text-3xl sm:text-4xl font-bold text-gradient leading-none mb-1">C♯</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-3 sm:mb-4">Minor</div>
                    <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-3">
                      {['C♯','D♯','E','F♯','G♯','A','B'].map((n, i) => (
                        <span key={i} className={`text-[10px] px-2 py-0.5 rounded-full border ${i === 0 ? 'border-primary-500/50 text-primary-400 bg-primary-500/10' : 'border-zinc-700 text-gray-500'}`}>
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-[11px] text-gray-500 uppercase tracking-wider">Your key</span>
                  <h4 className="text-sm font-semibold text-white mt-1">Compose without limits</h4>
                </div>
                {/* Spectrum analyzer card — tall */}
                <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 flex flex-col aspect-[2/3] overflow-hidden">
                  <div className="flex-1 flex items-end gap-[3px] pb-2">
                    {[45,78,62,90,55,85,70,48,82,66,75,52,60,88,70].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm"
                        style={{
                          height: `${h}%`,
                          background: i % 3 === 0
                            ? 'linear-gradient(to top, rgb(109,40,217), rgb(167,139,250))'
                            : i % 3 === 1
                            ? 'linear-gradient(to top, rgb(109,40,217), rgb(192,132,252))'
                            : 'linear-gradient(to top, rgb(88,28,220), rgb(139,92,246))'
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-500 uppercase tracking-wider">Your frequency</span>
                  <h4 className="text-sm font-semibold text-white mt-1">Sounds purely yours</h4>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="section-heading mb-6">
                  Music is human.
                  <span className="text-gradient block">AI just helps you express it.</span>
                </h2>
                <p className="text-lg text-gray-400 mb-8">
                  Every song on Songram starts with a human feeling. Our AI doesn't replace your creativity, it amplifies it. 
                  Describe your mood, your memory, your moment, and watch as AI helps bring your vision to life.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="section-heading mb-4">
              Everything you need to
              <span className="text-gradient block">make your next hit</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              From first idea to viral moment, Songram is your creative home. Connect Apple Music to share the songs, albums and playlists you love, too.
            </p>
          </motion.div>

          <audio
            ref={featureAudioRef}
            className="hidden"
            preload="metadata"
            onPlay={() => setFeatureAudioPlaying(true)}
            onPause={() => setFeatureAudioPlaying(false)}
            onEnded={() => {
              setPlayingSongIndex(null);
              setFeatureAudioPlaying(false);
            }}
          />

          {/* Photo-style tall cards - all info overlaid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {songCards.map((song, index) => (
              <motion.div
                key={song.title}
                role="button"
                tabIndex={0}
                aria-label={
                  playingSongIndex === index && featureAudioPlaying
                    ? `Pause ${song.title}`
                    : `Play ${song.title}`
                }
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                onClick={() => handleFeatureSongPlay(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleFeatureSongPlay(index);
                  }
                }}
              >
                {/* Tall Photo Card */}
                <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-zinc-800">
                  <img
                    src={song.cover}
                    alt={song.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  />
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                  {/* Playing waveform indicator */}
                  {playingSongIndex === index && featureAudioPlaying && (
                    <div className="absolute top-3 left-3 flex gap-[2px] items-end h-4">
                      {[3, 5, 4, 6, 3].map((h, b) => (
                        <div
                          key={b}
                          className="w-[3px] bg-primary-400 rounded-full animate-pulse"
                          style={{ height: `${h * 3}px`, animationDelay: `${b * 0.1}s` }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Centered play button */}
                  <div
                    className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                      playingSongIndex === index && featureAudioPlaying
                        ? 'opacity-100'
                        : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 ${
                      playingSongIndex === index && featureAudioPlaying
                        ? 'bg-primary-500 scale-100'
                        : 'bg-black/50 group-hover:bg-primary-500 group-hover:scale-110'
                    }`}>
                      {playingSongIndex === index && featureAudioPlaying ? (
                        <IoPause className="text-white" size={24} />
                      ) : (
                        <IoPlay className="text-white ml-1" size={24} />
                      )}
                    </div>
                  </div>

                  {/* All info overlaid at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    {/* Stats */}
                    <div className="flex items-center gap-3 text-white/70 text-xs mb-2">
                      <div className="flex items-center gap-1">
                        <IoPlay size={11} />
                        <span>{song.plays}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <IoHeart size={11} className="text-primary-400" />
                        <span>{song.likes}</span>
                      </div>
                    </div>
                    
                    {/* Song Title */}
                    <h3 className="font-semibold text-white text-sm leading-tight mb-2 drop-shadow-lg">
                      {song.title}
                    </h3>
                    
                    {/* Artist */}
                    <div className="flex items-center gap-2">
                      <img 
                        src={song.artistAvatar} 
                        alt={song.artist}
                        className="w-5 h-5 rounded-full object-cover ring-1 ring-white/20"
                      />
                      <span className="text-xs text-white/70">{song.artist}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Agentic AI Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header row */}
          <motion.div
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 pb-12 border-b border-zinc-800"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div>
              <p className="text-[11px] text-primary-400 uppercase tracking-widest font-mono mb-3">AI Engine</p>
              <h2 className="section-heading">
                Your AI co-producer
                <span className="text-gradient block">that actually thinks</span>
              </h2>
            </div>
            <p className="text-gray-500 max-w-sm text-sm lg:text-right leading-relaxed">
              Songram's agentic AI doesn't just generate sounds. It plans, decides, and iterates like a seasoned producer working side-by-side with you.
            </p>
          </motion.div>

          {/* Steps — pixel-gap grid creates thin dividers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.06]">
            {[
              {
                step: "01",
                title: "Plans Your Production",
                description: "Multi-step reasoning breaks your idea into beats, melody, arrangement, and mix decisions.",
              },
              {
                step: "02",
                title: "Decides Like a Producer",
                description: "Understands genre, mood, and context to autonomously pick the right sounds, tempo, key, and structure.",
              },
              {
                step: "03",
                title: "Refines With You",
                description: "Iterates on your feedback, adjusting and polishing layers until your track sounds exactly right.",
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                className="bg-[#161621] p-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-[10px] text-primary-500/50 font-mono tracking-widest mb-8">{card.step}</div>
                <h3 className="text-base font-semibold text-white mb-3">{card.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Demo Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-[#161621] border border-white/[0.06] rounded-2xl p-8 md:p-12"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-10">
              <h2 className="section-heading mb-3">
                Ideas in. Music out.
              </h2>
              <p className="text-gray-400 max-w-lg mx-auto">
                Describe what you want to hear, and watch AI bring your vision to life.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-5">
                <div className="bg-black/50 rounded-xl p-5 font-mono text-sm border border-white/10">
                  <div className="text-primary-400 mb-2 text-xs font-sans uppercase tracking-wider">Your prompt</div>
                  <div className="text-white">"Upbeat lo-fi hip hop with vinyl crackle and jazzy piano"</div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent"></div>
                  <span className="text-primary-400 text-xs uppercase tracking-wider">generating</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent"></div>
                </div>

                <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                      <IoPlay size={20} className="text-white ml-0.5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Lo-fi Sunset</h4>
                      <p className="text-sm text-gray-400">AI Generated • 2:34</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-5 text-sm text-gray-400">
                    <div className="flex items-center gap-1.5">
                      <IoHeart size={16} className="text-red-500" />
                      <span>2.4K</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <IoChatbubble size={16} />
                      <span>156</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-primary-500/20 to-primary-700/10 rounded-2xl p-8 flex items-center justify-center h-56">
                <div className="flex items-end gap-1 h-28">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-2 bg-primary-500 rounded-full animate-pulse"
                      style={{
                        height: `${Math.random() * 80 + 20}%`,
                        animationDelay: `${i * 0.05}s`,
                        animationDuration: '1s'
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Download */}
      <section id="download" className="scroll-mt-28 py-24 px-5 sm:px-8">
        <motion.div
          className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="eyebrow mb-4">Everywhere you make music</p>
            <h2 className="section-heading">Coming to your desktop and phone.</h2>
            <p className="mt-4 max-w-md text-white/60">
              The full studio runs in your browser today. Apps for macOS, Windows, iPhone, iPad and Android are on the way, bringing
              your feed, your songs and the Studio with you.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { icon: <IoLogoApple size={22} />, label: 'macOS', note: 'Coming soon' },
              { icon: <IoLogoWindows size={20} />, label: 'Windows', note: 'Coming soon' },
              { icon: <IoPhonePortrait size={20} />, label: 'iPhone & iPad', note: 'Coming soon' },
              { icon: <IoLogoAndroid size={20} />, label: 'Android', note: 'Coming soon' },
            ].map((item) => {
              const body = (
                <>
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.06] text-white/85">{item.icon}</span>
                  <span className="text-left">
                    <span className="block text-[11px] uppercase tracking-[0.16em] text-white/40">{item.note}</span>
                    <span className="block font-medium text-white">{item.label}</span>
                  </span>
                </>
              );
              return (
                <div key={item.label} className="surface flex items-center gap-4 p-4">
                  {body}
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      <ClosingCta title="Ready to make your next song?" text="Start in your browser in seconds. Your first credits are on us every day." />

      {/* Signup Modal */}
      <AnimatePresence>
        {showSignupModal && (
          <motion.div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setShowSignupModal(false); setShowThankYou(false); setEmailError(null); }}
          >
            <motion.div 
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 w-full max-w-md relative"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => { setShowSignupModal(false); setShowThankYou(false); setEmailError(null); }}
                className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <IoClose size={20} />
              </button>

              {showThankYou ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 bg-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-7 h-7 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">You are all set.</h3>
                  <p className="text-gray-400 text-sm">Songram is live. We will keep you posted on major updates.</p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-white mb-2">Get Songram Updates</h3>
                  <p className="text-gray-400 mb-6 text-sm">Get feature drops and release notes in your inbox.</p>
                  
                  <form 
                    action="https://app.us18.list-manage.com/subscribe/post?u=6672acc5c2e3d9aa757c7ab19&id=83ae707f97&f_id=004ea5e6f0"
                    method="post"
                    onSubmit={handleFormSubmit}
                    className="space-y-4"
                  >
                    <div>
                      <input
                        type="email"
                        name="EMAIL"
                        placeholder="Enter your email"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                        required
                      />
                      {emailError && <p className="text-red-500 text-sm mt-2">{emailError}</p>}
                    </div>
                    <div style={{ position: 'absolute', left: '-5000px' }} aria-hidden="true">
                      <input type="text" name="b_6672acc5c2e3d9aa757c7ab19_83ae707f97" tabIndex={-1} defaultValue="" />
                    </div>
                    <button type="submit" disabled={isSubmitting} className="w-full btn-primary-lg disabled:opacity-50">
                      {isSubmitting ? 'Submitting...' : 'Get Updates'}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Modal */}
      <AnimatePresence>
        {showVideoModal && (
          <motion.div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeVideoModal}
          >
            <motion.div
              className="relative max-w-lg w-full bg-black rounded-2xl overflow-hidden"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeVideoModal}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
              >
                <IoClose size={24} />
              </button>
              <video
                ref={modalVideoRef}
                src={videos[modalVideoIndex]?.src}
                className="w-full"
                controls
                autoPlay
                playsInline
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default WelcomePage;
