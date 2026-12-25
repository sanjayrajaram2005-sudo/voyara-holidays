import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  Heart,
  Hotel,
  Info,
  MapPin,
  PhoneCall,
  Plus,
  Star,
  Users,
  X,
} from 'lucide-react';
import { PACKAGES, getPackage } from '../data';
import { useStore } from '../context/StoreContext';
import { inr } from '../lib/format';
import { PackageCard } from '../components/PackageCard';

export function PackageDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const pkg = getPackage(slug ?? '');
  const { isSaved, toggleWishlist } = useStore();
  const [openDay, setOpenDay] = useState<number | null>(0);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    setOpenDay(0);
    setLightbox(null);
  }, [slug]);

  useEffect(() => {
    if (!lightbox) return undefined;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', handleKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightbox]);

  if (!pkg) {
    return (
      <section className="container">
        <div className="empty-state not-found">
          <span className="empty-icon">
            <MapPin size={26} />
          </span>
          <h1>We couldn&apos;t find that holiday.</h1>
          <p>The link may be old, or the trip may have moved. Browse the full collection instead.</p>
          <Link to="/packages" className="btn btn-dark">
            Browse all holidays <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    );
  }

  const saved = isSaved(pkg.id);
  const related = PACKAGES.filter(
    (item) =>
      item.id !== pkg.id && item.categories.some((category) => pkg.categories.includes(category)),
  ).slice(0, 3);
  const gallery = pkg.gallery.slice(0, 3);
  const galleryClass = gallery.length === 1 ? 'one' : gallery.length === 2 ? 'two' : 'three';

  return (
    <article className="package-detail">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/packages">Packages</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{pkg.title}</span>
        </nav>

        <header className="detail-head">
          <div>
            <div className="badge-row">
              {pkg.badge && <span className="badge badge--coral">{pkg.badge}</span>}
              {pkg.categories.map((category) => (
                <span key={category} className="badge">
                  {category}
                </span>
              ))}
            </div>
            <h1>{pkg.title}</h1>
            <p className="detail-tagline">{pkg.tagline}</p>
            <div className="detail-meta">
              <span>
                <MapPin size={15} /> {pkg.places}
              </span>
              <span>
                <Star size={15} fill="currentColor" /> {pkg.rating.toFixed(1)} ({pkg.reviewCount}{' '}
                reviews)
              </span>
              <span>
                <Clock size={15} /> {pkg.nights} nights · {pkg.days} days
              </span>
            </div>
          </div>

          <div className="detail-actions">
            <button
              type="button"
              className={`save-btn ${saved ? 'is-saved' : ''}`}
              onClick={() => toggleWishlist(pkg)}
              aria-pressed={saved}
            >
              <Heart size={17} fill={saved ? 'currentColor' : 'none'} />
              {saved ? 'Saved' : 'Save trip'}
            </button>
            <Link to={`/book/${pkg.slug}`} className="btn btn-coral btn-sm">
              Book now <ArrowRight size={15} />
            </Link>
          </div>
        </header>

        <div className={`detail-gallery detail-gallery--${galleryClass}`}>
          {gallery.map((image, index) => (
            <button
              key={image}
              type="button"
              className="g-item"
              onClick={() => setLightbox(image)}
              aria-label={`Open photo ${index + 1} of ${pkg.title}`}
            >
              <img
                src={image}
                alt={`${pkg.title} — view ${index + 1}`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              <span className="g-expand">
                <Plus size={13} /> View photo
              </span>
            </button>
          ))}
        </div>

        <div className="detail-layout">
          <div className="detail-main">
            <div className="fact-grid">
              <div className="fact">
                <Clock size={20} />
                <div>
                  <small>Duration</small>
                  <strong>
                    {pkg.nights} nights · {pkg.days} days
                  </strong>
                </div>
              </div>
              <div className="fact">
                <Hotel size={20} />
                <div>
                  <small>Stay</small>
                  <strong>{pkg.hotelCategory}</strong>
                </div>
              </div>
              <div className="fact">
                <Users size={20} />
                <div>
                  <small>Group size</small>
                  <strong>{pkg.groupSize}</strong>
                </div>
              </div>
              <div className="fact">
                <CalendarDays size={20} />
                <div>
                  <small>Best time</small>
                  <strong>{pkg.bestTime}</strong>
                </div>
              </div>
            </div>

            <section className="content-block">
              <span className="eyebrow">The trip</span>
              <h2>
                A holiday that unfolds <em>slowly.</em>
              </h2>
              <p>{pkg.overview}</p>
              <ul className="highlights">
                {pkg.highlights.map((highlight) => (
                  <li key={highlight}>
                    <Check size={16} /> {highlight}
                  </li>
                ))}
              </ul>
            </section>

            <section className="content-block">
              <span className="eyebrow">Day by day</span>
              <h2>
                Your itinerary, <em>at a glance.</em>
              </h2>
              <p>
                Tap a day to see what it holds. Every plan can be adjusted before you book — just
                tell your travel expert what you would like to change.
              </p>

              <div className="itinerary">
                {pkg.itinerary.map((day, index) => {
                  const isOpen = openDay === index;
                  return (
                    <div key={day.day} className={`day ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        className="day-toggle"
                        onClick={() => setOpenDay(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        aria-controls={`day-panel-${pkg.slug}-${day.day}`}
                      >
                        <span className="day-num">Day {day.day}</span>
                        <span className="day-title">{day.title}</span>
                        <ChevronDown size={19} />
                      </button>
                      {isOpen && (
                        <div className="day-body" id={`day-panel-${pkg.slug}-${day.day}`}>
                          <p>{day.description}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="content-block">
              <span className="eyebrow">What&apos;s included</span>
              <h2>
                The details, in <em>plain sight.</em>
              </h2>
              <div className="inc-grid">
                <div className="inc-card inc-card--in">
                  <h3>
                    <Check size={17} /> Included in your holiday
                  </h3>
                  <ul>
                    {pkg.inclusions.map((item) => (
                      <li key={item}>
                        <Check size={16} /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="inc-card inc-card--out">
                  <h3>
                    <X size={17} /> Not included
                  </h3>
                  <ul>
                    {pkg.exclusions.map((item) => (
                      <li key={item}>
                        <X size={16} /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          <aside className="detail-sidebar">
            <div className="booking-card">
              <span className="eyebrow">From</span>
              <div className="booking-price">
                <strong>{inr(pkg.price)}</strong>
                <span>/ person</span>
                {pkg.oldPrice && <s>{inr(pkg.oldPrice)}</s>}
              </div>
              {pkg.oldPrice && (
                <span className="save-pill">You save {inr(pkg.oldPrice - pkg.price)} per person</span>
              )}
              <p className="booking-note">
                Includes stay, breakfast, listed experiences and taxes. Child fare is 60% of the
                adult price. Customise dates, room and extras while booking.
              </p>
              <Link to={`/book/${pkg.slug}`} className="btn btn-coral btn-block">
                Book this holiday <ArrowRight size={16} />
              </Link>
              <Link
                to={`/contact?destination=${encodeURIComponent(pkg.destination)}`}
                className="btn btn-ghost btn-block"
              >
                Ask a travel expert
              </Link>

              <ul className="booking-perks">
                <li>
                  <Check size={16} /> Free itinerary customisation
                </li>
                <li>
                  <Check size={16} /> Clear, itemised pricing
                </li>
                <li>
                  <Check size={16} /> 24×7 on-trip support
                </li>
              </ul>

              <div className="booking-help">
                <PhoneCall size={20} />
                <div>
                  <small>Prefer to talk it through?</small>
                  <a href="tel:+919000012345">+91 90000 12345</a>
                </div>
              </div>

              <p className="demo-note">
                <Info size={15} />
                <span>
                  Demo website: no payment is collected and no real reservation is made.
                </span>
              </p>
            </div>
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section section--sand related-section">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">You may also like</span>
                <h2>
                  Other trips with a similar <em>feel.</em>
                </h2>
              </div>
              <Link to="/packages" className="text-link">
                See all holidays <ArrowRight size={16} />
              </Link>
            </div>
            <div className="pkg-grid">
              {related.map((item) => (
                <PackageCard key={item.id} pkg={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${pkg.title} photo gallery`}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="Close photo"
          >
            <X size={22} />
          </button>
          <img src={lightbox} alt={`${pkg.title} enlarged view`} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </article>
  );
}
