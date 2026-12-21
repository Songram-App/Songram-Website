import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { IoClose, IoMenu, IoLogoInstagram, IoLogoTiktok } from 'react-icons/io5';
import XLogo from '../components/XLogo';
import SEO from '../components/SEO';


const SupportPage: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/team', label: 'Team' },
    { path: '/pricing', label: 'Pricing' },
  ];

  return (
    <div className="min-h-screen text-white">
      <SEO
        title="Support - Songram"
        description="Get help with Songram: contact us, manage your account, delete your account, report content, and manage subscriptions."
        keywords="songram support, songram help, contact songram, delete songram account"
        url="https://www.songram.app/support"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Support",
          "description": "How to get help with Songram.",
          "url": "https://www.songram.app/support",
          "inLanguage": "en-US",
          "isPartOf": {
            "@type": "WebSite",
            "name": "Songram",
            "url": "https://www.songram.app"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Songram",
            "url": "https://www.songram.app"
          }
        }}
      />
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'navbar-blur' : 'bg-transparent'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              className="flex items-center space-x-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Link to="/" className="flex items-center space-x-2">
                <img src="/icon.png" alt="Songram" className="w-8 h-8 rounded-xl" />
                <span className="text-xl font-bold text-gradient glow-text font-satoshi">Songram</span>
              </Link>
            </motion.div>

            <div className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} className="text-sm text-gray-300 hover:text-white transition-colors">
                  {link.label}
                </Link>
              ))}
              <Link to={'https://songram.app/login'} className="btn-primary">Get Started</Link>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-xl bg-white/5 text-gray-300"
              >
                {isMobileMenuOpen ? <IoClose size={24} /> : <IoMenu size={24} />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="md:hidden bg-black/90 backdrop-blur-xl border-t border-white/10"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="px-4 py-6 space-y-4">
                {navLinks.map((link) => (
                  <Link key={link.path} to={link.path} onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-gray-300 hover:text-white">
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">

          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Support</h1>
            <p className="text-gray-400 max-w-2xl">
              Need help with Songram? Here's how to reach us and how to do the most common things.
            </p>
          </motion.div>

          <div className="space-y-8">

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Contact Us</h2>
              <p className="legal-text">Email us at <a href="mailto:team@songram.app" className="text-primary-400 hover:text-primary-300 transition-colors">team@songram.app</a> with your Songram username and what happened, and we will get back to you. In the app you can also go to Settings, then Help, to report a bug or request a feature.</p>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Signing In</h2>
              <ul className="legal-list">
                <li><div className="legal-bullet"></div><span>You can sign in with your email and password, with Google, or with Apple.</span></li>
                <li><div className="legal-bullet"></div><span>Forgot your password? On the sign-in screen, choose <strong className="text-white">Forgot password?</strong> and we will email you a link to reset it.</span></li>
                <li><div className="legal-bullet"></div><span>If you signed up with Google or Apple, sign in the same way each time so you reach the same account.</span></li>
              </ul>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Deleting Your Account</h2>
              <p className="legal-text">In the mobile app, go to <strong className="text-white">Settings</strong>, then <strong className="text-white">Login</strong>, then <strong className="text-white">Delete account</strong>. This cancels any subscription and permanently deletes your profile, songs, projects, comments, messages and files. It cannot be undone. On the web, email <a href="mailto:team@songram.app" className="text-primary-400 hover:text-primary-300 transition-colors">team@songram.app</a> from the address on your account and we will delete it for you.</p>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Reporting and Blocking</h2>
              <ul className="legal-list">
                <li><div className="legal-bullet"></div><span>To report a song, open it and tap <strong className="text-white">Report</strong>.</span></li>
                <li><div className="legal-bullet"></div><span>To report a comment, tap the flag next to it.</span></li>
                <li><div className="legal-bullet"></div><span>To report or block a person, open their profile and tap <strong className="text-white">⋯</strong>.</span></li>
                <li><div className="legal-bullet"></div><span>Blocked people can no longer message you or interact with your content. Manage them in Settings, under Blocked Users.</span></li>
                <li><div className="legal-bullet"></div><span>We review every report within 24 hours and remove content that breaks our <a href="/terms" className="text-primary-400 hover:text-primary-300 transition-colors">Terms of Service</a>.</span></li>
              </ul>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Subscriptions and Refunds</h2>
              <ul className="legal-list">
                <li><div className="legal-bullet"></div><span>Subscriptions bought on songram.app are managed and cancelled at songram.app, under your subscription settings.</span></li>
                <li><div className="legal-bullet"></div><span>Purchases made through the Apple App Store are managed in your iPhone Settings, under your name, then Subscriptions. Refunds for them are handled by Apple at reportaproblem.apple.com.</span></li>
                <li><div className="legal-bullet"></div><span>See the Refunds section of our <a href="/terms" className="text-primary-400 hover:text-primary-300 transition-colors">Terms of Service</a> for details.</span></li>
              </ul>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Notifications</h2>
              <p className="legal-text">To change which notifications you get, use the notification settings in the app. To turn them off completely on iPhone, open Settings, then Notifications, then Songram.</p>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">More Help</h2>
              <p className="legal-text">Many questions are answered in our <a href="/faq" className="text-primary-400 hover:text-primary-300 transition-colors">FAQ</a>. Read how we handle your data in our <a href="/privacy" className="text-primary-400 hover:text-primary-300 transition-colors">Privacy Policy</a>.</p>
            </motion.section>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <img src="/icon.png" alt="Songram" className="w-8 h-8 rounded-xl" />
                <span className="text-lg font-bold text-gradient font-satoshi">Songram</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md text-sm">
                The AI-powered music creation platform where creativity meets technology.
              </p>
              <div className="flex space-x-3">
                <a href="https://instagram.com/songramapp" target="_blank" rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white/5 text-gray-400 hover:text-pink-400 transition-all">
                  <IoLogoInstagram size={18} />
                </a>
                <a href="https://tiktok.com/@songramapp" target="_blank" rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all">
                  <IoLogoTiktok size={18} />
                </a>
                <a href="https://x.com/songramapp" target="_blank" rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all">
                  <XLogo size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Product</h4>
              <ul className="space-y-3">
                <li><Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm">Features</Link></li>
                <li><Link to="/pricing" className="text-gray-400 hover:text-white transition-colors text-sm">Pricing</Link></li>
                <li><Link to="/faq" className="text-gray-400 hover:text-white transition-colors text-sm">FAQ</Link></li>
                <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">About</Link></li>
                <li><Link to="/team" className="text-gray-400 hover:text-white transition-colors text-sm">Team</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Legal</h4>
              <ul className="space-y-3">
                <li><Link to="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</Link></li>
                <li><Link to="/support" className="text-primary-400 text-sm">Support</Link></li>
                <li><a href="mailto:team@songram.app" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Songram. All rights reserved.</p>
            <p className="text-gray-500 text-sm mt-4 md:mt-0">Made with passion for music creators</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SupportPage;
