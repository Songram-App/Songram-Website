
import { motion } from 'framer-motion';

import SEO from '../components/SEO';
import Layout, { PageHero } from '../components/Layout';

const SupportPage: React.FC = () => {

  return (
    <Layout>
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
      <PageHero width="max-w-4xl" eyebrow="Support" title={<>How can we <em>help?</em></>} intro="How to reach us, and how to do the most common things." />
      <div className="pb-20 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">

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
      </div>

    </Layout>
  );
};

export default SupportPage;
