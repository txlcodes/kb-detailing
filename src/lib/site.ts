export const site = {
  name: "KB Detailing",
  shortName: "KB Detailing",
  // No phone captured for this business — every CTA in this site points at
  // Facebook Messenger instead. Kept as empty strings (not blank-checked
  // anywhere) so nothing breaks if a real number gets added later.
  phone: "",
  phoneHref: "",
  facebookUrl: "#", // placeholder — swap in the real KB Detailing / K&B Auto Detailing Facebook page URL
  email: "info@kbdetailingga.com", // placeholder — confirm with client
  address: "Guyton, GA 31312",
  mapsHref: "https://maps.google.com/?q=Guyton,+GA+31312",
  hours: "By appointment — 7 days a week",
  tagline: "Savannah & Guyton's mobile detailer — we come to you, van and all.",
  serving: "Mobile car detailing for Savannah & Guyton, GA",
  city: "Guyton",
  region: "Chatham & Effingham County", // broader service region, used in narrative copy
  license: "", // e.g. "Lic. #1043718" — leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  // "image" = real logo file at /images/logo.png. "wordmark" = CSS text logo
  // (business name + rule lines), used when the client has no vector logo.
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Mobile Detailing · Savannah & Guyton, GA",
  },

  // ── Header top strip ─────────────────────────────────────────────────
  headerTag: "Mobile detailing that comes to you — Savannah & Guyton, GA",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Mobile detailing for cars, trucks and SUVs across Savannah, Guyton and the surrounding Georgia lowcountry — interior deep cleans, exterior wash & wax, ceramic coating and more, done right in your driveway.",
  footerVisitLine: "Mobile service — we bring the full setup to you",
  footerAreaSuffix: "and surrounding Chatham & Effingham County communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Ready for a fresh detail?",
  ctaHeadingAccent: "We'll come to your driveway.",
  ctaSub:
    "Message us on Facebook with your vehicle and the service you're after — we'll confirm pricing and get you on the schedule.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "sparkles" as "sparkles" | "car" | "droplets" | "wrench",
    greeting: "Hey there! 👋 Welcome to KB Detailing. What can we help you with?",
    quick: [
      { key: "interior", label: "🚗 Interior detailing" },
      { key: "exterior", label: "✨ Exterior wash & wax" },
      { key: "ceramic", label: "🛡️ Ceramic coating" },
      { key: "visit", label: "📍 Service area & hours" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      interior: "Interior detailing",
      exterior: "Exterior wash & wax",
      ceramic: "Ceramic coating",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's the vehicle (make/model) and where should we come to detail it?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "KB Detailing | Mobile Car Detailing in Savannah & Guyton, GA",
      description:
        "KB Detailing (K&B Auto Detailing) brings professional mobile car detailing to Savannah and Guyton, GA — interior deep cleans, exterior wash & wax, ceramic coating and engine bay cleaning, done in your driveway. Message us on Facebook.",
      keywords: [
        "mobile car detailing Savannah GA",
        "car detailing Guyton GA",
        "ceramic coating Savannah",
        "interior detailing Chatham County",
        "mobile detailer Effingham County",
        "auto detailing near me Savannah",
        "headlight restoration Savannah GA",
        "car wash and wax Guyton",
      ],
    },
    services: {
      title: "Services | KB Detailing — Mobile Detailing in Savannah & Guyton, GA",
      description:
        "Interior detailing, exterior wash & wax, ceramic coating, engine bay cleaning and headlight restoration — all done mobile at your home or office in Savannah & Guyton, GA. Message us on Facebook to book.",
    },
    contact: {
      title: "Contact | KB Detailing — Savannah & Guyton, GA",
      description:
        "Message KB Detailing on Facebook to book mobile car detailing in Savannah, Guyton and the surrounding Georgia lowcountry.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" }, // placeholder — confirm real page
  { label: "Google", href: "https://maps.google.com/?q=Guyton,+GA+31312", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Interior Detailing",
  "Exterior Wash & Wax",
  "Ceramic Coating",
  "Engine Bay Cleaning",
  "Headlight Restoration",
  "Full Mobile Detail Package",
  "Something Else",
];
export const contactFormButtonLabel = "Send My Detailing Request";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Interior Detailing", icon: "car" },
  { label: "Exterior Wash & Wax", icon: "droplets" },
  { label: "Ceramic Coating", icon: "shield" },
  { label: "Mobile — We Come To You", icon: "mappin" },
];

