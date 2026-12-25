import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { Brand } from './Brand';

const NEWSLETTER_KEY = 'voyara.newsletter.v1';

const readNewsletter = (): string => {
  try {
    return window.localStorage.getItem(NEWSLETTER_KEY) ?? '';
  } catch {
    return '';
  }
};

export function Footer() {
  const [subscribed, setSubscribed] = useState(readNewsletter);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(trimmed);
    try {
      window.localStorage.setItem(NEWSLETTER_KEY, trimmed);
    } catch {
      // Ignore storage failures; the success state still shows.
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand light />
            <p>
              We plan small-batch holidays for people who want to come home with stories, not
              just photos. Handpicked stays, real people on call and prices you can read at a
              glance.
            </p>
            {subscribed ? (
              <p className="newsletter-success">
                You&apos;re on the list, {subscribed.split('@')[0]}. Watch your inbox for a little
                travel inspiration.
              </p>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
                <label htmlFor="newsletter-email" className="newsletter-label">
                  One good travel idea, once a month.
                </label>
                <div className="footer-newsletter">
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'newsletter-error' : undefined}
                  />
                  <button type="submit" aria-label="Subscribe to the newsletter">
                    <ArrowRight size={18} />
                  </button>
                </div>
                {error && (
                  <p id="newsletter-error" className="newsletter-error" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <Link to="/packages">Holiday packages</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/about">About Voyara</Link>
            <Link to="/my-bookings">My bookings</Link>
            <Link to="/wishlist">Saved trips</Link>
          </div>

          <div className="footer-col">
            <h4>Holiday ideas</h4>
            <Link to="/packages?category=Honeymoon">Honeymoons</Link>
            <Link to="/packages?category=Family">Family holidays</Link>
            <Link to="/packages?category=Beach">Beach escapes</Link>
            <Link to="/packages?category=Hill+Station">Hill stations</Link>
            <Link to="/packages?region=India">India holidays</Link>
          </div>

          <div className="footer-col footer-contact">
            <h4>Say hello</h4>
            <a href="tel:+919000012345">
              <Phone size={15} /> +91 90000 12345
            </a>
            <a href="mailto:hello@voyaraholidays.com">
              <Mail size={15} /> hello@voyaraholidays.com
            </a>
            <p>
              <MapPin size={15} />
              <span>
                128 Race Course Road,
                <br />
                Coimbatore, Tamil Nadu 641018
              </span>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Voyara Holidays. A demo travel website.</span>
          <span>
            Bookings and enquiries are saved in this browser only. No payment is collected.
          </span>
        </div>
      </div>
    </footer>
  );
}
