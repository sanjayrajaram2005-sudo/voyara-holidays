import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DESTINATIONS, PACKAGES } from '../data';

const FILTERS = ['All', 'India', 'International'] as const;
type Filter = (typeof FILTERS)[number];

export function DestinationsPage() {
  const [filter, setFilter] = useState<Filter>('All');
  const visible = DESTINATIONS.filter((item) => filter === 'All' || item.region === filter);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Destinations</span>
          <h1>
            Choose a place. We&apos;ll handle <em>the rest.</em>
          </h1>
          <p>
            From backwater villages in Kerala to alpine valleys in Switzerland — here is where
            our travellers are heading right now.
          </p>
        </div>
      </section>

      <section className="container bookings-content">
        <div className="dest-toolbar">
          <div className="tabs" role="group" aria-label="Filter destinations by region">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                className={`tab ${filter === item ? 'is-active' : ''}`}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item === 'All' ? 'All destinations' : item}
              </button>
            ))}
          </div>
          <p>
            <strong>{visible.length}</strong> {visible.length === 1 ? 'destination' : 'destinations'} ·{' '}
            {PACKAGES.length} ready-to-book holidays
          </p>
        </div>

        <div className="destination-grid">
          {visible.map((destination) => {
            const tripCount = PACKAGES.filter(
              (pkg) => pkg.destination === destination.name,
            ).length;
            return (
              <Link
                key={destination.name}
                to={`/packages?destination=${encodeURIComponent(destination.name)}`}
                className="destination-card"
              >
                <img src={destination.image} alt={destination.name} loading="lazy" />
                <span className="pkg-badge">{destination.region === 'India' ? 'India' : 'International'}</span>
                <div className="destination-card-info">
                  <div>
                    <span className="dest-count">
                      {destination.country} · {tripCount} {tripCount === 1 ? 'holiday' : 'holidays'}
                    </span>
                    <h2>{destination.name}</h2>
                    <p>{destination.tagline}</p>
                  </div>
                  <span className="dest-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="custom-band">
          <div>
            <h3>Somewhere else on your mind?</h3>
            <p>
              We plan trips beyond this list too — tell us the place and we will build the
              itinerary.
            </p>
          </div>
          <Link to="/contact" className="btn btn-cream">
            Ask about a destination <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
