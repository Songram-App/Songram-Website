import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { IoClose } from 'react-icons/io5';
import validator from 'validator';
import SEO from '../components/SEO';
import Layout, { PageHero } from '../components/Layout';

const AboutPage: React.FC = () => {
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);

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

  return (
    <Layout>
      <SEO
        title="About Songram - AI Music Creation Platform"
        description="Create complete songs in minutes with AI. No music experience needed. Generate vocals, beats, and lyrics from a simple description. Try free today."
        keywords="AI music generator, create songs online, music creation app, AI song maker, beat maker, lyrics generator, music production"
        url="https://www.songram.app/about"
      />
      <PageHero width="max-w-5xl" eyebrow="About Songram" title={<>Ideas become songs.<br /><em>No experience needed.</em></>} intro="Songram is a music studio, community and AI co-producer in one place. We build tools so anyone can make real music, whether it is your first song or your hundredth.">
        <a href="https://songram.app/login" className="btn-primary !px-6 !py-3">Start creating</a>
      </PageHero>
      <div className="pb-24 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">

          {/* Our Story Section */}
          <motion.section className="mb-32" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <p className="text-gray-500 text-sm font-medium tracking-wider uppercase mb-6">Our Story</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] mb-8">
              <span className="text-primary-400">Created for</span><br />
              <span className="text-gray-500">everyone who<br />feels music</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
              Songram was built for people who hear melodies in their head but never had the tools to bring them to life. You don't need to be a musician. You just need ideas.
            </p>
          </motion.section>

          {/* What We Do Section */}
          <motion.section className="mb-32" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <p className="text-gray-500 text-sm font-medium tracking-wider uppercase mb-6">What We Do</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.15] mb-12">
              Everything you need<br />
              <span className="text-gray-500">to make music</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">Full Song Generation</h3>
                <p className="text-gray-500 leading-relaxed">Describe a vibe, get a complete track with vocals, instruments, and lyrics in under 3 minutes.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">Professional Studio</h3>
                <p className="text-gray-500 leading-relaxed">Full DAW with multi-track editing, mixing, and effects. Import your own audio or use AI clips.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">AI Conductor</h3>
                <p className="text-gray-500 leading-relaxed">Voice-controlled assistant that helps arrange, mix, and refine your music through conversation.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">Share & Discover</h3>
                <p className="text-gray-500 leading-relaxed">Post your songs, build a following, and discover music from creators around the world.</p>
              </div>
            </div>
          </motion.section>

          {/* CTA Section */}
          <motion.section className="mb-16" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] mb-8">
              <span className="text-primary-400">Ready to make</span><br />
              <span className="text-gray-500">your first song?</span>
            </h2>
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <Link to={'https://songram.app/login'} className="inline-block bg-white text-black font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors">
                Start Creating Free
              </Link>
              <Link to="/team" className="text-gray-400 hover:text-white transition-colors py-4">
                Meet the team →
              </Link>
            </div>
          </motion.section>
        </div>
      </div>

      {/* Signup Modal */}
      <AnimatePresence>
        {showSignupModal && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => { setShowSignupModal(false); setShowThankYou(false); setEmailError(null); }}>
            <motion.div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 w-full max-w-md relative"
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}>
              <button onClick={() => { setShowSignupModal(false); setShowThankYou(false); setEmailError(null); }}
                className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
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
                  
                  <form action="https://app.us18.list-manage.com/subscribe/post?u=6672acc5c2e3d9aa757c7ab19&id=83ae707f97&f_id=004ea5e6f0"
                    method="post" onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <input type="email" name="EMAIL" placeholder="Enter your email"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                        required />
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
    </Layout>
  );
};

export default AboutPage;
