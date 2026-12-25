import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { PACKAGES } from '../data';
import { useStore } from '../context/StoreContext';
import { PackageCard } from '../components/PackageCard';

export function WishlistPage() {
  const { wishlist } = useStore();
  const savedPackages = PACKAGES.filter((pkg) => wishlist.includes(pkg.id));

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Saved trips</span>
          <h1>
            Your shortlist of <em>somewheres.</em>
          </h1>
          <p>
            Tap the heart on any holiday to keep it here. When you are ready, pick up where you
            left off.
          </p>
        </div>
      </section>

      <section className="container bookings-content">
        {savedPackages.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">
              <Heart size={26} />
            </span>
            <h2>Nothing saved just yet.</h2>
            <p>
              Browse the collection and tap the heart on the trips you like. They will wait for
              you here — even after you close the tab.
            </p>
            <Link to="/packages" className="btn btn-dark">
              Explore holidays <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <>
            <div className="results-head">
              <p>
                <strong>{savedPackages.length}</strong>{' '}
                {savedPackages.length === 1 ? 'saved holiday' : 'saved holidays'}
              </p>
              <Link to="/packages" className="text-link">
                Find more holidays <ArrowRight size={16} />
              </Link>
            </div>
            <div className="pkg-grid">
              {savedPackages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
