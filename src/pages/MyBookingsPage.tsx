import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Info, MapPin, Ticket, Users } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { dateFromToday, formatDate, inr } from '../lib/format';

export function MyBookingsPage() {
  const { bookings } = useStore();
  const today = dateFromToday(0);

  const upcomingCount = bookings.filter(
    (booking) => booking.status === 'confirmed' && booking.travelDate >= today,
  ).length;
  const cancelledCount = bookings.filter((booking) => booking.status === 'cancelled').length;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">My bookings</span>
          <h1>
            Your trips, <em>all in one place.</em>
          </h1>
          <p>
            View your booking details, print a summary or cancel a trip. Everything here is
            stored in this browser.
          </p>
        </div>
      </section>

      <section className="container bookings-content">
        {bookings.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">
              <Ticket size={26} />
            </span>
            <h2>No bookings yet — your next trip is waiting.</h2>
            <p>
              Pick a holiday, choose your dates and travellers, and confirm a demo booking. It
              will appear here straight away.
            </p>
            <Link to="/packages" className="btn btn-dark">
              Explore holidays <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <>
            <div className="mini-stats">
              <div className="mini-stat">
                <strong>{bookings.length}</strong>
                <span>Total bookings</span>
              </div>
              <div className="mini-stat">
                <strong>{upcomingCount}</strong>
                <span>Upcoming trips</span>
              </div>
              <div className="mini-stat">
                <strong>{cancelledCount}</strong>
                <span>Cancelled</span>
              </div>
            </div>

            <div className="results-head">
              <p>
                <strong>{bookings.length}</strong>{' '}
                {bookings.length === 1 ? 'booking' : 'bookings'} saved in this browser
              </p>
              <Link to="/packages" className="text-link">
                Book another holiday <ArrowRight size={16} />
              </Link>
            </div>

            <div className="bookings-list">
              {bookings.map((booking) => {
                const guests = booking.adults + booking.children;
                return (
                  <Link key={booking.id} to={`/booking/${booking.id}`} className="booking-row">
                    <img src={booking.packageImage} alt="" />
                    <div className="booking-row-info">
                      <div className="ticket-ref">
                        <span className={`status-pill status-pill--${booking.status}`}>
                          {booking.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
                        </span>
                        <code>{booking.id}</code>
                      </div>
                      <h3>{booking.packageTitle}</h3>
                      <div className="booking-row-meta">
                        <span>
                          <MapPin size={14} /> {booking.destination}
                        </span>
                        <span>
                          <CalendarDays size={14} /> {formatDate(booking.travelDate)}
                        </span>
                        <span>
                          <Users size={14} /> {guests} {guests === 1 ? 'traveller' : 'travellers'}
                        </span>
                      </div>
                    </div>
                    <div className="booking-row-right">
                      <small>Total trip cost</small>
                      <strong>{inr(booking.price.total)}</strong>
                      <span className="row-link">
                        View booking <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            <p className="list-note">
              <Info size={15} />
              <span>
                Demo bookings are saved only in this browser. Clearing your browser data removes
                them.
              </span>
            </p>
          </>
        )}
      </section>
    </>
  );
}
