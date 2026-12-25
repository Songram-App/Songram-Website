import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { IoClose, IoMusicalNotes, IoPeople, IoSparkles, IoCheckmark, IoText, IoCut, IoFlash, IoRocket } from 'react-icons/io5';
import validator from 'validator';
import SEO from '../components/SEO';
import Layout, { PageHero } from '../components/Layout';

const PricingPage: React.FC = () => {
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'basic' | 'premium'>('premium');
  // On phones the comparison shows one plan at a time.
  const [comparedPlan, setComparedPlan] = useState<'free' | 'basic' | 'premium'>('premium');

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

  const pricingPlans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      credits: '50 credits a day',
      description: 'The full Studio, mastering with the Balanced style, and daily credits to try the AI.',
      features: [
        { text: '50 credits every day', icon: <IoFlash size={16} /> },
        { text: 'The full Studio, MIDI, Beat Maker and Sampler', icon: <IoMusicalNotes size={16} /> },
        { text: 'AI instrumentals and the Lyrics Assistant', icon: <IoSparkles size={16} /> },
        { text: 'Mastering with the Balanced style', icon: <IoCheckmark size={16} /> },
        { text: 'Share to the feed, with ads', icon: <IoPeople size={16} /> },
      ],
      buttonText: 'Start free',
      popular: false,
    },
    {
      name: 'Basic',
      price: '$10',
      period: 'per month',
      credits: '4,000 credits a month',
      description: 'Everything in Free, plus the Conductor, stem separation, every mastering style and no ads.',
      features: [
        { text: '4,000 credits every month', icon: <IoFlash size={16} /> },
        { text: 'The Conductor, by text or voice', icon: <IoText size={16} /> },
        { text: 'AI stem separation', icon: <IoCut size={16} /> },
        { text: 'Every mastering style, strength and EQ', icon: <IoMusicalNotes size={16} /> },
        { text: 'No ads', icon: <IoCheckmark size={16} /> },
      ],
      buttonText: 'Subscribe to Basic',
      popular: false,
    },
    {
      name: 'Premium',
      price: '$20',
      period: 'per month',
      credits: '10,000 credits a month',
      description: 'Everything in Basic, with 10,000 credits, 20% off every AI action, and live collaboration.',
      features: [
        { text: '10,000 credits every month', icon: <IoRocket size={16} /> },
        { text: 'Everything in Basic', icon: <IoCheckmark size={16} /> },
        { text: '20% off every AI action', icon: <IoSparkles size={16} /> },
        { text: 'Make songs live with up to 4 others', icon: <IoPeople size={16} /> },
      ],
      buttonText: 'Subscribe to Premium',
      popular: true,
    }
  ];

  const comparisonFeatures = [
    {
      category: 'Credits',
      features: [
        { name: 'Credits', free: '50 a day', basic: '4,000 a month', premium: '10,000 a month' },
        { name: 'Price of AI actions', free: 'List', basic: 'List', premium: '20% off' },
        { name: 'Unused plan credits', free: 'Reset daily', basic: 'Reset monthly', premium: 'Reset monthly' },
        { name: 'Top-ups that never expire', free: true, basic: true, premium: true },
      ]
    },
    {
      category: 'Studio',
      features: [
        { name: 'Multitrack Studio, MIDI, Beat Maker, Sampler', free: true, basic: true, premium: true },
        { name: 'Mixing and effects', free: true, basic: true, premium: true },
        { name: 'Mastering', free: 'Balanced style', basic: 'Every style', premium: 'Every style' },
        { name: 'Join a project you are invited to', free: true, basic: true, premium: true },
        { name: 'Host live collaboration', free: false, basic: false, premium: 'Up to 5 people' },
      ]
    },
    {
      category: 'AI',
      features: [
        { name: 'AI instrumentals and Lyrics Assistant', free: true, basic: true, premium: true },
        { name: 'AI cover art', free: true, basic: true, premium: true },
        { name: 'The Conductor, by text or voice', free: false, basic: true, premium: true },
        { name: 'AI stem separation', free: false, basic: true, premium: true },
      ]
    },
    {
      category: 'Sharing',
      features: [
        { name: 'Publish to the feed', free: true, basic: true, premium: true },
        { name: 'Ad-free', free: false, basic: true, premium: true },
      ]
    },
  ];

  const creditCosts = [
    { action: 'AI cover art', cost: '300 credits' },
    { action: 'Lyrics Assistant', cost: '50 credits' },
    { action: 'AI instrumental', cost: '5 credits' },
    { action: 'Conductor message', cost: '5 credits' },
    { action: 'AI stem separation', cost: '500 credits' },
  ];

  return (
    <Layout>
      <SEO
        title="Songram Pricing - Free Plan + Pro Features | AI Music Creator"
        description="Start free with the full Studio and 50 credits a day. Basic adds the Conductor, stems, every mastering style and no ads; Premium adds 20% off every AI action and live collaboration."
        keywords="songram pricing, free AI music maker, music subscription, AI song generator cost, pro music tools"
        url="https://www.songram.app/pricing"
      />
      <PageHero eyebrow="Pricing" title={<>Simple plans, <em>made for making.</em></>} intro="Start free with credits every day, and upgrade for the Conductor, stems and every mastering style. Premium adds live collaboration." align="center" />
      <div className="pb-20 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {plan.popular && (
                  <div className="absolute -top-2.5 left-4 z-10">
                    <span className="px-2.5 py-0.5 bg-primary-500 text-white text-[10px] font-medium rounded-full">
                      Popular
                    </span>
                  </div>
                )}
                
                <div className={`p-5 h-full flex flex-col rounded-xl transition-all duration-300 hover:scale-[1.02] ${
                  plan.popular 
                    ? 'bg-zinc-800/80 ring-1 ring-primary-500/30' 
                    : 'bg-zinc-900/40 hover:bg-zinc-800/50'
                }`}>
                  <div className="text-center mb-4">
                    <h3 className="text-base font-semibold text-white mb-1.5">{plan.name}</h3>
                    <div className="flex items-baseline justify-center mb-0.5">
                      <span className="text-2xl font-bold text-gradient">{plan.price}</span>
                      {plan.period && (
                        <span className="text-gray-500 ml-1 text-xs">/{plan.period}</span>
                      )}
                    </div>
                    {(plan as any).credits && (
                      <p className="text-primary-400 text-xs font-medium mb-1">{(plan as any).credits}</p>
                    )}
                    <p className="text-gray-500 text-[11px] leading-relaxed">{plan.description}</p>
                  </div>

                  <div className="space-y-2.5 mb-5 flex-grow">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2.5">
                        <div className="flex-shrink-0 text-primary-400 opacity-70">
                          {feature.icon}
                        </div>
                        <span className="text-gray-400 text-xs">{feature.text}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to={'https://songram.app/login'}
                    className={`w-full py-2.5 rounded-lg font-medium text-sm transition-all block text-center ${
                      plan.popular ? 'btn-primary' : 'bg-white/5 text-white hover:bg-white/10'
                    }`}
                  >
                    {plan.buttonText}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Compare Plans Table */}
          <motion.div 
            className="mt-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-white mb-2">Compare Plans</h2>
              <p className="text-gray-500">Find the plan that works best for you</p>
            </div>

            <div className="sm:hidden">
              <div role="tablist" aria-label="Plan to compare" className="mb-6 grid grid-cols-3 rounded-full border border-white/10 bg-white/[0.03] p-1">
                {(['free', 'basic', 'premium'] as const).map((tier) => (
                  <button
                    key={tier}
                    role="tab"
                    aria-selected={comparedPlan === tier}
                    onClick={() => setComparedPlan(tier)}
                    className={`rounded-full py-2 text-sm font-medium capitalize transition-colors ${comparedPlan === tier ? 'bg-primary-500 text-white' : 'text-gray-400'}`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
              {comparisonFeatures.map((section) => (
                <div key={section.category} className="mb-6">
                  <p className="mb-2 text-xs uppercase tracking-wider text-gray-500">{section.category}</p>
                  <ul className="divide-y divide-white/5 rounded-2xl border border-white/10 bg-white/[0.02]">
                    {section.features.map((feature) => {
                      const value = feature[comparedPlan];
                      return (
                        <li key={feature.name} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                          <span className="text-gray-300">{feature.name}</span>
                          {typeof value === 'boolean' ? (
                            value ? <IoCheckmark className="shrink-0 text-primary-400" size={18} aria-label="Included" /> : <span className="text-zinc-600" aria-label="Not included">—</span>
                          ) : (
                            <span className="shrink-0 text-right font-medium text-white">{value}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
              <button onClick={() => { setSelectedPlan(comparedPlan); setShowSignupModal(true); }} className="w-full rounded-full py-3 text-sm font-semibold btn-primary">
                {comparedPlan === 'free' ? 'Sign up free' : `Subscribe to ${comparedPlan === 'basic' ? 'Basic' : 'Premium'}`}
              </button>
            </div>

            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-zinc-800">
                    <th className="text-left py-4 px-4 text-gray-500 font-normal text-sm w-1/3"></th>
                    <th className="py-4 px-4 text-center">
                      <span className="text-white font-medium">Free</span>
                    </th>
                    <th className="py-4 px-4 text-center">
                      <span className="text-white font-medium">Basic</span>
                    </th>
                    <th className="py-4 px-4 text-center">
                      <span className="text-gradient font-medium">Premium</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((section, sectionIndex) => (
                    <React.Fragment key={sectionIndex}>
                      <tr>
                        <td colSpan={4} className="pt-6 pb-2 px-4">
                          <span className="text-xs uppercase tracking-wider text-gray-500">{section.category}</span>
                        </td>
                      </tr>
                      {section.features.map((feature, featureIndex) => (
                        <tr key={featureIndex} className="border-b border-zinc-800/50">
                          <td className="py-3 px-4 text-gray-300 text-sm">{feature.name}</td>
                          <td className="py-3 px-4 text-center">
                            {typeof feature.free === 'boolean' ? (
                              feature.free ? (
                                <IoCheckmark className="inline text-primary-400" size={18} />
                              ) : (
                                <span className="text-zinc-600">—</span>
                              )
                            ) : (
                              <span className="text-gray-300 text-sm">{feature.free}</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-center">
                            {typeof feature.basic === 'boolean' ? (
                              feature.basic ? (
                                <IoCheckmark className="inline text-primary-400" size={18} />
                              ) : (
                                <span className="text-zinc-600">—</span>
                              )
                            ) : (
                              <span className="text-gray-300 text-sm">{feature.basic}</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-center">
                            {typeof feature.premium === 'boolean' ? (
                              feature.premium ? (
                                <IoCheckmark className="inline text-primary-400" size={18} />
                              ) : (
                                <span className="text-zinc-600">—</span>
                              )
                            ) : (
                              <span className="text-white text-sm font-medium">{feature.premium}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                  <tr>
                    <td className="py-6 px-4"></td>
                    <td className="py-6 px-4 text-center">
                      <button
                        onClick={() => { setSelectedPlan('free'); setShowSignupModal(true); }}
                        className="px-4 py-2 text-sm rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all"
                      >
                        Sign Up
                      </button>
                    </td>
                    <td className="py-6 px-4 text-center">
                      <button
                        onClick={() => { setSelectedPlan('basic'); setShowSignupModal(true); }}
                        className="px-4 py-2 text-sm rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all"
                      >
                        Subscribe to Basic
                      </button>
                    </td>
                    <td className="py-6 px-4 text-center">
                      <button
                        onClick={() => { setSelectedPlan('premium'); setShowSignupModal(true); }}
                        className="px-4 py-2 text-sm rounded-lg btn-primary"
                      >
                        Subscribe to Premium
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Credit Costs - Minimal */}
          <motion.div 
            className="mt-16 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-center text-gray-500 text-sm mb-6">Credit costs</p>
            
            <div className="space-y-3">
              {creditCosts.map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between py-2 border-b border-zinc-800/50 last:border-0"
                >
                  <span className="text-gray-300 text-sm">{item.action}</span>
                  <span className="text-white font-medium">{item.cost.replace(' credits', '')} <span className="text-gray-500 font-normal text-xs">credits</span></span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800/50 space-y-2 text-sm text-center">
              <p className="text-gray-400">
                <span className="text-white">$1 = 375 credits</span> · Top-ups never expire
              </p>
              <p className="text-gray-500">
                Free: 50 a day · Plan credits reset and never carry over · <span className="text-primary-400">Premium: 20% off every AI action</span>
              </p>
            </div>
          </motion.div>

          <motion.div className="mt-10 text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <p className="text-gray-500 text-sm">
              Questions? Contact us at{' '}
              <a href="mailto:team@songram.app" className="text-primary-400 hover:text-primary-300 transition-colors">
                team@songram.app
              </a>
            </p>
          </motion.div>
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
                  <p className="text-gray-400 text-sm">Songram is live. We'll keep you posted on product updates.</p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-white mb-2">
                    Join Songram {selectedPlan === 'premium' ? 'Premium' : selectedPlan === 'basic' ? 'Basic' : 'Free'}
                  </h3>
                  <p className="text-gray-400 mb-6 text-sm">Get product updates and onboarding tips in your inbox.</p>
                  
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6">
                    <div className="flex items-center gap-2 text-white">
                      {selectedPlan === 'premium' ? <IoSparkles size={16} className="text-primary-400" /> : 
                       selectedPlan === 'basic' ? <IoMusicalNotes size={16} /> : <IoFlash size={16} />}
                      <span className="font-medium text-sm">
                        {selectedPlan.charAt(0).toUpperCase() + selectedPlan.slice(1)} Plan
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {selectedPlan === 'premium' ? '$20/month • 10,000 credits' : 
                       selectedPlan === 'basic' ? '$10/month • 4,000 credits' : 'Free forever • 50 credits/day'}
                    </p>
                  </div>
                  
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

export default PricingPage;
