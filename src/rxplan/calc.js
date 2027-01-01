// Restitution Architect calculator. Pure functions: no page access, no rounding before display.
const Calc = (() => {
  const cents = n => (Math.round((n + Number.EPSILON) * 100) / 100) || 0;

  // Current order rolled forward. aprPct === null means the interest term is unknown:
  // the figure is then a 0% illustration and is never marked verified.
  function schedule(balance, monthly, months, aprPct) {
    const known = aprPct !== null && aprPct !== undefined && aprPct !== '';
    const i = known ? Number(aprPct) / 1200 : 0;
    let bal = balance, paid = 0, interest = 0, payoffMonth = null;
    for (let m = 1; m <= months && bal > 0; m++) {
      const add = bal * i; interest += add; bal += add;
      let pay = Math.min(monthly, bal);
      bal -= pay; paid += pay;
      if (bal < 0.005) { bal = 0; payoffMonth = m; }
    }
    return { paid: cents(paid), interest: cents(interest), end: cents(bal), payoffMonth, known };
  }

  // Immediate cash plus one future payment, discounted at an annual effective rate, plus upfront costs.
  function hybrid({ balance, now, rate, years, costs, capital }) {
    const future = balance - now, D = Math.pow(1 + rate / 100, years);
    const security = future / D, cost = now + security + costs;
    return { future, security, cost, gap: capital - cost, D };
  }

  // Largest immediate payment that still funds the rest at maturity. net = capital less upfront costs.
  function maxImmediate({ net, balance, eligibleCash, rate, years }) {
    const D = Math.pow(1 + rate / 100, years);
    if (net < 0) return { feasible: false, max: null };
    if (D === 1) return net >= balance
      ? { feasible: true, max: Math.min(balance, eligibleCash) }
      : { feasible: false, max: null };
    const raw = (net * D - balance) / (D - 1);
    if (raw < 0) return { feasible: false, max: null, raw };
    return { feasible: true, max: Math.min(raw, balance, eligibleCash), raw };
  }

  const installment = h => (h.wage + h.business) - (h.housing + h.other) - h.debt - h.reserve;

  // What the household could pay: monthly surplus over the remaining term plus money it owns.
  // Conditional, hypothetical, borrowed and restricted money never counts.
  function capability(h, f, order) {
    const income = h.wage + h.business, left = cents(installment(h)), own = f.owned + f.joint;
    const total = cents(own + Math.max(0, left) * order.months);
    return { income, spend: cents(income - left), left, own, total, gap: cents(Math.max(0, order.balance - total)) };
  }

  // Only the eligible net increase above baseline counts, capped at what is still owed.
  const participation = ({ pct, baseline, actual, remaining }) =>
    Math.max(0, Math.min(remaining, Math.max(0, actual - baseline) * pct / 100));

  // flows: [{year, amount}], year counted from today.
  const pv = (flows, ratePct) => flows.reduce((s, f) => s + f.amount / Math.pow(1 + ratePct / 100, f.year), 0);

  // Month-by-month household cash. Shocks combine.
  function stress(h, shocks, payment, months = 36) {
    let cash = h.startCash || 0; const rows = [];
    let firstDeficit = null, low = 0;
    for (let m = 1; m <= months; m++) {
      let wage = h.wage, biz = h.business, housing = h.housing, other = h.other;
      if (shocks.paycut) wage *= 0.75;
      if (shocks.lostincome && m <= 6) wage = 0;
      if (shocks.retire && m > 24) { wage = h.retireIncome; }
      if (shocks.business) biz = 0;
      if (shocks.housing) housing *= 1.2;
      if (shocks.emergency && m === 3) other += 5000;
      const net = wage + biz - housing - other - h.debt - payment;
      cash += net;
      if (firstDeficit === null && net < -0.004) firstDeficit = m;
      low = Math.min(low, cash);
      rows.push({ m, net: cents(net), cash: cents(cash) });
    }
    return { rows, firstDeficit, largestShortfall: cents(-low) };
  }

  // Funding totals. A row tied to the same money as another row is never added twice.
  function funding(sources, declined) {
    const t = { owned: 0, joint: 0, conditional: 0, hypothetical: 0, borrowed: 0, restricted: 0, available: 0, securities: 0, lost: 0 };
    for (const s of sources) {
      if (s.sameAs) continue;
      const share = s.type === 'joint' ? s.amount * (s.share ?? 50) / 100 : s.amount;
      t[s.type] += share;
      const usable = declined ? Math.min(share, s.onReject) : share;
      t.lost += share - usable;
      if (s.type === 'restricted') continue;
      t.available += usable;
      if (s.securitiesOk) t.securities += usable;
    }
    return t;
  }
  return { cents, schedule, hybrid, maxImmediate, installment, capability, participation, pv, stress, funding };
})();
if (typeof module !== 'undefined') module.exports = Calc;
