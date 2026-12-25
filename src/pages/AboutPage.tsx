import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Headphones,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';

const VALUES = [
  {
    icon: HeartHandshake,
    title: 'Listen first',
    text: 'We ask about your pace, your people and your budget before we suggest a single hotel.',
  },
  {
    icon: Sparkles,
    title: 'Choose with care',
    text: 'A short list of stays and experiences we would happily book for our own families.',
  },
  {
    icon: ShieldCheck,
    title: 'Price it plainly',
    text: 'One clear number with inclusions written out. No mystery fees at the last step.',
  },
  {
    icon: Headphones,
    title: 'Stay close',
    text: 'The same team stays reachable while you travel, from the first pickup to the last drop.',
  },
];

const PROCESS = [
  {
    number: '01',
    title: 'Tell us the dream',
    text: 'Share your dates, budget, group and the kind of days you want to have.',
  },
  {
    number: '02',
    title: 'We shape a plan',
    text: 'A travel expert puts together a day-by-day itinerary with stays and experiences.',
  },
  {
    number: '03',
    title: 'You tweak it',
    text: 'Swap a hotel, slow a day down or add a surprise. We rework the plan until it feels right.',
  },
  {
    number: '04',
    title: 'You travel, we stay close',
    text: 'Everything is booked before you leave, and someone is on call throughout your trip.',
  },
];

const PROMISES = [
  'No hidden costs, ever',
  'A real person answers the phone',
  'Plans that bend when life does',
];

export function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div>
            <span className="eyebrow">Our story</span>
            <h1>
              We plan holidays the way we would plan <em>our own.</em>
            </h1>
            <p>
              Voyara Holidays is a small, independent travel team based in Coimbatore. We started
              with a simple idea: a holiday should feel like a break from planning, not another
              project to manage.
            </p>
            <div className="hero-actions about-actions">
              <Link to="/packages" className="btn btn-coral">
                Explore holidays <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Talk to our team
              </Link>
            </div>
          </div>

          <div className="about-hero-media">
            <img
              src="/images/about.jpg"
              alt="A travel journal, film camera and map on a table"
            />
            <div className="about-float">
              <span className="why-badge-icon">
                <Star size={18} fill="currentColor" />
              </span>
              <div>
                <strong>12+ years</strong>
                <small>of planning trips people remember</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="stats-band about-stats" aria-label="Voyara in numbers">
          <div className="stat">
            <strong>25,000+</strong>
            <span>travellers hosted</span>
          </div>
          <div className="stat">
            <strong>60+</strong>
            <span>destinations planned</span>
          </div>
          <div className="stat">
            <strong>92%</strong>
            <span>guests who travel with us again</span>
          </div>
          <div className="stat">
            <strong>4.9 / 5</strong>
            <span>average trip rating</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container story-grid">
          <div>
            <span className="eyebrow">How it started</span>
            <h2>
              One borrowed itinerary, and a <em>better idea.</em>
            </h2>
            <p>
              In 2014, a small group of friends and former hoteliers planned a Kerala trip for
              their families. They spent more time comparing spreadsheets than choosing
              houseboats. The trip was wonderful, but the planning was not.
            </p>
            <p>
              That year, they decided to build the travel desk they wished they could call: one
              that listens before it sells, writes prices in plain language and picks up the
              phone when a flight is delayed. We have grown since then — more destinations,
              more guides and a bigger team — but the way we work has not changed.
            </p>
            <p>
              Today we plan honeymoons, family holidays, school trips and company offsites from
              Coimbatore, Chennai and Bengaluru. Every itinerary is still checked by a person,
              and every traveller still gets a number to call.
            </p>
          </div>

          <aside className="promise-card">
            <span className="eyebrow eyebrow--light">
              <Compass size={14} /> Our promise
            </span>
            <h3>Three things you can count on.</h3>
            <ul>
              {PROMISES.map((promise) => (
                <li key={promise}>
                  <span>
                    <Check size={15} />
                  </span>
                  {promise}
                </li>
              ))}
            </ul>
            <p className="promise-signoff">
              — The Voyara team
              <br />
              <small>Coimbatore · Chennai · Bengaluru</small>
            </p>
          </aside>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <div className="section-head section-head--center">
            <div>
              <span className="eyebrow">What we believe</span>
              <h2>
                Good holidays are built on <em>small things.</em>
              </h2>
            </div>
            <p>
              These four habits shape every trip we plan, whether it is a weekend in Goa or two
              weeks in Switzerland.
            </p>
          </div>

          <div className="value-grid">
            {VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="value-card">
                  <span className="value-icon">
                    <Icon size={21} />
                  </span>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">How we work</span>
              <h2>
                From &ldquo;maybe someday&rdquo; to <em>&ldquo;we&apos;re going!&rdquo;</em>
              </h2>
            </div>
            <p>
              Four easy steps, with a real person beside you at each one. No bots, no endless
              forms.
            </p>
          </div>

          <div className="steps-grid">
            {PROCESS.map((step) => (
              <div key={step.number} className="process-card">
                <span className="process-num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>

          <div className="custom-band">
            <div>
              <h3>Ready to start planning?</h3>
              <p>Tell us your dates and what you have in mind. We will take it from there.</p>
            </div>
            <Link to="/contact" className="btn btn-cream">
              Plan my trip <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