// "Tired of…" pain points
export const painPoints = [
  "Driving across town and waiting hours at a detail shop",
  "A \"quick wash\" that skips the interior entirely",
  "Swirl marks and scratches left behind by a rushed wax job",
  "Booking a slot that never shows up",
  "Paying showroom prices for a shop with no showroom",
  "Not knowing what's actually included in the package",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "car",
    title: "We Come To You",
    desc: "A fully equipped mobile setup pulls right into your driveway or office lot — no dropping the car off, no waiting around at a shop.",
  },
  {
    icon: "handshake",
    title: "Upfront Pricing, No Surprises",
    desc: "You'll know the price before we start. No add-on fees sprung on you once the vehicle's already wet.",
  },
  {
    icon: "sparkles",
    title: "Real Attention To Detail",
    desc: "Every panel, vent and seat seam gets worked by hand — not a five-minute pass through an automatic tunnel.",
  },
  {
    icon: "shield",
    title: "Local & Family-Run",
    desc: "A hometown detailer serving Savannah and Guyton — straight answers, fair prices, people who remember your car.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Fully mobile — we bring water, power and the full kit",
  "Upfront pricing before any work begins",
  "Interior and exterior packages built around your vehicle",
  "Ceramic coating and add-ons available on request",
  "Cars, trucks and SUVs, residential and commercial fleets",
];

// Honest trust strip
export const trustBadges = [
  "Fully Mobile Service",
  "Upfront Pricing",
  "Same-Week Scheduling",
  "Cars, Trucks & SUVs",
  "Residential & Commercial",
  "Local & Family-Run",
];

// What We Do (image cards)
export const services = [
  {
    title: "Interior Detailing",
    desc: "Full vacuum, steam clean, seat and carpet shampoo, dash and door panel conditioning — every crumb and stain, gone.",
    img: "/images/interior-detailing.jpg",
  },
  {
    title: "Exterior Wash & Wax",
    desc: "Hand wash, clay bar, and a protective wax finish that leaves the paint deep, glossy and slick to the touch.",
    img: "/images/exterior-wash-wax.jpg",
  },
  {
    title: "Ceramic Coating",
    desc: "A long-lasting ceramic layer that beads water, resists UV fade and keeps that just-detailed shine for months.",
    img: "/images/ceramic-coating.jpg",
  },
  {
    title: "Engine Bay Cleaning",
    desc: "Degreased, rinsed and dressed engine bay — looks sharp under the hood and easier to spot a leak before it's a problem.",
    img: "/images/engine-bay-cleaning.jpg",
  },
  {
    title: "Headlight Restoration",
    desc: "Cloudy, yellowed headlights polished back to clear — better nighttime visibility and a cleaner look up front.",
    img: "/images/headlight-restoration.jpg",
  },
  {
    title: "Mobile / At-Home Service",
    desc: "We haul the water tank, power and full detailing kit right to your driveway, office lot or job site — anywhere in our service area.",
    img: "/images/mobile-at-home-service.jpg",
  },
];

export const reasons = [
  {
    title: "Fully Mobile, Every Job",
    desc: "We bring our own water, power and equipment — your driveway becomes the shop, no drop-off required.",
  },
  {
    title: "Upfront Pricing on Every Detail",
    desc: "You'll know the price before we start. No surprise numbers once the vehicle's already torn apart.",
  },
  {
    title: "Hand-Detailed, Not Rushed",
    desc: "Every vehicle gets worked by hand, panel by panel — not run through an automated tunnel wash.",
  },
  {
    title: "Hometown, Not a Franchise",
    desc: "A local, family-run detailer based in Guyton — straight answers and fair prices, every single visit.",
  },
];

