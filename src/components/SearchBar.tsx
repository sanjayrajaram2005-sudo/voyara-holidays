import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Clock3, Compass, MapPin, Search } from 'lucide-react';
import { CATEGORIES, DESTINATIONS, DURATION_OPTIONS, MONTHS } from '../data';

export function SearchBar() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');
  const [category, setCategory] = useState('');
  const [month, setMonth] = useState('');
  const [duration, setDuration] = useState('any');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set('destination', destination);
    if (category) params.set('category', category);
    if (month) params.set('month', month);
    if (duration && duration !== 'any') params.set('duration', duration);
    const query = params.toString();
    navigate(query ? `/packages?${query}` : '/packages');
  };

  return (
    <form className="search-card" onSubmit={handleSubmit} aria-label="Search holidays">
      <label className="search-field">
        <span className="search-field-top">
          <MapPin size={14} /> Destination
        </span>
        <select value={destination} onChange={(event) => setDestination(event.target.value)}>
          <option value="">Anywhere</option>
          {DESTINATIONS.map((item) => (
            <option key={item.name} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
      </label>

      <label className="search-field">
        <span className="search-field-top">
          <Compass size={14} /> Holiday type
        </span>
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">Any type</option>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="search-field">
        <span className="search-field-top">
          <CalendarDays size={14} /> Month
        </span>
        <select value={month} onChange={(event) => setMonth(event.target.value)}>
          <option value="">Any month</option>
          {MONTHS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="search-field">
        <span className="search-field-top">
          <Clock3 size={14} /> Duration
        </span>
        <select value={duration} onChange={(event) => setDuration(event.target.value)}>
          {DURATION_OPTIONS.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>

      <button type="submit" className="btn btn-coral search-submit">
        <Search size={17} /> Search
      </button>
    </form>
  );
}
