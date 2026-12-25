import type { TravelPackage } from './types';

export const INDIA_PACKAGES: TravelPackage[] = [
  {
    id: 'kerala-backwater-bliss',
    slug: 'kerala-backwater-bliss',
    title: 'Kerala Backwater Bliss',
    destination: 'Kerala',
    country: 'India',
    region: 'India',
    places: 'Kochi · Munnar · Thekkady · Alleppey',
    categories: ['Honeymoon', 'Family', 'Hill Station'],
    nights: 5,
    days: 6,
    price: 34900,
    oldPrice: 39900,
    rating: 4.8,
    reviewCount: 214,
    image: '/images/dest-kerala.jpg',
    gallery: ['/images/dest-kerala.jpg', '/images/kerala-2.jpg', '/images/kerala-3.jpg'],
    badge: 'Bestseller',
    featured: true,
    months: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    tagline: 'Tea hills, spice country and a night on the backwaters.',
    overview:
      'This is the Kerala that stays with you: mist rolling over Munnar’s tea slopes, the smell of cardamom in Thekkady and a private houseboat drifting past palms in Alleppey. The pace is gentle, the stays are warm and every day ends with something good to eat. It is a lovely first trip to Kerala — and just as lovely for a return visit.',
    highlights: [
      'Private houseboat cruise in Alleppey with all meals on board',
      'Tea garden walk and viewpoint stops in Munnar',
      'Spice plantation tour in Thekkady',
      'Fort Kochi heritage walk and Kathakali performance',
      'Private AC car with an English-speaking driver',
      'Slow, flexible mornings — no rushed starts',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Kochi, drive to the tea hills',
        description:
          'Our driver meets you at Kochi airport and takes you on a scenic drive to Munnar. Check in, rest, then take an easy evening walk through the tea gardens near your stay.',
      },
      {
        day: 2,
        title: 'Munnar tea country',
        description:
          'After breakfast, visit the Mattupetty Dam, Echo Point and a working tea museum. The afternoon is free for a slow lunch and views from Top Station.',
      },
      {
        day: 3,
        title: 'Munnar to Thekkady',
        description:
          'Drive down the spice route to Thekkady. Enjoy a guided spice plantation walk and an optional boat ride on Periyar Lake, keeping an eye out for elephants and birds.',
      },
      {
        day: 4,
        title: 'Thekkady to Alleppey',
        description:
          'Head to Alleppey and board your private houseboat around midday. Cruise through narrow canals and wide backwaters while lunch and dinner are cooked on board.',
      },
      {
        day: 5,
        title: 'Alleppey to Kochi',
        description:
          'Disembark after breakfast and drive to Kochi. Explore Fort Kochi, the Chinese fishing nets and St Francis Church, then watch a colourful Kathakali performance.',
      },
      {
        day: 6,
        title: 'Fly home',
        description:
          'A relaxed breakfast, a little last-minute shopping and a transfer to Kochi airport for your flight home.',
      },
    ],
    inclusions: [
      '5 nights in handpicked 4-star equivalent stays including 1 night on a private houseboat',
      'Daily breakfast and all meals on the houseboat',
      'Private air-conditioned car for all transfers and sightseeing',
      'Local English-speaking driver and guided spice plantation walk',
      'All tolls, parking, driver allowance and 5% GST',
      '24×7 on-trip support from the Voyara team',
    ],
    exclusions: [
      'Flights or trains to and from Kochi',
      'Monument entry fees and optional boat rides',
      'Lunch and dinner on non-houseboat days',
      'Personal expenses, tips and travel insurance',
      'Anything not listed under inclusions',
    ],
    hotelCategory: '4-star equivalent',
    groupSize: '2–10 guests',
    bestTime: 'September – March',
  },
  {
    id: 'kashmir-paradise',
    slug: 'kashmir-paradise',
    title: 'Kashmir Paradise',
    destination: 'Kashmir',
    country: 'India',
    region: 'India',
    places: 'Srinagar · Gulmarg · Pahalgam',
    categories: ['Family', 'Honeymoon', 'Hill Station'],
    nights: 5,
    days: 6,
    price: 38500,
    oldPrice: 43900,
    rating: 4.8,
    reviewCount: 203,
    image: '/images/dest-kashmir.jpg',
    gallery: ['/images/dest-kashmir.jpg', '/images/kashmir-2.jpg'],
    badge: 'Traveller favourite',
    featured: true,
    months: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    tagline: 'A shikara at dusk, snow on the peaks and chinar trees all around.',
    overview:
      'Kashmir feels like a postcard that keeps unfolding. You will float on Dal Lake at sunset, ride the gondola up Gulmarg, picnic beside a river in Pahalgam and drink kahwa in a houseboat that has welcomed guests for generations. We keep the driving short, the hotels comfortable and the evenings free for wandering.',
    highlights: [
      'Sunset shikara ride on Dal Lake',
      'Gondola ride in Gulmarg (phase 1)',
      'Day trip to Sonmarg and the Thajiwas glacier foothills',
      'Betaab Valley and Aru Valley in Pahalgam',
      'Mughal gardens of Srinagar — Nishat and Shalimar',
      'Cosy houseboat stay with home-cooked Kashmiri dinners',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Srinagar',
        description:
          'Land at Srinagar airport and transfer to your houseboat or hotel. In the evening, take a shikara ride across Dal Lake as the light turns gold.',
      },
      {
        day: 2,
        title: 'Srinagar’s Mughal gardens',
        description:
          'Visit Nishat Bagh, Shalimar Bagh and the Hazratbal shrine. Spend the afternoon at the local floating market and craft shops with your guide.',
      },
      {
        day: 3,
        title: 'Gulmarg day trip',
        description:
          'Drive through pine forests to Gulmarg. Ride the gondola for wide views of the Pir Panjal range and take an easy walk through the meadows.',
      },
      {
        day: 4,
        title: 'Srinagar to Pahalgam',
        description:
          'Travel to Pahalgam along the Lidder river. Stop at Awantipora ruins, then explore Betaab Valley and Aru Valley at your own pace.',
      },
      {
        day: 5,
        title: 'Sonmarg excursion',
        description:
          'A day trip to Sonmarg, the meadow of gold. Enjoy pony rides or simply sit by the river with a picnic before returning to Srinagar.',
      },
      {
        day: 6,
        title: 'Fly home',
        description:
          'After breakfast, transfer to Srinagar airport with a box of Kashmiri saffron and kahwa for home.',
      },
    ],
    inclusions: [
      '5 nights in 3-star and 4-star properties including 1 night on a deluxe houseboat',
      'Daily breakfast and dinner',
      'Private AC vehicle for all transfers and sightseeing',
      'Shikara ride on Dal Lake and Gulmarg phase-1 gondola tickets',
      'Local guide in Srinagar and Pahalgam',
      'All tolls, parking, driver allowance and 5% GST',
    ],
    exclusions: [
      'Flights to and from Srinagar',
      'Pony rides, sled rides and phase-2 gondola tickets',
      'Lunch on all days and dinner on day 5',
      'Entry fees, tips and personal expenses',
      'Anything not listed under inclusions',
    ],
    hotelCategory: '3-star & 4-star',
    groupSize: '2–12 guests',
    bestTime: 'March – October',
  },
  {
    id: 'andaman-island-trail',
    slug: 'andaman-island-trail',
    title: 'Andaman Island Trail',
    destination: 'Andaman',
    country: 'India',
    region: 'India',
    places: 'Port Blair · Havelock · Neil Island',
    categories: ['Beach', 'Adventure', 'Honeymoon'],
    nights: 4,
    days: 5,
    price: 41900,
    oldPrice: 46900,
    rating: 4.8,
    reviewCount: 154,
    image: '/images/dest-andaman.jpg',
    gallery: ['/images/dest-andaman.jpg', '/images/andaman-2.jpg'],
    badge: 'Island escape',
    featured: true,
    months: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'],
    tagline: 'Barefoot mornings, coral gardens and sunsets that stop the clock.',
    overview:
      'Andaman is where the sea takes over your schedule. Ferry between emerald islands, snorkel over coral gardens at Elephant Beach, watch the sun sink from Radhanagar Beach and learn the stories of Port Blair’s cellular jail. We book the ferries and permits in advance so you can spend your time in the water, not in queues.',
    highlights: [
      'Sunset at Radhanagar Beach on Havelock Island',
      'Snorkelling at Elephant Beach with a certified guide',
      'Ferry rides between Port Blair, Havelock and Neil Island',
      'Cellular Jail entry and light-and-sound show',
      'Natural Bridge and Bharatpur Beach on Neil Island',
      'Free morning to simply relax by the sea',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Port Blair',
        description:
          'Meet our representative at the airport and check in to your hotel. Visit Corbyn’s Cove Beach and the historic Cellular Jail, followed by the evening light-and-sound show.',
      },
      {
        day: 2,
        title: 'Ferry to Havelock Island',
        description:
          'Take a morning ferry to Havelock. Settle into your beachside stay, then head to Radhanagar Beach for one of the best sunsets in India.',
      },
      {
        day: 3,
        title: 'Elephant Beach snorkelling',
        description:
          'A short boat ride and a guided snorkelling session over coral gardens at Elephant Beach. The afternoon is free for kayaking or a lazy lunch.',
      },
      {
        day: 4,
        title: 'Ferry to Neil Island',
        description:
          'Cruise to Neil Island and visit Bharatpur Beach, Laxmanpur Beach and the Natural Bridge. Stay overnight on the island for a quieter evening.',
      },
      {
        day: 5,
        title: 'Return and fly home',
        description:
          'Take the ferry back to Port Blair and transfer to the airport. Extra nights can be added on request.',
      },
    ],
    inclusions: [
      '4 nights in beachside 3-star and 4-star stays',
      'Daily breakfast and dinner',
      'All ferry tickets (Port Blair–Havelock–Neil–Port Blair)',
      'Airport transfers and local sightseeing by AC vehicle',
      'Snorkelling at Elephant Beach with certified instructor and gear',
      'Cellular Jail entry and light-and-sound show tickets',
    ],
    exclusions: [
      'Flights to and from Port Blair',
      'Scuba diving, sea walking and other water sports',
      'Lunch on all days',
      'Camera fees, tips and personal expenses',
      'Anything not listed under inclusions',
    ],
    hotelCategory: '3-star & 4-star',
    groupSize: '2–10 guests',
    bestTime: 'October – May',
  },
  {
    id: 'royal-rajasthan',
    slug: 'royal-rajasthan',
    title: 'Royal Rajasthan',
    destination: 'Rajasthan',
    country: 'India',
    region: 'India',
    places: 'Jaipur · Jodhpur · Udaipur',
    categories: ['Family', 'Culture', 'City'],
    nights: 6,
    days: 7,
    price: 45900,
    oldPrice: 51900,
    rating: 4.8,
    reviewCount: 131,
    image: '/images/dest-rajasthan.jpg',
    gallery: ['/images/dest-rajasthan.jpg', '/images/rajasthan-2.jpg'],
    badge: 'Heritage trail',
    months: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    tagline: 'Pink cities, blue lanes and a palace on every corner.',
    overview:
      'Rajasthan is best seen slowly — with time for fort ramps, rooftop dinners and bazaar browsing. This route links Jaipur’s pink old city, Jodhpur’s blue lanes below Mehrangarh and Udaipur’s lakeside palaces. You travel in a private car with a driver who knows the shortcuts and the best chai stops.',
    highlights: [
      'Amber Fort and Hawa Mahal in Jaipur',
      'Mehrangarh Fort and blue-city walk in Jodhpur',
      'Sunset boat ride on Lake Pichola in Udaipur',
      'City Palace, Jagdish Temple and Saheliyon Ki Bari',
      'Rooftop dinners with fort views',
      'Hands-on block-printing workshop in Jaipur',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Jaipur',
        description:
          'Check in to your heritage-style hotel and take an easy evening walk through the bazaars of the old city. Dinner at a rooftop restaurant with views of Hawa Mahal.',
      },
      {
        day: 2,
        title: 'Jaipur’s forts and palaces',
        description:
          'Explore Amber Fort, Jal Mahal, City Palace and Hawa Mahal with a local guide. End the day with a block-printing workshop.',
      },
      {
        day: 3,
        title: 'Jaipur to Jodhpur',
        description:
          'Drive to the blue city. Visit the royal cenotaphs at Jaswant Thada and wander the lanes of the old town in the late afternoon.',
      },
      {
        day: 4,
        title: 'Mehrangarh and onward to Udaipur',
        description:
          'Start early at Mehrangarh Fort before the crowds arrive. Then drive to Udaipur, stopping at Ranakpur’s marble Jain temple on the way.',
      },
      {
        day: 5,
        title: 'Udaipur, the city of lakes',
        description:
          'Tour the City Palace and Jagdish Temple, stroll through Saheliyon Ki Bari and take a sunset boat ride on Lake Pichola.',
      },
      {
        day: 6,
        title: 'A slow day in Udaipur',
        description:
          'Free morning for art galleries or a cooking class. In the evening, enjoy a folk-dance performance at Bagore Ki Haveli.',
      },
      {
        day: 7,
        title: 'Fly home',
        description:
          'Transfer to Udaipur airport for your flight home, with plenty of stories and miniature paintings in your bag.',
      },
    ],
    inclusions: [
      '6 nights in heritage and 4-star equivalent hotels',
      'Daily breakfast and 3 dinners',
      'Private AC car with experienced driver throughout',
      'Local guides in Jaipur, Jodhpur and Udaipur',
      'Amber Fort, Mehrangarh, City Palace and boat ride tickets',
      'All tolls, parking, driver allowance and 5% GST',
    ],
    exclusions: [
      'Flights or trains to Jaipur and from Udaipur',
      'Monument tickets not listed above and camera fees',
      'Lunch on all days',
      'Tips, shopping and personal expenses',
      'Anything not listed under inclusions',
    ],
    hotelCategory: 'Heritage & 4-star',
    groupSize: '2–10 guests',
    bestTime: 'October – March',
  },
  {
    id: 'himachal-snow-escape',
    slug: 'himachal-snow-escape',
    title: 'Himachal Snow Escape',
    destination: 'Himachal',
    country: 'India',
    region: 'India',
    places: 'Shimla · Manali · Solang Valley',
    categories: ['Hill Station', 'Family', 'Adventure'],
    nights: 5,
    days: 6,
    price: 31900,
    oldPrice: 35900,
    rating: 4.7,
    reviewCount: 146,
    image: '/images/dest-himachal.jpg',
    gallery: ['/images/dest-himachal.jpg', '/images/himachal-2.jpg'],
    badge: 'Mountain air',
    months: ['Mar', 'Apr', 'May', 'Jun', 'Sep', 'Oct', 'Nov', 'Dec'],
    tagline: 'Snowy meadows, pine forests and hot chai by the fire.',
    overview:
      'Himachal is a holiday for the whole family. Ride the toy train into Shimla, throw snowballs in Solang Valley, wander Manali’s old lanes and end each day with a plate of hot food and mountain views. Roads can be winding, so we build in rest stops and keep the itinerary flexible.',
    highlights: [
      'UNESCO-listed Kalka–Shimla toy train ride',
      'The Ridge, Mall Road and Jakhoo Temple in Shimla',
      'Solang Valley snow activities and Atal Tunnel drive',
      'Hadimba Temple and Old Manali cafés',
      'Vashisht hot springs',
      'Bonfire evening at your Manali stay',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Chandigarh, drive to Shimla',
        description:
          'Meet your driver at Chandigarh and drive into the hills. Check in to your Shimla hotel and take a gentle evening stroll along Mall Road.',
      },
      {
        day: 2,
        title: 'Shimla and Kufri',
        description:
          'Visit Kufri for views and pony trails, then return to Shimla for the Ridge, Christ Church and Jakhoo Temple. Evening at leisure.',
      },
      {
        day: 3,
        title: 'Shimla to Manali',
        description:
          'A scenic drive along the Sutlej river to Manali. Stop at Sundernagar Lake and Pandoh Dam for photos and lunch before checking in.',
      },
      {
        day: 4,
        title: 'Solang Valley and Atal Tunnel',
        description:
          'Head up to Solang Valley for snow play or zorbing, then drive through the Atal Tunnel to Sissu for views of the Lahaul range.',
      },
      {
        day: 5,
        title: 'Manali’s old town',
        description:
          'Visit Hadimba Temple, the Tibetan Monastery and Vashisht hot springs. Spend the afternoon browsing Old Manali cafés, with a bonfire evening back at your stay.',
      },
      {
        day: 6,
        title: 'Drive back to Chandigarh',
        description:
          'After breakfast, drive down to Chandigarh airport or railway station for your journey home.',
      },
    ],
    inclusions: [
      '5 nights in 3-star and 4-star hill-view hotels',
      'Daily breakfast and dinner',
      'Private AC vehicle from Chandigarh and back',
      'All sightseeing and transfers as per the itinerary',
      'Bonfire evening in Manali (weather permitting)',
      'All tolls, parking, driver allowance and 5% GST',
    ],
    exclusions: [
      'Flights or trains to and from Chandigarh',
      'Toy train tickets (can be arranged on request)',
      'Snow activities, zorbing and horse riding',
      'Lunch on all days',
      'Tips and personal expenses',
      'Anything not listed under inclusions',
    ],
    hotelCategory: '3-star & 4-star',
    groupSize: '2–12 guests',
    bestTime: 'March – June & September – December',
  },
  {
    id: 'goa-coastal-reset',
    slug: 'goa-coastal-reset',
    title: 'Goa Coastal Reset',
    destination: 'Goa',
    country: 'India',
    region: 'India',
    places: 'North Goa · South Goa',
    categories: ['Beach', 'Family', 'City'],
    nights: 3,
    days: 4,
    price: 17900,
    oldPrice: 20900,
    rating: 4.6,
    reviewCount: 189,
    image: '/images/dest-goa.jpg',
    gallery: ['/images/dest-goa.jpg', '/images/goa-2.jpg'],
    badge: 'Long weekend',
    months: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    tagline: 'Beach shacks, sunset forts and nowhere to rush.',
    overview:
      'Goa in four easy days: a boutique stay near the beach, a day of forts and coves in the north, a slower day of churches and palm-lined sands in the south, and a sunset you will want to repeat. Perfect for a long weekend, a first trip or a reset with friends.',
    highlights: [
      'Sunset at Chapora Fort and Vagator Beach',
      'Fresh seafood lunch at a laid-back beach shack',
      'Basilica of Bom Jesus and Se Cathedral in Old Goa',
      'Free time on Palolem and Baga beaches',
      'Private airport transfers and local sightseeing',
      'Boutique stay within walking distance of the beach',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive and settle in',
        description:
          'Fly into Goa and transfer to your boutique stay. Spend the afternoon on Baga or Calangute beach, then enjoy a relaxed dinner at a beach shack.',
      },
      {
        day: 2,
        title: 'North Goa forts and beaches',
        description:
          'Explore Aguada Fort, Rei Magos Fort and the colourful lanes of Fontainhas. End the day at Chapora Fort for sunset over Vagator Beach.',
      },
      {
        day: 3,
        title: 'Old Goa and the south',
        description:
          'Visit Old Goa’s churches, then drive to Palolem Beach for a slow afternoon of swimming and kayaking. Return to your stay in the evening.',
      },
      {
        day: 4,
        title: 'Fly home',
        description:
          'A late breakfast, a last walk by the sea and a private transfer to the airport.',
      },
    ],
    inclusions: [
      '3 nights in a boutique 3-star stay near the beach',
      'Daily breakfast',
      'Private airport transfers and full-day sightseeing car',
      'Driver cum local guide for North and South Goa days',
      'All tolls, parking and 5% GST',
      '24×7 on-trip support from the Voyara team',
    ],
    exclusions: [
      'Flights to and from Goa',
      'Water sports and adventure activities',
      'Lunch and dinner on all days',
      'Entry fees, tips and personal expenses',
      'Anything not listed under inclusions',
    ],
    hotelCategory: 'Boutique 3-star',
    groupSize: '2–8 guests',
    bestTime: 'November – March',
  },
];
