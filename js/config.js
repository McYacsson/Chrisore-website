/* ==========================================================================
   Chrisore Microfinance Bank - site settings
   Edit this file to change contact details, rates, limits and product copy.
   All figures below are ILLUSTRATIVE. Replace them with Chrisore's approved terms.
   Anything in [square brackets] is a placeholder that must be filled in.
   ========================================================================== */
window.Chrisore = {
  name: 'Chrisore Microfinance Bank',
  short: 'Chrisore MFB',
  phone: '[Customer care number]',
  email: '[Email address]',
  address: '[Head office address]',
  hours: 'Mon to Fri, 8am to 4pm',
  licence: '[CBN licence number]',
  rc: '[RC number]',
  ussd: '[USSD code]',
  social: { facebook: '#', instagram: '#', x: '#', linkedin: '#' },

  /* Illustrative terms used by the calculators and the hero slides */
  terms: {
    minSavings: 5000,
    minBusinessCurrent: 20000,
    maxPersonalLoan: 1000000,
    maxBusinessLoan: 5000000,
    personalLoanRateMonthly: 0.04,   // reducing balance
    businessLoanRateMonthly: 0.035,
    targetSavingsRate: 0.10,         // per year
    savingsRate: 0.05,               // per year
    fixedRates: [                    // per year, by tenor in days
      { from: 30,  to: 90,  rate: 0.08 },
      { from: 91,  to: 180, rate: 0.10 },
      { from: 181, to: 365, rate: 0.12 }
    ],
    loanAdminFee: 0.01,              // share of principal
    maxRepaymentShare: 0.33          // share of monthly income used by the eligibility check
  },

  products: {
    personal: [
      { id: 'savings', icon: 'wallet', name: 'Savings account', short: 'A safe place for your money that earns interest every month.',
        features: ['Open with as little as {minSavings}', 'Debit card and instant alerts', 'Interest on your balance', 'Deposit at a branch, agent or by transfer'],
        needs: ['Valid government ID', 'BVN and NIN', 'Passport photograph', 'Proof of address'] },
      { id: 'current', icon: 'card', name: 'Current account', short: 'For salary, bills and everyday spending, with no limit on transactions.',
        features: ['Unlimited transactions', 'Monthly e-statements', 'Cheque book on request', 'Salary and standing orders'],
        needs: ['Valid government ID', 'BVN and NIN', 'Passport photograph', 'Proof of address', 'Referee (if required)'] },
      { id: 'target', icon: 'grow', name: 'Target savings', short: 'Save daily, weekly or monthly towards rent, school fees or a new shop.',
        features: ['Automatic deductions on your schedule', 'Higher rate than a regular savings account', 'Choose your goal and date', 'Withdraw at maturity'],
        needs: ['A Chrisore savings or current account', 'Your target amount and date'] },
      { id: 'fixed', icon: 'lock', name: 'Fixed deposit', short: 'Lock money away for a set term and earn a guaranteed rate.',
        features: ['Terms from 30 to 365 days', 'Rate agreed on the day you invest', 'Interest paid at maturity', 'Rollover option'],
        needs: ['A Chrisore account', 'Minimum amount of {minFixed}'] },
      { id: 'loan', icon: 'coins', name: 'Personal loan', short: 'Fast credit for salary earners, traders and artisans with clear monthly repayments.',
        features: ['Up to {maxPersonalLoan}', 'Terms from 1 to 12 months', 'Reducing-balance interest', 'Quick decision once documents are complete'],
        needs: ['Active Chrisore account', 'Proof of income', 'Valid ID, BVN and NIN', 'Guarantor'] }
    ],
    business: [
      { id: 'bcurrent', icon: 'shop', name: 'Business current account', short: 'Collect payments and pay suppliers from one account built for daily trade.',
        features: ['Open with {minBusinessCurrent}', 'Unlimited transactions', 'Internet banking for owners and staff', 'Monthly statements'],
        needs: ['CAC certificate or business name registration', 'Directors\' or owner\'s ID, BVN and NIN', 'Proof of business address', 'Passport photographs'] },
      { id: 'bsavings', icon: 'wallet', name: 'Business savings', short: 'Set aside profit and working capital and earn interest on it.',
        features: ['Earn interest on your balance', 'Move money to your current account any time', 'Alerts on every credit and debit'],
        needs: ['A Chrisore business account', 'Valid ID and BVN'] },
      { id: 'bloan', icon: 'coins', name: 'Business loan', short: 'Working capital to restock, hire or buy equipment, with repayments matched to your sales.',
        features: ['Up to {maxBusinessLoan}', 'Terms from 3 to 18 months', 'A relationship officer who visits your business', 'Group loan option for cooperatives'],
        needs: ['Active business account', 'Six months of statements or sales records', 'Valid ID, BVN and NIN', 'Guarantor or collateral'] },
      { id: 'bfixed', icon: 'lock', name: 'Fixed deposit for business', short: 'Earn more on cash you do not need for a while.',
        features: ['Terms from 30 to 365 days', 'Rate agreed up front', 'Interest at maturity or monthly'],
        needs: ['A Chrisore business account', 'Minimum amount of {minFixed}'] },
      { id: 'pos', icon: 'pos', name: 'POS terminal', short: 'Accept card and transfer payments in your shop and settle to your account.',
        features: ['Accept cards and bank transfers', 'Printed and SMS receipts', 'Settlement to your Chrisore account', 'Support by phone and on site'],
        needs: ['A Chrisore business account', 'Valid ID', 'Business address'] }
    ]
  },

  testimonials: [
    { sample: true, name: 'Sample customer', role: 'Fabric trader, Lagos', quote: 'Replace this with a real customer story and permission to publish it.' },
    { sample: true, name: 'Sample customer', role: 'Teacher, Ibadan', quote: 'Replace this with a real customer story and permission to publish it.' },
    { sample: true, name: 'Sample customer', role: 'Caterer, Abuja', quote: 'Replace this with a real customer story and permission to publish it.' }
  ]
};
