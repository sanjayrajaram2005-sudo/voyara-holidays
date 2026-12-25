import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { DESTINATIONS, FAQS, MONTHS } from '../data';
import { useStore, type Enquiry } from '../context/StoreContext';

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  destination: string;
  month: string;
  travellers: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const createInitialForm = (destination: string): ContactFormState => ({
  name: '',
  email: '',
  phone: '',
  destination,
  month: '',
  travellers: '2',
  message: '',
});

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const requestedDestination = searchParams.get('destination') ?? '';
  const presetDestination = DESTINATIONS.some(
    (item) => item.name === requestedDestination,
  )
    ? requestedDestination
    : '';

  const { addEnquiry } = useStore();
  const [form, setForm] = useState<ContactFormState>(() => createInitialForm(presetDestination));
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [submitted, setSubmitted] = useState<Enquiry | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const updateField = <K extends keyof ContactFormState>(
    key: K,
    value: ContactFormState[K],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (errors[key]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Partial<Record<string, string>> = {};

    if (form.name.trim().length < 2) {
      next.name = 'Please tell us your name.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 12) {
      next.phone = 'Enter a 10-digit mobile number (with or without +91).';
    }
    const travellerCount = Number(form.travellers);
    if (!Number.isFinite(travellerCount) || travellerCount < 1 || travellerCount > 20) {
      next.travellers = 'Enter between 1 and 20 travellers.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Tell us a little more (at least 10 characters).';
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const enquiry = addEnquiry({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      destination: form.destination || 'Not sure yet',
      month: form.month || 'Flexible',
      travellers: String(Math.round(travellerCount)),
      message: form.message.trim(),
    });
    setSubmitted(enquiry);
    setForm(createInitialForm(presetDestination));
  };

  const firstName = submitted ? submitted.name.split(' ')[0] : '';

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact &amp; custom trips</span>
          <h1>
            Tell us your travel dream. <em>We&apos;ll take it from there.</em>
          </h1>
          <p>
            Dates not decided? Travelling with a toddler? Want something we have not listed?
            Start here and we will shape it together.
          </p>
        </div>
      </section>

      <section className="container contact-layout">
        <div className="contact-panel">
          <span className="eyebrow eyebrow--light">Talk to a human</span>
          <h2>Real people, easy to reach.</h2>
          <p>
            Call, email or send the form. In a live service, a travel expert would get back to
            you within one working day. This demo saves your enquiry in this browser only.
          </p>

          <div className="contact-methods">
            <div className="contact-method">
              <span className="contact-method-icon">
                <Phone size={19} />
              </span>
              <div>
                <small>Call us</small>
                <a href="tel:+919000012345">+91 90000 12345</a>
              </div>
            </div>
            <div className="contact-method">
              <span className="contact-method-icon">
                <Mail size={19} />
              </span>
              <div>
                <small>Email us</small>
                <a href="mailto:hello@voyaraholidays.com">hello@voyaraholidays.com</a>
              </div>
            </div>
            <div className="contact-method">
              <span className="contact-method-icon">
                <MapPin size={19} />
              </span>
              <div>
                <small>Head office</small>
                <span>128 Race Course Road, Coimbatore, Tamil Nadu 641018</span>
              </div>
            </div>
          </div>

          <p className="contact-hours">Open Monday to Saturday · 9am–8pm IST</p>
        </div>

        <div className="contact-form-card">
          {submitted ? (
            <div className="success-panel" role="status">
              <span className="success-icon success-icon--large">
                <CheckCircle2 size={30} />
              </span>
              <h2>Thank you, {firstName}. Your enquiry is in.</h2>
              <p>
                Reference <strong>{submitted.id}</strong> is saved in this browser. In a live
                service, a travel expert would call or email you within one working day.
              </p>
              <p className="demo-note">
                <Info size={15} />
                <span>
                  Demo only: nothing was sent to our team and no payment is involved.
                </span>
              </p>
              <button
                type="button"
                className="btn btn-coral"
                onClick={() => setSubmitted(null)}
              >
                Send another enquiry <Send size={15} />
              </button>
            </div>
          ) : (
            <>
              <span className="eyebrow">Plan my trip</span>
              <h2>Start with a few details.</h2>
              <p className="form-intro">
                Fields marked optional can wait — we can figure them out together.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="contact-name">Full name</label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(event) => updateField('name', event.target.value)}
                      placeholder="e.g. Ananya Sharma"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="field-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-email">Email address</label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(event) => updateField('email', event.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="field-error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-phone">Mobile number</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(event) => updateField('phone', event.target.value)}
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    />
                    {errors.phone && (
                      <p id="contact-phone-error" className="field-error" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-travellers">Number of travellers</label>
                    <input
                      id="contact-travellers"
                      type="number"
                      min={1}
                      max={20}
                      inputMode="numeric"
                      value={form.travellers}
                      onChange={(event) => updateField('travellers', event.target.value)}
                      aria-invalid={Boolean(errors.travellers)}
                      aria-describedby={
                        errors.travellers ? 'contact-travellers-error' : undefined
                      }
                    />
                    {errors.travellers && (
                      <p id="contact-travellers-error" className="field-error" role="alert">
                        {errors.travellers}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-destination">
                      Destination <span>optional</span>
                    </label>
                    <select
                      id="contact-destination"
                      value={form.destination}
                      onChange={(event) => updateField('destination', event.target.value)}
                    >
                      <option value="">Not sure yet</option>
                      {DESTINATIONS.map((item) => (
                        <option key={item.name} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="contact-month">
                      Travel month <span>optional</span>
                    </label>
                    <select
                      id="contact-month"
                      value={form.month}
                      onChange={(event) => updateField('month', event.target.value)}
                    >
                      <option value="">Flexible</option>
                      {MONTHS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field field--full">
                    <label htmlFor="contact-message">What do you have in mind?</label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(event) => updateField('message', event.target.value)}
                      placeholder="A relaxed 6-day Kerala trip for two, sometime in February. We love good food and quiet stays…"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="field-error" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>

                <button type="submit" className="btn btn-coral btn-block contact-submit">
                  Send my enquiry <Send size={16} />
                </button>
                <p className="form-privacy">
                  <Info size={14} /> Demo only: your enquiry is stored in this browser and is
                  not sent anywhere.
                </p>
              </form>
            </>
          )}
        </div>
      </section>

      <div className="container office-section">
        <h2>Come say hello</h2>
        <div className="office-grid">
          <div className="office-card">
            <span className="office-tag">Head office</span>
            <h3>Coimbatore</h3>
            <p>
              128 Race Course Road,
              <br />
              Coimbatore, Tamil Nadu 641018
            </p>
          </div>
          <div className="office-card">
            <span className="office-tag">Branch</span>
            <h3>Chennai</h3>
            <p>
              12 Nungambakkam High Road,
              <br />
              Chennai, Tamil Nadu 600034
            </p>
          </div>
          <div className="office-card">
            <span className="office-tag">Branch</span>
            <h3>Bengaluru</h3>
            <p>
              408, 100 Feet Road, Indiranagar,
              <br />
              Bengaluru, Karnataka 560038
            </p>
          </div>
        </div>
        <p className="office-note">Demo locations for this project. Phone and email are not monitored.</p>
      </div>

      <section className="section section--sand faq-section">
        <div className="container faq-wrap">
          <div className="section-head section-head--center">
            <div>
              <span className="eyebrow">Good to know</span>
              <h2>
                Questions, <em>answered.</em>
              </h2>
            </div>
            <p>Everything you might want to check before you send an enquiry.</p>
          </div>

          <div className="faq-list">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question} className={`day ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="day-toggle"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                  >
                    <span className="faq-q">{faq.question}</span>
                    <ChevronDown size={19} />
                  </button>
                  {isOpen && (
                    <div className="day-body" id={`faq-panel-${index}`}>
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
