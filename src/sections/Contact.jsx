import { useState } from 'react';
import {
  FaCheckCircle,
  FaEnvelope,
  FaExclamationCircle,
  FaGithub,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhoneAlt,
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlowCard from '../components/GlowCard';
import Reveal from '../components/Reveal';

// Optional: set VITE_CONTACT_ENDPOINT in a .env file to post messages to a
// form service (for example Formspree). Without it, the visitor's email app opens.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.message.trim().length < 10) errors.message = 'Please write a message of at least 10 characters.';
  return errors;
}

export default function Contact({ data }) {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ type: 'error', text: 'Please fix the highlighted fields and try again.' });
      return;
    }

    // Option A: send to a form service.
    if (ENDPOINT) {
      setStatus({ type: 'sending', text: 'Sending your message...' });
      try {
        const response = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!response.ok) throw new Error('Request failed');
        setValues({ name: '', email: '', message: '' });
        setStatus({ type: 'success', text: 'Thank you. Your message has been sent.' });
      } catch {
        setStatus({
          type: 'error',
          text: `Your message could not be sent. Please email me directly at ${data.email}.`,
        });
      }
      return;
    }

    // Option B (default): open the visitor's email app with the message pre-filled.
    const subject = encodeURIComponent(`Portfolio enquiry from ${values.name.trim()}`);
    const body = encodeURIComponent(`${values.message.trim()}\n\nFrom: ${values.name.trim()} (${values.email.trim()})`);
    window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
    setStatus({ type: 'success', text: 'Your email app should open with the message ready to send.' });
  };

  const sending = status.type === 'sending';

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          id="contact-title"
          title="Contact"
          subtitle="Have a role, project or question in mind? Send me a message and I will reply as soon as I can."
        />

        <div className="row g-4">
          <div className="col-lg-5">
            <Reveal>
              <GlowCard className="contact-info">
                <ul className="contact-info__list">
                  <li>
                    <span className="icon-badge" aria-hidden="true">
                      <FaEnvelope />
                    </span>
                    <div>
                      <span className="contact-info__label">Email</span>
                      <a href={`mailto:${data.email}`}>{data.email}</a>
                    </div>
                  </li>
                  <li>
                    <span className="icon-badge" aria-hidden="true">
                      <FaPhoneAlt />
                    </span>
                    <div>
                      <span className="contact-info__label">Phone</span>
                      <a href={`tel:${data.phone.href}`}>{data.phone.display}</a>
                    </div>
                  </li>
                  <li>
                    <span className="icon-badge" aria-hidden="true">
                      <FaMapMarkerAlt />
                    </span>
                    <div>
                      <span className="contact-info__label">Location</span>
                      <span>{data.location}</span>
                    </div>
                  </li>
                </ul>

                <div className="contact-info__social">
                  <span className="contact-info__label">Find me online</span>
                  <ul className="social-list">
                    <li>
                      <a href={data.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                        <FaGithub aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a href={data.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                        <FaLinkedinIn aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>
              </GlowCard>
            </Reveal>
          </div>

          <div className="col-lg-7">
            <Reveal delay={100}>
              <GlowCard as="form" className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="contact-name" className="field__label">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      className={`field__control ${errors.name ? 'has-error' : ''}`}
                      value={values.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="field__error">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="contact-email" className="field__label">
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={`field__control ${errors.email ? 'has-error' : ''}`}
                      value={values.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="field__error">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="col-12">
                    <label htmlFor="contact-message" className="field__label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="6"
                      className={`field__control ${errors.message ? 'has-error' : ''}`}
                      value={values.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="field__error">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="col-12 contact-form__footer">
                    <button type="submit" className="btn-glow" disabled={sending}>
                      <FaPaperPlane aria-hidden="true" /> {sending ? 'Sending...' : 'Send message'}
                    </button>
                    <p
                      className={`contact-form__status is-${status.type}`}
                      role="status"
                      aria-live="polite"
                    >
                      {status.type === 'success' && <FaCheckCircle aria-hidden="true" />}
                      {status.type === 'error' && <FaExclamationCircle aria-hidden="true" />}
                      {status.text}
                    </p>
                  </div>
                </div>
              </GlowCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
