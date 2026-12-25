import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  MapPin,
  Printer,
  ReceiptText,
  XCircle,
} from 'lucide-react';
import { getPackageById } from '../data';
import { useStore } from '../context/StoreContext';
import { ADDONS, ROOM_TYPES, formatDate, formatDateTime, inr } from '../lib/format';

export function BookingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const { bookings, cancelBooking } = useStore();
  const [confirmingCancel, setConfirmingCancel] = useState(false);

  const booking = bookings.find((item) => item.id === id);

  if (!booking) {
    return (
      <section className="container">
        <div className="empty-state not-found">
          <span className="empty-icon">
            <ReceiptText size={26} />
          </span>
          <h1>We couldn&apos;t find that booking.</h1>
          <p>
            It may have been created in another browser, or the reference may be mistyped. Your
            demo bookings live only in this browser.
          </p>
          <Link to="/my-bookings" className="btn btn-dark">
            View my bookings <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    );
  }

  const pkg = getPackageById(booking.packageId);
  const isNew = searchParams.get('new') === '1' && booking.status === 'confirmed';
  const isCancelled = booking.status === 'cancelled';
  const roomLabel =
    ROOM_TYPES.find((room) => room.id === booking.roomType)?.label ?? 'Comfort';
  const addonNames = ADDONS.filter((addon) => booking.addons.includes(addon.id)).map(
    (addon) => addon.label,
  );
  const guestCount = booking.adults + booking.children;

  const handleCancel = () => {
    cancelBooking(booking.id);
    setConfirmingCancel(false);
  };

  return (
    <div className="container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/my-bookings">My bookings</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{booking.id}</span>
      </nav>

      <Link to="/my-bookings" className="back-link">
        <ArrowLeft size={15} /> All bookings
      </Link>

      {isNew && (
        <div className="success-banner" role="status">
          <span className="success-icon">
            <CheckCircle2 size={26} />
          </span>
          <div>
            <h2>You&apos;re going to {booking.destination}!</h2>
            <p>
              Your demo booking is confirmed and saved in this browser. Keep the reference{' '}
              <strong>{booking.id}</strong> handy. Remember, no payment was collected and no real
              reservation was made.
            </p>
          </div>
        </div>
      )}

      {isCancelled && (
        <div className="cancelled-banner" role="status">
          <span className="cancelled-icon">
            <XCircle size={24} />
          </span>
          <div>
            <h2>This booking has been cancelled.</h2>
            <p>
              Reference <strong>{booking.id}</strong> is no longer active. In this demo, no
              payment was collected, so there is nothing to refund. You can book the trip again
              at any time.
            </p>
          </div>
        </div>
      )}

      <div className="booking-detail-layout">
        <div>
          <article className="ticket">
            <div className="ticket-top">
              <img src={booking.packageImage} alt="" />
              <div className="ticket-info">
                <div className="ticket-ref">
                  <span className={`status-pill status-pill--${booking.status}`}>
                    {booking.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
                  </span>
                  <span>Booking ref</span>
                  <code>{booking.id}</code>
                </div>
                <h1>{booking.packageTitle}</h1>
                <p className="ticket-dest">
                  <MapPin size={14} /> {booking.destination}
                  {pkg ? ` · ${pkg.nights} nights · ${pkg.days} days` : ''}
                </p>
              </div>
            </div>

            <div className="ticket-section">
              <h3>Trip details</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <small>Travel date</small>
                  <strong>{formatDate(booking.travelDate)}</strong>
                </div>
                <div className="detail-item">
                  <small>Travellers</small>
                  <strong>
                    {booking.adults} {booking.adults === 1 ? 'adult' : 'adults'}
                    {booking.children > 0
                      ? `, ${booking.children} ${booking.children === 1 ? 'child' : 'children'}`
                      : ''}
                  </strong>
                </div>
                <div className="detail-item">
                  <small>Room preference</small>
                  <strong>{roomLabel}</strong>
                </div>
                <div className="detail-item">
                  <small>Booked on</small>
                  <strong>{formatDateTime(booking.createdAt)}</strong>
                </div>
                <div className="detail-item">
                  <small>Payment preference</small>
                  <strong>
                    {booking.paymentOption === 'advance'
                      ? '20% advance (demo)'
                      : 'Full payment (demo)'}
                  </strong>
                </div>
                <div className="detail-item">
                  <small>Booking status</small>
                  <strong>{booking.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}</strong>
                </div>
              </div>
            </div>

            <div className="ticket-section">
              <h3>Lead traveller</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <small>Full name</small>
                  <strong>{booking.lead.fullName}</strong>
                </div>
                <div className="detail-item">
                  <small>Email address</small>
                  <strong>{booking.lead.email}</strong>
                </div>
                <div className="detail-item">
                  <small>Mobile number</small>
                  <strong>{booking.lead.phone}</strong>
                </div>
                <div className="detail-item">
                  <small>Traveling from</small>
                  <strong>{booking.lead.city || 'Not specified'}</strong>
                </div>
              </div>
            </div>

            <div className="ticket-section">
              <h3>Extras &amp; special requests</h3>
              <div className="detail-grid">
                <div className="detail-item detail-item--wide">
                  <small>Little extras</small>
                  <strong>{addonNames.length > 0 ? addonNames.join(' · ') : 'None added'}</strong>
                </div>
                <div className="detail-item detail-item--wide">
                  <small>Special requests</small>
                  <strong>{booking.specialRequests || 'None'}</strong>
                </div>
              </div>
            </div>
          </article>

          <div className="ticket-actions">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.print()}>
              <Printer size={15} /> Print summary
            </button>
            {pkg && (
              <Link to={`/packages/${pkg.slug}`} className="btn btn-ghost btn-sm">
                View holiday <ArrowRight size={15} />
              </Link>
            )}
            {isCancelled && pkg && (
              <Link to={`/book/${pkg.slug}`} className="btn btn-coral btn-sm">
                Book again <ArrowRight size={15} />
              </Link>
            )}
            {!isCancelled && (
              <button
                type="button"
                className="btn btn-ghost btn-sm danger-ghost"
                onClick={() => setConfirmingCancel(true)}
              >
                <XCircle size={15} /> Cancel booking
              </button>
            )}
          </div>

          {confirmingCancel && !isCancelled && (
            <div className="cancel-box" role="alertdialog" aria-label="Confirm cancellation">
              <p>
                <strong>Cancel booking {booking.id}?</strong> This cannot be undone. In this
                demo no money changes hands.
              </p>
              <div className="cancel-actions">
                <button type="button" className="btn btn-danger btn-sm" onClick={handleCancel}>
                  Yes, cancel booking
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setConfirmingCancel(false)}
                >
                  Keep booking
                </button>
              </div>
            </div>
          )}
        </div>

        <aside className="booking-summary">
          <div className="summary-card">
            <h3 className="summary-title">
              <ReceiptText size={16} /> Price summary
            </h3>

            <div className="summary-meta">
              <span>{guestCount} {guestCount === 1 ? 'traveller' : 'travellers'}</span>
              <span>
                {booking.adults} {booking.adults === 1 ? 'adult' : 'adults'}
                {booking.children > 0
                  ? ` · ${booking.children} ${booking.children === 1 ? 'child' : 'children'}`
                  : ''}
              </span>
            </div>

            <div className="price-lines">
              <div className="price-line">
                <span>Adult fare</span>
                <strong>{inr(booking.price.adultsTotal)}</strong>
              </div>
              {booking.children > 0 && (
                <div className="price-line">
                  <span>Child fare</span>
                  <strong>{inr(booking.price.childrenTotal)}</strong>
                </div>
              )}
              {booking.price.roomSurcharge > 0 && (
                <div className="price-line">
                  <span>{roomLabel} room upgrade</span>
                  <strong>+{inr(booking.price.roomSurcharge)}</strong>
                </div>
              )}
              {booking.price.addonLines.map((line) => (
                <div key={line.id} className="price-line">
                  <span>{line.label}</span>
                  <strong>+{inr(line.amount)}</strong>
                </div>
              ))}
              <div className="price-line">
                <span>Taxes &amp; fees (5% GST)</span>
                <strong>{inr(booking.price.taxes)}</strong>
              </div>
            </div>

            <div className="summary-total">
              <div className="total-row">
                <span>Total trip cost</span>
                <strong>{inr(booking.price.total)}</strong>
              </div>
              <div className="due-row">
                <span>Amount paid (demo)</span>
                <span>{inr(booking.price.amountPaid)}</span>
              </div>
              {booking.price.balance > 0 && (
                <div className="price-line">
                  <span>Balance (not collected)</span>
                  <strong>{inr(booking.price.balance)}</strong>
                </div>
              )}
            </div>

            <p className="demo-note">
              <Info size={15} />
              <span>
                Demo only: no payment was collected. In a live booking, a receipt and itinerary
                would arrive by email.
              </span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
