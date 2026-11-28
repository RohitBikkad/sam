// Contact page
import { useState } from 'react';
import { Button, Breadcrumb } from '../../components/UI/UI';
import './Contact.css';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1000);
  };

  return (
    <main id="main-content" className="contact-page page-content">
      <div className="container">
        <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
        <div className="contact-layout">
          <div className="contact-info">
            <h1 className="contact-heading">Contact Us</h1>
            <p className="contact-subheading">
              We're always happy to help. Reach out through any of the channels below.
            </p>
            <div className="contact-channels">
              <div className="contact-channel">
                <div className="channel-icon">📧</div>
                <div>
                  <div className="channel-label">Email</div>
                  <a href="mailto:info@mymrsam.com" className="channel-value">info@mymrsam.com</a>
                </div>
              </div>
              <div className="contact-channel">
                <div className="channel-icon">📞</div>
                <div>
                  <div className="channel-label">Phone / WhatsApp</div>
                  <a href="tel:+919833500959" className="channel-value">+91 98335 00959</a>
                </div>
              </div>
              <div className="contact-channel">
                <div className="channel-icon">💬</div>
                <div>
                  <div className="channel-label">WhatsApp Chat</div>
                  <a href="https://wa.me/919833500959" target="_blank" rel="noopener noreferrer" className="channel-value">Chat with us</a>
                </div>
              </div>
              <div className="contact-channel">
                <div className="channel-icon">📍</div>
                <div>
                  <div className="channel-label">Location</div>
                  <span className="channel-value">India</span>
                </div>
              </div>
              <div className="contact-channel">
                <div className="channel-icon">⏰</div>
                <div>
                  <div className="channel-label">Support Hours</div>
                  <span className="channel-value">24×7 Customer Support</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-col">
            {submitted ? (
              <div className="contact-success">
                <div className="contact-success__icon">✅</div>
                <h2 className="contact-success__title">Message sent!</h2>
                <p className="contact-success__sub">We'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Contact form" className="contact-form">
                <h2 className="form-title">Send us a message</h2>
                <div className="form-group">
                  <label htmlFor="c-name" className="form-label">Your Name *</label>
                  <input id="c-name" className={`form-input${errors.name ? ' form-input--error' : ''}`}
                    value={form.name} onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(e2 => ({ ...e2, name: '' })); }} />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="c-email" className="form-label">Email Address *</label>
                  <input id="c-email" type="email" className={`form-input${errors.email ? ' form-input--error' : ''}`}
                    value={form.email} onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(e2 => ({ ...e2, email: '' })); }} />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="c-subject" className="form-label">Subject</label>
                  <input id="c-subject" className="form-input"
                    value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label htmlFor="c-message" className="form-label">Message *</label>
                  <textarea id="c-message" className={`form-input form-textarea${errors.message ? ' form-input--error' : ''}`}
                    rows={5} value={form.message}
                    onChange={e => { setForm(f => ({ ...f, message: e.target.value })); setErrors(e2 => ({ ...e2, message: '' })); }} />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>
                <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

