import React, { useState } from 'react';
import validator from 'validator';

const MAILCHIMP_ACTION =
  'https://songram.us14.list-manage.com/subscribe/post?u=d51c3c1c7b33f1ed46b5e853e&id=d392f30a24&f_id=0006a3e5f0';

/** Signs someone up for release notes. Mailchimp takes the post without telling us how it went, so any answer counts. */
const NewsletterForm: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!validator.isEmail(String(data.get('EMAIL') ?? ''))) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setState('sending');
    try {
      await fetch(form.action, { method: 'POST', body: data, mode: 'no-cors' });
    } finally {
      setState('done');
    }
  };

  if (state === 'done') {
    return <p className="text-sm text-white/70" role="status">You're on the list. We'll write when something new ships.</p>;
  }

  return (
    <form action={MAILCHIMP_ACTION} method="post" onSubmit={submit} noValidate>
      <div className={`flex gap-2 ${compact ? '' : 'flex-col sm:flex-row'}`}>
        <label className="sr-only" htmlFor={compact ? 'newsletter-email-footer' : 'newsletter-email'}>
          Email address
        </label>
        <input
          id={compact ? 'newsletter-email-footer' : 'newsletter-email'}
          type="email"
          name="EMAIL"
          placeholder="you@example.com"
          required
          aria-invalid={Boolean(error)}
          className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-primary-400"
        />
        <button type="submit" disabled={state === 'sending'} className="btn-primary shrink-0 disabled:opacity-60">
          {state === 'sending' ? 'Joining…' : 'Subscribe'}
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
    </form>
  );
};

export default NewsletterForm;