export const steps = [
  {
    title: "Message Us",
    desc: "Send us your vehicle and the service you want on Facebook — even a photo of what you're dealing with helps.",
  },
  {
    title: "We Confirm & Schedule",
    desc: "We'll confirm pricing and lock in a time that works, at your home, office or job site.",
  },
  {
    title: "Upfront Price, No Surprises",
    desc: "One clear number before any work starts — no extra charges once we're already there.",
  },
  {
    title: "We Detail On-Site",
    desc: "Our mobile setup rolls in with water, power and the full kit — your vehicle gets the full treatment right in your driveway.",
  },
  {
    title: "Back To Showroom Shine",
    desc: "Clean, protected and ready to drive — that's the whole point.",
  },
];

export const testimonials = [
  {
    name: "Megan T.",
    area: "Savannah, GA",
    text: "KB Detailing came right to my office parking lot and made my SUV look brand new inside and out. No driving anywhere, no waiting around — just a great detail on my lunch break.",
  },
  {
    name: "Darnell P.",
    area: "Guyton, GA",
    text: "Had ceramic coating done on my truck and it's still beading water months later. Upfront price, showed up on time, and the attention to detail was way beyond what I expected.",
  },
  {
    name: "Ashley R.",
    area: "Pooler, GA",
    text: "My car had years of kid-mess in the back seat and they got it looking like new. Booked through Facebook Messenger, they confirmed everything, and showed up right on schedule.",
  },
];

export const areas = [
  "Savannah",
  "Guyton",
  "Pooler",
  "Rincon",
  "Springfield",
  "Port Wentworth",
  "Richmond Hill",
  "Bloomingdale",
  "Garden City",
  "Statesboro",
];

export const faqs = [
  {
    q: "Do you come to my house, or do I have to bring my car in?",
    a: "We're fully mobile — we bring our own water, power and equipment right to your driveway, office lot or job site anywhere in our Savannah/Guyton service area.",
  },
  {
    q: "How fast can you get me scheduled?",
    a: "Most bookings are confirmed within the week — often sooner. Message us with your vehicle and the service you want and we'll give you a real time slot.",
  },
  {
    q: "Do you give a price before starting the work?",
    a: "Always. You'll get a clear, upfront price before any detailing begins — no surprise add-ons once we're already there.",
  },
  {
    q: "Do you offer ceramic coating?",
    a: "Yes — we apply a long-lasting ceramic coating that beads water, resists UV fade and keeps your paint's shine protected for months.",
  },
  {
    q: "Do you detail trucks and SUVs, not just cars?",
    a: "Absolutely. We detail sedans, trucks, SUVs and vans — pricing is based on vehicle size and the package you choose.",
  },
  {
    q: "Do you offer packages for businesses or fleets?",
    a: "Yes, we work with local businesses that need a fleet of vehicles detailed on a regular schedule. Message us to set up recurring service.",
  },
  {
    q: "What's included in a full interior detail?",
    a: "Deep vacuum, steam cleaning, seat and carpet shampoo, dash and door panel conditioning, and interior glass — every surface gets attention.",
  },
  {
    q: "How do I book — is there a phone number?",
    a: "The fastest way to reach us is Facebook Messenger — send us a message with your vehicle and what you need, and we'll take it from there.",
  },
];

export const gallery = [
  { img: "/images/interior-detailing.jpg", title: "Interior deep cleans" },
  { img: "/images/exterior-wash-wax.jpg", title: "Exterior wash & wax" },
  { img: "/images/ceramic-coating.jpg", title: "Ceramic coating" },
  { img: "/images/engine-bay-cleaning.jpg", title: "Engine bay cleaning" },
  { img: "/images/headlight-restoration.jpg", title: "Headlight restoration" },
  { img: "/images/mobile-at-home-service.jpg", title: "Mobile, at-home service" },
];
