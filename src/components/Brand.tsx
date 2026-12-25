import { Link } from 'react-router-dom';

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`brand ${light ? 'brand--light' : ''}`} aria-label="Voyara Holidays home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" role="img">
          <circle cx="24" cy="19" r="8.5" fill="#e8b56b" />
          <path
            d="M6 31c6-4.5 11-4.5 18 0s12 4.5 18 0"
            fill="none"
            stroke="#faf6ee"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M6 38c6-4.5 11-4.5 18 0s12 4.5 18 0"
            fill="none"
            stroke="#e2643f"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="brand-text">
        <span className="brand-name">voyara</span>
        <span className="brand-sub">HOLIDAYS</span>
      </span>
    </Link>
  );
}
