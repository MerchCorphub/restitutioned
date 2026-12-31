// Fictional sample data only. No real person, court, order or firm.
const TODAY = '2026-12-31';
const OFFER_TYPES = {
  cash: 'Cash compromise', installment: 'Income installments', hybrid: 'Treasury or hybrid',
  structured: 'Structured payouts', participation: 'Income participation'
};
const SOURCE_TYPES = { owned: 'Owned', joint: 'Joint', borrowed: 'Borrowed', restricted: 'Restricted', conditional: 'Conditional', hypothetical: 'Hypothetical' };
const ROLES = {
  counsel: { name: 'Casey Park', label: 'Counsel', screens: ['cases','case','intake','evidence','funding','exposure','treasury','strategies','stress','verification','review','reports','monitoring'] },
  financial: { name: 'Jordan Hale', label: 'Financial reviewer', screens: ['cases','case','intake','evidence','funding','exposure','treasury','strategies','stress','verification','reports','monitoring'] },
  client: { name: 'Sample client', label: 'Client', screens: ['intake','reports'] },
  admin: { name: 'Morgan Diaz', label: 'Firm administrator', screens: ['admin'] }
};
const seed = () => ({
  cases: [{
    id: 'GA-027', name: 'Sample household', stage: 'Counsel review', reviewer: 'Jordan Hale', due: '2027-01-15',
    question: 'Can this offer work?', assigned: ['counsel','financial','client'],
    order: { number: 'Sample order 27-A', jurisdiction: 'Georgia (fictional county)', date: '2024-02-12', asOf: '2026-12-01', balance: 446000, monthly: 93.5, months: 101, interest: null },
    intake: { consent: true, dependents: 2 },
    house: { wage: 3650, business: 450, housing: 1400, other: 1980, debt: 290, reserve: 150, retireIncome: 1700, startCash: 0 },
    sources: [{ id: 's1', name: 'Family pledge', type: 'conditional', owner: 'Relative of client', amount: 100000, onReject: 0, securitiesOk: false, permitted: 'Settlement payment only', restrictions: 'Paid only for full resolution of the balance', repayment: 'None stated', debtCost: 0, expiry: '2027-03-31', status: 'Proposed', evidence: 'e3', sameAs: '' }],
    evidence: [
      { id: 'e1', name: 'Restitution order', kind: 'Order', date: '2024-02-12', owner: 'Counsel', expiry: '', status: 'Pending', versions: [{ v: 1, date: '2026-11-18', note: 'Scan, page 3 missing', balance: '$446,000.00' }, { v: 2, date: '2026-12-09', note: 'Complete copy, not yet checked', balance: '$446,000.00' }] },
      { id: 'e2', name: 'Payment ledger', kind: 'Payment ledger', date: '2026-12-01', owner: 'Client', expiry: '', status: 'Pending', versions: [{ v: 1, date: '2026-12-02', note: 'Client copy', balance: '$446,000.00' }] },
      { id: 'e3', name: 'Family pledge letter', kind: 'Source record', date: '2026-12-10', owner: 'Relative of client', expiry: '2027-03-31', status: 'Unverified', versions: [{ v: 1, date: '2026-12-10', note: 'Unsigned draft', balance: '$100,000.00' }] }
    ],
    offers: [
      { id: 'o1', type: 'cash', name: 'Cash proposal', amount: 100000 },
      { id: 'o2', type: 'installment', name: 'Installments', amount: 280, months: 100 },
      { id: 'o3', type: 'participation', name: 'Future funding', pct: 20, baseline: 49200, actual: 54000, years: 8 }
    ], selected: 'o1',
    quote: { date: '', expiry: '', issuer: '', custodian: '' },
    risks: [
      { id: 'r1', kind: 'legal', level: 'Critical', title: 'No authority for discharge recorded', evidence: 'No statute, order or agreement is on file that lets $100,000 resolve a $446,000 balance.', consequence: 'The payment may count only as a partial payment. $346,000 would still be owed.', remedy: 'Counsel records the legal basis, or the offer is described as a partial payment.', reviewer: 'Casey Park' },
      { id: 'r2', kind: 'financial', level: 'Critical', title: 'Family pledge requires full resolution', evidence: 'Pledge letter, version 1. The condition is in the second paragraph.', consequence: 'If the proposal is declined, $0 remains from this pledge.', remedy: 'Get signed terms that say what happens if the offer is declined.', reviewer: 'Jordan Hale' },
      { id: 'r3', kind: 'legal', level: 'High', title: 'Prior statement differs from intake', evidence: 'An earlier financial statement lists no side income. Intake lists $450 a month.', consequence: 'An unexplained difference can harm credibility and must be disclosed.', remedy: 'Client reviews the entry and submits a dated correction.', reviewer: 'Casey Park' },
      { id: 'r4', kind: 'financial', level: 'High', title: 'Showing a source may raise the payment', evidence: 'The proposal reveals $100,000 of family support.', consequence: 'The current $93.50 monthly payment could be revisited.', remedy: 'Counsel reviews this exposure with the client before release.', reviewer: 'Casey Park' }
    ],
    legal: ['Can the court accept less than the full balance, and who must agree?', 'Does the order carry interest, and from what date?', 'What survives the end of supervision?'],
    disputed: ['Whether side income of $450 a month is regular.'],
    notes: 'Fictional counsel note: ask the donor to confirm the condition before anyone mentions the pledge outside the firm.',
    ledger: [
      { id: 'p1', due: '2026-10-15', amount: 93.5, paid: 93.5, on: '2026-10-14', receipt: 'R-1041', status: 'Matched' },
      { id: 'p2', due: '2026-11-15', amount: 93.5, paid: 93.5, on: '2026-11-15', receipt: 'R-1077', status: 'Matched' },
      { id: 'p3', due: '2026-12-15', amount: 93.5, paid: 0, on: '', receipt: '', status: 'Missed' },
      { id: 'p4', due: '2027-01-15', amount: 93.5, paid: 0, on: '', receipt: '', status: 'Due' }
    ]
  }, {
    id: 'GA-028', name: 'Hybrid funding', stage: 'Verification', reviewer: 'Jordan Hale', due: '2027-01-22',
    question: 'Can $250,000 fund the full balance?', assigned: ['counsel','financial'],
    order: { number: 'Sample order 31-B', jurisdiction: 'Georgia (fictional county)', date: '2023-08-03', asOf: '2026-12-01', balance: 446000, monthly: 93.5, months: 101, interest: 0 },
    intake: { consent: true, dependents: 1 },
    house: { wage: 4300, business: 0, housing: 1550, other: 1900, debt: 220, reserve: 200, retireIncome: 1900, startCash: 0 },
    sources: [{ id: 's1', name: 'Unrestricted capital', type: 'hypothetical', owner: 'Not identified', amount: 250000, onReject: 250000, securitiesOk: true, permitted: 'Any lawful use, if it exists', restrictions: 'None modeled', repayment: 'None modeled', debtCost: 0, expiry: '', status: 'Illustration', evidence: '', sameAs: '' }],
    evidence: [
      { id: 'e1', name: 'Restitution order', kind: 'Order', date: '2023-08-03', owner: 'Counsel', expiry: '', status: 'Verified', versions: [{ v: 1, date: '2026-11-20', note: 'Certified copy', balance: '$446,000.00' }] },
      { id: 'e2', name: 'Payment ledger', kind: 'Payment ledger', date: '2026-12-01', owner: 'Counsel', expiry: '', status: 'Verified', versions: [{ v: 1, date: '2026-12-01', note: 'Agency statement', balance: '$446,000.00' }] },
      { id: 'e3', name: 'Treasury price quote', kind: 'Quote', date: '2026-12-08', owner: 'Jordan Hale', expiry: '2026-12-15', status: 'Expired', versions: [{ v: 1, date: '2026-12-08', note: 'Indicative only', balance: '4.00% flat' }] }
    ],
    offers: [
      { id: 'o1', type: 'hybrid', name: 'Hybrid plan', now: 50000, rate: 4, years: 20, costs: 0, capital: 250000 },
      { id: 'o2', type: 'structured', name: 'Structured payouts', issuer: 'Fictional issuer', price: 228000, costs: 6000, count: 8, each: 55750, quoted: false, conditions: 'Beneficiary and assignment terms not received' }
    ], selected: 'o1',
    quote: { date: '2026-12-08', expiry: '2026-12-15', issuer: 'Fictional dealer', custodian: '' },
    risks: [
      { id: 'r1', kind: 'financial', level: 'Critical', title: 'No committed custodian', evidence: 'The custodian field in Verification is empty.', consequence: 'Nobody is responsible for holding the securities or paying at maturity.', remedy: 'Get a signed custody commitment that names the securities and pay dates.', reviewer: 'Jordan Hale' },
      { id: 'r2', kind: 'legal', level: 'High', title: 'No release terms from the payee', evidence: 'No agreement is on file.', consequence: 'Full funding does not mean the obligation is satisfied.', remedy: 'Counsel confirms what each payment does to the balance.', reviewer: 'Casey Park' },
      { id: 'r3', kind: 'financial', level: 'High', title: 'Recovery is delayed for the harmed party', evidence: '$396,000 of $446,000 arrives in 20 years.', consequence: 'The delay may weigh against the offer and lowers its value today.', remedy: 'Show present value and timing beside the nominal total.', reviewer: 'Jordan Hale' }
    ],
    legal: ['Can a payment due after supervision ends be part of an accepted plan?', 'Who owns the securities until maturity?'],
    disputed: [], notes: 'Fictional counsel note: no approach to the payee until a source for the capital is identified.',
    ledger: [
      { id: 'p1', due: '2026-11-15', amount: 93.5, paid: 93.5, on: '2026-11-13', receipt: 'R-2210', status: 'Matched' },
      { id: 'p2', due: '2026-12-15', amount: 93.5, paid: 93.5, on: '2026-12-15', receipt: 'R-2254', status: 'Matched' },
      { id: 'p3', due: '2027-01-15', amount: 93.5, paid: 0, on: '', receipt: '', status: 'Due' }
    ]
  }],
  users: [
    { name: 'Casey Park', role: 'Counsel', mfa: 'On', cases: 'GA-027, GA-028', active: true },
    { name: 'Jordan Hale', role: 'Financial reviewer', mfa: 'On', cases: 'GA-027, GA-028', active: true },
    { name: 'Morgan Diaz', role: 'Firm administrator', mfa: 'On', cases: 'None', active: true },
    { name: 'Sample client', role: 'Client', mfa: 'On', cases: 'GA-027 (own)', active: true },
    { name: 'Riley Okafor', role: 'Financial reviewer', mfa: 'Not set up', cases: 'None', active: true }
  ]
});
