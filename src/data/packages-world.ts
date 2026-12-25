import type { TravelPackage } from './types';

export const WORLD_PACKAGES: TravelPackage[] = [
  {
    id: 'bali-island-escape',
    slug: 'bali-island-escape',
    title: 'Bali Island Escape',
    destination: 'Bali',
    country: 'Indonesia',
    region: 'International',
    places: 'Ubud · Nusa Penida · Seminyak',
    categories: ['Honeymoon', 'Beach', 'Adventure'],
    nights: 5,
    days: 6,
    price: 62500,
    oldPrice: 69900,
    rating: 4.9,
    reviewCount: 186,
    image: '/images/dest-bali.jpg',
    gallery: ['/images/dest-bali.jpg', '/images/bali-2.jpg'],
    badge: 'Honeymoon favourite',
    featured: true,
    months: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    tagline: 'Rice terraces, sea temples and golden-hour beaches.',
    overview:
      'Bali gives you two holidays in one: the green, spiritual heart of Ubud and the easy, sun-soaked coast of Seminyak. In between, a day on Nusa Penida brings cliffs, clear water and views that look almost too good to be real. We balance guided experiences with plenty of free time for villa breakfasts and spontaneous detours.',
    highlights: [
      'Private pool villa for two nights in Ubud',
      'Nusa Penida day trip with Kelingking Beach viewpoint',
      'Tegallalang rice terraces and Tirta Empul temple',
      'Uluwatu Temple and a cliffside Kecak dance',
      'Sunset dinner on Seminyak Beach',
      'Private airport transfers and English-speaking driver',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Bali, transfer to Ubud',
        description:
          'Land at Denpasar airport and meet your private driver for the drive to Ubud. Check in to your pool villa and unwind with a free evening.',
      },
      {
        day: 2,
        title: 'Nusa Penida day trip',
        description:
          'Take an early fast boat to Nusa Penida. Visit Kelingking Beach viewpoint, Broken Beach and Angel’s Billabong, with time for snorkelling and a beach lunch.',
      },
      {
        day: 3,
        title: 'Ubud’s rice terraces and temples',
        description:
          'Explore Tegallalang’s rice terraces, Tirta Empul water temple and the Sacred Monkey Forest. Stop at a local coffee plantation on the way back.',
      },
      {
        day: 4,
        title: 'Ubud to Seminyak',
        description:
          'A leisurely drive to the coast, with a stop at Tanah Lot temple. Check in to your Seminyak hotel and head to the beach for sunset.',
      },
      {
        day: 5,
        title: 'Uluwatu and the southern cliffs',
        description:
          'Visit Uluwatu Temple on the cliff edge and watch a Kecak fire dance at sunset. End the day with a candlelight dinner on Seminyak Beach.',
      },
      {
        day: 6,
        title: 'Fly home',
        description:
          'Enjoy a slow breakfast before your private transfer to Denpasar airport.',
      },
    ],
    inclusions: [
      '5 nights in 4-star hotels including 2 nights in a private pool villa in Ubud',
      'Daily breakfast and 2 dinners',
      'Private airport transfers and sightseeing car with driver',
      'Nusa Penida fast boat, guide and snorkelling equipment',
      'Uluwatu Kecak dance tickets',
      '24×7 on-trip support from the Voyara team',
    ],
    exclusions: [
      'International flights and visa fees',
      'Lunch on all days and dinners not mentioned',
      'Personal expenses, spa treatments and tips',
      'Optional activities and photos by local photographers',
      'Anything not listed under inclusions',
    ],
    hotelCategory: '4-star & pool villa',
    groupSize: '2–8 guests',
    bestTime: 'March – October',
  },
  {
    id: 'maldives-overwater-retreat',
    slug: 'maldives-overwater-retreat',
    title: 'Maldives Overwater Retreat',
    destination: 'Maldives',
    country: 'Maldives',
    region: 'International',
    places: 'Male · North Male Atoll',
    categories: ['Honeymoon', 'Beach'],
    nights: 4,
    days: 5,
    price: 94000,
    oldPrice: 108000,
    rating: 4.9,
    reviewCount: 142,
    image: '/images/dest-maldives.jpg',
    gallery: ['/images/dest-maldives.jpg', '/images/maldives-2.jpg'],
    badge: 'Luxury pick',
    featured: true,
    months: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
    tagline: 'Your own piece of the Indian Ocean, for as long as you can stay.',
    overview:
      'Some holidays are about doing; this one is about being. Wake up to turquoise water, snorkel straight from the deck, take a sunset dolphin cruise and dine under the stars with your feet in the sand. We handle the speedboat timings, resort transfers and small romantic touches so all you need to plan is your next swim.',
    highlights: [
      '4 nights in a resort with beach villa or overwater options',
      'Return speedboat transfers from Male airport',
      'Snorkelling gear and a guided reef session',
      'Sunset dolphin cruise',
      'Romantic dinner for two on one evening',
      'One full day completely at leisure',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Male, speedboat to the resort',
        description:
          'Meet our representative at Velana International Airport and board your speedboat transfer. Check in, unpack and take your first swim before sunset.',
      },
      {
        day: 2,
        title: 'Reef day and dolphin cruise',
        description:
          'Snorkel over the house reef with a marine guide, then relax on the sandbank. In the evening, cruise out to watch dolphins play in the wake of the boat.',
      },
      {
        day: 3,
        title: 'A day of your own',
        description:
          'Sleep in, try kayaking or a spa treatment, or simply read on your deck. In the evening, enjoy a private candlelight dinner on the beach.',
      },
      {
        day: 4,
        title: 'Island time',
        description:
          'Take an optional local-island visit or a sunrise yoga class. The rest of the day is free for the pool, the sea and one more spectacular sunset.',
      },
      {
        day: 5,
        title: 'Speedboat back to Male',
        description:
          'A final breakfast by the water, then your speedboat transfer to the airport for the flight home.',
      },
    ],
    inclusions: [
      '4 nights in a 5-star resort on breakfast and dinner basis',
      'Return speedboat airport transfers',
      'Guided house-reef snorkelling session and snorkelling gear',
      'Sunset dolphin cruise',
      'One romantic beach dinner for two',
      'Resort taxes and 24×7 on-trip support',
    ],
    exclusions: [
      'International flights to and from Male',
      'Overwater villa upgrade (available on request at extra cost)',
      'Lunch on all days and premium beverages',
      'Spa treatments, diving courses and motorised water sports',
      'Tips and personal expenses',
      'Anything not listed under inclusions',
    ],
    hotelCategory: '5-star resort',
    groupSize: '2–6 guests',
    bestTime: 'November – April',
  },
  {
    id: 'dubai-city-of-gold',
    slug: 'dubai-city-of-gold',
    title: 'Dubai City of Gold',
    destination: 'Dubai',
    country: 'UAE',
    region: 'International',
    places: 'Dubai · Abu Dhabi · Desert',
    categories: ['Family', 'City', 'Culture'],
    nights: 4,
    days: 5,
    price: 54900,
    oldPrice: 59900,
    rating: 4.7,
    reviewCount: 168,
    image: '/images/dest-dubai.jpg',
    gallery: ['/images/dest-dubai.jpg', '/images/dubai-2.jpg'],
    badge: 'Family pick',
    featured: true,
    months: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
    tagline: 'The world’s tallest tower, red-dune sunsets and a Marina lit up at night.',
    overview:
      'Dubai is brilliant for families and first-time international travellers: everything works, everything is close and there is something exciting around every corner. Go up Burj Khalifa, spend an evening in the desert, cruise the creek and give the kids a day at the water park. We include the big-ticket tickets in advance so you skip the queues.',
    highlights: [
      'Burj Khalifa 124th floor observation deck (non-peak hours)',
      'Desert safari with dune bashing, camel ride and BBQ dinner',
      'Dhow cruise on Dubai Creek or Marina',
      'Half-day Dubai city tour with guide',
      'Abu Dhabi Grand Mosque and Corniche day trip',
      'Free evening for Global Village or Dubai Mall',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Dubai',
        description:
          'Meet our representative at the airport and transfer to your hotel. In the evening, enjoy a relaxed dhow cruise along the water with dinner on board.',
      },
      {
        day: 2,
        title: 'Dubai city and Burj Khalifa',
        description:
          'A half-day guided city tour covers Jumeirah Mosque, the Dubai Frame and old Dubai. In the late afternoon, head up Burj Khalifa for views over the city and fountain show.',
      },
      {
        day: 3,
        title: 'Desert safari day',
        description:
          'Morning at leisure for the pool or Dubai Mall. Around noon, your desert safari begins with dune bashing, a camel ride, henna and a BBQ dinner under the stars.',
      },
      {
        day: 4,
        title: 'Abu Dhabi day trip',
        description:
          'Drive to Abu Dhabi for the Sheikh Zayed Grand Mosque and the Corniche. Return to Dubai in the evening with time for dinner at leisure.',
      },
      {
        day: 5,
        title: 'Fly home',
        description:
          'Check out after breakfast and transfer to Dubai International Airport for your flight home.',
      },
    ],
    inclusions: [
      '4 nights in a 4-star hotel with daily breakfast',
      'Return private airport transfers',
      'Half-day guided city tour',
      'Burj Khalifa 124th floor tickets (non-peak hours)',
      'Desert safari with dune bashing, BBQ dinner and transfers',
      'Dhow cruise with dinner and Abu Dhabi day trip',
    ],
    exclusions: [
      'International flights and UAE tourist visa fees',
      'Lunch on all days',
      'Theme parks and attractions not listed above',
      'Tourism Dirham city tax payable at the hotel',
      'Tips and personal expenses',
      'Anything not listed under inclusions',
    ],
    hotelCategory: '4-star',
    groupSize: '2–12 guests',
    bestTime: 'October – April',
  },
  {
    id: 'thailand-twin-delight',
    slug: 'thailand-twin-delight',
    title: 'Thailand Twin Delight',
    destination: 'Thailand',
    country: 'Thailand',
    region: 'International',
    places: 'Bangkok · Phuket · Phi Phi',
    categories: ['Beach', 'Family', 'Adventure'],
    nights: 5,
    days: 6,
    price: 49900,
    oldPrice: 55900,
    rating: 4.7,
    reviewCount: 177,
    image: '/images/dest-thailand.jpg',
    gallery: ['/images/dest-thailand.jpg', '/images/thailand-2.jpg'],
    badge: 'City & islands',
    featured: true,
    months: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
    tagline: 'Bangkok’s temples and street food, then Phuket’s turquoise bays.',
    overview:
      'Why choose between a city break and a beach holiday? Start among Bangkok’s golden temples and buzzing markets, then fly south to Phuket for island hopping, longtail boats and seafood dinners by the Andaman Sea. A speedboat day to Phi Phi and Khai Island is the cherry on top.',
    highlights: [
      'Grand Palace and Wat Pho in Bangkok',
      'Longtail boat ride through Bangkok’s canals',
      'Speedboat day trip to Phi Phi and Khai islands',
      'Phuket Old Town heritage walk',
      'Patong Beach evening and seafood dinner',
      'Internal flight from Bangkok to Phuket included',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Bangkok',
        description:
          'Meet our representative and transfer to your hotel. Evening free for a walk through Chinatown or a rooftop viewpoint.',
      },
      {
        day: 2,
        title: 'Bangkok temples and canals',
        description:
          'Visit the Grand Palace and Wat Pho, then take a longtail boat through the canals to Wat Arun. In the evening, explore the Night Market.',
      },
      {
        day: 3,
        title: 'Fly to Phuket',
        description:
          'Transfer to Bangkok airport for your included flight to Phuket. Check in near Patong Beach and spend the evening by the sea.',
      },
      {
        day: 4,
        title: 'Phi Phi and Khai island hopping',
        description:
          'Full-day speedboat tour to Maya Bay, Pileh Lagoon and Khai Island with lunch and snorkelling stops. Evening at leisure in Patong.',
      },
      {
        day: 5,
        title: 'Phuket Old Town and sunsets',
        description:
          'A half-day tour of Phuket Old Town’s colourful Sino-Portuguese streets, then free time. End the day at Promthep Cape for sunset.',
      },
      {
        day: 6,
        title: 'Fly home',
        description:
          'A last Thai breakfast and a private transfer to Phuket airport.',
      },
    ],
    inclusions: [
      '5 nights in 4-star hotels (2 in Bangkok, 3 in Phuket)',
      'Daily breakfast and 2 meals on tour days',
      'Return airport transfers in both cities',
      'Bangkok–Phuket domestic flight (20 kg baggage)',
      'Bangkok temple and canal tour; Phi Phi speedboat tour',
      'Phuket Old Town half-day tour and 24×7 support',
    ],
    exclusions: [
      'International flights and Thai visa fees',
      'National park entry fees payable locally',
      'Meals not mentioned in the itinerary',
      'Water sports, massages and personal expenses',
      'Tips and anything not listed under inclusions',
    ],
    hotelCategory: '4-star',
    groupSize: '2–10 guests',
    bestTime: 'November – April',
  },
  {
    id: 'swiss-alps-dream',
    slug: 'swiss-alps-dream',
    title: 'Swiss Alps Dream',
    destination: 'Switzerland',
    country: 'Switzerland',
    region: 'International',
    places: 'Zurich · Lucerne · Interlaken · Jungfrau',
    categories: ['Honeymoon', 'Adventure', 'Hill Station'],
    nights: 6,
    days: 7,
    price: 148000,
    oldPrice: 165000,
    rating: 4.9,
    reviewCount: 92,
    image: '/images/dest-swiss.jpg',
    gallery: ['/images/dest-swiss.jpg', '/images/swiss-2.jpg'],
    badge: 'Premium escape',
    featured: true,
    months: ['May', 'Jun', 'Jul', 'Aug', 'Sep'],
    tagline: 'Snow-capped peaks, lake towns and trains that feel like a movie.',
    overview:
      'Switzerland is effortless to love. Base yourself in pretty Lucerne and Interlaken, ride cogwheel trains to snowy summits, walk beside waterfalls and take a boat across glassy lakes. Our Travel Pass covers the trains and boats, so you can hop on and off without worrying about tickets. It is a big trip — and worth every rupee.',
    highlights: [
      'Swiss Travel Pass for trains, boats and city transport',
      'Mt Titlis Rotair revolving cable car',
      'Jungfraujoch — Top of Europe',
      'Lucerne’s Chapel Bridge and lake cruise',
      'Lauterbrunnen valley and Staubbach Falls',
      'Free day for paragliding or lake swimming',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Zurich, transfer to Lucerne',
        description:
          'Land at Zurich airport and take the train to Lucerne with your Swiss Travel Pass. Check in and take an evening walk across the Chapel Bridge.',
      },
      {
        day: 2,
        title: 'Mount Titlis',
        description:
          'Travel to Engelberg and ride the revolving Rotair cable car to Mount Titlis. Walk the cliff-top suspension bridge and visit the ice cave before returning to Lucerne.',
      },
      {
        day: 3,
        title: 'Lucerne to Interlaken',
        description:
          'Enjoy a lake cruise and a stroll through Lucerne’s old town, then take the scenic train to Interlaken. Evening free by Lake Thun or Lake Brienz.',
      },
      {
        day: 4,
        title: 'Jungfraujoch, Top of Europe',
        description:
          'Ride the cogwheel train through Kleine Scheidegg to Jungfraujoch. Visit the Sphinx Observatory and Ice Palace, then descend via Lauterbrunnen for a waterfall walk.',
      },
      {
        day: 5,
        title: 'A free day in Interlaken',
        description:
          'Choose your own adventure: paragliding, a cruise on Lake Brienz, a trip to Grindelwald First or simply a long lunch with mountain views.',
      },
      {
        day: 6,
        title: 'Interlaken to Zurich',
        description:
          'Take the train to Zurich via Bern or Lucerne. Check in to your airport hotel and spend the afternoon exploring the old town and Bahnhofstrasse.',
      },
      {
        day: 7,
        title: 'Fly home',
        description:
          'A short train ride to Zurich airport for your flight home.',
      },
    ],
    inclusions: [
      '6 nights in 4-star hotels with daily breakfast',
      '8-day Swiss Travel Pass (second class)',
      'Excursions to Mt Titlis and Jungfraujoch',
      'Lake Lucerne cruise',
      'Airport train transfers and intercity trains',
      '24×7 on-trip support from the Voyara team',
    ],
    exclusions: [
      'International flights and Schengen visa fees',
      'Lunch and dinner on all days',
      'Adventure activities such as paragliding and skydiving',
      'City taxes payable at some hotels',
      'Tips and personal expenses',
      'Anything not listed under inclusions',
    ],
    hotelCategory: '4-star',
    groupSize: '2–8 guests',
    bestTime: 'May – September',
  },
  {
    id: 'singapore-sparkle',
    slug: 'singapore-sparkle',
    title: 'Singapore Sparkle',
    destination: 'Singapore',
    country: 'Singapore',
    region: 'International',
    places: 'Marina Bay · Sentosa · Gardens by the Bay',
    categories: ['Family', 'City', 'Culture'],
    nights: 5,
    days: 6,
    price: 68500,
    oldPrice: 74500,
    rating: 4.8,
    reviewCount: 121,
    image: '/images/dest-singapore.jpg',
    gallery: ['/images/dest-singapore.jpg'],
    badge: 'Kids love it',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    tagline: 'A city that is clean, easy and packed with things to do.',
    overview:
      'Singapore is the family city break that actually feels like a holiday. Mornings start late, the MRT takes you everywhere and the evenings end with light shows over the bay. This trip mixes the big sights — Gardens by the Bay, Sentosa and Universal Studios — with enough free time to swim, shop and eat your way through hawker centres.',
    highlights: [
      'Gardens by the Bay with Supertree Observatory',
      'Universal Studios Singapore full-day ticket',
      'Sentosa Island with cable car and S.E.A. Aquarium',
      'Singapore city tour and Merlion Park',
      'Evening Spectra light and water show at Marina Bay Sands',
      'EZ-Link card for unlimited MRT and bus travel',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Singapore',
        description:
          'Meet our representative at Changi Airport and transfer to your hotel. In the evening, walk around Marina Bay and watch the Spectra light and water show.',
      },
      {
        day: 2,
        title: 'City tour and Gardens by the Bay',
        description:
          'Discover Merlion Park, Chinatown and Little India on a half-day city tour. In the afternoon, explore Gardens by the Bay, including the Flower Dome and Cloud Forest.',
      },
      {
        day: 3,
        title: 'Sentosa Island',
        description:
          'Ride the cable car to Sentosa and spend the day at S.E.A. Aquarium, Palawan Beach and the Skyline Luge. Return by cable car in the evening.',
      },
      {
        day: 4,
        title: 'Universal Studios Singapore',
        description:
          'A full day at Universal Studios with your included one-day pass. Meet the characters, brave the rides and stay for the evening parade.',
      },
      {
        day: 5,
        title: 'Free day for your kind of fun',
        description:
          'Choose between the Singapore Zoo, Orchard Road shopping, a hawker-food trail or a day trip to Johor. Your EZ-Link card makes getting around simple.',
      },
      {
        day: 6,
        title: 'Fly home',
        description:
          'Transfer to Changi Airport with time to visit the Jewel waterfall before your flight.',
      },
    ],
    inclusions: [
      '5 nights in a central 4-star hotel with daily breakfast',
      'Return airport transfers',
      'Half-day city tour and Gardens by the Bay tickets',
      'Sentosa cable car and S.E.A. Aquarium tickets',
      'Universal Studios Singapore one-day pass',
      'EZ-Link card with starter value and 24×7 support',
    ],
    exclusions: [
      'International flights and Singapore visa fees',
      'Lunch and dinner on all days',
      'Attractions and tours not listed above',
      'Travel insurance and personal expenses',
      'Tips and anything not listed under inclusions',
    ],
    hotelCategory: '4-star',
    groupSize: '2–12 guests',
    bestTime: 'All year round',
  },
];
