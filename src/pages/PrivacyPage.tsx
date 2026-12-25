import React from 'react';
import LegalDoc, { Mail, Points, type LegalSection } from '../components/LegalDoc';

const UPDATED = 'December 24, 2026';

const providers: Array<[string, string]> = [
  ['Auth0 (Okta)', 'sign-in and account security'],
  ['Google and Apple', 'optional sign-in with your Google or Apple account'],
  ['Microsoft Azure', 'hosting, file storage, databases, and AI processing (Azure OpenAI) for chat, lyrics and cover art'],
  ['Google Cloud', 'AI processing for some Conductor planning and recommendation features'],
  ['LiveKit', 'carrying voice and video calls between participants'],
  ['Pusher', 'real-time delivery of messages, activity and live collaboration'],
  ['Apple Push Notification service', 'delivering notifications to iPhone and iPad'],
  ['Stripe', 'web payments, subscriptions, tips and payouts'],
  ['Apple App Store and Google Play', 'in-app purchases and subscriptions in the mobile apps'],
  ['Apple Music (MusicKit)', 'playing and searching Apple Music, only if you connect it'],
  ['Google AdSense and Google Mobile Ads', 'ads shown on the Free plan'],
  ['SendGrid', 'account and service emails'],
  ['Mailchimp', 'product updates, only if you sign up for them on this website'],
  ['PostHog', 'product analytics'],
  ['Sentry', 'crash and error reports'],
];

