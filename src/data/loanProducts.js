export const loanProducts = [
  {
    slug: 'home-loan',
    name: 'Home Loan',
    shortDescription: 'Explore financing options for buying, building, or improving a home.',
    description: 'We help you understand home-loan options, compare lender terms, and prepare for the application process. Eligibility, rates, fees, and approval are determined by the lender.',
    uses: ['Buying a home or apartment', 'Building a residential property', 'Renovating or extending a home'],
    icon: 'home',
  },
  {
    slug: 'car-loan',
    name: 'Car Loan',
    shortDescription: 'Review financing options for a new or pre-owned vehicle.',
    description: 'Understand the financing options available for a vehicle purchase and how the loan amount and tenure affect estimated repayments. Final terms depend on the lender and applicant profile.',
    uses: ['New car purchase', 'Pre-owned car purchase', 'Comparing repayment options'],
    icon: 'car',
  },
  {
    slug: 'personal-loan',
    name: 'Personal Loan',
    shortDescription: 'Consider an unsecured loan for eligible personal expenses.',
    description: 'Personal loans may help meet a range of planned expenses. Lenders assess eligibility, repayment capacity, interest, fees, and terms before making an offer.',
    uses: ['Planned personal expenses', 'Medical or education costs', 'Debt consolidation, where suitable'],
    icon: 'personal',
  },
  {
    slug: 'mortgage-loan',
    name: 'Mortgage Loan',
    shortDescription: 'Explore a loan secured against eligible property.',
    description: 'A mortgage or loan against property uses an eligible property as security. The lender evaluates the property, applicant profile, and repayment ability before setting loan terms.',
    uses: ['Business or personal funding needs', 'Funding larger planned expenses', 'Reviewing loan-against-property options'],
    icon: 'mortgage',
  },
  {
    slug: 'business-loan',
    name: 'Business Loan',
    shortDescription: 'Review funding options for business needs and growth plans.',
    description: 'Business financing options vary by lender, business profile, and purpose. We can help you understand the application journey and discuss available options.',
    uses: ['Working capital needs', 'Equipment or expansion plans', 'Business cash-flow requirements'],
    icon: 'business',
  },
  {
    slug: 'education-loan',
    name: 'Education Loan',
    shortDescription: 'Explore financing support for eligible education expenses.',
    description: 'Education-loan terms depend on the course, institution, applicant or co-applicant profile, and lender policies. Review the full terms and repayment obligations before applying.',
    uses: ['Tuition and eligible course costs', 'Study-related expenses', 'Comparing lender requirements'],
    icon: 'education',
  },
]

export const loanPartners = {
  banks: [
    { id: 'hdfc-bank', name: 'HDFC Bank', mark: 'HDFC' },
    { id: 'axis-bank', name: 'Axis Bank', mark: 'AXIS' },
    { id: 'icici-bank', name: 'ICICI Bank', mark: 'ICICI' },
    { id: 'sbi', name: 'State Bank of India', mark: 'SBI' },
    { id: 'boi', name: 'Bank of India', mark: 'BOI' },
  ],
  finance: [
    { id: 'sample-finance', name: 'Finance Partner', mark: 'FP', label: 'Demo logo placeholder' },
  ],
}
