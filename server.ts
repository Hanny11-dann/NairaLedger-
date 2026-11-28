import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = 3000;
const subscribers: Array<{ email: string; subscribedAt: string }> = [];
const contactMessages: Array<{
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}> = [];

const ARTICLE_SLUGS = [
  'treasury-bills-vs-money-market-funds-nigeria-2026',
  'how-to-save-in-dollars-from-nigeria-legally',
  'remote-work-usd-payments-nigeria-tax-banking-guide',
  '50-30-20-budget-rule-nigeria-inflation-split',
  'nigerian-withholding-tax-investments-explained',
  'how-to-buy-fgn-savings-bonds-nigeria',
];

const CATEGORY_SLUGS = ['investing', 'savings', 'income', 'budgeting', 'taxes'];

async function startServer() {
  const app = express();
  app.use(express.json());

  // SEO: Dynamic robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl =
      process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
  });

  // Monetization: ads.txt
  app.get('/ads.txt', (_req, res) => {
    res
      .type('text/plain')
      .send(
        `# Replace pub-0000000000000000 with your approved AdSense Publisher ID\ngoogle.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n`
      );
  });

  // SEO: Dynamic XML Sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      process.env.APP_URL || `${req.protocol}://${req.get('host')}`;

    const staticUrls = [
      { loc: '/', priority: '1.0', changefreq: 'daily' },
      { loc: '/playbook', priority: '0.8', changefreq: 'weekly' },
      { loc: '/about', priority: '0.5', changefreq: 'monthly' },
      { loc: '/contact', priority: '0.5', changefreq: 'monthly' },
      { loc: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
      { loc: '/terms', priority: '0.3', changefreq: 'yearly' },
    ];

    const categoryUrls = CATEGORY_SLUGS.map((slug) => ({
      loc: `/category/${slug}`,
      priority: '0.8',
      changefreq: 'weekly',
    }));

    const articleUrls = ARTICLE_SLUGS.map((slug) => ({
      loc: `/article/${slug}`,
      priority: '0.9',
      changefreq: 'monthly',
    }));

    const allUrls = [...staticUrls, ...categoryUrls, ...articleUrls];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls
      .map(
        (u) =>
          `  <url>\n    <loc>${baseUrl}${u.loc}</loc>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join('\n')}\n</urlset>`;

    res.type('application/xml').send(xml);
  });

  // Newsletter capture endpoint
  app.post('/api/newsletter', (req, res) => {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Valid email is required.' });
    }
    if (!subscribers.some((s) => s.email.toLowerCase() === email.toLowerCase())) {
      subscribers.push({ email, subscribedAt: new Date().toISOString() });
    }
    return res.status(201).json({ ok: true, count: subscribers.length });
  });

  // Contact form endpoint
  app.post('/api/contact', (req, res) => {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const subject =
      typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
    const message =
      typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ error: 'Name, email, and message are required.' });
    }

    contactMessages.push({
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    });
    return res.status(201).json({ ok: true });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NairaLedger server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
