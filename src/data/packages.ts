import { IMG } from "@/lib/images";

export type PackageCategory = "Umrah" | "Hajj" | "International" | "Family" | "Luxury";

export const packageCategories: PackageCategory[] = ["Umrah", "Hajj", "International", "Family", "Luxury"];

export type TravelPackage = {
  slug: string;
  title: string;
  category: PackageCategory;
  tier?: string; // e.g. Economy / Standard / Premium
  destinationSlug: string;
  /** Number of days. Indicative for Hajj & Umrah until confirmed. */
  duration: number;
  /**
   * Price per person. Use `null` for "price on request / to be confirmed".
   * Prices below are SAMPLE values for demonstration only.
   */
  price: number | null;
  image: string;
  gallery: string[];
  summary: string;
  overview: string;
  highlights: string[];
  hotel: { name: string; category: string };
  flight: string;
  transport: string;
  included: string[];
  excluded: string[];
  itinerary: { day: string; title: string; text: string }[];
  /** True when details are placeholders awaiting real company information. */
  placeholder?: boolean;
  popular?: boolean;
  season?: string;
};

const standardExcluded = [
  "Personal expenses and tips",
  "Travel insurance (available on request)",
  "Meals not mentioned in the itinerary",
  "Optional excursions and upgrades",
];

const religiousExcluded = [
  "Personal expenses and shopping",
  "Excess baggage charges",
  "Additional Ziyarat not listed in the programme",
  "Vaccination and medical costs",
];

