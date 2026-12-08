import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Palette,
  Send,
} from 'lucide-react';
import { apiPost } from '../api/client.js';
import { useFetch } from '../hooks/useFetch.js';
import {
  contact,
  CONTACT_PAGE_CONTENT,
  MARQUEE_SERVICES,
} from '../data/siteContent.js';
import { SectionHeading } from '../components/common/SectionHeading.jsx';
import { Reveal } from '../components/common/Reveal.jsx';
import './ContactPage.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  message: '',
  website: '', // Honeypot field
};

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please tell us a bit about your project.';
  }

  return errors;
}

export function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success' | 'error', text: string }
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  const { data: categories } = useFetch('/categories');

  const serviceOptions =
    Array.isArray(categories) && categories.length > 0
      ? categories.map((cat) => ({ value: cat.slug, label: cat.name }))
      : MARQUEE_SERVICES.map((name) => ({ value: name, label: name }));

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Silently skip the network request if the hidden honeypot field was filled by a bot
    if (form.website.trim()) {
      setForm(INITIAL_FORM);
      setSubmitStatus({
        type: 'success',
        text: 'Thank you! Your inquiry has been received.',
      });
      return;
    }

    const errors = validateForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setSubmitStatus(null);

    try {
      await apiPost('/inquiries', {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        projectType: form.projectType,
        message: form.message.trim(),
        website: form.website,
      });

      setForm(INITIAL_FORM);
      setFieldErrors({});
      setSubmitStatus({
        type: 'success',
        text: 'Thank you! Your inquiry has been saved and Pranav will review it soon.',
      });
    } catch (err) {
      const friendlyMessage =
        err.status === 429
          ? 'You have sent several inquiries recently. Please wait a few minutes before submitting again, or reach out directly via WhatsApp or email.'
          : err.message || 'Unable to send inquiry right now. Please try again.';

      setSubmitStatus({
        type: 'error',
        text: friendlyMessage,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const socialLinks = [
    { label: 'WhatsApp', href: contact.whatsappUrl, icon: MessageCircle },
    { label: 'Instagram', href: contact.instagramUrl, icon: Instagram },
    { label: 'Behance', href: contact.behanceUrl, icon: Palette },
    { label: 'LinkedIn', href: contact.linkedinUrl, icon: Linkedin },
  ];

  return (
    <section className="container section contact-page">
      <Reveal>
        <SectionHeading
          eyebrow={CONTACT_PAGE_CONTENT.eyebrow}
          title={CONTACT_PAGE_CONTENT.title}
          italicWord={CONTACT_PAGE_CONTENT.italicWord}
          subtitle={CONTACT_PAGE_CONTENT.subtitle}
        />
      </Reveal>

      <div className="contact-layout">
        {/* Form Card */}
        <Reveal delay={0.06} className="contact-form-col">
          <form className="surface-card contact-form" onSubmit={handleSubmit} noValidate>
            {/* Hidden honeypot input for bot detection */}
            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <div className="contact-form__row">
              <div className="contact-field">
                <label htmlFor="contact-name" className="contact-field__label">
                  Name <span className="contact-field__req">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.name)}
                  className={`contact-input ${fieldErrors.name ? 'contact-input--error' : ''}`}
                />
                {fieldErrors.name && (
                  <span className="contact-field__error" role="alert">
                    {fieldErrors.name}
                  </span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email" className="contact-field__label">
                  Email <span className="contact-field__req">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.email)}
                  className={`contact-input ${fieldErrors.email ? 'contact-input--error' : ''}`}
                />
                {fieldErrors.email && (
                  <span className="contact-field__error" role="alert">
                    {fieldErrors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="contact-form__row">
              <div className="contact-field">
                <label htmlFor="contact-phone" className="contact-field__label">
                  Phone <span className="contact-field__opt">(optional)</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 ..."
                  value={form.phone}
                  onChange={handleChange}
                  className="contact-input"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-project-type" className="contact-field__label">
                  Project Type
                </label>
                <select
                  id="contact-project-type"
                  name="projectType"
                  value={form.projectType}
                  onChange={handleChange}
                  className="contact-input contact-select"
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message" className="contact-field__label">
                Message <span className="contact-field__req">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell me about your project, goals, and timeline..."
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.message)}
                className={`contact-input contact-textarea ${
                  fieldErrors.message ? 'contact-input--error' : ''
                }`}
              />
              {fieldErrors.message && (
                <span className="contact-field__error" role="alert">
                  {fieldErrors.message}
                </span>
              )}
            </div>

            {submitStatus && (
              <div
                className={`contact-toast ${
                  submitStatus.type === 'success'
                    ? 'contact-toast--success'
                    : 'contact-toast--error'
                }`}
                role={submitStatus.type === 'error' ? 'alert' : 'status'}
              >
                {submitStatus.type === 'success' ? (
                  <CheckCircle2 size={18} aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} aria-hidden="true" />
                )}
                <span>{submitStatus.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn btn-silver contact-submit"
            >
              <Send size={16} aria-hidden="true" />
              <span>{submitting ? 'Sending...' : 'Send inquiry'}</span>
            </button>
          </form>
        </Reveal>

        {/* Direct Contact Side Panel */}
        <Reveal delay={0.12} className="contact-side-col">
          <aside className="surface-card contact-side">
            <div className="contact-availability">
              <span className="contact-availability__dot" aria-hidden="true" />
              <span>{contact.availability}</span>
            </div>

            <div className="contact-side__block">
              <span className="eyebrow">Direct Email</span>
              <div className="contact-email-box">
                <a href={`mailto:${contact.email}`} className="contact-email-box__link">
                  <Mail size={16} aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-ghost contact-copy-btn"
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="contact-side__block">
              <span className="eyebrow">Connect</span>
              <ul className="contact-socials">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-social-row"
                      >
                        <span className="contact-social-row__left">
                          <Icon size={17} aria-hidden="true" />
                          <span>{item.label}</span>
                        </span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