const sections: LegalSection[] = [
  {
    id: 'collect',
    title: 'What we collect',
    body: (
      <>
        <div>
          <h3>Your account</h3>
          <p>Your name, email address, date of birth, and what you add to your profile, such as a username, bio and photo. If you sign in with Google or Apple we receive your name and email from them; with Sign in with Apple you can share a private relay address instead.</p>
        </div>
        <div>
          <h3>Your music and projects</h3>
          <p>The songs, projects, recordings, uploads, lyrics, cover art and settings you make or add, including what you type, say or upload to the AI features.</p>
        </div>
        <div>
          <h3>Messages and calls</h3>
          <p>We store the messages you send so they can be delivered and shown in your conversations. Voice and video calls are carried live between participants and are not recorded.</p>
        </div>
        <div>
          <h3>Microphone, camera and photos</h3>
          <p>With your permission, the apps use your microphone to record and to call, your camera for photos and video calls, and your photo library to pick a profile picture or cover art. We only receive the recordings and pictures you choose to save or share. You can turn these permissions off at any time in your device settings.</p>
        </div>
        <div>
          <h3>Purchases</h3>
          <p>Your plan, credit balance and a record of your purchases and tips. Card details are handled by Stripe, Apple or Google; we never see or store your full card number.</p>
        </div>
        <div>
          <h3>Usage, device and diagnostics</h3>
          <p>Which features you use and how, your device type, operating system, browser and IP address, and crash reports with technical details when something goes wrong. If you allow notifications, we store a push token for your device.</p>
        </div>
      </>
    ),
  },
  {
    id: 'use',
    title: 'How we use it',
    body: (
      <Points
        items={[
          <><strong>To run Songram:</strong> your account, the Studio, the feed, messages, calls, collaboration and payments.</>,
          <><strong>To improve our AI and the platform:</strong> see Your data and our AI, below.</>,
          <><strong>To recommend music and people</strong> you may like on the feed and in search.</>,
          <><strong>To talk to you:</strong> notifications, service emails and support. Product updates only if you ask for them.</>,
          <><strong>To keep Songram safe:</strong> preventing fraud, abuse and spam, and acting on reports.</>,
          <><strong>To follow the law</strong> and keep records it requires, such as tax records.</>,
        ]}
      />
    ),
  },
  {
    id: 'ai',
    title: 'Your data and our AI',
    body: (
      <>
        <p>Songram’s AI features send what you type, record or upload for them to AI models, which run on Songram’s own servers or with Microsoft Azure and Google Cloud. The apps ask before you use AI for the first time.</p>
        <p>We use the music, projects and AI requests on Songram to train and improve our own AI and the platform experience. We do this only to make Songram better. <strong>We do not sell your data or your music, and we do not hand it to anyone else to train their models.</strong> The providers that run AI features for us process your requests to return results and not for their own purposes.</p>
        <p>What you make stays yours. Training our AI does not give anyone else rights to your songs.</p>
      </>
    ),
  },
  {
    id: 'collaboration',
    title: 'Collaboration',
    body: (
      <>
        <p>On Premium you can invite up to 4 people into a project. Everyone in a project can see its tracks, recordings, lyrics and settings, and editors can change them. They also see your username and photo, when you are in the project, and a history of who changed what.</p>
        <p>The project’s owner can change roles or remove people at any time, and anyone can leave a project. Changes others made stay in the project after they leave. Only invite people you trust with your work.</p>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    body: (
      <>
        <p><strong>We do not sell your personal information.</strong> We share it only:</p>
        <Points
          items={[
            <><strong>In public:</strong> songs you publish, your profile, and your comments are visible to other people.</>,
            <><strong>With people you choose:</strong> the people you message, call or invite into a project.</>,
            <><strong>With our providers,</strong> listed below, to run Songram for us.</>,
            <><strong>When the law requires it,</strong> or to protect people’s rights and safety.</>,
            <><strong>In a business transfer,</strong> such as a merger or sale, under this policy.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'providers',
    title: 'Our providers',
    body: (
      <>
        <p>Each provider receives only what it needs for its task, and may use it only to provide its service to us. Some process data outside your country, including in the United States and Canada.</p>
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <tbody>
              {providers.map(([name, task]) => (
                <tr key={name} className="border-b border-white/5 last:border-0">
                  <td className="w-2/5 px-4 py-3 align-top font-medium text-white">{name}</td>
                  <td className="px-4 py-3 text-gray-400">{task}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: 'ads',
    title: 'Ads',
    body: (
      <p>The Free plan shows ads from Google, on the web through AdSense and in the apps through Google Mobile Ads. Google may use cookies or your device’s advertising identifier to show and measure ads. You can limit ad personalization in your Google ad settings and in your device settings. Basic and Premium have no ads.</p>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    body: <p>Your data is encrypted in transit and at rest, and access to it is limited to the people and systems that need it. No service can be perfectly secure, so please use a strong sign-in and tell us at <Mail /> if you think your account has been misused.</p>,
  },
  {
    id: 'retention',
    title: 'Keeping and deleting your data',
    body: (
      <>
        <p>We keep your information while your account is open. Messages and content you delete are removed from your account straight away.</p>
        <p>You can delete your account at any time: in the mobile app under Settings, then Login, then Delete account, or on the web by emailing <Mail />. Deleting your account cancels your subscription and permanently deletes your profile, songs, projects, comments, messages, uploads and sign-in. Changes you made to other people’s shared projects stay in their projects.</p>
        <p>Copies may remain in encrypted backups and security logs for up to one year before they are deleted, and are not used for anything else in that time. We keep some records longer where the law requires, such as payment records for tax.</p>
      </>
    ),
  },
  {
    id: 'rights',
    title: 'Your rights',
    body: (
      <>
        <p>Depending on where you live, you can ask to see, correct, export or delete your information, object to or limit how we use it, and withdraw your consent. To ask, email <Mail />.</p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: <p>Songram is not for children under 13, and we do not knowingly collect their information. If you believe a child under 13 has given us information, email <Mail /> and we will delete it.</p>,
  },
  {
    id: 'contact',
    title: 'Changes and contact',
    body: (
      <>
        <p>We update this policy when our practices or the law change, and change the date at the top.</p>
        <p>Questions: <Mail /> · Songram, Vancouver, BC, Canada.</p>
      </>
    ),
  },
];

const PrivacyPage: React.FC = () => (
  <LegalDoc
    seo={{
      title: 'Privacy Policy - Songram',
      description: 'How Songram collects, uses and protects your information and your music.',
      keywords: 'songram privacy, music app privacy policy, data protection, user privacy',
      url: 'https://www.songram.app/privacy',
    }}
    title={<>Privacy <em>Policy</em></>}
    updated={UPDATED}
    intro="How we collect, use and protect your information and your music."
    summary={[
      { title: 'We never sell your data', text: 'Not your personal information, and not your music.' },
      { title: 'Your music is yours', text: 'You own what you make on every plan, Free included.' },
      { title: 'AI that improves Songram', text: 'We train our own AI on Songram to improve the platform, and never hand your data to others for theirs.' },
      { title: 'Delete anytime', text: 'Delete your account in the app, or by email from the web.' },
    ]}
    sections={sections}
  />
);

export default PrivacyPage;
