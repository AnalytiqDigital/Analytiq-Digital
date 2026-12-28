'use client';

import { useState } from 'react';
import { siteConfig } from '@/lib/site-config';

const TYPES = ['Company profile', 'Discovery questions', 'Proposal', 'Quotation', 'Scope checklist', 'Invoice', 'Support agreement'];

const FIELDS = [
  ['client', 'Client business'], ['contact', 'Contact person'], ['project', 'Project name'], ['ref', 'Document number'],
  ['date', 'Date'], ['timeline', 'Timeline'], ['vat', 'VAT % (0 if not charged)'], ['deposit', 'Deposit %'],
] as const;
const AREAS = [
  ['problem', 'Client problem'], ['items', 'Items, one per line: description | amount in naira'],
  ['exclusions', 'Exclusions'], ['payment', 'Payment details (not saved)'],
] as const;

type Block = { h: string; p?: string; list?: string[] };

export default function DocumentGenerator() {
  const [type, setType] = useState(TYPES[0]);
  const [f, setF] = useState<Record<string, string>>({
    date: new Date().toISOString().slice(0, 10), vat: '0', deposit: '50',
    exclusions: 'Third-party subscriptions, API and messaging charges, extensive content entry.',
  });
  const v = (k: string, fallback = '[to be completed]') => f[k]?.trim() || fallback;

  const items = (f.items || '').split('\n').filter((l) => l.trim()).map((l) => {
    const [name, amount = ''] = l.split('|');
    return { name: name.trim(), amount: Number(amount.replace(/[^\d.]/g, '')) || 0 };
  });
  const subtotal = items.reduce((s, i) => s + i.amount, 0);
  const vat = (subtotal * (Number(f.vat) || 0)) / 100;
  const total = subtotal + vat;
  const naira = (n: number) => '₦' + n.toLocaleString('en-NG', { maximumFractionDigits: 2 });
  const deposit = naira((total * (Number(f.deposit) || 0)) / 100);

  const docs: Record<string, Block[]> = {
    'Company profile': [
      { h: 'Who we are', p: siteConfig.positioning },
      { h: 'What we do', list: ['Websites', 'AI agents and WhatsApp assistants', 'Business process automation', 'Custom software and ERP', 'Power BI dashboards', 'Digital consulting and training'] },
      { h: 'Who we serve', list: ['Retail and distribution', 'Hospitality', 'Solar, real estate and professional services'] },
      { h: 'How we work', list: ['Discovery call', 'Scope and proposal', 'Build in stages', 'Handover and support'] },
    ],
    'Discovery questions': [
      { h: 'The business', list: ['What do you sell, and to whom?', 'How many staff and branches do you have?'] },
      { h: 'The problem', list: ['Which task takes the most time or causes the most errors?', 'How is it done today, and by whom?', 'What does it cost you when it goes wrong?'] },
      { h: 'Systems and data', list: ['Which tools do you use now?', 'Where is your data, and who can access it?'] },
      { h: 'Success and budget', list: ['What would make this project a success?', 'What budget range and deadline do you have?', 'Who approves the decision?'] },
    ],
    Proposal: [
      { h: 'The problem', p: v('problem') },
      { h: 'Proposed solution', list: items.map((i) => i.name) },
      { h: 'Timeline', p: v('timeline') },
      { h: 'Investment', p: `${naira(total)}. A deposit of ${deposit} is payable before work starts.` },
      { h: 'Exclusions', p: v('exclusions') },
      { h: 'Next step', p: 'Reply with written approval to receive the deposit invoice.' },
    ],
    Quotation: [
      { h: 'Terms', p: `Valid for 14 days. Deposit of ${deposit} before work starts.` },
      { h: 'Exclusions', p: v('exclusions') },
    ],
    'Scope checklist': [
      { h: 'Deliverables', list: items.map((i) => `☐ ${i.name}`) },
      { h: 'Acceptance', list: ['☐ Requirements approved in writing', '☐ Tested on phone and computer', '☐ Client acceptance testing completed', '☐ Staff trained', '☐ Documentation and access handed over'] },
      { h: 'Out of scope', p: v('exclusions') },
    ],
    Invoice: [{ h: 'Payment details', p: v('payment') }],
    'Support agreement': [
      { h: 'Parties', p: `${siteConfig.legalName} (provider) and ${v('client')} (client).` },
      { h: 'Services', list: items.map((i) => i.name) },
      { h: 'Fee', p: `${naira(total)} per month, payable in advance.` },
      { h: 'Response', p: 'Requests are acknowledged within one business day. Fix times depend on severity.' },
      { h: 'Exclusions', p: v('exclusions') },
      { h: 'Data and confidentiality', p: 'Each party protects the other’s confidential information. Personal data is processed only to deliver these services.' },
      { h: 'Ending the agreement', p: 'Either party may end it with 30 days’ written notice.' },
      { h: 'Signatures', p: 'Provider: ____________________    Client: ____________________' },
    ],
  };

  const priced = type === 'Quotation' || type === 'Invoice';
  const input = 'mt-1 w-full rounded-lg border border-brand/20 bg-white p-2 text-sm';

  return (
    <div className="grid gap-8 xl:grid-cols-[360px_1fr]">
      <style>{'@media print{body *{visibility:hidden}#doc,#doc *{visibility:visible}#doc{position:absolute;left:0;top:0;width:100%;box-shadow:none}}'}</style>
      <div className="space-y-3 print:hidden">
        <h1 className="font-display text-2xl font-bold text-ink">Sales documents</h1>
        <label className="block text-sm font-semibold">Document
          <select className={input} value={type} onChange={(e) => setType(e.target.value)}>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        {FIELDS.map(([k, label]) => (
          <label key={k} className="block text-sm font-semibold">{label}
            <input className={input} value={f[k] || ''} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
          </label>
        ))}
        {AREAS.map(([k, label]) => (
          <label key={k} className="block text-sm font-semibold">{label}
            <textarea rows={3} className={input} value={f[k] || ''} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
          </label>
        ))}
        <button type="button" className="btn-primary" onClick={() => window.print()}>Print or save as PDF</button>
      </div>

      <article id="doc" className="self-start bg-white p-8 text-ink shadow-card">
        <header className="flex justify-between gap-4 border-b-4 border-brand pb-4">
          <img src="/logo.png" alt={siteConfig.name} className="h-14 w-auto self-start" />
          <p className="text-right text-xs">{siteConfig.address}<br />{siteConfig.email}<br />+{siteConfig.whatsappNumber}</p>
        </header>
        <h2 className="mt-6 font-display text-3xl font-bold text-brand-dark">{type}</h2>
        {type !== 'Company profile' && (
          <p className="mt-2 text-sm">For: {v('client')} ({v('contact')})<br />Project: {v('project')}<br />No: {v('ref')} · Date: {v('date')}</p>
        )}
        {priced && (
          <table className="mt-6 w-full text-sm">
            <tbody>
              {items.map((i, n) => <tr key={n} className="border-b"><td className="py-2">{i.name}</td><td className="text-right">{naira(i.amount)}</td></tr>)}
              <tr><td className="py-2">Subtotal</td><td className="text-right">{naira(subtotal)}</td></tr>
              <tr><td>VAT</td><td className="text-right">{naira(vat)}</td></tr>
              <tr className="text-lg font-bold"><td className="py-2">Total</td><td className="text-right">{naira(total)}</td></tr>
            </tbody>
          </table>
        )}
        {docs[type].map((b) => (
          <section key={b.h} className="mt-5">
            <h3 className="font-display font-bold text-brand">{b.h}</h3>
            {b.p && <p className="mt-1 text-sm leading-relaxed">{b.p}</p>}
            {b.list && (b.list.length
              ? <ul className="mt-1 list-inside list-disc text-sm leading-relaxed">{b.list.map((x, n) => <li key={n}>{x}</li>)}</ul>
              : <p className="mt-1 text-sm">[add items]</p>)}
          </section>
        ))}
      </article>
    </div>
  );
}