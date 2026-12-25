
import { motion } from 'framer-motion';

import SEO from '../components/SEO';
import Layout, { PageHero } from '../components/Layout';

const PrivacyPage: React.FC = () => {

  return (
    <Layout>
      <SEO
        title="Privacy Policy - Songram"
        description="Read Songram's privacy policy. Learn how we collect, use, and protect your personal information and music data."
        keywords="songram privacy, music app privacy policy, data protection, user privacy"
        url="https://www.songram.app/privacy"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Privacy Policy",
          "description": "Songram's privacy policy explaining how we collect, use, and protect your personal data.",
          "url": "https://www.songram.app/privacy",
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
      <PageHero width="max-w-4xl" eyebrow="Legal" title={<>Privacy <em>Policy</em></>} intro="How we collect, use and protect your information. Last updated December 21, 2026." />
      <div className="pb-20 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">


          {/* Privacy Sections */}
          <div className="space-y-8">

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Information We Collect</h2>
              <div className="space-y-6 legal-text">
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">Personal Information</h3>
                  <p>When you create an account, we collect your name, email address, date of birth, and the profile information you add, such as a username, bio, and profile photo. If you sign in with Google or Apple, we receive your name and email address from them. With Sign in with Apple you may choose to share a private relay address instead of your real email.</p>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">Music and Creative Content</h3>
                  <p>We collect and process the music you create, upload, or interact with on our platform, including audio files, lyrics, metadata, and creative preferences.</p>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">Usage Data</h3>
                  <p>We collect information about how you use Songram, including features accessed, time spent, and interaction patterns to enhance your experience.</p>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">Device Information</h3>
                  <p>We may collect device information such as IP address, browser type, operating system, and device identifiers for security and optimization.</p>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">Messages and Calls</h3>
                  <p>We store the messages you send to other people on Songram so they can be delivered and shown in your conversations. Voice and video calls are carried live between participants and are not recorded.</p>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">Microphone, Camera, and Photos</h3>
                  <p>With your permission, the app uses your microphone to record audio and make calls, your camera to take photos and make video calls, and your photo library to choose a profile picture or cover art. We only receive the recordings and pictures you choose to save or share. You can turn these permissions off at any time in your device settings.</p>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">Notifications</h3>
                  <p>If you allow notifications, we store a push token for your device so we can tell you about messages, comments, and other activity. You can turn notifications off in the app or in your device settings.</p>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">Payments</h3>
                  <p>Payments and tips are processed by Stripe, and in-app purchases by Apple or Google. We never see or store your full card number. We keep a record of your purchases and subscription status.</p>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">Crash and Diagnostic Data</h3>
                  <p>When the app or website runs into an error, we receive a crash report with technical details about the error and your device so we can fix it.</p>
                </div>
              </div>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">How We Use Your Information</h2>
              <ul className="legal-list">
                <li><div className="legal-bullet"></div><span><strong className="text-white">Service Provision:</strong> To provide, maintain, and improve Songram's AI-powered music creation platform</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">AI Training:</strong> To train and improve our AI models for music generation, recommendations, and personalization</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Communication:</strong> To send you updates, notifications, and support communications</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Security:</strong> To protect against fraud, abuse, and security threats</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Analytics:</strong> To understand usage patterns and improve our services</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Legal Compliance:</strong> To comply with applicable laws and regulations</span></li>
              </ul>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Information Sharing</h2>
              <p className="legal-text mb-4">We do not sell your personal information. We may share your information in these circumstances:</p>
              <ul className="legal-list">
                <li><div className="legal-bullet"></div><span><strong className="text-white">With Your Consent:</strong> When you explicitly agree to share information</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Service Providers:</strong> With the third-party services listed below that help us operate our platform</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Legal Requirements:</strong> When required by law or to protect rights and safety</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Public Content:</strong> Music and content you choose to make public on the platform</span></li>
              </ul>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Service Providers</h2>
              <p className="legal-text mb-4">We use the following providers to run Songram. Each receives only the information it needs for its task:</p>
              <ul className="legal-list mb-4">
                <li><div className="legal-bullet"></div><span><strong className="text-white">Auth0 (Okta):</strong> account sign-in and security</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Google and Apple:</strong> optional sign-in with your Google or Apple account</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Microsoft Azure:</strong> hosting, file storage, databases, and AI processing</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Pusher:</strong> real-time delivery of messages and activity</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Apple Push Notification service:</strong> delivering notifications to your device</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Stripe:</strong> payments, subscriptions, and tips</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">SendGrid:</strong> account and service emails</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">PostHog:</strong> product analytics</span></li>
                <li><div className="legal-bullet"></div><span><strong className="text-white">Sentry:</strong> crash and error reports</span></li>
              </ul>
              <p className="legal-text">We require our providers to protect your information to the same standard we do and to use it only to provide their services to us. Some providers process data outside your country, including in the United States and Canada.</p>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Data Security</h2>
              <div className="legal-text space-y-4">
                <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
                <p>Your music files and personal data are encrypted in transit and at rest. We regularly review and update our security practices to ensure the highest level of protection.</p>
              </div>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Data Retention and Account Deletion</h2>
              <div className="legal-text space-y-4">
                <p>We keep your information for as long as your account is open. Messages and content you delete are removed from your account straight away.</p>
                <p>You can delete your account at any time. In the mobile app, go to Settings, then Login, then Delete account. On the web, contact us at <a href="mailto:team@songram.app" className="text-primary-400 hover:text-primary-300 transition-colors">team@songram.app</a>. Deleting your account cancels any active subscription and permanently deletes your profile, songs, projects, comments, messages, uploaded files, and sign-in.</p>
                <p>Copies may remain in encrypted backups and security logs for up to one year before they are deleted. They are not used for any other purpose in that time. We may keep limited records longer where the law requires it, such as payment records for tax purposes.</p>
              </div>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Children</h2>
              <p className="legal-text">Songram is not meant for children under 13, and we do not knowingly collect information from them. If you believe a child under 13 has given us information, contact us at <a href="mailto:team@songram.app" className="text-primary-400 hover:text-primary-300 transition-colors">team@songram.app</a> and we will delete it.</p>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Your Rights</h2>
              <p className="legal-text mb-4">Depending on your location, you may have the following rights:</p>
              <ul className="legal-list mb-4">
                <li><div className="legal-bullet"></div><span>Access and review your personal information</span></li>
                <li><div className="legal-bullet"></div><span>Correct inaccurate or incomplete information</span></li>
                <li><div className="legal-bullet"></div><span>Delete your personal information</span></li>
                <li><div className="legal-bullet"></div><span>Object to or restrict processing</span></li>
                <li><div className="legal-bullet"></div><span>Data portability</span></li>
                <li><div className="legal-bullet"></div><span>Withdraw consent</span></li>
                <li><div className="legal-bullet"></div><span>Delete your account from within the app</span></li>
              </ul>
              <p className="legal-text">
                To exercise these rights, contact us at{' '}
                <a href="mailto:team@songram.app" className="text-primary-400 hover:text-primary-300 transition-colors">
                  team@songram.app
                </a>
              </p>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">AI and Music Processing</h2>
              <p className="legal-text mb-4">Songram uses artificial intelligence to enhance your music creation experience:</p>
              <ul className="legal-list">
                <li><div className="legal-bullet"></div><span>Analyzing your music preferences to provide personalized recommendations</span></li>
                <li><div className="legal-bullet"></div><span>Processing audio data to generate AI-assisted compositions</span></li>
                <li><div className="legal-bullet"></div><span>Using anonymized and aggregated data to improve our AI models. We do not sell your music or use it to train models for other companies</span></li>
                <li><div className="legal-bullet"></div><span>Ensuring your original creations remain your intellectual property</span></li>
              </ul>
              <p className="legal-text mt-4">We are committed to responsible AI development and ensuring your creative rights are protected.</p>
            </motion.section>

            <motion.section className="legal-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="legal-heading">Contact Us</h2>
              <div className="legal-text space-y-3">
                <p>If you have any questions about this Privacy Policy, please reach out:</p>
                <p>
                  <span className="text-gray-500">Email, </span>
                  <a href="mailto:team@songram.app" className="text-primary-400 hover:text-primary-300 transition-colors">team@songram.app</a>
                </p>
                <p><span className="text-gray-500">Location, </span>Vancouver, BC, Canada</p>
                <p className="text-gray-600 text-sm pt-4">
                  We will update this Privacy Policy as needed to reflect changes in our practices or applicable laws. Please review this policy periodically.
                </p>
              </div>
            </motion.section>

          </div>
        </div>
      </div>

    </Layout>
  );
};

export default PrivacyPage;
