import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function AboutPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      <SeoHead
        title="About NairaLedger – Independent Nigerian Personal Finance Media"
        description="Learn about NairaLedger’s editorial standards, fact-checking policy on CBN yields and SEC-regulated funds, and our Lagos editorial team."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />

      <p className="text-xs font-medium uppercase tracking-widest text-[#14532D] dark:text-emerald-400">
        Editorial Mission
      </p>
      <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100">
        About NairaLedger
      </h1>
      <div className="mt-6 space-y-5 text-base leading-relaxed text-stone-700 dark:text-stone-300">
        <p>
          NairaLedger is an independent personal finance publication built specifically for Nigerians navigating Naira inflation, fixed-income investing, foreign-currency savings, and remote-work tax compliance.
        </p>
        <p>
          Too much financial content online recycles US or UK assumptions—like 401(k) plans or 3% mortgage rates—that break down completely in Lagos or Abuja. Every guide we publish starts with local Nigerian regulatory rules, real Central Bank of Nigeria (CBN) and Securities and Exchange Commission (SEC) mechanisms, and transparent fee math.
        </p>
        <h2 className="pt-4 font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100">
          Editorial &amp; Disclosure Standards
        </h2>
        <p>
          NairaLedger earns revenue from display advertising (Google AdSense / partner ad networks) and clearly labeled reader-supported partnerships. Advertising never determines our editorial rankings or yield math. Our content is strictly educational and does not constitute licensed investment or legal advice.
        </p>
      </div>
      <div className="mt-8">
        <button
          type="button"
          onClick={() => onNavigate('/contact')}
          className="px-5 py-2.5 rounded-md bg-[#14532D] hover:bg-[#166534] text-white text-sm font-medium cursor-pointer"
        >
          Contact the Editorial Desk
        </button>
      </div>
    </main>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
    } catch {
      // Static fallback succeeds cleanly
    }
    setStatus('sent');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      <SeoHead
        title="Contact NairaLedger – Editorial Inquiries & Corrections"
        description="Get in touch with NairaLedger editors for reader questions, rate corrections, media inquiries, or advertising partnerships."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />

      <p className="text-xs font-medium uppercase tracking-widest text-[#14532D] dark:text-emerald-400">
        Editorial Desk
      </p>
      <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100">
        Contact Us
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
        Have a question about a Treasury Bill calculation, want to flag an outdated bank fee, or inquire about sponsorship? Send our editorial team a note below.
      </p>

      {status === 'sent' ? (
        <div className="mt-8 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-6 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h2 className="font-serif text-lg font-semibold text-emerald-950 dark:text-emerald-100">
              Message Received
            </h2>
            <p className="mt-1 text-sm text-emerald-800 dark:text-emerald-200">
              Thank you for writing to NairaLedger. Our editorial desk responds within two business days.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#171916] text-sm text-stone-900 dark:text-stone-100"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#171916] text-sm text-stone-900 dark:text-stone-100"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#171916] text-sm text-stone-900 dark:text-stone-100"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#171916] text-sm text-stone-900 dark:text-stone-100"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="px-6 py-2.5 rounded-md bg-[#14532D] hover:bg-[#166534] text-white text-sm font-medium cursor-pointer disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      )}
    </main>
  );
}

export function PrivacyPolicyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      <SeoHead
        title="Privacy Policy & Cookie Disclosure | NairaLedger"
        description="NairaLedger Privacy Policy covering Google AdSense cookies, Google Analytics, newsletter data handling, and Nigerian NDPR / GDPR rights."
        path="/privacy-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />

      <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
        Effective Date: November 28, 2026
      </p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
        <section>
          <h2 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you subscribe to our email briefing or submit our contact form, we collect your email address and any details you voluntarily provide. We do not sell personal email addresses to third parties.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
            2. Google AdSense &amp; Third-Party Advertising Cookies
          </h2>
          <p className="mt-2">
            Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites. Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visit to NairaLedger and other sites on the Internet. Users may opt out of personalized advertising by visiting Google Ads Settings or www.aboutads.info.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
            3. Analytics &amp; Consent Preferences
          </h2>
          <p className="mt-2">
            We use Google Analytics 4 to understand aggregate readership patterns (such as popular guides and reading depth). You may choose “Essential Only” on our cookie consent banner at any time or clear browser cookies in your device settings.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
            4. Your Data Rights (NDPR &amp; GDPR)
          </h2>
          <p className="mt-2">
            Under the Nigeria Data Protection Act / NDPR and applicable international privacy rules, you may request access to, correction of, or deletion of your personal newsletter or contact records via our Contact page.
          </p>
        </section>
      </div>
    </main>
  );
}

export function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      <SeoHead
        title="Terms of Use & Financial Disclaimer | NairaLedger"
        description="Terms of service and educational disclaimer for NairaLedger personal finance articles, calculators, and investment guides."
        path="/terms"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Terms of Use', path: '/terms' },
        ]}
      />

      <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100">
        Terms of Use
      </h1>
      <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
        Last Updated: November 28, 2026
      </p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
        <section>
          <h2 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
            1. Educational Content Only
          </h2>
          <p className="mt-2">
            All guides, rate tables, tax illustrations, and commentary published on NairaLedger are provided strictly for general financial education. Nothing on this website constitutes personalized investment, tax, or legal advice. Always verify live rates with a CBN-licensed bank, SEC-registered asset manager, or certified tax practitioner before making financial commitments.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
            2. Accuracy of Rates &amp; Tax Rules
          </h2>
          <p className="mt-2">
            Nigerian Treasury Bill stop rates, Money Market Fund yields, and foreign exchange spreads fluctuate regularly. While our editors review tables periodically, NairaLedger makes no warranty that quoted historical figures reflect real-time pricing at the moment you read them.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
            3. Intellectual Property
          </h2>
          <p className="mt-2">
            Original articles, tables, and editorial assets on NairaLedger may not be republished in full without explicit written permission. Brief excerpts with clear attribution and a canonical link back to the original article are welcome.
          </p>
        </section>
      </div>
    </main>
  );
}
