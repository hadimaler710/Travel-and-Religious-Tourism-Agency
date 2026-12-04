import {
  Plane,
  Landmark,
  MoonStar,
  FileCheck2,
  Ticket,
  BedDouble,
  Baby,
  Compass,
  ShieldCheck,
  Users,
  Wallet,
  Gem,
  HeartHandshake,
  Award,
  Handshake,
  Eye,
  Target,
  type LucideIcon,
} from "lucide-react";
import { IMG } from "@/lib/images";

/* ------------------------------------------------------------------ */
/*  COMPANY DETAILS — edit everything between [brackets] with real data */
/* ------------------------------------------------------------------ */
export const company = {
  name: "Safar Noor",
  suffix: "Travel & Pilgrimage",
  legalName: "[Company legal name]",
  licence: "[Travel licence / registration no. — to be added]",
  tagline: "Your Journey, Our Responsibility.",
  description:
    "A premium travel and pilgrimage agency crafting dependable Hajj, Umrah and international journeys — with transparent pricing, caring consultants and complete peace of mind.",
  phone: "+1 (555) 010-0000",
  phoneRaw: "+15550100000",
  whatsappNumber: "15550100000", // digits only, with country code
  email: "hello@your-agency.com",
  address: ["France"],
  mapQuery: "France", // update to the office city or street address when available
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
    { day: "Saturday", time: "10:00 AM – 4:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  currency: "EUR",
  social: [
    { name: "Facebook", href: "https://www.facebook.com/" },
    { name: "Instagram", href: "https://www.instagram.com/" },
    { name: "YouTube", href: "https://www.youtube.com/" },
    { name: "X", href: "https://x.com/" },
  ],
};

export type NavItem = {
  label: string;
  to: string;
  children?: { label: string; to: string; hint?: string }[];
};

export const navItems: NavItem[] = [
  { label: "Home", to: "/" },
  {
    label: "Destinations",
    to: "/destinations",
    children: [
      { label: "Istanbul, Turkey", to: "/destinations/istanbul", hint: "Where continents meet" },
      { label: "Dubai, UAE", to: "/destinations/dubai", hint: "Modern luxury" },
      { label: "Paris, France", to: "/destinations/paris", hint: "City of light" },
      { label: "Maldives", to: "/destinations/maldives", hint: "Island serenity" },
      { label: "Kuala Lumpur", to: "/destinations/kuala-lumpur", hint: "Skyline & culture" },
      { label: "Switzerland", to: "/destinations/switzerland", hint: "Alpine escapes" },
    ],
  },
  { label: "Packages", to: "/packages" },
  {
    label: "Hajj & Umrah",
    to: "/hajj-umrah",
    children: [
      { label: "Umrah Packages", to: "/hajj-umrah?s=umrah", hint: "Economy · Standard · Premium" },
      { label: "Hajj Packages", to: "/hajj-umrah?s=hajj", hint: "Guided & supported" },
      { label: "Travel Requirements", to: "/hajj-umrah?s=requirements", hint: "Documents & visas" },
      { label: "FAQs", to: "/hajj-umrah?s=faq", hint: "Answers to common questions" },
    ],
  },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  to: string;
};

export const services: Service[] = [
  {
    title: "International Travel",
    description: "Curated holidays to the world's most inspiring cities, coasts and mountains.",
    icon: Plane,
    image: IMG.istanbulBosphorus,
    to: "/packages?category=International",
  },
  {
    title: "Hajj Packages",
    description: "Well-organised, guided Hajj journeys with dedicated support at every stage.",
    icon: Landmark,
    image: IMG.kaabaDay,
    to: "/hajj-umrah?s=hajj",
  },
  {
    title: "Umrah Packages",
    description: "Economy, Standard and Premium Umrah options planned for comfort and focus.",
    icon: MoonStar,
    image: IMG.tawaf,
    to: "/hajj-umrah?s=umrah",
  },
  {
    title: "Visa Assistance",
    description: "Document checks and application guidance so your paperwork is never a worry.",
    icon: FileCheck2,
    image: IMG.passport,
    to: "/contact?topic=Visa%20assistance",
  },
  {
    title: "Flight Reservations",
    description: "Convenient routes and fares on trusted airlines, matched to your schedule.",
    icon: Ticket,
    image: IMG.planeSunset,
    to: "/contact?topic=Flight%20reservations",
  },
  {
    title: "Hotel Reservations",
    description: "Comfortable, well-located stays — from city hotels to resort retreats.",
    icon: BedDouble,
    image: IMG.hotelDubai,
    to: "/contact?topic=Hotel%20reservations",
  },
  {
    title: "Family Travel Packages",
    description: "Stress-free itineraries designed around children, parents and grandparents.",
    icon: Baby,
    image: IMG.familyA,
    to: "/packages?category=Family",
  },
  {
    title: "Customized Travel Planning",
    description: "Tell us your wishes — we design a private itinerary around them.",
    icon: Compass,
    image: IMG.swissSail,
    to: "/contact?topic=Customized%20travel%20planning",
  },
];

export const stats = [
  { value: "8", label: "Travel services under one roof" },
  { value: "7", label: "Featured destinations" },
  { value: "4", label: "Simple steps to your booking" },
  { value: "1:1", label: "Personal consultant for every traveller" },
];

export const whyChoose: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Reliable & Professional Services",
    description: "Clear processes, confirmed arrangements and a team that follows through.",
    icon: ShieldCheck,
  },
  {
    title: "Experienced Travel Consultants",
    description: "Knowledgeable advisors who understand both leisure travel and pilgrimage needs.",
    icon: Users,
  },
  {
    title: "Transparent Pricing",
    description: "Know exactly what is included and excluded — no surprises along the way.",
    icon: Wallet,
  },
  {
    title: "Comfortable Accommodation",
    description: "Carefully selected hotels that balance comfort, location and value.",
    icon: Gem,
  },
  {
    title: "Personalized Travel Assistance",
    description: "Support before, during and after your trip — by phone, email or WhatsApp.",
    icon: HeartHandshake,
  },
  {
    title: "Customer Satisfaction",
    description: "Your peace of mind is our measure of success, on every single journey.",
    icon: Award,
  },
];

