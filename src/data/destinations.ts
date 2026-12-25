import type { Destination, Faq, Testimonial } from './types';

export const DESTINATIONS: Destination[] = [
  {
    name: 'Kerala',
    country: 'India',
    tagline: 'Backwaters, tea hills and slow mornings.',
    image: '/images/dest-kerala.jpg',
    region: 'India',
  },
  {
    name: 'Bali',
    country: 'Indonesia',
    tagline: 'Temples, rice terraces and surf.',
    image: '/images/dest-bali.jpg',
    region: 'International',
  },
  {
    name: 'Maldives',
    country: 'Maldives',
    tagline: 'Overwater villas and endless blue.',
    image: '/images/dest-maldives.jpg',
    region: 'International',
  },
  {
    name: 'Kashmir',
    country: 'India',
    tagline: 'Shikaras, snow peaks and gardens.',
    image: '/images/dest-kashmir.jpg',
    region: 'India',
  },
  {
    name: 'Dubai',
    country: 'UAE',
    tagline: 'Skyline glamour and desert sunsets.',
    image: '/images/dest-dubai.jpg',
    region: 'International',
  },
  {
    name: 'Andaman',
    country: 'India',
    tagline: 'White sand and coral-blue water.',
    image: '/images/dest-andaman.jpg',
    region: 'India',
  },
  {
    name: 'Rajasthan',
    country: 'India',
    tagline: 'Forts, palaces and royal colour.',
    image: '/images/dest-rajasthan.jpg',
    region: 'India',
  },
  {
    name: 'Thailand',
    country: 'Thailand',
    tagline: 'Golden temples and island hopping.',
    image: '/images/dest-thailand.jpg',
    region: 'International',
  },
  {
    name: 'Himachal',
    country: 'India',
    tagline: 'Pine valleys and Himalayan snow.',
    image: '/images/dest-himachal.jpg',
    region: 'India',
  },
  {
    name: 'Switzerland',
    country: 'Switzerland',
    tagline: 'Alpine villages and scenic trains.',
    image: '/images/dest-swiss.jpg',
    region: 'International',
  },
  {
    name: 'Goa',
    country: 'India',
    tagline: 'Palm-fringed beaches and easy days.',
    image: '/images/dest-goa.jpg',
    region: 'India',
  },
  {
    name: 'Singapore',
    country: 'Singapore',
    tagline: 'Gardens, skylines and family fun.',
    image: '/images/dest-singapore.jpg',
    region: 'International',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Aarthi & Karthik',
    city: 'Coimbatore',
    trip: 'Honeymoon in Bali',
    quote:
      'We told the team we wanted a quiet honeymoon with a little adventure. They planned six days that felt like us — a private villa, a sunrise trek and one perfect candlelight dinner. Not a single detail went wrong.',
  },
  {
    name: 'Ramesh Iyer',
    city: 'Chennai',
    trip: 'Family holiday in Kashmir',
    quote:
      'Travelling with my parents and two children can be tricky. Our trip manager checked in every day and adjusted our plans when Amma needed rest. The houseboat stay was the highlight for all of us.',
  },
  {
    name: 'Divya Nair',
    city: 'Bengaluru',
    trip: 'Andaman with friends',
    quote:
      'From the ferry tickets to the scuba slot, everything was booked before we landed. We just showed up and had fun. The price was clear from the first call — no surprise add-ons later.',
  },
  {
    name: 'Sanjay & Meera',
    city: 'Hyderabad',
    trip: 'Anniversary in the Maldives',
    quote:
      'The team remembered it was our anniversary and arranged a sunset dinner on the beach. Small things like that made the trip. We are already planning our next holiday with Voyara.',
  },
  {
    name: 'Lakshmi Priya',
    city: 'Madurai',
    trip: 'Kerala family break',
    quote:
      'A houseboat, tea gardens and the kids’ first elephant sighting — all in one week. Our driver was patient, the hotels were lovely, and someone was always a phone call away.',
  },
];

export const FAQS: Faq[] = [
  {
    question: 'Is this a real booking?',
    answer:
      'Voyara Holidays is a demonstration website. Bookings and enquiries are saved only in this browser, and no payment is collected. No hotel, airline or tour operator is reserved.',
  },
  {
    question: 'How do I customise a holiday?',
    answer:
      'Send us an enquiry with your dates, group size and what you enjoy. In a live service, a travel expert would shape a plan around you and share a quote within one working day. In this demo, you can also change your dates, room type and extras while booking.',
  },
  {
    question: 'What does the price include?',
    answer:
      'The per-person price covers the stays, breakfast, transport and experiences listed on each package. Flights, visa fees, personal expenses and anything shown under exclusions are not included. Taxes are added in the booking summary.',
  },
  {
    question: 'How are child fares calculated?',
    answer:
      'Children aged 2 to 11 pay 60% of the adult package price. Infants under 2 travel free, but please tell our team so we can arrange cots and seats. For two children, the child fare applies to each child.',
  },
  {
    question: 'Can I cancel a booking?',
    answer:
      'Yes. Open “My bookings”, view the trip and choose “Cancel booking”. The status changes immediately. In a live booking, cancellation charges would depend on how close you are to the travel date and on the hotel and airline rules.',
  },
];
