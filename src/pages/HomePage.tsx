import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileCheck,
  Headphones,
  Heart,
  Hotel,
  Landmark,
  Mountain,
  Plane,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wallet,
  Waves,
} from 'lucide-react';
import {
  DESTINATIONS,
  HOME_CATEGORIES,
  PACKAGES,
  TESTIMONIALS,
  type Category,
} from '../data';
import { SearchBar } from '../components/SearchBar';
import { PackageCard } from '../components/PackageCard';
import { inr } from '../lib/format';

const CATEGORY_CARDS: { name: Category; icon: typeof Heart; blurb: string }[] = [
  { name: 'Honeymoon', icon: Heart, blurb: 'Slow mornings & private dinners' },
  { name: 'Family', icon: Users, blurb: 'Easy days for every age' },
  { name: 'Beach', icon: Waves, blurb: 'Sand, sea & nothing to do' },
  { name: 'Adventure', icon: Compass, blurb: 'Trails, reefs & new heights' },
  { name: 'Hill Station', icon: Mountain, blurb: 'Cool air & wide views' },
  { name: 'Culture', icon: Landmark, blurb: 'Stories, crafts & kitchens' },
];

const SERVICES = [
  {
    icon: Plane,
    title: 'Flights, sorted',
    text: 'Sensible connections and fare advice for your dates.',
  },
  {
    icon: Hotel,
    title: 'Stays we would book ourselves',
    text: 'Boutique hotels, resorts and homestays we have checked.',
  },
  {
    icon: FileCheck,
    title: 'Visas and permits',
    text: 'Clear document checklists and help with the paperwork.',
  },
  {
    icon: Heart,
    title: 'Honeymoons',
    text: 'Private villas, quiet corners and little surprises.',
  },
  {
    icon: Briefcase,
    title: 'Corporate and groups',
    text: 'Offsites, incentives and conferences handled end to end.',
  },
  {
    icon: ShieldCheck,
    title: 'Travel protection',
    text: 'Insurance options and real help if plans change.',
  },
];

const WHY_FEATURES = [
  {
    icon: Sparkles,
    title: 'Chosen, not listed',
    text: 'Every stay and experience is visited or vetted by our team before it reaches your itinerary.',
  },
  {
    icon: Users,
    title: 'One person, start to finish',
    text: 'A single travel expert plans your trip and stays reachable on call and WhatsApp.',
  },
  {
    icon: Wallet,
    title: 'Prices you can read',
    text: 'Clear inclusions, no hidden fees and a full breakdown before you confirm.',
  },
  {
    icon: Headphones,
    title: 'Support while you travel',
    text: 'Real people on call around the clock, from delayed flights to last-minute plans.',
  },
];

const BENTO_ORDER = ['Kerala', 'Bali', 'Maldives', 'Kashmir', 'Dubai'];

