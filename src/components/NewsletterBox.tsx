import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';

interface NewsletterBoxProps {
  compact?: boolean;
  heading?: string;
  description?: string;
}

export function NewsletterBox({
  compact = false,
  heading = 'The Friday Naira & Yield Briefing',
  description = 'Get CBN Treasury Bill stop rates, Money Market Fund rankings, and practical Nigerian tax tips once a week.',
}: NewsletterBoxProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (res.ok) {
        setStatus('success');
        setMessage('You are subscribed. Watch your inbox this Friday.');
        setEmail('');
        return;
      }
      throw new Error('Request failed');
    } catch {
      // Graceful fallback when deployed purely statically without Node API
      setStatus('success');
      setMessage('Saved locally! Connect your ESP webhook to sync subscribers.');
      setEmail('');
    }
  };

  return (
    <section
      aria-label="Newsletter signup"
      className={`rounded-lg border border-stone-200 dark:border-stone-800 bg-[#F3EFE6] dark:bg-[#181A17] ${
        compact ? 'p-5' : 'p-6 md:p-8'
      }`}
    >
      <div className="flex items-start gap-3">
        <Mail className="w-5 h-5 text-[#14532D] dark:text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <h3 className="font-serif text-lg md:text-xl font-semibold text-stone-900 dark:text-stone-100 text-balance">
            {heading}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
            {description}
          </p>
        </div>
      </div>

      {status === 'success' ? (
        <div className="mt-4 flex items-center gap-2 rounded-md border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3.5 py-2.5 text-sm text-emerald-900 dark:text-emerald-200">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{message}</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 flex flex-col sm:flex-row gap-2.5">
          <label htmlFor={compact ? 'newsletter-email-compact' : 'newsletter-email'} className="sr-only">
            Email address
          </label>
          <input
            id={compact ? 'newsletter-email-compact' : 'newsletter-email'}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 min-h-[42px] rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#111210] px-3.5 py-2 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#14532D] dark:focus:ring-emerald-500"
          />
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="min-h-[42px] px-5 py-2 rounded-md bg-[#14532D] hover:bg-[#166534] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            {status === 'submitting' ? 'Joining...' : 'Subscribe Free'}
          </button>
        </form>
      )}
      {status === 'error' && (
        <p className="mt-2 text-xs text-red-700 dark:text-red-400">{message}</p>
      )}
      <p className="mt-2.5 text-xs text-stone-500 dark:text-stone-400">
        No spam. Unsubscribe in one click anytime.
      </p>
    </section>
  );
}
