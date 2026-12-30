import { useState } from 'react';
import { Link } from 'react-router-dom';
import { anniversary, balance, plans, type Plan } from '../data/subscriptionAllowance';
import './AccountPreview.css';

const start = new Date('2027-01-01T00:00:00Z');
const flowers = ['Roses', 'Calla lilies', 'Stargazer lilies'] as const;
const money = (amount: number) => amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export function PreviewCheckout() {
  return <section className="subscription-preview"><h1>Opening soon</h1><p>Real orders and payments are not available during this preview. Please do not enter payment information.</p><Link to="/account-preview">Try the customer account preview</Link></section>;
}

export default function AccountPreview() {
  const [plan, setPlan] = useState<Plan>('Classic');
  const [period, setPeriod] = useState(0);
  const [used, setUsed] = useState(0);
  const [quantity, setQuantity] = useState('12');
  const [flower, setFlower] = useState<typeof flowers[number]>('Roses');
  const [orders, setOrders] = useState<{flower: string; count: number; cost: number; quarter: number}[]>([]);
  const [message, setMessage] = useState('');
  const current = balance(plan, start, anniversary(start, period * 3), used);
  const count = Number(quantity);
  const valid = Number.isSafeInteger(count) && count > 0 && count <= 800;
  const reset = (nextPlan: Plan) => { setPlan(nextPlan); setPeriod(0); setUsed(0); setOrders([]); setMessage(''); };
  const order = (extra: boolean) => {
    if (!valid || (!extra && count > current.remaining)) return;
    setOrders(prev => [...prev, {flower, count, cost: extra ? count * 5 : 0, quarter: period + 1}]);
    if (!extra) setUsed(prev => prev + count);
    setMessage(extra ? 'Demo extra purchase recorded. No payment taken.' : 'Demo redemption recorded. No shipment created.');
  };
  return <section className="subscription-preview">
    <p className="preview-eyebrow">SUBSCRIBE FLOWERS · INTERACTIVE DEMO</p>
    <h1>Your flower account</h1>
    <p>Explore a sample annual membership. No login, payment or real order is required; all changes are temporary.</p>
    <div className="preview-plans">{(Object.keys(plans) as Plan[]).map(p => <button key={p} aria-pressed={plan === p} onClick={() => reset(p)}><strong>{p}</strong><span>{plans[p]} stems / quarter</span><span>{plans[p] * 4} stems / year</span></button>)}</div>
    <div className="preview-panel">
      <h2>{plan} membership</h2>
      <div className="preview-stats"><div><strong>{current.remaining}</strong>Available stems</div><div><strong>{used}</strong>Redeemed this year</div><div><strong>{current.earned}</strong>Released this year</div></div>
      <p>{current.active ? 'Quarter ' + current.quarter + ' of 4' : 'Membership year ended'} · Unused stems roll into the next quarter and expire at year end.</p>
      <p>{current.next ? 'Next allowance: ' + current.next.toISOString().slice(0,10) : 'No further allowance this year.'}</p>
      <button disabled={period >= 4} onClick={() => {setPeriod(p => p + 1);setMessage('');}}>Simulate next quarter</button>{' '}
      <button onClick={() => reset(plan)}>Reset demo</button>
    </div>
    <div className="preview-panel"><h2>Select flowers</h2>
      <label>Flower <select value={flower} onChange={e => setFlower(e.target.value as typeof flowers[number])}>{flowers.map(f => <option key={f}>{f}</option>)}</select></label>
      <label>Number of stems <input type="number" min="1" max="800" step="1" value={quantity} onChange={e => setQuantity(e.target.value)} /></label>
      <div className="preview-buttons"><button disabled={!valid || count > current.remaining} onClick={() => order(false)}>Redeem from membership</button>
      <button disabled={!valid} onClick={() => order(true)}>Buy extra stems {valid ? '· ' + money(count * 5) : ''}</button></div>
      <p>Extra roses, calla lilies and Stargazer lilies: $5 per stem in this demo, before shipping or applicable taxes.</p>
      <p role="status">{message}</p>
    </div>
    <div className="preview-panel"><h2>Demo order history</h2>{orders.length === 0 ? <p>No orders yet.</p> : <ul>{orders.map((o, i) => <li key={i}>{o.count} {o.flower} · {o.quarter <= 4 ? 'Q' + o.quarter : 'After membership'} · {o.cost ? money(o.cost) : 'Membership redemption'}</li>)}</ul>}<Link to="/#plans">View subscription plans</Link> · <Link to="/shop">Browse flowers</Link></div>
  </section>;
}