export const steps = [
  {
    title: "Choose Your Package",
    description: "Browse destinations, Hajj and Umrah options, and shortlist what suits you.",
    icon: Compass,
  },
  {
    title: "Contact Our Consultants",
    description: "Speak with a consultant to refine dates, hotels and special requirements.",
    icon: HeartHandshake,
  },
  {
    title: "Complete Your Booking",
    description: "Confirm details, share documents and receive your itinerary in writing.",
    icon: FileCheck2,
  },
  {
    title: "Enjoy Your Journey",
    description: "Travel with confidence, knowing our team is just a message away.",
    icon: Plane,
  },
];

/** DEMONSTRATION CONTENT — replace with verified customer reviews before launch. */
export const testimonials = [
  {
    name: "Customer Name",
    trip: "Umrah traveller",
    rating: 5,
    text: "Sample feedback: “The consultant guided us through every document and detail. We could focus entirely on worship.”",
  },
  {
    name: "Customer Name",
    trip: "Family holiday",
    rating: 5,
    text: "Sample feedback: “A well-planned itinerary with children in mind. Communication was clear from first call to return.”",
  },
  {
    name: "Customer Name",
    trip: "Honeymoon traveller",
    rating: 4,
    text: "Sample feedback: “Transparent pricing and thoughtful suggestions. Booking felt simple and personal.”",
  },
];

export const faqs = [
  {
    q: "What is the difference between Hajj and Umrah?",
    a: "Umrah is a shorter pilgrimage that can be performed at almost any time of year, while Hajj takes place on specific dates in the month of Dhul Hijjah and follows a set sequence of rites. Our consultants will explain both so you can choose confidently.",
  },
  {
    q: "Which documents do I need?",
    a: "Generally a passport valid for the period required by the authorities, passport-style photographs, the visa application and any health documents currently required. Rules differ by nationality and change over time, so we confirm the latest requirements with you before you book.",
  },
  {
    q: "Can you arrange my visa?",
    a: "Yes. Our team guides you through the application process and checks your documents. Final visa approval is always decided by the issuing authorities.",
  },
  {
    q: "How do I reserve a package?",
    a: "Send us an inquiry through the booking form, WhatsApp or phone. A consultant will contact you to confirm availability, price and payment terms in writing — no online payment is needed to submit an inquiry.",
  },
  {
    q: "Can families and groups travel together?",
    a: "Absolutely. Tell us your group size and preferences and we will arrange suitable rooms, transport and pacing for everyone, including elderly travellers and children.",
  },
  {
    q: "Can I customise my package?",
    a: "Yes. Every package can be adjusted — dates, hotel category, length of stay in each city and add-on services. Mention your wishes in the additional requirements field.",
  },
];

export const values = [
  {
    title: "Trust & Integrity",
    description: "Honest advice and clear commitments, always put in writing.",
    icon: ShieldCheck,
  },
  {
    title: "Care & Compassion",
    description: "We treat every traveller as family — especially on spiritual journeys.",
    icon: HeartHandshake,
  },
  {
    title: "Excellence",
    description: "Meticulous planning and attention to the smallest details.",
    icon: Award,
  },
  {
    title: "Transparency",
    description: "Straightforward pricing, inclusions and terms — no hidden extras.",
    icon: Eye,
  },
  {
    title: "Partnership",
    description: "Long-term relationships with hotels, airlines and local teams.",
    icon: Handshake,
  },
];

export const missionVision = {
  mission: {
    title: "Our Mission",
    icon: Target,
    text: "To make travel and pilgrimage seamless, dignified and affordable by combining expert guidance with genuine care.",
  },
  vision: {
    title: "Our Vision",
    icon: Eye,
    text: "To be the most trusted travel and pilgrimage partner for families and communities around the world.",
  },
};

/** Team members are placeholders — replace names, roles and add real photos. */
export const team = [
  { name: "[Team member name]", role: "Founder & Managing Director" },
  { name: "[Team member name]", role: "Head of Hajj & Umrah Operations" },
  { name: "[Team member name]", role: "Senior Travel Consultant" },
  { name: "[Team member name]", role: "Visa & Documentation Specialist" },
];
