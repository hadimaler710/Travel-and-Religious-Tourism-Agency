import { IMG } from "@/lib/images";

export type DestinationCategory =
  | "Spiritual"
  | "City & Culture"
  | "Beach & Islands"
  | "Nature & Mountains";

export type Destination = {
  slug: string;
  name: string;
  country: string;
  category: DestinationCategory;
  tagline: string;
  description: string;
  overview: string;
  image: string;
  gallery: string[];
  bestTime: string;
  highlights: string[];
  /** Only set when the agency provides a starting price. Leave undefined to show "Price on request". */
  startingPrice?: number;
  featured: boolean;
};

export const destinationCategories: DestinationCategory[] = [
  "Spiritual",
  "City & Culture",
  "Beach & Islands",
  "Nature & Mountains",
];

export const categoryBlurb: Record<DestinationCategory, string> = {
  Spiritual: "Sacred journeys to Makkah and Madinah",
  "City & Culture": "Skylines, bazaars and living history",
  "Beach & Islands": "Turquoise lagoons and barefoot luxury",
  "Nature & Mountains": "Alpine lakes and fresh mountain air",
};

export const destinations: Destination[] = [
  {
    slug: "istanbul",
    name: "Istanbul",
    country: "Turkey",
    category: "City & Culture",
    tagline: "Where two continents meet",
    description: "Domes and minarets, spice bazaars and Bosphorus sunsets in a city of layered history.",
    overview:
      "Istanbul bridges Europe and Asia with imperial mosques, grand palaces and a vibrant food culture. Wander the Sultanahmet district, cruise the Bosphorus and shop the Grand Bazaar — all with a warm, welcoming atmosphere for Muslim travellers.",
    image: IMG.istanbul,
    gallery: [IMG.istanbulBosphorus, IMG.istanbulSunset, IMG.istanbulBridge, IMG.hotelIstanbul],
    bestTime: "April – June · September – November",
    highlights: ["Blue Mosque & Hagia Sophia", "Bosphorus cruise", "Grand Bazaar & Spice Market", "Topkapi Palace"],
    startingPrice: 1290,
    featured: true,
  },
  {
    slug: "dubai",
    name: "Dubai",
    country: "UAE",
    category: "City & Culture",
    tagline: "Modern luxury, Arabian heart",
    description: "Record-breaking skylines, golden desert dunes and world-class hospitality.",
    overview:
      "Dubai blends futuristic architecture with Arabian tradition. Ascend the Burj Khalifa, explore the old souks by abra, and spend an evening in the dunes — in a city known for effortless comfort, halal dining and family-friendly attractions.",
    image: IMG.dubai,
    gallery: [IMG.dubaiWide, IMG.dubaiNight, IMG.dubaiBurj, IMG.hotelDubai],
    bestTime: "November – March",
    highlights: ["Burj Khalifa at sunset", "Desert safari", "Old Dubai souks", "Jumeirah Mosque visit"],
    startingPrice: 990,
    featured: true,
  },
  {
    slug: "paris",
    name: "Paris",
    country: "France",
    category: "City & Culture",
    tagline: "The timeless city of light",
    description: "Iron lace towers, café terraces and world-famous art along the Seine.",
    overview:
      "Paris rewards slow exploration — from the Eiffel Tower at dusk to the galleries of the Louvre and the lanes of Montmartre. Our itineraries include halal dining guidance and unhurried days that let you enjoy the city's elegance.",
    image: IMG.paris,
    gallery: [IMG.parisLow, IMG.parisSkyline, IMG.parisStreet, IMG.planeCloud],
    bestTime: "April – June · September – October",
    highlights: ["Eiffel Tower", "Seine river cruise", "The Louvre", "Montmartre & Sacré-Cœur"],
    startingPrice: 1890,
    featured: true,
  },
  {
    slug: "maldives",
    name: "Maldives",
    country: "Maldives",
    category: "Beach & Islands",
    tagline: "Barefoot island serenity",
    description: "Overwater villas, glassy lagoons and white-sand islands made for unwinding.",
    overview:
      "A private-island escape of turquoise water and coral reefs. Perfect for honeymooners and families alike — snorkel with reef fish, dine on the sand and wake up above the lagoon.",
    image: IMG.maldives,
    gallery: [IMG.maldivesVillas, IMG.maldivesHuts, IMG.maldivesLagoon, IMG.planeSunset],
    bestTime: "November – April",
    highlights: ["Overwater villa stay", "Snorkelling & diving", "Sunset dhoni cruise", "Spa & wellness"],
    startingPrice: 2650,
    featured: true,
  },
  {
    slug: "kuala-lumpur",
    name: "Kuala Lumpur",
    country: "Malaysia",
    category: "City & Culture",
    tagline: "Skyline, street food & culture",
    description: "Twin towers, graceful mosques and one of Asia's friendliest food scenes.",
    overview:
      "Malaysia's capital is a Muslim-friendly, wonderfully affordable city break. See the Petronas Twin Towers glow at night, visit the Putra Mosque and taste your way through halal street-food markets.",
    image: IMG.klTowers,
    gallery: [IMG.klNight, IMG.klLow, IMG.klGlass, IMG.patternMosque],
    bestTime: "May – July · December – February",
    highlights: ["Petronas Twin Towers", "Putra Mosque", "Batu Caves", "Jalan Alor food street"],
    featured: true,
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    country: "Switzerland",
    category: "Nature & Mountains",
    tagline: "Alpine lakes and quiet peaks",
    description: "Glacier-fed lakes, scenic railways and picture-perfect mountain villages.",
    overview:
      "Switzerland offers clean air, panoramic trains and mirror-still lakes. We pace each journey for comfort, with scenic rail rides, lakeside strolls and cable-car summits.",
    image: IMG.swissLake,
    gallery: [IMG.swissOeschinen, IMG.swissAerial, IMG.swissSail, IMG.hotelClassic],
    bestTime: "June – September",
    highlights: ["Scenic panoramic trains", "Lake Lucerne & Interlaken", "Jungfraujoch excursion", "Alpine villages"],
    featured: true,
  },
  {
    slug: "makkah-madinah",
    name: "Makkah & Madinah",
    country: "Saudi Arabia",
    category: "Spiritual",
    tagline: "The heart of the Muslim world",
    description: "Masjid al-Haram, the Kaaba and Masjid an-Nabawi — journeys of faith with full support.",
    overview:
      "Our Hajj and Umrah programmes are planned around worship: accommodation within convenient reach of the holy sites, guided transfers between cities, and consultants who help with every step from visa to return.",
    image: IMG.haramAerial,
    gallery: [IMG.kaabaDay, IMG.nabawiDomes, IMG.nabawiSunset, IMG.makkahSkyline],
    bestTime: "Umrah: most of the year · Hajj: Dhul Hijjah",
    highlights: ["Masjid al-Haram & the Kaaba", "Masjid an-Nabawi", "Guided Ziyarat", "Visa & document support"],
    featured: false,
  },
];

export const getDestination = (slug?: string) => destinations.find((d) => d.slug === slug);
