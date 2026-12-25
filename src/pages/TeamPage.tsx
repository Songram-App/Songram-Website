import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { IoClose, IoLogoLinkedin, IoLogoGithub, IoLocation, IoMail } from 'react-icons/io5';
import validator from 'validator';
import SEO from '../components/SEO';
import Layout, { PageHero } from '../components/Layout';
import EdirinAvatar from '../assets/images/Edirin_avatar.jpg';
import SebastianAvatar from '../assets/images/sebastian_avatar.jpg';

const TeamPage: React.FC = () => {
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

  const teamMembers = [
    {
      name: "Edirin Okpikpi",
      role: "Co-Founder & CEO",
      location: "British Columbia, Canada",
      bio: "Engineering Tech leading Songram's strategic vision. 8+ years of experience in spatial data analysis, database management, and automation.",
      social: {
        linkedin: "https://www.linkedin.com/in/edirin-okpikpi-asct-558286140/",
        github: "https://github.com/Eddy3133",
        email: "edirinokpikpi@gmail.com"
      },
      avatar: EdirinAvatar
    },
    {
      name: "Sebastian Akpevwen Gbudje",
      role: "Co-Founder & CTO",
      location: "Alberta, Canada",
      bio: "Senior Software Engineer at Optro with a focus on Developer Experience (DX) and CI infrastructure. Leading Songram's technical architecture and platform development.",
      social: {
        linkedin: "https://www.linkedin.com/in/akpevwen-sebastian-gbudje",
        github: "https://github.com/gbudjeakp",
        email: "gbudjeakp@gmail.com"
      },
      avatar: SebastianAvatar
    }
  ];

  return (
    <Layout>
      <SEO
        title="Meet the Team - Songram"
        description="Meet the passionate team behind Songram. Our founders and team members are dedicated to building the future of music creation."
        keywords="songram team, music startup founders, music technology team, songram founders"
        url="https://www.songram.app/team"
      />
      <PageHero eyebrow="Team" title={<>The people behind <em>Songram.</em></>} intro="Musicians and engineers building the studio we always wanted." align="center" />
      <div className="pb-20 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">

          {/* Team Members */}
          <div className="grid sm:grid-cols-2 gap-5">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                className="bg-zinc-900/40 hover:bg-zinc-800/50 rounded-xl p-5 text-center transition-all duration-300 hover:scale-[1.02]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden mx-auto mb-3">
                  <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                </div>
                
                <h2 className="text-base font-semibold text-white mb-0.5">{member.name}</h2>
                <p className="text-primary-400 text-xs mb-1.5">{member.role}</p>
                <div className="flex items-center justify-center text-gray-500 text-[11px] mb-3">
                  <IoLocation size={12} className="mr-1" />
                  <span>{member.location}</span>
                </div>

                <p className="text-gray-500 text-xs mb-4 leading-relaxed">{member.bio}</p>

                {/* Social Links */}
                <div className="flex items-center justify-center gap-1.5">
                  {member.social.linkedin && (
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-blue-400 hover:bg-white/10 transition-all">
                      <IoLogoLinkedin size={16} />
                    </a>
                  )}
                  {member.social.github && (
                    <a href={member.social.github} target="_blank" rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-white hover:bg-white/10 transition-all">
                      <IoLogoGithub size={16} />
                    </a>
                  )}
                  <a href={`mailto:${member.social.email}`}
                    className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-primary-400 hover:bg-white/10 transition-all">
                    <IoMail size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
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

export default TeamPage;
