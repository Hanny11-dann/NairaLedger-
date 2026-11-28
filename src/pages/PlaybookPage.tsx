import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { CATEGORIES } from '../data/categories';
import {
  ADSENSE_CHECKLIST,
  ROADMAP_90_DAYS,
  SEO_CONTENT_PLAN,
  TRAFFIC_CHANNELS,
  WEEKLY_SCHEDULE,
} from '../data/playbookData';
import { CategorySlug } from '../types';

type PlaybookTab = 'keywords' | 'schedule' | 'adsense' | 'growth';

const CHECKLIST_STORAGE_KEY = 'nairaledger_adsense_checklist';

const ADS_TXT_SNIPPET = `google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0`;

const GA4_SNIPPET = `<!-- Google tag (gtag.js) - Paste inside <head> of index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>`;

export function PlaybookPage() {
  const [activeTab, setActiveTab] = useState<PlaybookTab>('keywords');
  const [catFilter, setCatFilter] = useState<'all' | CategorySlug>('all');
  const [kwSearch, setKwSearch] = useState('');
  const [checkedIds, setCheckedIds] = useState<string[]>([
    'domain-age',
    'legal-pages',
    'cookie-consent',
    'no-empty-cats',
    'ads-txt',
    'cls-safe-slots',
    'cwv-speed',
  ]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        setCheckedIds(JSON.parse(saved));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const filteredKeywords = SEO_CONTENT_PLAN.filter((row) => {
    const matchesCat = catFilter === 'all' || row.category === catFilter;
    const q = kwSearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      row.title.toLowerCase().includes(q) ||
      row.keyword.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      <SeoHead
        title="SEO, AdSense & 90-Day Traffic Growth Playbook | NairaLedger"
        description="Complete 30-article Nigerian personal finance keyword plan, weekly publishing schedule, AdSense approval checklist, analytics setup, and 90-day roadmap."
        path="/playbook"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'SEO & Growth Playbook', path: '/playbook' },
        ]}
      />

      <header className="pb-6 border-b border-stone-200 dark:border-stone-800">
        <p className="text-xs font-medium uppercase tracking-widest text-[#14532D] dark:text-emerald-400">
          Publisher Operations &amp; Strategy
        </p>
        <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 text-balance">
          SEO Content Plan, AdSense Readiness &amp; 90-Day Launch Roadmap
        </h1>
        <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-stone-600 dark:text-stone-300">
          Everything needed to scale organic search traffic for Nigerian personal finance queries, pass Google AdSense / Ezoic / Mediavine review, and deploy on free hosting.
        </p>

        {/* Segmented Control Tabs */}
        <div className="mt-6 flex flex-wrap gap-1.5 p-1 bg-[#EFEAE0] dark:bg-[#191B18] rounded-lg w-fit border border-stone-200 dark:border-stone-800">
          {(
            [
              { id: 'keywords', label: '30 SEO Keywords' },
              { id: 'schedule', label: 'Schedule & 90-Day Plan' },
              { id: 'adsense', label: 'AdSense & ads.txt' },
              { id: 'growth', label: 'Traffic, GA4 & Deploy' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-[#262924] text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* TAB 1: 30 Low-Competition Article Titles */}
      {activeTab === 'keywords' && (
        <section className="mt-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setCatFilter('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                  catFilter === 'all'
                    ? 'bg-[#14532D] border-[#14532D] text-white'
                    : 'border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                All (30)
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setCatFilter(c.slug)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                    catFilter === c.slug
                      ? 'bg-[#14532D] border-[#14532D] text-white'
                      : 'border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  {c.shortName}
                </button>
              ))}
            </div>

            <input
              type="search"
              value={kwSearch}
              onChange={(e) => setKwSearch(e.target.value)}
              placeholder="Filter keywords..."
              aria-label="Filter keyword ideas"
              className="w-full md:w-64 h-9 px-3 rounded-md border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#171916] text-xs text-stone-900 dark:text-stone-100"
            />
          </div>

          <div className="overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-800">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200 dark:border-stone-800 bg-[#F3EFE6]/70 dark:bg-[#181A17]">
                  <th className="px-4 py-3 font-semibold text-stone-900 dark:text-stone-100 w-12">#</th>
                  <th className="px-4 py-3 font-semibold text-stone-900 dark:text-stone-100">Article Title</th>
                  <th className="px-4 py-3 font-semibold text-stone-900 dark:text-stone-100">Target Low-Comp Keyword</th>
                  <th className="px-4 py-3 font-semibold text-stone-900 dark:text-stone-100">Intent</th>
                  <th className="px-4 py-3 font-semibold text-stone-900 dark:text-stone-100">Difficulty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-[#171916]">
                {filteredKeywords.map((row) => (
                  <tr key={row.id} className="hover:bg-stone-50 dark:hover:bg-[#1D201C]">
                    <td className="px-4 py-3 font-mono text-xs text-stone-500 tabular-nums">
                      {String(row.id).padStart(2, '0')}
                    </td>
                    <td className="px-4 py-3 font-medium text-stone-900 dark:text-stone-100">
                      {row.title}
                      <span className="block text-xs font-normal text-stone-500 dark:text-stone-400 mt-0.5">
                        Format: {row.format}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-[#14532D] dark:text-emerald-400">
                      {row.keyword}
                    </td>
                    <td className="px-4 py-3 text-xs text-stone-600 dark:text-stone-300 whitespace-nowrap">
                      {row.intent}
                    </td>
                    <td className="px-4 py-3 text-xs font-medium text-stone-700 dark:text-stone-200 whitespace-nowrap">
                      {row.difficulty}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 2: Weekly Schedule & 90-Day Roadmap */}
      {activeTab === 'schedule' && (
        <section className="mt-8 space-y-10">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100">
              Recommended Weekly Publishing Cadence
            </h2>
            <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">
              Consistent 2 long-form articles per week paired with multi-channel distribution builds compounding search authority without burnout.
            </p>
            <div className="mt-4 overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-800">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 bg-[#F3EFE6]/70 dark:bg-[#181A17]">
                    <th className="px-4 py-3 font-semibold text-stone-900 dark:text-stone-100">Day</th>
                    <th className="px-4 py-3 font-semibold text-stone-900 dark:text-stone-100">Editorial Action</th>
                    <th className="px-4 py-3 font-semibold text-stone-900 dark:text-stone-100">Channel</th>
                    <th className="px-4 py-3 font-semibold text-stone-900 dark:text-stone-100">Strategic Goal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800 bg-white dark:bg-[#171916]">
                  {WEEKLY_SCHEDULE.map((item) => (
                    <tr key={item.day}>
                      <td className="px-4 py-3 font-semibold text-[#14532D] dark:text-emerald-400 whitespace-nowrap">
                        {item.day}
                      </td>
                      <td className="px-4 py-3 text-stone-900 dark:text-stone-100 font-medium">
                        {item.task}
                      </td>
                      <td className="px-4 py-3 text-xs text-stone-600 dark:text-stone-300 whitespace-nowrap">
                        {item.channel}
                      </td>
                      <td className="px-4 py-3 text-xs text-stone-600 dark:text-stone-300">
                        {item.goal}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100">
              90-Day Launch &amp; Monetization Roadmap
            </h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
              {ROADMAP_90_DAYS.map((phase) => (
                <div
                  key={phase.phase}
                  className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916] p-6"
                >
                  <p className="font-mono text-xs uppercase tracking-wider text-[#14532D] dark:text-emerald-400">
                    {phase.days}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
                    {phase.phase}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                    {phase.focus}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-stone-700 dark:text-stone-300 list-disc pl-4">
                    {phase.milestones.map((m, idx) => (
                      <li key={idx}>{m}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: AdSense Checklist & ads.txt */}
      {activeTab === 'adsense' && (
        <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100">
                Google AdSense Approval Checklist
              </h2>
              <span className="font-mono text-xs text-stone-600 dark:text-stone-300 tabular-nums">
                {checkedIds.length} / {ADSENSE_CHECKLIST.length} Complete
              </span>
            </div>

            <div className="divide-y divide-stone-200 dark:divide-stone-800 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916]">
              {ADSENSE_CHECKLIST.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className="flex items-start gap-3.5 p-4 cursor-pointer hover:bg-stone-50 dark:hover:bg-[#1C1E1B]"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCheck(item.id)}
                      className="mt-1 h-4 w-4 accent-[#14532D] rounded cursor-pointer"
                    />
                    <div>
                      <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                        <span>{item.group}</span>
                      </div>
                      <p
                        className={`mt-0.5 text-sm font-medium ${
                          checked
                            ? 'line-through text-stone-500 dark:text-stone-400'
                            : 'text-stone-900 dark:text-stone-100'
                        }`}
                      >
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                        {item.detail}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916] p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
                  Live /ads.txt Configuration
                </h3>
                <button
                  type="button"
                  onClick={() => handleCopy('adstxt', ADS_TXT_SNIPPET)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                >
                  {copiedId === 'adstxt' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedId === 'adstxt' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                Served automatically at <code className="font-mono">/ads.txt</code>. Replace <code className="font-mono">pub-0000000000000000</code> with your Google Publisher ID.
              </p>
              <pre className="mt-3 p-3 rounded bg-stone-100 dark:bg-[#111210] font-mono text-xs overflow-x-auto text-stone-800 dark:text-stone-200">
                {ADS_TXT_SNIPPET}
              </pre>
            </div>

            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916] p-5">
              <h3 className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
                Reserved CLS-Safe Ad Slots
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                <li><strong>Header Leaderboard:</strong> Fixed <code className="font-mono">min-h-[90px]</code> container prevents content jump on load.</li>
                <li><strong>In-Article Unit:</strong> Injected after Section 2 (<code className="font-mono">min-h-[250px]</code>) for peak viewability without breaking reading flow.</li>
                <li><strong>Sidebar Sticky:</strong> <code className="font-mono">300×600</code> / <code className="font-mono">300×250</code> slot stays visible beside long-form articles.</li>
                <li><strong>Sticky Footer Anchor:</strong> Compact <code className="font-mono">52px</code> dismissible bar stays strictly below 15% mobile viewport height.</li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: Traffic Growth, Analytics & Deployment */}
      {activeTab === 'growth' && (
        <section className="mt-8 space-y-10">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100">
              Multi-Channel Traffic Growth Strategy
            </h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {TRAFFIC_CHANNELS.map((ch) => (
                <div
                  key={ch.channel}
                  className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916] p-5"
                >
                  <h3 className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
                    {ch.channel}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[#14532D] dark:text-emerald-400">
                    {ch.cadence}
                  </p>
                  <p className="mt-2 text-xs font-medium text-stone-800 dark:text-stone-200">
                    Hook: {ch.hook}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-300 list-disc pl-4">
                    {ch.tactics.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916] p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
                  Google Analytics 4 &amp; Search Console
                </h3>
                <button
                  type="button"
                  onClick={() => handleCopy('ga4', GA4_SNIPPET)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                >
                  {copiedId === 'ga4' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedId === 'ga4' ? 'Copied' : 'Copy Tag'}
                </button>
              </div>
              <pre className="mt-3 p-3 rounded bg-stone-100 dark:bg-[#111210] font-mono text-xs overflow-x-auto text-stone-800 dark:text-stone-200">
                {GA4_SNIPPET}
              </pre>
              <ol className="mt-4 space-y-2 text-xs leading-relaxed text-stone-600 dark:text-stone-300 list-decimal pl-4">
                <li>Verify domain ownership in Google Search Console via DNS TXT record.</li>
                <li>Submit <code className="font-mono">https://yourdomain.com/sitemap.xml</code> under Sitemaps.</li>
                <li>Link GA4 property to Search Console to inspect organic queries alongside ad RPM.</li>
              </ol>
            </div>

            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171916] p-6">
              <h3 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
                Free Hosting Deployment (Vercel / Netlify)
              </h3>
              <ol className="mt-4 space-y-3 text-xs leading-relaxed text-stone-600 dark:text-stone-300 list-decimal pl-4">
                <li>Push this repository to GitHub (includes <code className="font-mono">vercel.json</code>, <code className="font-mono">netlify.toml</code>, and <code className="font-mono">public/robots.txt</code>, <code className="font-mono">sitemap.xml</code>, <code className="font-mono">ads.txt</code>).</li>
                <li>Import the repo in <strong>Vercel</strong> or <strong>Netlify</strong> with build command <code className="font-mono">npm run build</code> and output directory <code className="font-mono">dist</code>.</li>
                <li>Attach your custom domain in Project Settings → Domains (automatic free HTTPS SSL).</li>
                <li>Update <code className="font-mono">public/sitemap.xml</code> and <code className="font-mono">public/robots.txt</code> URLs to your live custom domain, then submit to Google Search Console.</li>
              </ol>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