const initials = (name: string): string =>
  name
    .split(' ')
    .filter((word) => word !== '&')
    .slice(0, 2)
    .map((word) => word[0])
    .join('');

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [quoteIndex, setQuoteIndex] = useState(0);

  const tripOfMonth = PACKAGES[0];

  const featuredPackages = useMemo(() => {
    if (activeCategory === 'All') {
      return PACKAGES.filter((pkg) => pkg.featured).slice(0, 6);
    }
    return PACKAGES.filter((pkg) => pkg.categories.includes(activeCategory)).slice(0, 6);
  }, [activeCategory]);

  const bentoDestinations = BENTO_ORDER.flatMap((name) =>
    DESTINATIONS.filter((item) => item.name === name),
  );

  const testimonial = TESTIMONIALS[quoteIndex];

  const showPreviousQuote = () => {
    setQuoteIndex((index) => (index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const showNextQuote = () => {
    setQuoteIndex((index) => (index + 1) % TESTIMONIALS.length);
  };

  return (
    <>
      <section className="hero">
        <div className="hero-bg">
          <img
            src="/images/hero-kerala.jpg"
            alt="A houseboat gliding through palm-lined backwaters in Kerala"
          />
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow eyebrow--light">
              <Sparkles size={14} /> Holidays, handled end to end
            </span>
            <h1>
              Go somewhere <em>worth remembering.</em>
            </h1>
            <p>
              Handpicked stays, private guides and honest prices. We plan the details around
              you — you just show up and travel.
            </p>
            <div className="hero-actions">
              <Link to="/packages" className="btn btn-coral">
                Explore holidays <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="btn btn-glass">
                Plan a custom trip
              </Link>
            </div>
          </div>

          <Link to={`/packages/${tripOfMonth.slug}`} className="hero-postcard">
            <img src={tripOfMonth.image} alt="" />
            <div>
              <span className="postcard-tag">Trip of the month</span>
              <strong>{tripOfMonth.title}</strong>
              <small>
                <Star size={12} fill="currentColor" /> {tripOfMonth.rating} · {tripOfMonth.days}{' '}
                days · from {inr(tripOfMonth.price)}
              </small>
            </div>
          </Link>
        </div>
      </section>

      <div className="container search-section">
        <SearchBar />
      </div>

      <div className="container">
        <div className="stats-band" aria-label="Voyara in numbers">
          <div className="stat">
            <strong>12+</strong>
            <span>years planning holidays</span>
          </div>
          <div className="stat">
            <strong>25,000+</strong>
            <span>happy travellers so far</span>
          </div>
          <div className="stat">
            <strong>60+</strong>
            <span>destinations on our map</span>
          </div>
          <div className="stat">
            <strong>4.9 / 5</strong>
            <span>average trip rating</span>
          </div>
        </div>
      </div>

      <section className="section section--tight">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Pick your pace</span>
              <h2>
                Holidays for every version of <em>you.</em>
              </h2>
            </div>
            <p>
              Whether it is a honeymoon, a family break or a solo reset, start with the kind of
              trip you have in mind.
            </p>
          </div>

          <div className="cat-grid">
            {CATEGORY_CARDS.map((card) => {
              const Icon = card.icon;
              const count = PACKAGES.filter((pkg) => pkg.categories.includes(card.name)).length;
              return (
                <Link
                  key={card.name}
                  to={`/packages?category=${encodeURIComponent(card.name)}`}
                  className="cat-card"
                >
                  <span className="cat-icon">
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3>{card.name}</h3>
                    <small>
                      {card.blurb} · {count} {count === 1 ? 'trip' : 'trips'}
                    </small>
                  </div>
                  <ArrowUpRight size={18} className="cat-arrow" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Curated holidays</span>
              <h2>
                Trips our travellers keep <em>coming back to.</em>
              </h2>
            </div>
            <Link to="/packages" className="text-link">
              View all {PACKAGES.length} holidays <ArrowRight size={16} />
            </Link>
          </div>

          <div className="tabs" role="group" aria-label="Filter featured holidays by type">
            {HOME_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`tab ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="pkg-grid featured-grid">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Where to next?</span>
              <h2>
                A few places we cannot stop <em>talking about.</em>
              </h2>
            </div>
            <Link to="/destinations" className="text-link">
              Explore all destinations <ArrowRight size={16} />
            </Link>
          </div>

          <div className="dest-bento">
            {bentoDestinations.map((destination, index) => {
              const count = PACKAGES.filter(
                (pkg) => pkg.destination === destination.name,
              ).length;
              return (
                <Link
                  key={destination.name}
                  to={`/packages?destination=${encodeURIComponent(destination.name)}`}
                  className={`dest-tile ${index === 0 ? 'dest-tile--large' : ''}`}
                >
                  <img src={destination.image} alt={destination.name} loading="lazy" />
                  <div className="dest-info">
                    <div>
                      <span className="dest-count">
                        {count} {count === 1 ? 'holiday' : 'holidays'}
                      </span>
                      <h3>{destination.name}</h3>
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
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="why-grid">
            <div className="why-media">
              <img
                src="/images/about.jpg"
                alt="A travel journal, camera and map laid out on a table"
                loading="lazy"
              />
              <div className="why-badge">
                <span className="why-badge-icon">
                  <Star size={18} fill="currentColor" />
                </span>
                <div>
                  <strong>4.9 / 5</strong>
                  <small>from 1,800+ traveller reviews</small>
                </div>
              </div>
            </div>

            <div className="why-copy">
              <span className="eyebrow">Why Voyara</span>
              <h2>
                A travel desk that actually <em>picks up the phone.</em>
              </h2>
              <p>
                Anyone can sell you a package. We would rather understand how you like to travel
                — then build the trip around that. It is slower, more personal and far more fun.
              </p>

              <div className="feature-list">
                {WHY_FEATURES.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.title} className="feature">
                      <span className="feature-icon">
                        <Icon size={20} />
                      </span>
                      <h3>{feature.title}</h3>
                      <p>{feature.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">One team, every detail</span>
              <h2>
                More than a holiday <em>package.</em>
              </h2>
            </div>
            <p>
              From the first idea to the ride home, the small things are already taken care of.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="service-card">
                  <span className="service-icon">
                    <Icon size={21} />
                  </span>
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="testimonial-layout">
            <div className="testimonial-intro">
              <span className="eyebrow">Traveller stories</span>
              <h2>
                Postcards from <em>our people.</em>
              </h2>
              <p>
                The best part of our job is hearing what happened after the trip. Here are a few
                notes we are rather proud of.
              </p>
              <div className="testimonial-controls">
                <button
                  type="button"
                  className="slider-btn"
                  onClick={showPreviousQuote}
                  aria-label="Previous traveller story"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  className="slider-btn"
                  onClick={showNextQuote}
                  aria-label="Next traveller story"
                >
                  <ChevronRight size={20} />
                </button>
                <span className="slider-count">
                  {String(quoteIndex + 1).padStart(2, '0')} /{' '}
                  {String(TESTIMONIALS.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            <figure className="testimonial-card" aria-live="polite">
              <Quote size={40} className="quote-mark" aria-hidden="true" />
              <blockquote>{testimonial.quote}</blockquote>
              <figcaption>
                <span className="avatar" aria-hidden="true">
                  {initials(testimonial.name)}
                </span>
                <div>
                  <strong>{testimonial.name}</strong>
                  <span>
                    {testimonial.trip} · {testimonial.city}
                  </span>
                </div>
                <span className="quote-stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={13} fill="currentColor" />
                  ))}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="cta-banner">
            <img src="/images/cta.jpg" alt="" loading="lazy" />
            <span className="eyebrow eyebrow--light">
              <Check size={14} /> No obligation. Just a good conversation.
            </span>
            <h2>
              Tell us where you would <em>rather be.</em>
            </h2>
            <p>
              Share your dates, your people and the kind of holiday you are dreaming of. We will
              shape a plan you will want to book.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-coral">
                Plan my trip <ArrowUpRight size={17} />
              </Link>
              <a href="tel:+919000012345" className="btn btn-glass">
                Call +91 90000 12345
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
