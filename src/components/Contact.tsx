'use client';
import { useState } from 'react';
import { CONTACT, PRODUCTS } from '@/data/products';
import Arrow from './Arrow';

const Icon = ({ d }: { d: string }) => <i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg></i>;

export default function Contact() {
  const [sent, setSent] = useState<{ wa: string; mail: string; text: string } | null>(null);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? '').trim();
    const text = `Hello HV Engineering, I am ${v('name')}${v('company') ? ' from ' + v('company') : ''}. I am interested in: ${v('product') || 'your products'}. ${v('message')} (Phone: ${v('phone')})`;
    setSent({
      wa: `https://wa.me/${CONTACT.phone1Raw}?text=${encodeURIComponent(text)}`,
      mail: `mailto:${CONTACT.email}?subject=${encodeURIComponent('Enquiry: ' + (v('product') || 'HV Engineering products'))}&body=${encodeURIComponent(text)}`,
      text,
    });
    e.currentTarget.reset();
  };
  return (
    <section className="contact light" id="contact">
      <div className="wrap">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Tell us what you need to move.</h2>
          <p className="lede">Send the part, the load and the distance. An engineer replies with a layout idea and a quotation.</p>
          <div className="cinfo">
            <div><Icon d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11zM12 7.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5" /><div><b>Works</b>{CONTACT.address}</div></div>
            <div><Icon d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /><div><b>Phone</b><a href={`tel:+${CONTACT.phone1Raw}`}>{CONTACT.phone1}</a> · <a href="tel:+919601508327">{CONTACT.phone2}</a></div></div>
            <div><Icon d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0 9 6 9-6" /><div><b>Email</b><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div></div>
            <div><Icon d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /><div><b>Catalogue</b><a href="https://www.hvengineering.in/assets/pdf/newcatalouge.pdf" target="_blank" rel="noopener">Download the product catalogue (PDF)</a></div></div>
          </div>
        </div>
        <form id="enquiry" onSubmit={submit}>
          <label>Your name<input id="f-name" name="name" type="text" autoComplete="name" required placeholder="Full name" /></label>
          <label>Company<input id="f-company" name="company" type="text" autoComplete="organization" placeholder="Company / plant" /></label>
          <label>Phone or WhatsApp<input id="f-phone" name="phone" type="tel" autoComplete="tel" required placeholder="+91" /></label>
          <label>Product<select id="f-product" name="product" defaultValue=""><option value="">Not sure yet</option>{PRODUCTS.map((p) => <option key={p.slug}>{p.name}</option>)}</select></label>
          <label className="full">What needs to move?<textarea id="f-msg" name="message" placeholder="Part or load, weight, distance, floors, and anything about the building." /></label>
          <button className="btn btn-primary" type="submit">Send enquiry <Arrow /></button>
          <div className={`sent ${sent ? 'show' : ''}`} role="status" aria-live="polite">
            {sent && <>Your enquiry is ready. Send it on <a href={sent.wa} target="_blank" rel="noopener">WhatsApp ({CONTACT.phone1})</a> or by <a href={sent.mail}>email to {CONTACT.email}</a>. If neither link opens here, copy this text:<br /><em>{sent.text}</em></>}
          </div>
        </form>
      </div>
    </section>
  );
}
