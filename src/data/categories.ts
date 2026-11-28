import { CategoryInfo } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'investing',
    name: 'Investing & T-Bills',
    shortName: 'Investing',
    description:
      'Step-by-step analysis of Nigerian Treasury Bills, FGN Savings Bonds, SEC-regulated Money Market Funds, and NGX dividend stocks.',
    seoTitle: 'Investing & T-Bills Guides for Nigerians | NairaLedger',
    seoDescription:
      'Compare Nigerian Treasury Bills, Money Market Funds, and FGN Bonds with clear yield math, tax rules, and platform breakdowns.',
  },
  {
    slug: 'savings',
    name: 'Savings & Banking',
    shortName: 'Savings',
    description:
      'Protect your purchasing power with high-yield Naira accounts, legal USD savings vehicles, and emergency fund structures.',
    seoTitle: 'Savings, Banking & Dollar Accounts in Nigeria | NairaLedger',
    seoDescription:
      'Learn how to save in dollars legally from Nigeria, avoid hidden FX conversion fees, and build an inflation-resilient emergency fund.',
  },
  {
    slug: 'income',
    name: 'Side Income & Remote Work',
    shortName: 'Income',
    description:
      'Practical playbooks for Nigerian remote workers, freelancers, and digital earners managing USD payouts and multi-currency fees.',
    seoTitle: 'Remote Work & USD Payout Guides for Nigerians | NairaLedger',
    seoDescription:
      'Compare Grey, Geegpay, Payoneer, and domiciliary accounts to keep more of your remote USD, GBP, and EUR earnings in Nigeria.',
  },
  {
    slug: 'budgeting',
    name: 'Budgeting & Debt',
    shortName: 'Budgeting',
    description:
      'Realistic cash-flow systems built for Naira inflation, irregular income cycles, family obligations, and debt payoff.',
    seoTitle: 'Naira Budgeting & Debt Payoff Strategies | NairaLedger',
    seoDescription:
      'Practical budgeting frameworks adapted for Nigerian living costs, cooperative loans, and sustainable debt elimination.',
  },
  {
    slug: 'taxes',
    name: 'Taxes & Compliance',
    shortName: 'Taxes',
    description:
      'Clear guides on Nigerian Personal Income Tax, TIN registration, pension tax shields, and freelance compliance without jargon.',
    seoTitle: 'Nigerian Personal Income Tax & Freelancer Compliance | NairaLedger',
    seoDescription:
      'Understand PAYE, Consolidated Relief Allowance, state IRS filings, and tax-exempt deductions for Nigerian earners.',
  },
];

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}
