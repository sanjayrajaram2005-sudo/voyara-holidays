import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, RotateCcw, Search } from 'lucide-react';
import {
  CATEGORIES,
  DESTINATIONS,
  DURATION_OPTIONS,
  MONTHS,
  PACKAGES,
  type Category,
  type Month,
} from '../data';
import { PackageCard } from '../components/PackageCard';

const REGIONS = ['All', 'India', 'International'];
const SORT_OPTIONS = [
  { value: 'popular', label: 'Most loved' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
  { value: 'duration', label: 'Longest first' },
];

export function PackagesPage() {
  const [params, setParams] = useSearchParams();

  const destination = params.get('destination') ?? 'All';
  const category = params.get('category') ?? 'All';
  const month = params.get('month') ?? 'Any';
  const duration = params.get('duration') ?? 'any';
  const region = params.get('region') ?? 'All';
  const q = params.get('q') ?? '';
  const sort = params.get('sort') ?? 'popular';

  const setFilter = (key: string, value: string, fallback: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === fallback) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const clearAll = () => {
    setParams(new URLSearchParams(), { replace: true });
  };

  const activeCount =
    (q.trim() ? 1 : 0) +
    (destination !== 'All' ? 1 : 0) +
    (category !== 'All' ? 1 : 0) +
    (month !== 'Any' ? 1 : 0) +
    (duration !== 'any' ? 1 : 0) +
    (region !== 'All' ? 1 : 0);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    const list = PACKAGES.filter((pkg) => {
      if (destination !== 'All' && pkg.destination !== destination) return false;
      if (category !== 'All' && !pkg.categories.includes(category as Category)) return false;
      if (month !== 'Any' && !pkg.months.includes(month as Month)) return false;
      if (duration === 'short' && pkg.days > 4) return false;
      if (duration === 'medium' && (pkg.days < 5 || pkg.days > 6)) return false;
      if (duration === 'long' && pkg.days < 7) return false;
      if (region === 'India' && pkg.region !== 'India') return false;
      if (region === 'International' && pkg.region !== 'International') return false;
      if (query) {
        const haystack = [
          pkg.title,
          pkg.destination,
          pkg.country,
          pkg.places,
          pkg.tagline,
          pkg.categories.join(' '),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price;
      if (sort === 'price-high') return b.price - a.price;
      if (sort === 'duration') return b.days - a.days || b.rating - a.rating;
      return b.rating - a.rating || b.reviewCount - a.reviewCount;
    });
  }, [destination, category, month, duration, region, q, sort]);

  return (
    <>
      <section className="page-hero packages-hero">
        <div className="container">
          <span className="eyebrow">Curated holidays</span>
          <h1>
            Find your kind of <em>getaway.</em>
          </h1>
          <p>
            Twelve ready-to-book holidays across India and the world. Every one can be tweaked
            for your dates, pace and people.
          </p>
        </div>
      </section>

      <section className="container packages-content">
        <div className="filter-panel" aria-label="Filter holidays">
          <div className="filter-top">
            <div className="search-input-wrap">
              <Search size={17} />
              <input
                type="search"
                value={q}
                onChange={(event) => setFilter('q', event.target.value, '')}
                placeholder="Search trips, places or experiences"
                aria-label="Search holidays"
              />
            </div>

            <div className="region-seg" role="group" aria-label="Filter by region">
              {REGIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={region === item ? 'is-active' : ''}
                  onClick={() => setFilter('region', item, 'All')}
                  aria-pressed={region === item}
                >
                  {item === 'All' ? 'All regions' : item}
                </button>
              ))}
            </div>

            <label className="filter-select filter-select--sort">
              <span>Sort by</span>
              <select
                value={sort}
                onChange={(event) => setFilter('sort', event.target.value, 'popular')}
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="chip-row">
            <span className="chip-row-label">Holiday type</span>
            <button
              type="button"
              className={`chip ${category === 'All' ? 'is-active' : ''}`}
              onClick={() => setFilter('category', 'All', 'All')}
            >
              All
            </button>
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                className={`chip ${category === item ? 'is-active' : ''}`}
                onClick={() => setFilter('category', item, 'All')}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="filter-selects">
            <label className="filter-select">
              <span>Destination</span>
              <select
                value={destination}
                onChange={(event) => setFilter('destination', event.target.value, 'All')}
              >
                <option value="All">Anywhere</option>
                {DESTINATIONS.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-select">
              <span>Month</span>
              <select
                value={month}
                onChange={(event) => setFilter('month', event.target.value, 'Any')}
              >
                <option value="Any">Any month</option>
                {MONTHS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-select">
              <span>Duration</span>
              <select
                value={duration}
                onChange={(event) => setFilter('duration', event.target.value, 'any')}
              >
                {DURATION_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            {activeCount > 0 && (
              <button type="button" className="clear-btn filter-clear" onClick={clearAll}>
                Clear all filters <RotateCcw size={13} />
              </button>
            )}
          </div>
        </div>

        <div className="results-head">
          <p>
            Showing <strong>{filtered.length}</strong> of {PACKAGES.length} holidays
            {activeCount > 0 && (
              <>
                {' '}
                · {activeCount} {activeCount === 1 ? 'filter' : 'filters'} on
              </>
            )}
            {q.trim() && (
              <>
                {' '}
                for <strong>“{q.trim()}”</strong>
              </>
            )}
          </p>
          {activeCount > 0 && (
            <button type="button" className="clear-btn" onClick={clearAll}>
              Reset search <RotateCcw size={13} />
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="pkg-grid">
            {filtered.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">
              <Search size={26} />
            </span>
            <h2>No holidays match those filters yet.</h2>
            <p>
              Try a different month, widen the duration or clear a filter. There are{' '}
              {PACKAGES.length} holidays waiting on the full list.
            </p>
            <button type="button" className="btn btn-dark" onClick={clearAll}>
              Show all holidays <ArrowRight size={16} />
            </button>
          </div>
        )}

        <div className="custom-band">
          <div>
            <h3>Can&apos;t find the perfect fit?</h3>
            <p>
              Tell us your dates, budget and travel style. We build custom itineraries every day.
            </p>
          </div>
          <Link to="/contact" className="btn btn-cream">
            Plan a custom trip <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
