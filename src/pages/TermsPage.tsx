import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  IoClose, 
  IoMenu,
  IoLogoInstagram,
  IoLogoTiktok
} from 'react-icons/io5';
import XLogo from '../components/XLogo';
import SEO from '../components/SEO';


const TermsPage: React.FC = () => {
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
        title="Terms of Service - Songram"
        description="Read Songram's terms of service. Understand your rights and responsibilities when using our music creation platform."
        keywords="songram terms, music app terms of service, user agreement, platform rules"
        url="https://www.songram.app/terms"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Terms of Service",
          "description": "Songram's terms of service governing the use of our AI-powered music creation platform.",
          "url": "https://www.songram.app/terms",
          "inLanguage": "en-US",
          "isPartOf": {
            "@type": "WebSite",
            "name": "Songram",
            "url": "https://www.songram.app"
          },
          "dateModified": "2026-12-21",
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
          {/* Header */}
          <motion.div 
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Terms of Service</h1>
            <p className="text-gray-400 max-w-2xl">
              These terms govern your use of Songram's AI-powered music creation platform.
            </p>
            <p className="text-gray-600 text-sm mt-4">Last updated: December 21, 2026</p>
          </motion.div>

          {/* Terms Sections */}
          <div className="space-y-8">
            {/* Acceptance of Terms */}
            <motion.section
              className="legal-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="legal-heading">Acceptance of Terms</h2>
              
              <div className="legal-text space-y-4">
                <p>By accessing or using Songram, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, please do not use our service.</p>
                <p>These terms apply to all users of Songram, including musicians, creators, and any other individuals or entities accessing our platform.</p>
              </div>
            </motion.section>

            {/* Description of Service */}
            <motion.section
              className="legal-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="legal-heading">Description of Service</h2>
              
              <p className="legal-text mb-4">Songram is an AI-powered music creation platform that enables users to:</p>
              
              <ul className="legal-list mb-4">
                <li><div className="legal-bullet"></div><span>Create, edit, and produce original music using AI assistance</span></li>
                <li><div className="legal-bullet"></div><span>Share and collaborate on musical projects</span></li>
                <li><div className="legal-bullet"></div><span>Access AI-generated musical elements and compositions</span></li>
                <li><div className="legal-bullet"></div><span>Connect with other musicians and creators</span></li>
                <li><div className="legal-bullet"></div><span>Discover and interact with music content</span></li>
              </ul>
              
              <p className="legal-text">Our services are provided "as is" and we reserve the right to modify, suspend, or discontinue any part of our service at any time.</p>
            </motion.section>

            {/* User Accounts */}
            <motion.section
              className="legal-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="legal-heading">User Accounts and Responsibilities</h2>
              
              <div className="space-y-6 legal-text">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Account Creation</h3>
                  <p>You must provide accurate and complete information when creating your account. You are responsible for maintaining the security of your account credentials.</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Age Requirements</h3>
                  <p>You must be at least 13 years old to use Songram. Users under 18 require parental or guardian consent.</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Account Responsibilities</h3>
                  <ul className="legal-list">
                    <li><div className="legal-bullet"></div><span>Keep your login information secure</span></li>
                    <li><div className="legal-bullet"></div><span>Notify us immediately of any unauthorized use</span></li>
                    <li><div className="legal-bullet"></div><span>Use the service in compliance with all applicable laws</span></li>
                    <li><div className="legal-bullet"></div><span>Respect other users and their content</span></li>
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Intellectual Property */}
            <motion.section
              className="legal-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="legal-heading">Intellectual Property and Content Rights</h2>
                
                <div className="space-y-6 legal-text">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Your Content</h3>
                    <p>You retain ownership of the original music and content you create. By using Songram, you grant us a limited license to host, display, and process your content to provide our services.</p>
                    <p className="mt-4">You may not upload copyrighted songs, recordings, samples, stems, or other audio unless you own the rights or have explicit permission/license from the rights holder. You are responsible for ensuring any content you upload complies with applicable copyright laws.</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">AI-Generated Content</h3>
                    <p>Content generated using our AI tools may be subject to specific licensing terms. You have rights to use AI-assisted creations, but we retain rights to improve our AI models using anonymized data.</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Platform Content</h3>
                    <p>All platform features, software, and underlying technology remain the property of Songram. You may not copy, modify, or reverse engineer our services.</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Copyright Protection</h3>
                    <p>We respect intellectual property rights. If you believe your copyright has been infringed, please contact us at{' '}
                      <a href="mailto:team@songram.app" className="text-primary-400 hover:text-primary-300">team@songram.app</a>.
                    </p>
                  </div>
                </div>
            </motion.section>

            {/* Prohibited Uses */}
            <motion.section
              className="legal-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="legal-heading">Prohibited Uses</h2>
              
              <p className="legal-text mb-4">You agree not to use Songram for any of the following prohibited activities:</p>
              
              <ul className="legal-list mb-4">
                <li><div className="legal-bullet"></div><span>Upload or create content that infringes on others' intellectual property</span></li>
                <li><div className="legal-bullet"></div><span>Generate or share harmful, abusive, or illegal content</span></li>
                <li><div className="legal-bullet"></div><span>Attempt to reverse engineer or hack our AI systems</span></li>
                <li><div className="legal-bullet"></div><span>Use our service to spam or harass other users</span></li>
                <li><div className="legal-bullet"></div><span>Violate any applicable laws or regulations</span></li>
                <li><div className="legal-bullet"></div><span>Impersonate others or provide false information</span></li>
                <li><div className="legal-bullet"></div><span>Interfere with the normal operation of our platform</span></li>
                <li><div className="legal-bullet"></div><span>Use automated systems to access our service without permission</span></li>
              </ul>
              
              <p className="text-gray-400 text-sm">Violation of these terms may result in account suspension or termination.</p>
            </motion.section>

            {/* Community Standards */}
            <motion.section
              className="legal-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="legal-heading">Community Standards and Reporting</h2>

              <div className="legal-text space-y-4">
                <p>Songram has zero tolerance for objectionable content and abusive users. This includes harassment, bullying, hate speech, threats, sexual content involving minors, sexually explicit content, graphic violence, and content that promotes self-harm or illegal activity.</p>
                <p>You can report any song, comment, message, or profile, and block any user, from within the app. Blocked users cannot message you or interact with your content.</p>
                <p>We review reports within 24 hours. When content breaks these terms, we remove it and may suspend or permanently ban the user who posted it, without notice.</p>
              </div>
            </motion.section>

            {/* AI and Music Generation */}
            <motion.section
              className="legal-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="legal-heading">AI and Music Generation Terms</h2>
              
              <div className="space-y-6 legal-text">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">AI Assistance</h3>
                  <p>Our AI tools are designed to assist and enhance your creativity, not replace it. The quality and accuracy of AI-generated content may vary.</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Training Data</h3>
                  <p>Our AI models are trained on diverse musical datasets. We strive to ensure our training data respects copyright and licensing requirements.</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Content Responsibility</h3>
                  <p>You are responsible for reviewing AI-generated content before using or sharing it. Ensure all final creations comply with applicable laws and respect others' rights.</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Commercial Use</h3>
                  <p>Commercial use of AI-generated content may be subject to additional licensing terms. Please review our licensing guidelines for commercial applications.</p>
                </div>
              </div>
            </motion.section>

            {/* Disclaimers */}
            <motion.section
              className="legal-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="legal-heading">Disclaimers and Limitations</h2>
              
              <div className="space-y-6 legal-text">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Service Availability</h3>
                  <p>We strive to maintain high service availability but cannot guarantee uninterrupted access. We may perform maintenance or updates that temporarily affect service.</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Limitation of Liability</h3>
                  <p>Songram is not liable for any indirect, incidental, or consequential damages arising from your use of our service. Our total liability is limited to the amount you paid for our services.</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Third-Party Services</h3>
                  <p>Our platform may integrate with third-party services. We are not responsible for the performance, availability, or content of third-party services.</p>
                </div>
              </div>
            </motion.section>

            {/* App Store */}
            <motion.section
              className="legal-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="legal-heading">Apple App Store</h2>

              <div className="legal-text space-y-4">
                <p>If you downloaded Songram from the Apple App Store, these terms are between you and Songram, not Apple. Apple is not responsible for the app, its content, maintenance, support, or any claims relating to it, and Apple and its subsidiaries are third-party beneficiaries of these terms who may enforce them against you. Your use of the app must also follow the Apple Media Services Terms and Conditions.</p>
              </div>
            </motion.section>

            {/* Termination */}
            <motion.section
              className="legal-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="legal-heading">Termination</h2>
              
              <p className="legal-text mb-4">Either party may terminate these terms at any time:</p>
              
              <ul className="legal-list mb-4">
                <li><div className="legal-bullet"></div><span>You may delete your account at any time, in the mobile app under Settings, then Login, then Delete account, and stop using our service</span></li>
                <li><div className="legal-bullet"></div><span>We may suspend or terminate accounts that violate these terms</span></li>
                <li><div className="legal-bullet"></div><span>We may discontinue our service with reasonable notice</span></li>
              </ul>
              
              <p className="legal-text">Upon termination, your access to our service will cease, but these terms will continue to apply to any past use of our service.</p>
            </motion.section>

            {/* Refunds */}
            <motion.section
              className="legal-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="legal-heading">Refunds</h2>

              <div className="legal-text space-y-4">
                <p>
                  Payments made for subscriptions are non-refundable, except where required by law or otherwise determined by Songram. Canceling a subscription will stop future charges but will not refund any previous payments, and you will continue to have access to paid features until the end of your current billing period.
                </p>
                <p>
                  Refund requests may be reviewed on a case-by-case basis for accidental purchases, duplicate charges, unauthorized transactions, or if a subscription was purchased but not used. If Songram permanently stops providing the Service, prepaid fees may be refunded on a prorated basis for the unused portion of the subscription term.
                </p>
                <p>
                  To avoid being charged for the next billing cycle, you must cancel your subscription before renewal. Purchases made through the Apple App Store or Google Play are subject to their respective platform refund policies and must be handled directly through those platforms.
                </p>
              </div>
            </motion.section>

            {/* Contact */}
            <motion.section
              className="legal-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="legal-heading">Contact Information</h2>
              
              <div className="legal-text space-y-4">
                <p>If you have questions about these Terms of Service, please contact us:</p>
                
                <div className="bg-white/5 rounded-xl p-4 space-y-2">
                  <p><strong className="text-white">Legal:</strong>{' '}
                    <a href="mailto:team@songram.app" className="text-primary-400 hover:text-primary-300">team@songram.app</a>
                  </p>
                  <p><strong className="text-white">General:</strong>{' '}
                    <a href="mailto:team@songram.app" className="text-primary-400 hover:text-primary-300">team@songram.app</a>
                  </p>
                </div>
                
                <p className="text-gray-500 text-sm mt-6">
                  These terms may be updated periodically. Continued use of our service after changes constitutes acceptance of the updated terms.
                </p>
              </div>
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
                <li><Link to="/terms" className="text-primary-400 text-sm">Terms of Service</Link></li>
                <li><Link to="/support" className="text-gray-400 hover:text-white transition-colors text-sm">Support</Link></li>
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

export default TermsPage;
