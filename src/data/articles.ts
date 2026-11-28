import { Article } from '../types';

const PRIMARY_AUTHOR = {
  name: 'Adaora Okafor',
  role: 'Senior Personal Finance Editor',
  bio: 'Adaora covers fixed-income markets, FX fee structures, and practical wealth systems for Nigerian salaried professionals and remote earners.',
  avatar: '/src/assets/images/author_portrait_editor_1795909312895.jpg',
};

export const ARTICLES: Article[] = [
  {
    slug: 'treasury-bills-vs-money-market-funds-nigeria-2026',
    title:
      'Nigerian Treasury Bills vs. Money Market Funds: Where to Park ₦500,000 for Maximum Safe Yield in 2026',
    seoTitle:
      'Nigerian Treasury Bills vs. Money Market Funds (2026 Yield & Tax Guide)',
    seoDescription:
      'Compare Nigerian Treasury Bills and SEC-regulated Money Market Funds: real net yields, 10% withholding tax rules, liquidity, and step-by-step buying steps.',
    excerpt:
      'Both Treasury Bills and Money Market Funds protect capital better than standard savings accounts—but their liquidity rules, upfront discount math, and tax treatment behave very differently once you invest ₦500,000 or more.',
    category: 'investing',
    categoryName: 'Investing & T-Bills',
    author: PRIMARY_AUTHOR,
    publishedAt: '2026-11-18',
    updatedAt: '2026-11-26',
    readTime: '9 min read',
    wordCount: 1420,
    featured: true,
    isFlagshipDeepDive: true,
    image: '/src/assets/images/article_tbills_investing_1795909311540.jpg',
    imageAlt:
      'Stack of Nigerian Naira banknotes beside a brass fountain pen and bond yield sheet on a limestone desk',
    figureCaption:
      'Fig. 1 — Comparing CBN primary market auction yields against SEC-regulated collective investment yields.',
    sections: [
      {
        id: 'why-the-choice-matters',
        heading: 'Why Standard Bank Savings Accounts Quietly Lose You Money',
        paragraphs: [
          'Leaving ₦500,000 in a conventional Nigerian commercial bank savings account is one of the fastest ways to erode hard-earned purchasing power. Even when banks advertise statutory minimum interest rates tied to a fraction of the Monetary Policy Rate, account maintenance quirks, stamp duties, and persistent inflation mean your real return remains sharply negative.',
          'When Nigerians look for safe, low-volatility Naira alternatives, two regulated instruments dominate the conversation: Nigerian Treasury Bills (NTBs) issued by the Central Bank of Nigeria on behalf of the Federal Government, and Securities and Exchange Commission (SEC) licensed Money Market Funds (MMFs) managed by asset managers such as Stanbic IBTC Asset Management, ARM, CardinalStone, and FBNQuest.',
          'On the surface, both invest in sovereign and short-term high-grade debt. In practice, however, minimum ticket sizes, effective annualised yields, compounding behaviour, and emergency liquidity determine which vehicle belongs in your portfolio—or how you should split your capital between both.',
        ],
      },
      {
        id: 'how-treasury-bills-work',
        heading: 'How Nigerian Treasury Bills Work (And Why Discount Math Matters)',
        paragraphs: [
          'Nigerian Treasury Bills are short-term sovereign debt obligations backed by the full faith and credit of the Federal Government of Nigeria. They are issued at CBN primary market auctions—typically every two weeks—across three standard tenors: 91 days, 182 days, and 364 days.',
          'Unlike a fixed deposit that pays interest at maturity, Treasury Bills are sold at a discount to their face value. If you bid for ₦500,000 worth of 364-day bills at an 18% stop rate, you do not pay ₦500,000 upfront. Instead, your bank debits roughly ₦410,000 on settlement day and returns the full ₦500,000 face value when the bill matures a year later.',
        ],
        subheading: 'The True Effective Yield Advantage',
        subheadingParagraphs: [
          'Because your interest (₦90,000 in the example above) is paid upfront in the form of a lower purchase price, your actual cash outlay is smaller. Dividing ₦90,000 earned by ₦410,000 actually invested produces an effective annual yield near 21.95%—significantly higher than the headline 18% discount rate.',
          'Moreover, you can immediately reinvest that unspent ₦90,000 difference into a Money Market Fund on Day 1 rather than letting it sit idle. That combination—buying T-Bills at primary auction and sweeping the upfront discount into an MMF—is how disciplined Nigerian fixed-income investors squeeze out extra basis points without taking equity risk.',
        ],
        pullQuote:
          'Treasury Bills pay your return upfront via a discounted purchase price; Money Market Funds reward patience through daily accruing and quarterly compounding.',
      },
      {
        id: 'how-money-market-funds-work',
        heading: 'How SEC-Regulated Money Market Funds Work',
        paragraphs: [
          'A Money Market Fund pools cash from thousands of retail and institutional investors and spreads it across Treasury Bills, commercial papers from blue-chip Nigerian corporates, bankers’ acceptances, and short-term fixed deposits with tier-one banks.',
          'Because the fund manager buys institutional-sized blocks of ₦100 million or more at wholesale rates, small retail investors can access institutional yields starting with as little as ₦5,000 to ₦10,000. Interest accrues daily and is typically distributed quarterly, with an option to automatically reinvest dividends for compounding.',
        ],
        bullets: [
          'Entry threshold: Most Nigerian MMFs allow initial investments between ₦5,000 and ₦10,000, compared to ₦100,000–₦500,000 minimums at many bank primary-auction desks.',
          'Liquidity window: Redemptions typically settle into your linked bank account within 24 to 48 business hours, with zero penalty after an initial 30-day holding period.',
          'Management fee: Expect an annual expense ratio between 1.0% and 1.5%, deducted daily before the published net yield is quoted.',
        ],
      },
      {
        id: 'side-by-side-comparison',
        heading: '₦500,000 Side-by-Side Comparison: T-Bills vs. Money Market Funds',
        paragraphs: [
          'To make the trade-offs concrete, the table below compares deploying ₦500,000 into a 364-day CBN Primary Market Treasury Bill versus a top-tier SEC-regulated Nigerian Money Market Fund.',
        ],
        table: {
          caption: 'Comparison of ₦500,000 Allocation Across T-Bills and Money Market Funds',
          headers: ['Feature', '364-Day Nigerian Treasury Bill', 'SEC-Regulated Money Market Fund'],
          rows: [
            ['Typical Minimum Entry', '₦100,000 – ₦500,000 (bank dependent)', '₦5,000 – ₦10,000'],
            ['Credit Risk Profile', 'Sovereign FGN backing (lowest Naira risk)', 'Blended T-Bills, Bank Deposits & Commercial Papers'],
            ['Yield Mechanics', 'Upfront discount; higher effective yield', 'Daily accrual; quarterly auto-compounding'],
            ['Early Exit Liquidity', 'Secondary market sale (price may fluctuate)', '24–48 hr redemption after 30-day lock-in'],
            ['Withholding Tax', 'Exempt on FGN Treasury Bills', 'Exempt for individual MMF unit holders (verify fund rules)'],
            ['Best Portfolio Role', 'Locked capital you will not touch for 6–12 months', 'Emergency fund and rolling monthly savings'],
          ],
        },
      },
      {
        id: 'step-by-step-buying-guide',
        heading: 'How to Invest Safely Without Falling for Unlicensed Schemes',
        paragraphs: [
          'High inflation makes Nigerians vulnerable to Ponzi schemes promising 10% monthly returns. Always verify that any platform offering Money Market Funds is either a SEC-registered fund manager directly or a licensed digital partner routing funds into a named SEC custodian such as Zenith Custodian, Citibank Nigeria, or Stanbic IBTC Nominees.',
        ],
        subheading: 'Step-by-Step for Primary Auction Treasury Bills',
        subheadingParagraphs: [
          '1. Check the CBN Treasury Bills auction calendar—auctions usually fall on Wednesdays every fortnight. Your bank’s treasury desk or wealth app typically closes retail bid submissions by Tuesday afternoon.',
          '2. Fund your bank account with the full face value you intend to bid for, and submit either a non-competitive bid (accepting the auction stop rate, ideal for individuals) or a competitive rate bid.',
          '3. Upon allotment on Thursday/Friday, your account is debited only the discounted amount, leaving your upfront return immediately available in cash. Ask your bank for your custody confirmation note and keep it with your financial records.',
        ],
      },
      {
        id: 'verdict-split-strategy',
        heading: 'The Verdict: How to Split ₦500,000 Using a Two-Bucket Rule',
        paragraphs: [
          'You do not have to choose only one instrument. For most Nigerian professionals building wealth on a monthly salary or freelance retainer, the smartest approach is a 40/60 split.',
          'Place ₦200,000 (40%) into a top-performing Money Market Fund as your liquid emergency reserve. You earn competitive daily interest while preserving the ability to withdraw cash within two business days for medical bills, rent gaps, or urgent family obligations—something we cover further in our guide on saving in dollars without losing 8% to conversion fees.',
          'Lock the remaining ₦300,000 (60%) into 182-day or 364-day Treasury Bills via primary auction—or stagger three ₦100,000 bills into a rolling 91-day ladder so one bill matures every month. That way, you lock in sovereign safety and effective yield without sacrificing regular cash-flow checkpoints.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I lose my principal in a Nigerian Treasury Bill?',
        answer:
          'If you hold a Nigerian Treasury Bill until maturity, the Federal Government guarantees repayment of the full face value in Naira. Principal loss only occurs if you sell early on the secondary market when prevailing interest rates have risen above your bill rate.',
      },
      {
        question: 'Are Nigerian Treasury Bills subject to 10% withholding tax?',
        answer:
          'No. Under Nigerian tax exemptions for Federal Government securities, interest earned on Nigerian Treasury Bills and FGN Bonds is exempt from Personal Income Tax and withholding tax.',
      },
      {
        question: 'Which Nigerian Money Market Fund has the lowest risk?',
        answer:
          'Look for SEC-regulated funds with a minimum AA- or A+ credit rating from Agusto & Co. or DataPro, high allocation to sovereign T-Bills (at least 25–40%), and tier-one bank custodians.',
      },
      {
        question: 'What happens if I withdraw from a Money Market Fund before 30 days?',
        answer:
          'Most Nigerian asset managers charge a small early redemption penalty—typically 10% to 20% of the accrued interest only, never your principal—if units are liquidated within the first 30 days of purchase.',
      },
      {
        question: 'Can I buy Nigerian Treasury Bills with ₦50,000?',
        answer:
          'Direct primary-market bids at major commercial banks usually require ₦100,000 to ₦500,000 minimum, though select licensed fintech treasury apps allow fractional secondary allocations from ₦10,000.',
      },
    ],
    cta: {
      heading: 'Get Weekly CBN Auction Stop Rates & MMF Yield Rankings',
      body: 'Join 14,000+ Nigerian savers receiving our Friday 3-minute briefing with updated T-Bill stop rates, top Money Market Fund yields, and tax-saving checklists.',
      buttonLabel: 'Join Free Friday Briefing',
    },
    relatedSlugs: [
      'how-to-save-in-dollars-from-nigeria-legally',
      'remote-work-usd-payments-nigeria-tax-banking-guide',
      'nigerian-withholding-tax-investments-explained',
    ],
  },
  {
    slug: 'how-to-save-in-dollars-from-nigeria-legally',
    title:
      'How to Save in Dollars from Nigeria Without Losing 8% to Conversion Fees',
    seoTitle:
      'How to Save in Dollars from Nigeria Legally (Lowest FX Fee Guide)',
    seoDescription:
      'Discover legal ways to save and invest in USD from Nigeria—domiciliary accounts, SEC USD mutual funds, and digital wallets—without losing 8% on spreads.',
    excerpt:
      'Converting Naira to USD at the wrong spread wipes out months of interest before your savings even begin compounding. Here is how Nigerian earners legally preserve dollar value with minimal friction.',
    category: 'savings',
    categoryName: 'Savings & Banking',
    author: PRIMARY_AUTHOR,
    publishedAt: '2026-11-12',
    updatedAt: '2026-11-25',
    readTime: '8 min read',
    wordCount: 1340,
    featured: true,
    isFlagshipDeepDive: true,
    image: '/src/assets/images/article_dollar_savings_1795909311756.jpg',
    imageAlt:
      'Minimalist wooden study desk with laptop, leather budget ledger, and espresso cup in warm daylight',
    figureCaption:
      'Fig. 2 — Minimizing FX spread drag is as important as choosing the right USD yield vehicle.',
    sections: [
      {
        id: 'the-hidden-fx-tax',
        heading: 'The Hidden 8% Leak in Most Nigerian Dollar Savings Plans',
        paragraphs: [
          'Every Nigerian who earns in Naira and saves for tuition, travel, equipment upgrades, or long-term wealth eventually asks the same question: how do I hold value in US Dollars without breaking banking rules or getting fleeced on exchange rates?',
          'Many first-time savers focus exclusively on the headline annual interest rate—say 4% or 6% per year—while ignoring the entry and exit conversion spread. If a platform quotes an exchange rate 4.5% above the Nigerian Foreign Exchange Market (NFEM) benchmark when you buy USD, and charges another 3.5% discount when you later convert back to Naira, you have sacrificed 8% in round-trip friction.',
          'At a 5% annual USD yield, it takes nearly 19 months just to break even on an 8% spread loss. Protecting your wealth in hard currency requires auditing both the legal custody structure and the total conversion cost.',
        ],
      },
      {
        id: 'four-legal-usd-vehicles',
        heading: 'Four Legal Ways Nigerians Save and Earn Yield in USD',
        paragraphs: [
          'Not all dollar holdings behave alike. Some simply store static cash at 0% interest, while others invest in sovereign Eurobonds or global short-term commercial paper.',
        ],
        subheading: '1. Traditional Nigerian Bank Domiciliary Accounts',
        subheadingParagraphs: [
          'Major tier-one Nigerian banks (GTBank, Zenith, Access, UBA, Stanbic IBTC) allow resident citizens to open individual USD domiciliary accounts using a BVN, valid government ID, utility bill, and two reference forms from existing current-account holders.',
          'Strengths: You can withdraw physical USD notes over the counter (subject to cash deposit sourcing rules) and send international SWIFT wires for school fees or suppliers. Weaknesses: Domiciliary accounts pay 0% to 0.5% interest, charge quarterly maintenance or transfer fees, and require physical cash lodgement or clean inflows rather than direct Naira card funding.',
        ],
        pullQuote:
          'Never leave long-term dollar savings sitting at 0% in a domiciliary account unless you need physical cash notes within 90 days.',
      },
      {
        id: 'sec-usd-mutual-funds',
        heading: '2. SEC-Regulated Nigerian Dollar Mutual Funds',
        paragraphs: [
          'Often overlooked by retail savers, Nigeria’s top asset managers—including Stanbic IBTC, ARM, United Capital, and Chapel Hill Denham—operate SEC-regulated Dollar Mutual Funds. These funds pool investor dollars and invest primarily in Federal Government of Nigeria Eurobonds, Nigerian corporate Eurobonds, and USD money-market instruments.',
          'Historical net annual yields typically range from 6% to 8.5% in USD, far exceeding offshore high-yield savings accounts, though Eurobond prices can fluctuate modestly if global US Treasury yields move sharply. Minimum investments generally start at $500 to $1,000, with redemptions paid directly into your Nigerian domiciliary account.',
        ],
        bullets: [
          'Regulation: Audited annually and overseen by the Securities and Exchange Commission (SEC) Nigeria.',
          'Taxation: Sovereign FGN Eurobond components enjoy tax-exempt status for local investors.',
          'Funding route: Wire transfer or direct debit from an existing Nigerian USD domiciliary account.',
        ],
      },
      {
        id: 'digital-usd-platforms',
        heading: '3. Licensed Digital Wealth Apps & Multi-Currency Wallets',
        paragraphs: [
          'For savers starting with $20 to $200 per month, fintech wealth apps (such as Cowrywise’s USD mutual fund integration or Risevest’s fixed-income/real estate portfolios) and remote-worker wallets (Grey, Geegpay) lower entry barriers.',
          'However, discipline matters here: compare the live buy/sell Naira spread before funding. Always verify whether your funds sit with a named SEC-licensed trustee or regulated US/UK banking partner, and avoid apps that lock withdrawals arbitrarily or hide conversion markups inside "zero-fee" marketing.',
        ],
      },
      {
        id: 'fee-comparison-table',
        heading: 'Cost & Yield Audit Across Nigerian Dollar Savings Options',
        paragraphs: [
          'The table below estimates realistic friction and yield expectations when saving $1,000 equivalent over a 12-month horizon.',
        ],
        table: {
          caption: '12-Month Cost & Net Return Comparison for Nigerian USD Savers',
          headers: ['Option', 'Typical Minimum', 'Annual USD Yield', 'Conversion / Transfer Drag', 'Best Use Case'],
          rows: [
            ['Bank Domiciliary Account', '$100 – $500', '0.0% – 0.3%', 'SWIFT wire fees ($25–$45)', 'Short-term cash, travel, tuition wires'],
            ['SEC USD Mutual Fund', '$500 – $1,000', '6.0% – 8.5%', 'Domiciliary funding only (low)', 'Medium-to-long-term dollar compounding'],
            ['Remote Worker USD Wallet', '$10', '0.0% (holding)', '0.8% – 1.8% FX spread', 'Receiving client payouts cleanly'],
            ['Fintech USD Fixed Income', '$10 – $50', '5.0% – 8.0%', '1.5% – 3.5% NGN/USD spread', 'Monthly automated micro-saving'],
          ],
        },
      },
      {
        id: 'five-rules-to-cut-fx-drag',
        heading: '5 Practical Rules to Keep Your Conversion Costs Under 2%',
        paragraphs: [
          'First, match your currency to your spending timeline. If you need Naira for rent in four months, converting to USD and back exposes you to short-term exchange swings and double spreads; stick to Nigerian Treasury Bills or a Money Market Fund instead.',
          'Second, if you earn any side income remotely, never convert your entire USD payout into Naira on payday only to buy dollars back later on a savings app. Keep your intended dollar savings directly in USD at source—see our complete banking and tax guide for Nigerian remote workers.',
          'Third, fund in larger, less frequent batches when wire or fixed transfer fees apply. Paying a $25 transfer fee on $100 is a 25% loss; paying $25 on $2,500 is just 1%.',
          'Fourth, track the spread between the NFEM official closing rate and your app’s buy rate before hitting confirm. Anything above 2.5% warrants shopping across alternative licensed channels.',
          'Finally, keep 3 to 6 months of local Nigerian living expenses strictly in liquid Naira before aggressively building USD reserves, so an unexpected car repair never forces a panic dollar conversion at an unfavourable rate.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is it legal for Nigerians to hold a USD domiciliary account or dollar mutual fund?',
        answer:
          'Yes. Nigerian residents are legally permitted to open domiciliary accounts with CBN-licensed commercial banks and invest in SEC-registered USD mutual funds.',
      },
      {
        question: 'Can I fund a Nigerian domiciliary account with Naira transfers?',
        answer:
          'Standard retail Naira transfers cannot directly credit a domiciliary account as USD unless converted through an authorised FX transaction or funded via physical USD cash deposit or inbound international wire.',
      },
      {
        question: 'Are Nigerian Dollar Mutual Funds insured by NDIC?',
        answer:
          'No. Mutual funds are investment products regulated by the SEC rather than bank deposits insured by NDIC, so your returns depend on underlying Eurobond and money-market performance.',
      },
      {
        question: 'What is the cheapest way to start saving in dollars with ₦50,000 per month?',
        answer:
          'Compare the live Naira-to-USD spread across SEC-partnered wealth apps, buy in monthly batches rather than tiny weekly deposits, and roll into a full SEC USD mutual fund once you reach $500–$1,000.',
      },
      {
        question: 'Should I save in USD or Nigerian Treasury Bills right now?',
        answer:
          'Use Naira Treasury Bills or Money Market Funds for goals due in Naira within 12 months, and use USD vehicles to hedge multi-year purchasing power or future foreign expenses.',
      },
    ],
    cta: {
      heading: 'Compare Live FX Spreads & Savings Rates Every Friday',
      body: 'Subscribe to NairaLedger’s weekly digest for transparent FX fee audits, SEC fund yield updates, and practical wealth templates.',
      buttonLabel: 'Subscribe Free',
    },
    relatedSlugs: [
      'treasury-bills-vs-money-market-funds-nigeria-2026',
      'remote-work-usd-payments-nigeria-tax-banking-guide',
      '50-30-20-budget-rule-nigeria-inflation-split',
    ],
  },
  {
    slug: 'remote-work-usd-payments-nigeria-tax-banking-guide',
    title:
      'Receiving USD Payments as a Nigerian Remote Worker: Banking, FX Rates, and Tax Compliance',
    seoTitle:
      'Receiving USD Payments in Nigeria: Remote Work Banking & Tax Guide',
    seoDescription:
      'Compare Grey, Geegpay, Payoneer, and domiciliary accounts for Nigerian remote workers, plus Personal Income Tax and pension compliance rules.',
    excerpt:
      'Landing an international remote contract is only half the battle. Choosing the wrong payout rail or ignoring Nigerian Personal Income Tax rules can cost thousands of dollars a year.',
    category: 'income',
    categoryName: 'Side Income & Remote Work',
    author: PRIMARY_AUTHOR,
    publishedAt: '2026-11-05',
    updatedAt: '2026-11-24',
    readTime: '9 min read',
    wordCount: 1390,
    featured: true,
    isFlagshipDeepDive: true,
    image: '/src/assets/images/article_remote_income_1795909312452.jpg',
    imageAlt:
      'Nigerian remote designer working on a laptop at a sunlit timber desk with headphones and notebook',
    figureCaption:
      'Fig. 3 — Clean multi-currency payout infrastructure paired with compliant tax bookkeeping protects remote income.',
    sections: [
      {
        id: 'why-payout-rails-matter',
        heading: 'Why Your Payout Rail Matters as Much as Your Hourly Rate',
        paragraphs: [
          'Nigeria has become one of Africa’s largest exporters of remote software engineering, product design, finance operations, customer support, and content talent. Yet thousands of high-earning remote workers quietly surrender 3% to 6% of their annual income to avoidable wire deductions, poor currency conversion spreads, and frozen intermediary accounts.',
          'To keep more of every dollar invoice, you need two systems working together: a fast, low-cost multi-currency payment stack for clients in the US, UK, or EU, and a clean compliance trail that satisfies both Nigerian commercial banks and State Internal Revenue Services.',
        ],
      },
      {
        id: 'comparing-usd-payout-platforms',
        heading: 'Grey vs. Geegpay vs. Payoneer vs. Direct SWIFT Domiciliary',
        paragraphs: [
          'When an overseas employer or freelance client pays you, they strongly prefer local domestic transfers—such as US ACH, UK Faster Payments, or EU SEPA—over expensive international SWIFT wires. Virtual foreign bank accounts solve this gap, but fees differ sharply.',
        ],
        table: {
          caption: 'Platform Comparison for Receiving a $2,000 Monthly Remote Payout in Nigeria',
          headers: ['Platform', 'Inbound USD Fee', 'NGN Conversion Rate', 'Withdrawal Speed', 'Best Fit'],
          rows: [
            ['Geegpay (Raenest)', '0.9% – 1.0% (capped on some tiers)', 'Competitive market rate', 'Minutes to Naira bank', 'Freelancers & tech contractors'],
            ['Grey', '1.0% virtual USD deposit', 'Competitive market rate', 'Minutes to Naira bank', 'Remote staff needing USD/GBP/EUR'],
            ['Payoneer', '0% – 1% (ACH) / 3% card', '2%–3% withdrawal spread', '1–2 business days', 'Upwork, Fiverr & marketplace earners'],
            ['Nigerian Bank Domiciliary', '$15 – $40 SWIFT correspondent fee', 'Must convert via bank or FX desk', '2–5 business days', 'Large B2B retainers ($5k+) & visa proof'],
          ],
        },
        pullQuote:
          'Even a 1.5% difference in payout spreads on a $3,000 monthly contract equals $540 lost every single year—more than enough to fund a starter investment portfolio.',
      },
      {
        id: 'dual-account-workflow',
        heading: 'The Two-Tier Payout Workflow Used by Seasoned Contractors',
        paragraphs: [
          'Rather than relying on a single app for everything, experienced Nigerian remote professionals separate daily liquidity from long-term proof of income.',
          'Tier 1 (Virtual USD Account): Give clients local ACH details via a reputable multi-currency wallet for fast, predictable monthly settlements. Convert only the exact Naira amount required for your monthly living budget—leaving the remainder in USD.',
          'Tier 2 (Nigerian Bank Domiciliary Account): Every quarter, or for your highest-value retainer, route a clean invoice directly via SWIFT or compliant transfer into your personal Nigerian bank domiciliary account. Why? Mortgage lenders, embassy visa officers, and institutional wealth managers still recognise traditional Nigerian bank statements fastest when verifying foreign income.',
        ],
        bullets: [
          'Always download and archive every client contract, PDF invoice, and remittance receipt in a dedicated cloud folder.',
          'Ensure the sender name on client payouts matches your signed agreement to prevent compliance holds.',
          'Avoid peer-to-peer crypto cash-outs on primary salary accounts, which frequently trigger Nigerian bank post-no-debit (PND) flags.',
        ],
      },
      {
        id: 'nigerian-tax-compliance',
        heading: 'Do Nigerian Remote Workers Owe Personal Income Tax on Foreign Earnings?',
        paragraphs: [
          'Yes. Under Nigeria’s Personal Income Tax Act (PITA) and subsequent Finance Act updates, individuals who are tax-resident in Nigeria (generally present in Nigeria for 183 days or more in a 12-month period) are assessed on their worldwide income—including remote salaries and freelance retainers paid in USD, GBP, or EUR.',
          'The common myth that "foreign money is tax-free" leaves contractors exposed to back-dated assessments, penalties, and difficulties obtaining a Tax Clearance Certificate (TCC) when buying property, incorporating a company, or applying for certain visas.',
        ],
        subheading: 'How Personal Income Tax Is Calculated Legally',
        subheadingParagraphs: [
          'Personal Income Tax is collected by the State Internal Revenue Service where you reside—such as LIRS in Lagos or FCT-IRS in Abuja—not FIRS (which handles corporate companies and residents of FCT under specific structures).',
          'Before progressive tax bands (7% up to 24% top marginal rate) are applied, Nigerian tax law grants a Consolidated Relief Allowance (CRA) equal to the higher of ₦200,000 or 1% of gross income, plus 20% of gross income. On top of that, contributions to a licensed Pension Fund Administrator (PFA), National Housing Fund (NHF), and approved life assurance policies are tax-deductible.',
          'As a result, an individual’s effective tax rate after reliefs and voluntary pension deductions is significantly lower than the 24% headline top bracket—often settling between 12% and 16% on middle-to-upper freelance incomes.',
        ],
      },
      {
        id: 'practical-checklist-remote-earners',
        heading: '4-Step Compliance & Wealth Checklist for Your Next Payday',
        paragraphs: [
          '1. Register for a free personal Taxpayer Identification Number (TIN) through the Joint Tax Board (JTB) portal if you do not already hold one tied to your BVN/NIN.',
          '2. Set up a dedicated tax reserve sub-account—automate 12% to 15% of every converted payout into a high-yield Money Market Fund so your annual January–March self-assessment filing never catches you short of cash.',
          '3. Open a micro-pension or personal Retirement Savings Account (RSA) with a licensed Nigerian PFA; voluntary contributions simultaneously build retirement security and reduce taxable income.',
          '4. Keep 3–6 months of Naira expenses liquid and channel surplus USD into legal dollar savings vehicles rather than letting idle cash sit in unverified wallets.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which state tax authority do Lagos remote workers file with?',
        answer:
          'Residents living in Lagos State file annual self-assessment returns with the Lagos State Internal Revenue Service (LIRS) via its eTax portal before March 31 each year.',
      },
      {
        question: 'Can my US client pay me directly into a Nigerian GTBank or Zenith domiciliary account?',
        answer:
          'Yes, via an international SWIFT wire using your bank’s correspondent bank details. Expect $15 to $40 in intermediary wire fees unless your client covers all sending charges (OUR instruction).',
      },
      {
        question: 'What exchange rate is used to calculate Nigerian tax on USD income?',
        answer:
          'Tax assessments convert foreign earnings into Naira using the official CBN/NFEM exchange rate prevailing around the dates income was received or earned.',
      },
      {
        question: 'Do I need to register a business name (CAC) to receive remote USD income?',
        answer:
          'You can file under Personal Income Tax as an individual self-employed earner without a company, though registering a CAC Business Name or LLC helps when invoicing larger foreign agencies.',
      },
      {
        question: 'How do I avoid Nigerian bank account freezes when converting USD?',
        answer:
          'Use CBN-licensed banks or regulated payout partners that remit via official banking rails with clear payment narration, and avoid unverified P2P transfers from unknown third-party senders.',
      },
    ],
    cta: {
      heading: 'Download Our Remote Earner Tax & Payout Readiness Checklist',
      body: 'Join our weekly newsletter for Nigerian freelancers and salaried professionals—featuring FX fee benchmarks, tax filing reminders, and T-Bill rates.',
      buttonLabel: 'Get Weekly Briefings',
    },
    relatedSlugs: [
      'how-to-save-in-dollars-from-nigeria-legally',
      'treasury-bills-vs-money-market-funds-nigeria-2026',
      'nigerian-withholding-tax-investments-explained',
    ],
  },
  {
    slug: '50-30-20-budget-rule-nigeria-inflation-split',
    title:
      'Why the Classic 50/30/20 Budget Breaks in Nigeria—and the 45/25/20/10 Split That Works',
    seoTitle:
      'Naira Budgeting Framework: Replacing the 50/30/20 Rule in Nigeria',
    seoDescription:
      'A practical Naira cash-flow split accounting for rising food and transport costs, black tax boundaries, and automated emergency savings.',
    excerpt:
      'Traditional Western budgeting ratios ignore lumpy annual rent, fuel/power spikes, and family obligations. Rebuilding your budget around four realistic Naira buckets keeps savings consistent.',
    category: 'budgeting',
    categoryName: 'Budgeting & Debt',
    author: PRIMARY_AUTHOR,
    publishedAt: '2026-10-29',
    updatedAt: '2026-11-20',
    readTime: '6 min read',
    wordCount: 740,
    featured: false,
    image: '/src/assets/images/hero_lagos_finance_1795909311128.jpg',
    imageAlt:
      'Nigerian financial planner reviewing household budget spreadsheets beside sunlit Lagos window',
    figureCaption:
      'Fig. 4 — Ring-fencing family support and annual rent sinking funds prevents monthly budget collapse.',
    sections: [
      {
        id: 'why-50-30-20-struggles',
        heading: 'Where Textbook Ratios Fail Nigerian Earners',
        paragraphs: [
          'Most personal finance blogs tell you to spend 50% on needs, 30% on wants, and 20% on savings. In Lagos, Abuja, or Port Harcourt—where annual rent must often be paid upfront, diesel or inverter power fluctuates, and extended family requests arrive unexpectedly—trying to force a 30% "wants" category feels detached from reality.',
          'The solution is not abandoning budgets; it is creating explicit buckets for Nigeria’s structural realities before money hits your main spending debit card.',
        ],
      },
      {
        id: 'the-45-25-20-10-framework',
        heading: 'The 45 / 25 / 20 / 10 Naira Allocation Model',
        paragraphs: [
          'Split net monthly take-home pay into four automated transfers on payday:',
        ],
        bullets: [
          '45% Essential Living & Monthly Bills: Food, transport, power, data, and healthcare.',
          '25% Sinking Funds (Rent & Annual Renewals): Monthly 1/12th transfers into a Money Market Fund so annual rent never causes panic borrowing.',
          '20% Wealth & Emergency Reserve: Treasury Bills, MMF reserves, or USD savings.',
          '10% Capped Family Support & Discretionary Wants: A fixed ceiling for "black tax", gifts, and dining out—once exhausted, requests wait until next month.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What if essentials take more than 45% of my income?',
        answer:
          'Adjust temporarily to 60/15/15/10 while prioritizing an emergency cushion and focusing on skills or side retainers to widen your income margin.',
      },
      {
        question: 'Where should I keep my monthly rent sinking fund?',
        answer:
          'A SEC-regulated Money Market Fund earns daily yield while keeping your rent capital separate from daily spending.',
      },
    ],
    cta: {
      heading: 'Get Our Monthly Naira Cash-Flow Checklist',
      body: 'Receive one actionable Nigerian wealth and budgeting breakdown every Friday morning.',
      buttonLabel: 'Subscribe Free',
    },
    relatedSlugs: [
      'treasury-bills-vs-money-market-funds-nigeria-2026',
      'how-to-save-in-dollars-from-nigeria-legally',
    ],
  },
  {
    slug: 'nigerian-withholding-tax-investments-explained',
    title:
      'Withholding Tax on Nigerian Investments: What Is Exempt and What Gets Deducted',
    seoTitle:
      'Withholding Tax on Nigerian Investments: T-Bills, Stocks & Fixed Deposits',
    seoDescription:
      'Understand the 10% withholding tax rules on Nigerian bank fixed deposits, commercial papers, NGX dividends, and tax-exempt Treasury Bills.',
    excerpt:
      'Not every 18% investment yield puts 18% in your pocket. Knowing which Nigerian assets suffer a 10% withholding tax deduction helps you compare real net returns accurately.',
    category: 'taxes',
    categoryName: 'Taxes & Compliance',
    author: PRIMARY_AUTHOR,
    publishedAt: '2026-10-21',
    updatedAt: '2026-11-19',
    readTime: '5 min read',
    wordCount: 680,
    featured: false,
    image: null,
    imageAlt: 'Typographic tax breakdown guide for Nigerian fixed income and dividend investors',
    figureCaption: 'Withholding tax schedule across common Nigerian asset classes.',
    sections: [
      {
        id: 'gross-vs-net-yield',
        heading: 'Gross Advertised Rate vs. Net Take-Home Yield',
        paragraphs: [
          'When comparing a commercial bank fixed deposit paying 19% against a Treasury Bill paying 18%, many savers pick the fixed deposit without realising withholding tax changes the winner.',
          'Because fixed deposit interest typically attracts 10% withholding tax deducted at source, a 19% gross deposit nets 17.1%—trailing an exempt 18% Treasury Bill (whose upfront discount makes the effective yield even higher).',
        ],
        table: {
          caption: 'Nigerian Investment Withholding Tax Summary',
          headers: ['Instrument', 'Standard WHT Rate', 'Notes for Individual Investors'],
          rows: [
            ['Nigerian Treasury Bills', '0% (Exempt)', 'FGN sovereign exemption applies'],
            ['FGN Savings Bonds', '0% (Exempt)', 'Quarterly coupon paid gross'],
            ['Bank Fixed Deposits', '10%', 'Deducted at maturity on interest earned'],
            ['NGX Equity Dividends', '10%', 'Final tax for resident individuals'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Is the 10% withholding tax on NGX dividends a final tax for individuals?',
        answer:
          'Yes. Under Nigerian tax law, the 10% withholding tax deducted on dividends from Nigerian companies is treated as final tax for individual shareholders.',
      },
    ],
    cta: {
      heading: 'Stay Ahead of Nigerian Tax & Yield Updates',
      body: 'Weekly Friday briefings covering CBN yields, tax compliance, and practical personal finance.',
      buttonLabel: 'Join Briefing',
    },
    relatedSlugs: [
      'treasury-bills-vs-money-market-funds-nigeria-2026',
      'remote-work-usd-payments-nigeria-tax-banking-guide',
    ],
  },
  {
    slug: 'how-to-buy-fgn-savings-bonds-nigeria',
    title:
      'How to Buy FGN Savings Bonds Through a Stockbroker in Nigeria (From ₦5,000)',
    seoTitle:
      'How to Buy FGN Savings Bonds in Nigeria (Minimum ₦5,000 Guide)',
    seoDescription:
      'Step-by-step guide to buying 2-year and 3-year Federal Government of Nigeria Savings Bonds with quarterly tax-free interest.',
    excerpt:
      'Issued monthly by the Debt Management Office starting at just ₦5,000, FGN Savings Bonds lock in quarterly tax-free payouts for two or three years.',
    category: 'investing',
    categoryName: 'Investing & T-Bills',
    author: PRIMARY_AUTHOR,
    publishedAt: '2026-10-14',
    updatedAt: '2026-11-15',
    readTime: '6 min read',
    wordCount: 640,
    featured: false,
    image: null,
    imageAlt: 'Step-by-step FGN Savings Bond subscription guide',
    figureCaption: 'Monthly DMO subscription window and CSCS allotment workflow.',
    sections: [
      {
        id: 'what-is-fgn-savings-bond',
        heading: 'Why the DMO Created FGN Savings Bonds for Retail Nigerians',
        paragraphs: [
          'While Treasury Bills often require higher bank minimums and expire within a year, the Debt Management Office (DMO) opens a 5-day FGN Savings Bond subscription window during the first week of most months with a minimum entry of just ₦5,000 (in multiples of ₦1,000, capped at ₦50 million per investor).',
          'Interest is paid directly into your bank account every quarter, and both principal and coupons are backed by the Federal Government of Nigeria with full exemption from income and withholding taxes.',
        ],
      },
      {
        id: 'steps-to-subscribe',
        heading: 'How to Subscribe in 3 Steps',
        paragraphs: [
          '1. Open an account with any DMO-accredited Nigerian stockbroking firm (such as Meristem, Stanbic IBTC Stockbrokers, Chapel Hill Denham, or CardinalStone) and obtain your CSCS Clearing House Number.',
          '2. Watch for the monthly DMO offer circular on Monday of the subscription week, which publishes fixed coupon rates for both the 2-year and 3-year tenors.',
          '3. Fund your brokerage wallet and submit your subscription form before Friday at 12:00 noon. Your CSCS statement reflects your bond units on settlement day.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I exit an FGN Savings Bond before 2 or 3 years?',
        answer:
          'Yes, FGN Savings Bonds are listed on the Nigerian Exchange (NGX) and can be sold through your stockbroker at prevailing market prices before maturity.',
      },
    ],
    cta: {
      heading: 'Never Miss a Monthly DMO Savings Bond Offer',
      body: 'Get notified whenever new FGN Savings Bond coupon rates open alongside our T-Bill auction summary.',
      buttonLabel: 'Subscribe Free',
    },
    relatedSlugs: [
      'treasury-bills-vs-money-market-funds-nigeria-2026',
      'nigerian-withholding-tax-investments-explained',
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return ARTICLES.filter((a) => a.category === categorySlug);
}
