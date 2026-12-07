import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, CheckCircle2, Send } from 'lucide-react';
import { BRAND, formatINR } from '../data/catalog';
import { useQuote } from '../context/quoteStore';

export default function ContactPage() {
  const { quoteItems, totalUnits, subtotal, shippingFee, estimatedTotal, customDraft, clearQuote } =
    useQuote();

  const [form, setForm] = useState({
    name: '',
    email: '',
    clubName: customDraft?.teamName || '',
    sport: 'Football / Futsal',
    quantity: totalUnits > 0 ? String(totalUnits) : '1',
    timeline: 'Standard (14 Days)',
    notes: customDraft
      ? `Custom Jersey: ${customDraft.pattern}, Color ${customDraft.color}, Size ${customDraft.size}, #${customDraft.squadNumber}.`
      : '',
  });

  const [errors, setErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!form.clubName.trim()) next.clubName = 'Please enter your name or team name.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const refId = `VEC-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
    if (quoteItems.length > 0) {
      clearQuote();
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow eyebrow--dark">Contact Us</span>
          <h1
            className="display-title"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 4.6rem)', marginTop: '0.7rem' }}
          >
            Orders &amp; Questions
          </h1>
          <p className="section-lead" style={{ marginTop: '0.85rem' }}>
            Send your bag order, ask about custom jerseys, or request help with team
            sizing. We reply within a few hours.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <aside className="contact-panel">
            <div>
              <span className="eyebrow eyebrow--dark">Support Desk</span>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.6rem',
                  marginTop: '0.6rem',
                }}
              >
                Reach Us Directly
              </h2>
              <p style={{ color: 'var(--text-on-dark-muted)', marginTop: '0.5rem' }}>
                Whether you need 1 jersey or 50 team kits, our team is ready to help.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <Mail size={18} color="#C9FF22" />
                <div>
                  <div className="mono-spec" style={{ color: 'var(--text-on-dark-muted)' }}>
                    Email
                  </div>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <Phone size={18} color="#C9FF22" />
                <div>
                  <div className="mono-spec" style={{ color: 'var(--text-on-dark-muted)' }}>
                    Phone
                  </div>
                  <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}>{BRAND.phone}</a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <MapPin size={18} color="#C9FF22" style={{ marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <div className="mono-spec" style={{ color: 'var(--text-on-dark-muted)' }}>
                    Studio
                  </div>
                  <span>{BRAND.address}</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <Clock size={18} color="#C9FF22" />
                <div>
                  <div className="mono-spec" style={{ color: 'var(--text-on-dark-muted)' }}>
                    Hours
                  </div>
                  <span>{BRAND.hours}</span>
                </div>
              </div>
            </div>

            {quoteItems.length > 0 && (
              <div
                style={{
                  padding: '1.15rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-dark-card)',
                  border: '1px solid var(--border-dark)',
                }}
              >
                <div className="mono-spec" style={{ color: 'var(--accent-volt)' }}>
                  Your Bag ({totalUnits} {totalUnits === 1 ? 'item' : 'items'} · {formatINR(estimatedTotal)})
                </div>
                <ul
                  style={{
                    marginTop: '0.65rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem',
                    fontSize: '0.88rem',
                    color: '#D7DCE5',
                  }}
                >
                  {quoteItems.map((item) => (
                    <li key={item.uid}>
                      {item.quantity}× {item.name} · Size {item.size || 'M'} ({item.color})
                    </li>
                  ))}
                </ul>
                <div
                  style={{
                    marginTop: '0.75rem',
                    paddingTop: '0.6rem',
                    borderTop: '1px solid var(--border-dark)',
                    fontSize: '0.82rem',
                    color: 'var(--text-on-dark-muted)',
                  }}
                >
                  Subtotal: {formatINR(subtotal)} + Shipping: {formatINR(shippingFee)}
                </div>
              </div>
            )}
          </aside>

          <div className="form-card">
            {submittedRef ? (
              <div
                style={{
                  textAlign: 'center',
                  paddingBlock: '2.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <CheckCircle2 size={48} color="#16A34A" />
                <span className="eyebrow">Request Received · {submittedRef}</span>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem' }}>
                  Thanks, {form.name}!
                </h2>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '44ch' }}>
                  We&apos;ve logged your request for <strong>{form.clubName}</strong> and
                  will follow up at <strong>{form.email}</strong> shortly.
                </p>
                <button
                  type="button"
                  className="btn btn-dark btn-sm"
                  onClick={() => setSubmittedRef(null)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h2
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.5rem',
                    marginBottom: '1.4rem',
                  }}
                >
                  Order / Contact Form
                </h2>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="e.g. Kabir Sharma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-club">Team / Club (or Individual) *</label>
                    <input
                      id="contact-club"
                      type="text"
                      placeholder="e.g. Bengaluru FC or Individual"
                      value={form.clubName}
                      onChange={(e) => setForm({ ...form, clubName: e.target.value })}
                    />
                    {errors.clubName && <span className="field-error">{errors.clubName}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-sport">Sport</label>
                    <select
                      id="contact-sport"
                      value={form.sport}
                      onChange={(e) => setForm({ ...form, sport: e.target.value })}
                    >
                      <option>Football / Futsal</option>
                      <option>Basketball</option>
                      <option>Running &amp; Track</option>
                      <option>Cricket</option>
                      <option>Everyday Training</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-qty">Quantity (1 or more)</label>
                    <input
                      id="contact-qty"
                      type="text"
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-timeline">When Do You Need It?</label>
                    <select
                      id="contact-timeline"
                      value={form.timeline}
                      onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                    >
                      <option>Standard (14 Days)</option>
                      <option>Within 3 weeks</option>
                      <option>Flexible</option>
                    </select>
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="contact-notes">Message / Sizing Notes</label>
                    <textarea
                      id="contact-notes"
                      rows={4}
                      placeholder="Add any extra sizes, player names/numbers, or questions..."
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    />
                  </div>
                </div>

                <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="submit" className="btn btn-volt">
                    <Send size={16} />
                    Submit Order / Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