export const packages: TravelPackage[] = [
  /* ------------------------------ UMRAH ------------------------------ */
  {
    slug: "economy-umrah",
    title: "Economy Umrah Package",
    category: "Umrah",
    tier: "Economy",
    destinationSlug: "makkah-madinah",
    duration: 10,
    price: null,
    image: IMG.kaabaCrowd,
    gallery: [IMG.kaabaCrowd, IMG.tawaf, IMG.nabawiCourtyard, IMG.makkahTowerB],
    summary: "A dependable, value-focused Umrah journey with all essentials covered.",
    overview:
      "The Economy Umrah Package is designed for travellers who want a well-organised pilgrimage at an accessible price. Hotels, flights and transfers are arranged by our team, with a consultant available throughout. All specifics below are placeholders until confirmed by the agency.",
    highlights: ["Visa assistance included", "Airport & inter-city transfers", "Consultant on call", "Group departure"],
    hotel: { name: "[Makkah & Madinah hotels — to be confirmed]", category: "Economy category" },
    flight: "[Airline, route and baggage allowance — to be confirmed]",
    transport: "[Shared coach transfers — to be confirmed]",
    included: [
      "Umrah visa processing assistance",
      "Return flights",
      "Hotel accommodation in Makkah & Madinah",
      "Airport and inter-city transfers",
      "Pre-departure briefing",
      "24/7 consultant support",
    ],
    excluded: religiousExcluded,
    itinerary: [
      { day: "Day 1", title: "Departure", text: "Meet at the departure airport and fly to Saudi Arabia. Transfer to your hotel on arrival." },
      { day: "Days 2–4", title: "Madinah", text: "Visit Masjid an-Nabawi, offer prayers and join an optional guided Ziyarat of historic sites." },
      { day: "Day 5", title: "Transfer to Makkah", text: "Travel to Makkah, enter Ihram at the Miqat and settle into your hotel." },
      { day: "Day 5–8", title: "Umrah & worship", text: "Perform Umrah — Tawaf, Sa'i and Halq/Taqsir — and spend time in worship at Masjid al-Haram." },
      { day: "Day 9–10", title: "Farewell & return", text: "Farewell Tawaf, transfer to the airport and fly home." },
    ],
    placeholder: true,
  },
  {
    slug: "standard-umrah",
    title: "Standard Umrah Package",
    category: "Umrah",
    tier: "Standard",
    destinationSlug: "makkah-madinah",
    duration: 14,
    price: null,
    image: IMG.haramNight,
    gallery: [IMG.haramNight, IMG.kaabaDay, IMG.nabawiDomes, IMG.makkahSkyline],
    summary: "Balanced comfort and convenience with hotels closer to the holy sites.",
    overview:
      "The Standard Umrah Package offers a more relaxed pace and better-located accommodation, ideal for families and first-time pilgrims who value comfort. All specifics below are placeholders until confirmed by the agency.",
    highlights: ["Better-located hotels", "Guided Ziyarat in both cities", "Private-style transfers", "Priority visa support"],
    hotel: { name: "[Makkah & Madinah hotels — to be confirmed]", category: "Standard category" },
    flight: "[Airline, route and baggage allowance — to be confirmed]",
    transport: "[Comfortable coach / private transfers — to be confirmed]",
    included: [
      "Umrah visa processing assistance",
      "Return flights",
      "Hotel accommodation in Makkah & Madinah",
      "Airport and inter-city transfers",
      "Guided Ziyarat in Makkah & Madinah",
      "Daily meals as per programme",
      "Pre-departure briefing & Umrah guide",
      "24/7 consultant support",
    ],
    excluded: religiousExcluded,
    itinerary: [
      { day: "Day 1", title: "Departure", text: "Fly to Saudi Arabia and transfer to your hotel on arrival." },
      { day: "Days 2–6", title: "Madinah", text: "Daily prayers at Masjid an-Nabawi with a guided Ziyarat of key historical places." },
      { day: "Day 7", title: "Transfer to Makkah", text: "Journey to Makkah, enter Ihram and check in." },
      { day: "Days 7–12", title: "Umrah & worship", text: "Perform Umrah with guidance and enjoy unhurried days of worship, with guided Makkah Ziyarat." },
      { day: "Days 13–14", title: "Farewell & return", text: "Farewell Tawaf and flight home." },
    ],
    placeholder: true,
    popular: true,
  },
  {
    slug: "premium-umrah",
    title: "Premium Umrah Package",
    category: "Umrah",
    tier: "Premium",
    destinationSlug: "makkah-madinah",
    duration: 14,
    price: null,
    image: IMG.nabawiSunset,
    gallery: [IMG.nabawiSunset, IMG.makkahTower, IMG.kaabaNightB, IMG.nabawiInterior],
    summary: "Our most refined Umrah — premium stays near the Haram and personal attention.",
    overview:
      "The Premium Umrah Package focuses on proximity, privacy and personal service: higher-category hotels, private transfers and a dedicated consultant. All specifics below are placeholders until confirmed by the agency.",
    highlights: ["Premium hotels near the Haram", "Private transfers", "Dedicated consultant", "Flexible scheduling"],
    hotel: { name: "[Premium hotels — to be confirmed]", category: "Premium category" },
    flight: "[Preferred airline, cabin and baggage — to be confirmed]",
    transport: "[Private vehicle transfers — to be confirmed]",
    included: [
      "Priority Umrah visa assistance",
      "Return flights",
      "Premium hotel accommodation in Makkah & Madinah",
      "Private airport and inter-city transfers",
      "Private guided Ziyarat",
      "Daily meals as per programme",
      "Dedicated consultant throughout",
      "Umrah guide & welcome kit",
    ],
    excluded: religiousExcluded,
    itinerary: [
      { day: "Day 1", title: "Departure", text: "Assisted check-in and flight to Saudi Arabia, with private transfer to your hotel." },
      { day: "Days 2–6", title: "Madinah", text: "Peaceful days at Masjid an-Nabawi with a private guided Ziyarat." },
      { day: "Day 7", title: "Private transfer to Makkah", text: "Travel to Makkah in comfort and enter Ihram." },
      { day: "Days 7–12", title: "Umrah & worship", text: "Perform Umrah at your own pace with your consultant on hand." },
      { day: "Days 13–14", title: "Farewell & return", text: "Farewell Tawaf and private transfer to the airport." },
    ],
    placeholder: true,
  },
  /* ------------------------------- HAJJ ------------------------------ */
  {
    slug: "hajj-package",
    title: "Hajj Packages",
    category: "Hajj",
    tier: "Hajj",
    destinationSlug: "makkah-madinah",
    duration: 21,
    price: null,
    image: IMG.tawaf,
    gallery: [IMG.tawaf, IMG.kaabaClose, IMG.nabawiExterior, IMG.haramAerial],
    summary: "Guided Hajj programmes with supervised group leadership and full logistical support.",
    overview:
      "Our Hajj programmes are led by experienced guides and supported by a dedicated operations team through Mina, Arafah and Muzdalifah. Categories, dates, quotas and prices depend on official allocations and will be shared by the agency — everything below is a placeholder.",
    highlights: ["Experienced Hajj guides", "Rites orientation sessions", "Accommodation in Makkah, Mina & Madinah", "Medical & logistics support"],
    hotel: { name: "[Makkah, Mina & Madinah accommodation — to be confirmed]", category: "Category as per programme" },
    flight: "[Airline, route and dates — to be confirmed]",
    transport: "[Coach transport between holy sites — to be confirmed]",
    included: [
      "Hajj visa processing assistance",
      "Return flights",
      "Accommodation in Makkah, Mina & Madinah",
      "Transport between cities and holy sites",
      "Experienced Hajj guide & group leader",
      "Meals as per programme",
      "Pre-Hajj training and orientation",
      "24/7 support throughout the journey",
    ],
    excluded: [...religiousExcluded, "Qurbani / Hady (unless specified)"],
    itinerary: [
      { day: "Before departure", title: "Orientation", text: "Attend preparation sessions covering the rites of Hajj, health and logistics." },
      { day: "Arrival", title: "Makkah or Madinah", text: "Fly to Saudi Arabia and settle into your accommodation." },
      { day: "8 Dhul Hijjah", title: "Mina", text: "Enter Ihram and travel to Mina for prayer and rest." },
      { day: "9 Dhul Hijjah", title: "Arafah & Muzdalifah", text: "Stand at Arafah, then travel to Muzdalifah for the night." },
      { day: "10–13 Dhul Hijjah", title: "Rites & Tawaf", text: "Perform Jamarat, sacrifice, Halq/Taqsir and Tawaf al-Ifadah with guidance." },
      { day: "Final days", title: "Farewell & return", text: "Farewell Tawaf, optional Madinah visit and flight home." },
    ],
    placeholder: true,
  },
  /* --------------------- INTERNATIONAL / LEISURE --------------------- */
  {
    slug: "istanbul-cappadocia-discovery",
    title: "Istanbul Heritage Discovery",
    category: "International",
    destinationSlug: "istanbul",
    duration: 7,
    price: 1290,
    image: IMG.istanbulBosphorus,
    gallery: [IMG.istanbulBosphorus, IMG.istanbul, IMG.istanbulSunset, IMG.hotelIstanbul],
    summary: "Imperial mosques, Bosphorus cruises and bazaars across seven memorable days.",
    overview:
      "Discover Istanbul's most iconic sites with a local guide, relaxed pacing and handpicked hotels in the historic peninsula. Perfect for first-time visitors and culture lovers.",
    highlights: ["Blue Mosque & Hagia Sophia", "Bosphorus dinner cruise", "Grand Bazaar", "Topkapi Palace"],
    hotel: { name: "Boutique 4★ hotel, Sultanahmet area", category: "4-star" },
    flight: "Return economy flights (sample)",
    transport: "Private airport transfers and guided city transport",
    included: ["6 nights hotel with breakfast", "Return airport transfers", "Guided old-city tour", "Bosphorus cruise", "Local SIM card"],
    excluded: standardExcluded,
    itinerary: [
      { day: "Day 1", title: "Arrival in Istanbul", text: "Private transfer to your hotel and an evening walk in Sultanahmet." },
      { day: "Day 2", title: "Historic peninsula", text: "Guided visit to the Blue Mosque, Hagia Sophia and Topkapi Palace." },
      { day: "Day 3", title: "Bosphorus & markets", text: "Morning cruise, then the Spice Market and Grand Bazaar." },
      { day: "Day 4", title: "Asian side", text: "Explore Üsküdar, Çamlıca Hill and Kadıköy's food scene." },
      { day: "Days 5–6", title: "Leisure", text: "Free days for optional excursions or shopping." },
      { day: "Day 7", title: "Departure", text: "Transfer to the airport for your flight home." },
    ],
    popular: true,
    season: "Apr – Nov",
  },
  {
    slug: "dubai-city-escape",
    title: "Dubai City & Desert Escape",
    category: "International",
    destinationSlug: "dubai",
    duration: 5,
    price: 990,
    image: IMG.dubaiWide,
    gallery: [IMG.dubaiWide, IMG.dubai, IMG.dubaiNight, IMG.hotelDubai],
    summary: "Skyline views, desert dunes and souk strolls — a perfect short break.",
    overview:
      "Five days of modern luxury and Arabian heritage: ascend the Burj Khalifa, enjoy a sunset desert safari and wander Old Dubai's souks.",
    highlights: ["Burj Khalifa observation deck", "Desert safari with dinner", "Old Dubai & Creek abra", "Jumeirah Mosque visit"],
    hotel: { name: "Modern 4★ city hotel", category: "4-star" },
    flight: "Return economy flights (sample)",
    transport: "Private transfers and air-conditioned excursions",
    included: ["4 nights hotel with breakfast", "Airport transfers", "Desert safari with dinner", "Burj Khalifa tickets", "City tour"],
    excluded: standardExcluded,
    itinerary: [
      { day: "Day 1", title: "Arrival", text: "Airport pick-up and hotel check-in." },
      { day: "Day 2", title: "Modern Dubai", text: "City tour with the Burj Khalifa observation deck at sunset." },
      { day: "Day 3", title: "Desert safari", text: "Dune drive, camel ride and traditional dinner under the stars." },
      { day: "Day 4", title: "Old Dubai", text: "Creek abra ride, gold and spice souks, mosque visit." },
      { day: "Day 5", title: "Departure", text: "Free morning and transfer to the airport." },
    ],
    season: "Nov – Mar",
  },
  {
    slug: "paris-romance-and-culture",
    title: "Paris Romance & Culture",
    category: "International",
    destinationSlug: "paris",
    duration: 6,
    price: 1890,
    image: IMG.paris,
    gallery: [IMG.paris, IMG.parisSkyline, IMG.parisLow, IMG.parisStreet],
    summary: "Six elegant days of art, architecture and Seine-side evenings.",
    overview:
      "A refined introduction to Paris with skip-the-line access to major landmarks, a river cruise and time to explore at leisure. Halal dining suggestions are provided.",
    highlights: ["Eiffel Tower summit access", "Seine river cruise", "Louvre guided visit", "Versailles day trip"],
    hotel: { name: "Central 4★ hotel near the Seine", category: "4-star" },
    flight: "Return economy flights (sample)",
    transport: "Airport transfers and metro pass",
    included: ["5 nights hotel with breakfast", "Airport transfers", "Seine cruise", "Louvre skip-the-line", "Metro pass"],
    excluded: standardExcluded,
    itinerary: [
      { day: "Day 1", title: "Bonjour Paris", text: "Arrive, transfer and sunset stroll by the Seine." },
      { day: "Day 2", title: "Icons of Paris", text: "Eiffel Tower, Trocadéro and the Champs-Élysées." },
      { day: "Day 3", title: "Art & river", text: "The Louvre followed by an evening Seine cruise." },
      { day: "Day 4", title: "Versailles", text: "Palace and gardens day excursion." },
      { day: "Day 5", title: "Montmartre", text: "Sacré-Cœur, artists' square and free time." },
      { day: "Day 6", title: "Departure", text: "Transfer to the airport." },
    ],
    season: "Apr – Oct",
  },
  {
    slug: "maldives-island-retreat",
    title: "Maldives Island Retreat",
    category: "Luxury",
    destinationSlug: "maldives",
    duration: 6,
    price: 2650,
    image: IMG.maldivesVillas,
    gallery: [IMG.maldivesVillas, IMG.maldives, IMG.maldivesHuts, IMG.maldivesLagoon],
    summary: "Overwater serenity with half-board dining and lagoon activities.",
    overview:
      "Unwind in a private island resort with turquoise lagoons, snorkelling and sunset cruises. Ideal for honeymoons, anniversaries and restful family holidays.",
    highlights: ["Overwater villa stay", "Half-board dining", "Snorkelling with reef fish", "Sunset dhoni cruise"],
    hotel: { name: "Island resort — overwater villa", category: "5-star resort" },
    flight: "Return economy flights & seaplane/speedboat transfer (sample)",
    transport: "Seaplane or speedboat resort transfers",
    included: ["5 nights overwater villa", "Half-board meals", "Resort transfers", "Snorkelling session", "Sunset cruise"],
    excluded: standardExcluded,
    itinerary: [
      { day: "Day 1", title: "Arrival", text: "Welcome in Malé and transfer to your island resort." },
      { day: "Days 2–3", title: "Lagoon life", text: "Snorkelling, kayaking and beachside relaxation." },
      { day: "Day 4", title: "Sunset cruise", text: "Dhoni cruise with dolphin spotting (seasonal)." },
      { day: "Day 5", title: "Leisure", text: "Spa, water sports or a quiet day by the pool." },
      { day: "Day 6", title: "Departure", text: "Transfer to Malé airport." },
    ],
    popular: true,
    season: "Nov – Apr",
  },
  {
    slug: "kuala-lumpur-city-nature",
    title: "Kuala Lumpur City & Nature",
    category: "International",
    destinationSlug: "kuala-lumpur",
    duration: 6,
    price: null,
    image: IMG.klNight,
    gallery: [IMG.klNight, IMG.klTowers, IMG.klLow, IMG.patternMosque],
    summary: "Twin towers, graceful mosques and Batu Caves — seasonal pricing on request.",
    overview:
      "A Muslim-friendly city break with iconic landmarks, nature day trips and plenty of halal food. Price varies by season — contact us for your date.",
    highlights: ["Petronas Twin Towers", "Putra Mosque", "Batu Caves", "Halal street food tour"],
    hotel: { name: "Central 4★ city hotel", category: "4-star" },
    flight: "Return economy flights (price on request)",
    transport: "Private airport transfers and guided excursions",
    included: ["5 nights hotel with breakfast", "Airport transfers", "City tour", "Batu Caves excursion", "Food tour"],
    excluded: standardExcluded,
    itinerary: [
      { day: "Day 1", title: "Arrival", text: "Hotel check-in and evening view of the Petronas Towers." },
      { day: "Day 2", title: "City highlights", text: "Mosque visit, National Monument and Merdeka Square." },
      { day: "Day 3", title: "Batu Caves & nature", text: "Morning at Batu Caves and a forest park walk." },
      { day: "Day 4", title: "Food & markets", text: "Halal street-food tour and Central Market." },
      { day: "Day 5", title: "Leisure", text: "Free day for shopping or optional excursions." },
      { day: "Day 6", title: "Departure", text: "Airport transfer." },
    ],
    season: "May – Feb",
  },
  {
    slug: "switzerland-alpine-journey",
    title: "Switzerland Alpine Journey",
    category: "Luxury",
    destinationSlug: "switzerland",
    duration: 8,
    price: null,
    image: IMG.swissAerial,
    gallery: [IMG.swissAerial, IMG.swissLake, IMG.swissOeschinen, IMG.swissSail],
    summary: "Panoramic trains, mirror-clear lakes and alpine villages — price on request.",
    overview:
      "A scenic eight-day journey through Lucerne, Interlaken and the Jungfrau region with comfortable pacing and panoramic rail travel. Contact us for pricing for your travel date.",
    highlights: ["Scenic panoramic rail", "Lake Lucerne cruise", "Jungfraujoch excursion", "Lauterbrunnen valley"],
    hotel: { name: "Lakeside & alpine 4★ hotels", category: "4-star" },
    flight: "Return economy flights (price on request)",
    transport: "Swiss Travel Pass and scenic trains",
    included: ["7 nights hotels with breakfast", "Swiss Travel Pass", "Lake cruise", "Jungfraujoch ticket", "Airport transfers"],
    excluded: standardExcluded,
    itinerary: [
      { day: "Day 1", title: "Arrival in Zurich", text: "Transfer and explore the old town." },
      { day: "Days 2–3", title: "Lucerne", text: "Lake cruise, Chapel Bridge and Mount Pilatus." },
      { day: "Days 4–5", title: "Interlaken", text: "Scenic train to Interlaken and Jungfraujoch excursion." },
      { day: "Day 6", title: "Lauterbrunnen", text: "Waterfalls, valley walks and alpine villages." },
      { day: "Day 7", title: "Leisure", text: "Free time for optional activities." },
      { day: "Day 8", title: "Departure", text: "Transfer to Zurich airport." },
    ],
    season: "Jun – Sep",
  },
  {
    slug: "family-dubai-adventure",
    title: "Family Dubai Adventure",
    category: "Family",
    destinationSlug: "dubai",
    duration: 6,
    price: 1490,
    image: IMG.familyB,
    gallery: [IMG.familyB, IMG.dubaiBurj, IMG.dubaiNight, IMG.hotelDubai],
    summary: "Kid-friendly attractions, family rooms and a relaxed pace.",
    overview:
      "Designed for families: spacious family rooms, theme-park and aquarium tickets, desert experiences suited to children and flexible rest days.",
    highlights: ["Family-room accommodation", "Theme park & aquarium", "Family desert safari", "Beach afternoon"],
    hotel: { name: "Family-friendly 4★ resort hotel", category: "4-star" },
    flight: "Return economy flights (sample)",
    transport: "Private family-size vehicle",
    included: ["5 nights family room with breakfast", "Private family transfers", "Theme park ticket", "Aquarium ticket", "Desert safari"],
    excluded: standardExcluded,
    itinerary: [
      { day: "Day 1", title: "Arrival", text: "Relaxed check-in and pool time." },
      { day: "Day 2", title: "Aquarium & fountains", text: "Dubai Mall aquarium and the fountain show." },
      { day: "Day 3", title: "Theme park", text: "A full day of rides and shows." },
      { day: "Day 4", title: "Desert safari", text: "Family-friendly dune drive and dinner." },
      { day: "Day 5", title: "Beach & leisure", text: "Beach afternoon and free evening." },
      { day: "Day 6", title: "Departure", text: "Transfer to the airport." },
    ],
    season: "Oct – Apr",
  },
];

export const getPackage = (slug?: string) => packages.find((p) => p.slug === slug);

export const packagesByDestination = (slug: string) => packages.filter((p) => p.destinationSlug === slug);

export const religiousPackages = packages.filter((p) => p.category === "Umrah" || p.category === "Hajj");
