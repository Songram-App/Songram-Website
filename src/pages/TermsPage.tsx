import React from 'react';
import { Link } from 'react-router-dom';
import LegalDoc, { Mail, Points, type LegalSection } from '../components/LegalDoc';

const UPDATED = 'December 24, 2026';
const link = 'text-primary-300 underline decoration-primary-400/30 underline-offset-4 hover:decoration-primary-300';

const sections: LegalSection[] = [
  {
    id: 'agreement',
    title: 'Agreeing to these terms',
    body: (
      <>
        <p>By using Songram, on the web or in the apps, you agree to these terms and to our <Link to="/privacy" className={link}>Privacy Policy</Link>. If you do not agree, please do not use Songram.</p>
        <p>Songram is a music studio and community: you can make music in the Studio with help from AI, work on projects with other people, publish songs to the feed, and listen, comment, message and tip.</p>
      </>
    ),
  },
  {
    id: 'account',
    title: 'Your account',
    body: (
      <>
        <p>You must be at least 13 to use Songram, and if you are under 18 you need a parent or guardian’s permission. Give accurate information, keep your sign-in secure, and tell us at <Mail /> straight away if someone else uses your account. You are responsible for what happens on your account.</p>
      </>
    ),
  },
  {
    id: 'ownership',
    title: 'Who owns your music',
    body: (
      <>
        <p><strong>You own the music and content you make on Songram, on every plan, Free included.</strong> That covers songs made with the help of Songram’s AI. You can use, release and sell them where you like, as long as they do not use anyone else’s work without permission.</p>
        <p>To run Songram, you give us a licence to store, process, copy and show your content, and, for songs you publish, to share and stream them to other people. This licence ends when you delete the content or your account, except for copies other people already have, such as changes in shared projects, and backups kept as the Privacy Policy describes.</p>
        <p>You also let us use content on Songram to train and improve our own AI and the platform. We do not sell your music or give it to anyone else to train their models, and training gives no one else rights to your songs.</p>
        <p>Only upload songs, recordings, samples or stems you own or have permission to use. The Songram software, design and brand belong to Songram; please do not copy, resell or reverse engineer them.</p>
      </>
    ),
  },
  {
    id: 'ai',
    title: 'Using the AI',
    body: (
      <>
        <p>Songram’s AI is there to help you make music, not to replace you. What it makes can vary in quality, and it may not be unique: someone else could get something similar. Listen to what it makes before you use or share it, and make sure your finished song respects other people’s rights.</p>
        <p>Do not use the AI to copy a real artist’s voice or recordings without their permission, or to make anything these terms do not allow.</p>
      </>
    ),
  },
  {
    id: 'collaboration',
    title: 'Working together',
    body: (
      <>
        <p>On Premium, the owner of a project can invite up to 4 people into it, 5 people in all. The people invited can join on any plan. Editors can change the project, and viewers can only see and hear it. The owner can change roles and remove people at any time.</p>
        <p>Unless you agree otherwise between yourselves, the owner of a project decides what happens to it, including publishing it. Each person keeps the rights to what they contributed, so agree on credits and splits with your collaborators before you release a song together. Songram is not part of those agreements.</p>
        <p>If the owner leaves Premium, live collaboration on their projects stops until they return; the project and everything in it stays.</p>
      </>
    ),
  },
  {
    id: 'plans',
    title: 'Plans and credits',
    body: (
      <>
        <Points
          items={[
            <><strong>Free</strong> ($0): 50 credits a day, ads, and mastering with the Balanced style.</>,
            <><strong>Basic</strong> ($10 a month): 4,000 credits a month, the Conductor, stem separation, every mastering style, and no ads.</>,
            <><strong>Premium</strong> ($20 a month): 10,000 credits a month, everything in Basic, 20% off every AI action, and live collaboration.</>,
          ]}
        />
        <p>Credits pay for AI actions. Plan credits reset every day on Free and on each renewal on Basic and Premium; <strong>unused plan credits do not carry over</strong>. Credits you buy as top-ups never expire and are used after your plan credits. Credits have no cash value, cannot be transferred or sold, and are not refunded when you cancel, unless the law requires it.</p>
        <p>Prices, credit amounts and the cost of AI actions are shown on the <Link to="/pricing" className={link}>Pricing</Link> page and in the app, and may change. If the price of your subscription changes, we will tell you before it applies, and you can cancel before you are charged the new price.</p>
      </>
    ),
  },
  {
    id: 'payments',
    title: 'Subscriptions, tips and refunds',
    body: (
      <>
        <p>Subscriptions renew automatically until you cancel. Cancel before your renewal date to avoid the next charge; you keep your plan until the end of the period you paid for. On the web, payments are handled by Stripe. In the apps, they go through the App Store or Google Play and follow their terms.</p>
        <p>Payments are not refundable except where the law requires, or where we decide case by case, for example for accidental or duplicate charges, or a subscription that was not used. App Store and Google Play purchases are refunded through Apple or Google.</p>
        <p>Tips go to the artist through Stripe, after Stripe’s fees. Artists need a Stripe payout account to receive tips and are responsible for any taxes on them.</p>
      </>
    ),
  },
  {
    id: 'conduct',
    title: 'Community rules',
    body: (
      <>
        <p>Songram has zero tolerance for objectionable content and abusive users. Do not:</p>
        <Points
          items={[
            'Upload or make content that infringes someone else’s rights',
            'Harass, bully, threaten or impersonate anyone, or post hate speech',
            'Post sexual content involving minors, sexually explicit content, graphic violence, or content promoting self-harm or illegal activity',
            'Spam, scrape, or use bots or automated tools without our permission',
            'Hack, overload, or reverse engineer Songram or its AI',
            'Get around plan limits or credits, or resell access to Songram',
          ]}
        />
        <p>You can report any song, comment, message or profile and block any user in the app. We review reports within 24 hours. When content breaks these rules we remove it, and we may suspend or ban the account that posted it without notice.</p>
        <p>If you believe something on Songram infringes your copyright, email <Mail /> with the work, where it appears on Songram, and your contact details.</p>
      </>
    ),
  },
  {
    id: 'stores',
    title: 'App Store and Google Play',
    body: (
      <>
        <p>If you got Songram from the Apple App Store, these terms are between you and Songram, not Apple. Apple is not responsible for the app, its content, maintenance, support or any claims about it. Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them against you. Your use of the app must also follow the Apple Media Services Terms and Conditions.</p>
        <p>If you got Songram from Google Play, your use of the app must also follow Google Play’s terms.</p>
        <p>If you connect Apple Music, playing Apple Music on Songram follows Apple’s terms, and full songs need your own Apple Music subscription.</p>
      </>
    ),
  },
  {
    id: 'liability',
    title: 'Disclaimers and liability',
    body: (
      <>
        <p>We work to keep Songram running well, but it is provided as it is and as available, and it may change, pause for maintenance, or lose a feature. We are not responsible for services run by other companies, such as Apple Music or payment providers.</p>
        <p>As far as the law allows, Songram is not liable for indirect or consequential losses, and our total liability to you is limited to the amount you paid us. Nothing in these terms limits rights you have that the law does not let us limit.</p>
      </>
    ),
  },
  {
    id: 'ending',
    title: 'Ending your use',
    body: (
      <>
        <p>You can stop using Songram and delete your account at any time: in the app under Settings, then Login, then Delete account, or by emailing <Mail />. We may suspend or close accounts that break these terms, and we may end the service with reasonable notice. If we permanently stop Songram, we may refund prepaid subscription time you have not used.</p>
      </>
    ),
  },
  {
    id: 'contact',
    title: 'Changes and contact',
    body: (
      <>
        <p>We may update these terms, and change the date at the top when we do. Using Songram after a change means you accept the new terms.</p>
        <p>Questions: <Mail /> · Songram, Vancouver, BC, Canada.</p>
      </>
    ),
  },
];

const TermsPage: React.FC = () => (
  <LegalDoc
    seo={{
      title: 'Terms of Service - Songram',
      description: 'The terms for using Songram: ownership, AI, collaboration, plans, credits and community rules.',
      keywords: 'songram terms, terms of service, music platform terms, user agreement',
      url: 'https://www.songram.app/terms',
    }}
    title={<>Terms of <em>Service</em></>}
    updated={UPDATED}
    intro="The terms for using Songram, in plain words."
    summary={[
      { title: 'You own your music', text: 'On every plan, including songs made with Songram’s AI.' },
      { title: 'Collaborate on Premium', text: 'Up to 5 people in a project; guests join on any plan.' },
      { title: 'Credits reset', text: 'Plan credits don’t carry over. Top-ups never expire.' },
      { title: 'Be kind', text: 'Zero tolerance for abuse. Report or block anyone in the app.' },
    ]}
    sections={sections}
  />
);

export default TermsPage;
