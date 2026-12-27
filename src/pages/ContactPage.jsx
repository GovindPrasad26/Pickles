import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import WhatsAppButton, { getWhatsAppCatalogueUrl } from '../components/WhatsAppButton';
import { useSettings } from '../context/SettingsContext';

const INITIAL_FORM = {
  name: '',
  phone: '',
  message: '',
};

export default function ContactPage() {
  const { settings } = useSettings();
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    const name = form.name.trim();
    const phone = form.phone.trim();
    const message = form.message.trim();

    if (!name || !phone || !message) {
      setStatus({ type: 'error', text: 'Please fill in your name, phone number, and message.' });
      return;
    }

    const digits = String(settings?.whatsappNumber || '').replace(/\D/g, '');
    const text = `Hello ${settings?.brandName || 'Nayana Sri Pickles'}!\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    const targetUrl = digits
      ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
      : getWhatsAppCatalogueUrl(settings);

    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    setStatus({
      type: 'success',
      text: 'Redirecting you to WhatsApp with your enquiry details.',
    });
    setForm(INITIAL_FORM);
  };

  return (
    <>
      <section className="page-banner">
        <img
          src="/images/promo-banner.jpg"
          alt="Contact Nayana Sri Pickles"
          className="page-banner-img"
        />
        <div className="page-banner-overlay" />
        <div className="container page-banner-content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">Contact Us</span>
          </nav>
          <h1 className="page-banner-title">Contact Us</h1>
          <div className="page-banner-accent" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information Panel */}
            <div className="contact-info-panel">
              <h2>Get in Touch</h2>
              <p className="contact-info-lead">
                Have a question about our homemade pickles, dry fish, or spice powders? Connect
                with us directly via WhatsApp, phone, or email.
              </p>

              <div className="contact-detail-list">
                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="contact-detail-label">Phone</div>
                    <div className="contact-detail-value">
                      {settings?.contactPhone || '8790889354'}
                    </div>
                    {settings?.contactPhone2 && (
                      <div className="contact-detail-value" style={{ marginTop: 2 }}>
                        {settings.contactPhone2}
                      </div>
                    )}
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="contact-detail-label">Email</div>
                    <div className="contact-detail-value">
                      {settings?.contactEmail || 'nayanasripickles@gmail.com'}
                    </div>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="contact-detail-label">Address</div>
                    <div className="contact-detail-value">
                      {settings?.businessAddress || 'FREZER PETA, DHANAMMA GUDI, KAKINADA'}
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <WhatsAppButton
                  label="Chat on WhatsApp"
                  mode="contact"
                  variant="primary"
                />
                <WhatsAppButton
                  label="Open WhatsApp Catalogue"
                  mode="catalogue"
                  variant="outline-light"
                />
              </div>
            </div>

            {/* Contact Enquiry Form */}
            <div className="contact-form-card">
              <h2>Send an Enquiry</h2>
              <p>Leave your details and message below, and our team will get back to you.</p>

              {status.text && (
                <div
                  className={`alert-banner ${
                    status.type === 'success' ? 'alert-banner--success' : 'alert-banner--error'
                  }`}
                  role="alert"
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <AlertCircle size={18} />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-phone" className="form-label">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    className="form-control"
                    placeholder="Enter your phone number"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message" className="form-label">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="form-control"
                    placeholder="Write your enquiry here..."
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-lg">
                  <Send size={17} />
                  <span>Send on WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
