import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CreditCard,
  Info,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { getPackage } from '../data';
import { useStore } from '../context/StoreContext';
import {
  ADDONS,
  ROOM_TYPES,
  calculatePrice,
  dateFromToday,
  formatDate,
  inr,
  type AddonId,
  type PaymentOption,
  type RoomTypeId,
} from '../lib/format';

interface BookingFormState {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  travelDate: string;
  adults: number;
  children: number;
  roomType: RoomTypeId;
  addons: AddonId[];
  paymentOption: PaymentOption;
  specialRequests: string;
  terms: boolean;
}

type FormErrors = Partial<Record<string, string>>;

const STEPS = ['Traveller details', 'Trip details', 'Review & confirm'];

const createInitialForm = (): BookingFormState => ({
  fullName: '',
  email: '',
  phone: '',
  city: '',
  travelDate: dateFromToday(30),
  adults: 2,
  children: 0,
  roomType: 'standard',
  addons: [],
  paymentOption: 'advance',
  specialRequests: '',
  terms: false,
});

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function BookingPage() {
  const { slug } = useParams<{ slug: string }>();
  const pkg = getPackage(slug ?? '');
  const navigate = useNavigate();
  const { createBooking, notify } = useStore();

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<BookingFormState>(createInitialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const formTopRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);

  const price = useMemo(
    () =>
      pkg
        ? calculatePrice(
            pkg,
            form.adults,
            form.children,
            form.roomType,
            form.addons,
            form.paymentOption,
          )
        : null,
    [pkg, form.adults, form.children, form.roomType, form.addons, form.paymentOption],
  );

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step]);

  if (!pkg || !price) {
    return (
      <section className="container">
        <div className="empty-state not-found">
          <span className="empty-icon">
            <MapPin size={26} />
          </span>
          <h1>That holiday isn&apos;t available to book.</h1>
          <p>Choose a trip from our collection and start your booking from there.</p>
          <Link to="/packages" className="btn btn-dark">
            Browse holidays <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    );
  }

  const minDate = dateFromToday(1);
  const maxDate = dateFromToday(730);
  const advanceAmount = Math.round((price.total * 0.2) / 10) * 10;
  const roomLabel =
    ROOM_TYPES.find((room) => room.id === form.roomType)?.label ?? 'Comfort';
  const selectedAddons = ADDONS.filter((addon) => form.addons.includes(addon.id));

  const updateField = <K extends keyof BookingFormState>(
    key: K,
    value: BookingFormState[K],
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

  const changeCount = (key: 'adults' | 'children', delta: number) => {
    setForm((current) => {
      const minimum = key === 'adults' ? 1 : 0;
      const maximum = key === 'adults' ? 12 : 8;
      const nextValue = Math.min(maximum, Math.max(minimum, current[key] + delta));
      return { ...current, [key]: nextValue };
    });
  };

  const toggleAddon = (id: AddonId) => {
    setForm((current) => ({
      ...current,
      addons: current.addons.includes(id)
        ? current.addons.filter((item) => item !== id)
        : [...current.addons, id],
    }));
  };

  const validateStep = (stepIndex: number): FormErrors => {
    const next: FormErrors = {};
    if (stepIndex === 0) {
      if (form.fullName.trim().length < 2) {
        next.fullName = 'Please enter your full name.';
      }
      if (!EMAIL_PATTERN.test(form.email.trim())) {
        next.email = 'Please enter a valid email address.';
      }
      const digits = form.phone.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 12) {
        next.phone = 'Enter a 10-digit mobile number (with or without +91).';
      }
    }
    if (stepIndex === 1) {
      if (!form.travelDate) {
        next.travelDate = 'Please choose a travel date.';
      } else if (form.travelDate < minDate) {
        next.travelDate = 'Travel date must be at least tomorrow.';
      } else if (form.travelDate > maxDate) {
        next.travelDate = 'Please choose a date within the next two years.';
      }
    }
    if (stepIndex === 2 && !form.terms) {
      next.terms = 'Please tick the box to confirm you understand this is a demo booking.';
    }
    return next;
  };

  const goToStep = (target: number) => {
    setErrors({});
    setStep(target);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const stepErrors = validateStep(step);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) return;

    if (step < 2) {
      setStep(step + 1);
      return;
    }

    const booking = createBooking({
      packageId: pkg.id,
      packageSlug: pkg.slug,
      packageTitle: pkg.title,
      packageImage: pkg.image,
      destination: pkg.destination,
      travelDate: form.travelDate,
      lead: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        city: form.city.trim(),
      },
      adults: form.adults,
      children: form.children,
      roomType: form.roomType,
      addons: form.addons,
      paymentOption: form.paymentOption,
      specialRequests: form.specialRequests.trim(),
      price,
    });
    notify(`Booking ${booking.id} confirmed`);
    navigate(`/booking/${booking.id}?new=1`);
  };

  return (
    <div className="container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/packages">Packages</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/packages/${pkg.slug}`}>{pkg.title}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Book</span>
      </nav>

      <div className="booking-head">
        <span className="eyebrow">Book your holiday</span>
        <h1>
          Let&apos;s get your trip <em>on the calendar.</em>
        </h1>
        <p>Three short steps. No payment needed — this is a demo booking.</p>
      </div>

      <div className="booking-layout">
        <div className="booking-card-form" ref={formTopRef}>
          <div className="steps" aria-label="Booking steps">
            {STEPS.map((label, index) => (
              <Fragment key={label}>
                <div
                  className={`step ${index === step ? 'is-active' : ''} ${
                    index < step ? 'is-done' : ''
                  }`}
                  aria-current={index === step ? 'step' : undefined}
                >
                  <span className="step-dot">
                    {index < step ? <Check size={14} /> : index + 1}
                  </span>
                  <span className="step-label">{label}</span>
                </div>
                {index < STEPS.length - 1 && <span className="step-line" aria-hidden="true" />}
              </Fragment>
            ))}
          </div>

          <div className="demo-banner">
            <Info size={16} />
            <span>
              <strong>Demo booking:</strong> no payment is collected and no real reservation is
              made. Your booking is saved in this browser so you can view or cancel it later.
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {step === 0 && (
              <div className="form-step">
                <h2>Who&apos;s travelling?</h2>
                <p className="form-intro">
                  We&apos;ll use these details for your booking confirmation and travel
                  documents.
                </p>

                <div className="form-grid">
                  <div className="field field--full">
                    <label htmlFor="fullName">Full name</label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(event) => updateField('fullName', event.target.value)}
                      placeholder="e.g. Ananya Sharma"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    />
                    {errors.fullName && (
                      <p id="fullName-error" className="field-error" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="email">Email address</label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(event) => updateField('email', event.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className="field-error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="phone">
                      Mobile number <span>for trip updates</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(event) => updateField('phone', event.target.value)}
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="field-error" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="field field--full">
                    <label htmlFor="city">
                      City you travel from <span>optional</span>
                    </label>
                    <input
                      id="city"
                      type="text"
                      value={form.city}
                      onChange={(event) => updateField('city', event.target.value)}
                      placeholder="e.g. Coimbatore"
                      autoComplete="address-level2"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="form-step">
                <h2>When, and with whom?</h2>
                <p className="form-intro">
                  Pick your date, travellers and room. Add a little extra if you would like.
                </p>

                <div className="form-grid">
                  <div className="field field--full">
                    <label htmlFor="travelDate">Travel date</label>
                    <input
                      id="travelDate"
                      type="date"
                      value={form.travelDate}
                      min={minDate}
                      max={maxDate}
                      onChange={(event) => updateField('travelDate', event.target.value)}
                      aria-invalid={Boolean(errors.travelDate)}
                      aria-describedby={
                        errors.travelDate ? 'travelDate-error' : 'travelDate-hint'
                      }
                    />
                    <p className="field-hint" id="travelDate-hint">
                      Departure date. Choose any day from tomorrow to two years ahead.
                    </p>
                    {errors.travelDate && (
                      <p id="travelDate-error" className="field-error" role="alert">
                        {errors.travelDate}
                      </p>
                    )}
                  </div>

                  <div className="field field--full">
                    <span className="field-label">Travellers</span>
                    <div className="counter-stack">
                      <div className="counter-card" role="group" aria-label="Adults">
                        <div className="counter-info">
                          <strong>Adults</strong>
                          <small>12 years and above</small>
                        </div>
                        <div className="counter-controls">
                          <button
                            type="button"
                            className="counter-btn"
                            onClick={() => changeCount('adults', -1)}
                            disabled={form.adults <= 1}
                            aria-label="Remove one adult"
                          >
                            <Minus size={15} />
                          </button>
                          <span className="counter-val" aria-live="polite">
                            {form.adults}
                          </span>
                          <button
                            type="button"
                            className="counter-btn"
                            onClick={() => changeCount('adults', 1)}
                            disabled={form.adults >= 12}
                            aria-label="Add one adult"
                          >
                            <Plus size={15} />
                          </button>
                        </div>
                      </div>

                      <div className="counter-card" role="group" aria-label="Children">
                        <div className="counter-info">
                          <strong>Children</strong>
                          <small>2–11 years · 60% of adult fare</small>
                        </div>
                        <div className="counter-controls">
                          <button
                            type="button"
                            className="counter-btn"
                            onClick={() => changeCount('children', -1)}
                            disabled={form.children <= 0}
                            aria-label="Remove one child"
                          >
                            <Minus size={15} />
                          </button>
                          <span className="counter-val" aria-live="polite">
                            {form.children}
                          </span>
                          <button
                            type="button"
                            className="counter-btn"
                            onClick={() => changeCount('children', 1)}
                            disabled={form.children >= 8}
                            aria-label="Add one child"
                          >
                            <Plus size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="field field--full">
                    <span className="field-label">Room preference</span>
                    <div className="option-grid">
                      {ROOM_TYPES.map((room) => {
                        const selected = form.roomType === room.id;
                        return (
                          <label
                            key={room.id}
                            className={`option-card ${selected ? 'is-selected' : ''}`}
                          >
                            <input
                              type="radio"
                              name="roomType"
                              value={room.id}
                              checked={selected}
                              onChange={() => updateField('roomType', room.id)}
                            />
                            <strong>{room.label}</strong>
                            <small>{room.description}</small>
                            <span className="option-price">
                              {room.multiplier === 1
                                ? 'Included'
                                : `+${Math.round((room.multiplier - 1) * 100)}% on stay`}
                            </span>
                            <span className="option-check">
                              <Check size={11} />
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="field field--full">
                    <span className="field-label">
                      Little extras <span className="optional">optional</span>
                    </span>
                    <div className="addon-list">
                      {ADDONS.map((addon) => {
                        const selected = form.addons.includes(addon.id);
                        return (
                          <label
                            key={addon.id}
                            className={`addon-row ${selected ? 'is-selected' : ''}`}
                          >
                            <input
                              type="checkbox"
                              checked={selected}
                              onChange={() => toggleAddon(addon.id)}
                            />
                            <span className="addon-box">
                              <Check size={13} />
                            </span>
                            <span className="addon-text">
                              <strong>{addon.label}</strong>
                              <small>{addon.description}</small>
                            </span>
                            <span className="addon-price">
                              +{inr(addon.price)}
                              <small>{addon.per === 'person' ? 'per person' : 'per booking'}</small>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="field field--full">
                    <label htmlFor="specialRequests">
                      Anything we should know? <span>optional</span>
                    </label>
                    <textarea
                      id="specialRequests"
                      rows={3}
                      value={form.specialRequests}
                      onChange={(event) => updateField('specialRequests', event.target.value)}
                      placeholder="Anniversary, dietary needs, early check-in, cot for an infant…"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="form-step">
                <h2>One last look.</h2>
                <p className="form-intro">
                  Check your details, choose how you would like to pay, and confirm.
                </p>

                <div className="review-block">
                  <div className="review-block-head">
                    <h3>Lead traveller</h3>
                    <button type="button" className="link-btn" onClick={() => goToStep(0)}>
                      Edit
                    </button>
                  </div>
                  <dl className="review-list">
                    <div>
                      <dt>Full name</dt>
                      <dd>{form.fullName.trim()}</dd>
                    </div>
                    <div>
                      <dt>Email address</dt>
                      <dd>{form.email.trim()}</dd>
                    </div>
                    <div>
                      <dt>Mobile number</dt>
                      <dd>{form.phone.trim()}</dd>
                    </div>
                    <div>
                      <dt>Traveling from</dt>
                      <dd>{form.city.trim() || 'Not specified'}</dd>
                    </div>
                  </dl>
                </div>

                <div className="review-block">
                  <div className="review-block-head">
                    <h3>Trip details</h3>
                    <button type="button" className="link-btn" onClick={() => goToStep(1)}>
                      Edit
                    </button>
                  </div>
                  <dl className="review-list">
                    <div>
                      <dt>Holiday</dt>
                      <dd>{pkg.title}</dd>
                    </div>
                    <div>
                      <dt>Travel date</dt>
                      <dd>{formatDate(form.travelDate)}</dd>
                    </div>
                    <div>
                      <dt>Travellers</dt>
                      <dd>
                        {form.adults} {form.adults === 1 ? 'adult' : 'adults'}
                        {form.children > 0
                          ? `, ${form.children} ${form.children === 1 ? 'child' : 'children'}`
                          : ''}
                      </dd>
                    </div>
                    <div>
                      <dt>Room preference</dt>
                      <dd>{roomLabel}</dd>
                    </div>
                    <div>
                      <dt>Little extras</dt>
                      <dd>
                        {selectedAddons.length > 0
                          ? selectedAddons.map((addon) => addon.label).join(', ')
                          : 'None added'}
                      </dd>
                    </div>
                    <div>
                      <dt>Special requests</dt>
                      <dd>{form.specialRequests.trim() || 'None'}</dd>
                    </div>
                  </dl>
                </div>

                <div className="review-block">
                  <div className="review-block-head">
                    <h3>Payment preference</h3>
                    <span className="pay-demo-tag">
                      <CreditCard size={13} /> Demo · no charge
                    </span>
                  </div>
                  <div className="pay-options">
                    <label
                      className={`pay-option ${
                        form.paymentOption === 'advance' ? 'is-selected' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentOption"
                        value="advance"
                        checked={form.paymentOption === 'advance'}
                        onChange={() => updateField('paymentOption', 'advance')}
                      />
                      <div>
                        <strong>Reserve with 20%</strong>
                        <small>
                          Pay {inr(advanceAmount)} today (demo) · balance{' '}
                          {inr(price.total - advanceAmount)} before travel
                        </small>
                      </div>
                      <span className="pay-amount">{inr(advanceAmount)}</span>
                    </label>

                    <label
                      className={`pay-option ${
                        form.paymentOption === 'full' ? 'is-selected' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentOption"
                        value="full"
                        checked={form.paymentOption === 'full'}
                        onChange={() => updateField('paymentOption', 'full')}
                      />
                      <div>
                        <strong>Pay in full</strong>
                        <small>Pay {inr(price.total)} today (demo) · nothing due later</small>
                      </div>
                      <span className="pay-amount">{inr(price.total)}</span>
                    </label>
                  </div>
                </div>

                <label className="terms-row">
                  <input
                    type="checkbox"
                    checked={form.terms}
                    onChange={(event) => updateField('terms', event.target.checked)}
                    aria-invalid={Boolean(errors.terms)}
                    aria-describedby={errors.terms ? 'terms-error' : undefined}
                  />
                  <span>
                    I understand this is a demo booking. No payment is taken and no real
                    reservation is made.
                  </span>
                </label>
                {errors.terms && (
                  <p id="terms-error" className="field-error" role="alert">
                    {errors.terms}
                  </p>
                )}
              </div>
            )}

            <div className="form-actions">
              {step > 0 && (
                <button type="button" className="btn btn-ghost" onClick={() => goToStep(step - 1)}>
                  <ArrowLeft size={16} /> Back
                </button>
              )}
              <button type="submit" className="btn btn-coral form-next">
                {step < 2 ? (
                  <>
                    Continue <ArrowRight size={16} />
                  </>
                ) : (
                  <>
                    <Check size={16} /> Confirm booking
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <aside className="booking-summary">
          <div className="summary-card">
            <div className="summary-pkg">
              <img src={pkg.image} alt="" />
              <div>
                <h3>{pkg.title}</h3>
                <p>
                  <MapPin size={12} /> {pkg.destination} · {pkg.nights}N / {pkg.days}D
                </p>
              </div>
            </div>

            <div className="summary-meta">
              <span>
                <CalendarDays size={14} /> {formatDate(form.travelDate) || 'Choose a date'}
              </span>
              <span>
                <Users size={14} /> {form.adults} {form.adults === 1 ? 'adult' : 'adults'}
                {form.children > 0
                  ? ` · ${form.children} ${form.children === 1 ? 'child' : 'children'}`
                  : ''}
              </span>
            </div>

            <div className="price-lines">
              <div className="price-line">
                <span>
                  Adults ({form.adults} × {inr(price.adultFare)})
                </span>
                <strong>{inr(price.adultsTotal)}</strong>
              </div>
              {form.children > 0 && (
                <div className="price-line">
                  <span>
                    Children ({form.children} × {inr(price.childFare)})
                  </span>
                  <strong>{inr(price.childrenTotal)}</strong>
                </div>
              )}
              {price.roomSurcharge > 0 && (
                <div className="price-line">
                  <span>{roomLabel} room upgrade</span>
                  <strong>+{inr(price.roomSurcharge)}</strong>
                </div>
              )}
              {price.addonLines.map((line) => (
                <div key={line.id} className="price-line">
                  <span>{line.label}</span>
                  <strong>+{inr(line.amount)}</strong>
                </div>
              ))}
              <div className="price-line">
                <span>Taxes &amp; fees (5% GST)</span>
                <strong>{inr(price.taxes)}</strong>
              </div>
            </div>

            <div className="summary-total">
              <div className="total-row">
                <span>Total trip cost</span>
                <strong>{inr(price.total)}</strong>
              </div>
              <div className="due-row">
                <span>Due today (demo)</span>
                <span>{inr(price.amountPaid)}</span>
              </div>
              {price.balance > 0 && (
                <div className="price-line">
                  <span>Balance before travel</span>
                  <strong>{inr(price.balance)}</strong>
                </div>
              )}
            </div>

            <p className="demo-note">
              <Info size={15} />
              <span>No payment is collected. This summary is saved with your demo booking.</span>
            </p>
            <div className="secure-line">
              <ShieldCheck size={14} /> Your details stay in this browser.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
