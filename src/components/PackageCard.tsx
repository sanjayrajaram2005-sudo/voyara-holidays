import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Heart, MapPin, Star } from 'lucide-react';
import type { TravelPackage } from '../data/types';
import { useStore } from '../context/StoreContext';
import { inr } from '../lib/format';

export function PackageCard({ pkg }: { pkg: TravelPackage }) {
  const { isSaved, toggleWishlist } = useStore();
  const saved = isSaved(pkg.id);

  return (
    <article className="pkg-card">
      <Link to={`/packages/${pkg.slug}`} className="pkg-media" aria-label={`View ${pkg.title}`}>
        <img src={pkg.image} alt={pkg.title} loading="lazy" />
        {pkg.badge && <span className="pkg-badge">{pkg.badge}</span>}
        <span className="pkg-region">{pkg.region === 'India' ? 'India' : pkg.country}</span>
      </Link>
      <button
        type="button"
        className={`wish-btn ${saved ? 'is-saved' : ''}`}
        onClick={() => toggleWishlist(pkg)}
        aria-label={saved ? `Remove ${pkg.title} from saved trips` : `Save ${pkg.title}`}
        aria-pressed={saved}
      >
        <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
      </button>

      <div className="pkg-body">
        <div className="pkg-meta">
          <span>
            <MapPin size={13} /> {pkg.destination}
          </span>
          <span>
            <Clock size={13} /> {pkg.nights}N · {pkg.days}D
          </span>
        </div>
        <h3>
          <Link to={`/packages/${pkg.slug}`}>{pkg.title}</Link>
        </h3>
        <p className="pkg-places">{pkg.places}</p>
        <div className="pkg-rating">
          <Star size={14} fill="currentColor" />
          {pkg.rating.toFixed(1)} <span>({pkg.reviewCount} reviews)</span>
        </div>
        <div className="pkg-foot">
          <div className="pkg-price">
            <small>From</small>
            <strong>{inr(pkg.price)}</strong> <span className="per">/ person</span>
            {pkg.oldPrice && <s>{inr(pkg.oldPrice)}</s>}
          </div>
          <Link
            to={`/packages/${pkg.slug}`}
            className="round-arrow"
            aria-label={`See details for ${pkg.title}`}
          >
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
    </article>
  );
}
