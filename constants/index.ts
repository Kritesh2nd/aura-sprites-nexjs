// ============================================
// AURA SPIRITS — BRAND CONSTANTS
// ============================================

import { AdminProfile, Brand, Director, Spirit } from "@/types";

export const BRAND: Brand = {
  name: "AURA",
  tagline: "Crafted Beyond Ordinary",
  subTagline: "Premium spirits distilled from the world's finest ingredients",
  founded: "1987",
  origin: "Scotland & Asia",
  description:
    "AURA Spirits has spent decades perfecting the art of distillation. Born from a passion for quality and driven by an obsession with taste, we craft spirits that transcend the ordinary — each bottle a story, each sip an experience.",
  email: "hello@auraspirits.com",
  phone: "+1 (800) 287-2648",
  address: "12 Distillery Row, Edinburgh, Scotland EH1 2AB",
  instagram: "@auraspirits",
  facebook: "AURA Spirits",
};

export const SPIRITS: Spirit[] = [
  {
    id: "vodka",
    name: "AURA Vodka",
    shortName: "Vodka",
    slug: "vodka",
    tagline: "Purity Redefined",
    story:
      "Born in the frost-swept plains of Northern Europe, AURA Vodka is distilled six times through a proprietary charcoal filtration process developed over 30 years. The result is a spirit so clean, so perfectly balanced, it redefines what vodka can be. Each batch begins with single-origin winter wheat, harvested at peak grain quality, then slow-distilled in copper pot stills to preserve every subtle nuance.",
    origin: "Finland",
    abv: 40,
    color: "#E8F4FD",
    accentColor: "#0EA5E9",
    bottleGradient: "from-sky-400 via-blue-500 to-indigo-600",
    glowColor: "rgba(14, 165, 233, 0.4)",
    tastingNotes: ["Crisp", "Clean", "Silky", "Pure", "Subtle Citrus"],
    flavorProfile: {
      nose: "Delicate grain sweetness with a whisper of citrus zest and fresh mineral spring water",
      palate:
        "Exceptionally smooth entry, creamy mid-palate with a clean, refreshing finish",
      finish:
        "Long, silky finish with a gentle warmth — no harshness, only elegance",
    },
    whatMakesItDifferent:
      "Six-time distillation through our patented diamond-filter system removes all impurities while preserving the natural sweetness of the grain. The water used is glacial melt from the Finnish highlands — among the purest on Earth.",
    awards: [
      "World Spirits Award Gold 2023",
      "San Francisco Spirits Best of Class",
      "IWSC Silver Medal",
    ],
    servingSuggestion:
      "Best served ice-cold, neat or in a crystal-clear martini",
    pairsWith: ["Caviar", "Oysters", "Light Seafood", "Fresh Cucumber"],
    visualEmoji: "🧊",
    badge: "Ultra Premium",
    visible: true,
  },
  {
    id: "whiski",
    name: "AURA Whiski",
    shortName: "Whiski",
    slug: "whiski",
    tagline: "Aged in Shadows, Born in Fire",
    story:
      "Deep in the Scottish Highlands, where peat bogs meet ancient oak forests, AURA Whiski begins its journey. Aged a minimum of 18 years in hand-selected first-fill bourbon casks and finished in rare Oloroso sherry butts, this single malt carries decades of patience in every drop. The maltsters still turn the barley by hand. The warehouses still breathe with the Scottish sea air. Some things should never change.",
    origin: "Scotland",
    abv: 46,
    color: "#FEF3C7",
    accentColor: "#D97706",
    bottleGradient: "from-amber-400 via-orange-500 to-amber-700",
    glowColor: "rgba(217, 119, 6, 0.4)",
    tastingNotes: ["Smoky", "Vanilla", "Oak", "Dried Fruit", "Warming Spice"],
    flavorProfile: {
      nose: "Rich tobacco, dark dried fruits, warming oak spice with hints of vanilla pod and caramel",
      palate:
        "Full-bodied and complex — layers of smoked malt, ripe plum, dark chocolate, and gentle peat",
      finish:
        "Extraordinarily long finish with lingering smoke, sweet oak, and a warming, spiced farewell",
    },
    whatMakesItDifferent:
      "Our 18-year minimum aging in rare first-fill bourbon casks, finished in Oloroso sherry butts, creates a complexity found in whiskies twice the age. The Scottish Highland climate — with its dramatic temperature swings — accelerates the maturation in ways no other region can replicate.",
    awards: [
      "Whisky Magazine Icons of Whisky 2024",
      "Double Gold San Francisco 2023",
      "Jim Murray's Whisky Bible 97pts",
    ],
    servingSuggestion:
      "Neat with a single large ice sphere, or with a splash of pure Highland spring water",
    pairsWith: ["Dark Chocolate", "Smoked Salmon", "Aged Cheese", "Walnuts"],
    visualEmoji: "🥃",
    badge: "18 Year Aged",
    visible: true,
  },
  {
    id: "soju",
    name: "AURA Soju",
    shortName: "Soju",
    slug: "soju",
    tagline: "Eastern Soul, Global Spirit",
    story:
      "AURA Soju bridges two worlds — the ancient Korean art of distillation and a modern sensibility that speaks to every palate. Made from premium Korean sweet potatoes (goguma) in the traditional Andong method, then gently blended with artesian spring water from Jeju Island's volcanic aquifers. The result is a soju unlike any other — subtly sweet, impossibly smooth, and deeply satisfying. A spirit for sharing, a spirit for celebrating.",
    origin: "South Korea",
    abv: 25,
    color: "#D1FAE5",
    accentColor: "#059669",
    bottleGradient: "from-emerald-400 via-teal-500 to-green-600",
    glowColor: "rgba(5, 150, 105, 0.4)",
    tastingNotes: ["Sweet Potato", "Floral", "Smooth", "Light", "Clean"],
    flavorProfile: {
      nose: "Delicately floral with a gentle sweetness of roasted sweet potato and fresh rice",
      palate:
        "Impossibly smooth and light — a gentle sweetness with subtle earthy undertones and jasmine",
      finish:
        "Clean, refreshing finish that leaves you reaching for the next sip",
    },
    whatMakesItDifferent:
      "While mass-market sojus use diluted ethanol, AURA Soju is traditionally distilled from 100% Korean sweet potato in the Andong method — the oldest and most prestigious soju-making tradition. Jeju Island's naturally alkaline spring water gives it an unmatched softness on the palate.",
    awards: [
      "Asia Spirits Challenge Gold 2024",
      "Hong Kong International Winner",
      "Beverage Testing Institute 94pts",
    ],
    servingSuggestion:
      "Served chilled in a small ceramic cup, or over crushed ice with a citrus garnish",
    pairsWith: [
      "Korean BBQ",
      "Grilled Seafood",
      "Spicy Dishes",
      "Light Appetizers",
    ],
    visualEmoji: "🌿",
    badge: "Traditional Method",
    visible: true,
  },
];

export const DIRECTORS: Director[] = [
  {
    id: 1,
    name: "Sir Alistair Montgomery",
    title: "Chairman & Founder",
    since: "1987",
    image: null,
    initials: "AM",
    bio: "A visionary distiller with over 40 years in the spirits industry, Sir Alistair founded AURA with a singular mission: to create spirits worthy of the world's most discerning palates. Educated at Oxford and trained under the legendary master distiller Jean-Pierre Dubois, he has dedicated his life to the craft.",
    quote:
      "Every bottle we release must be something I'm proud to serve to my family.",
    expertise: ["Master Distillation", "Brand Strategy", "Global Markets"],
    linkedin: "#",
    visible: true,
  },
  {
    id: 2,
    name: "Dr. Hyun-Ji Park",
    title: "Chief Executive Officer",
    since: "2009",
    image: null,
    initials: "HP",
    bio: "Dr. Park joined AURA as Head of Asian Operations and quickly rose through the ranks with her exceptional business acumen and cultural insight. Under her leadership as CEO, AURA expanded into 47 countries and launched the celebrated AURA Soju line.",
    quote:
      "Spirits are a cultural bridge — they bring people together across borders.",
    expertise: ["Global Expansion", "Operations", "Asian Markets"],
    linkedin: "#",
    visible: true,
  },
  {
    id: 3,
    name: "Marcus Ellington",
    title: "Chief Distillery Officer",
    since: "2003",
    image: null,
    initials: "ME",
    bio: "Marcus is the creative engine behind AURA's award-winning expressions. A three-time winner of the Master Distiller of the Year award, he has pioneered blending techniques that have redefined industry standards. His palate is considered one of the most refined in the spirits world.",
    quote: "The whiski doesn't lie. It tells you everything you need to know.",
    expertise: ["Master Blending", "Product Innovation", "Quality Control"],
    linkedin: "#",
    visible: true,
  },
  {
    id: 4,
    name: "Isabelle Fontaine",
    title: "Chief Brand Officer",
    since: "2015",
    image: null,
    initials: "IF",
    bio: "A luxury brand veteran with stints at Hermès and Moët Hennessy, Isabelle crafted AURA's distinctive visual identity and storytelling strategy. She has transformed AURA from a respected distillery into a global luxury icon, winning multiple Cannes Lions for brand work.",
    quote:
      "Luxury is not a price point. It's a feeling, a story, a promise kept.",
    expertise: ["Luxury Branding", "Marketing", "Creative Direction"],
    linkedin: "#",
    visible: true,
  },
  {
    id: 5,
    name: "Rajiv Mehta",
    title: "Chief Financial Officer",
    since: "2012",
    image: null,
    initials: "RM",
    bio: "A Harvard Business School graduate and former Goldman Sachs partner, Rajiv oversees AURA's financial strategy and investor relations. He has successfully guided the company through multiple growth phases, securing significant investment that funded our distillery expansions worldwide.",
    quote:
      "Financial discipline enables creative freedom. They are not opposites.",
    expertise: ["Finance", "Investment Strategy", "Risk Management"],
    linkedin: "#",
    visible: true,
  },
  {
    id: 6,
    name: "Yuki Tanaka",
    title: "Chief Sustainability Officer",
    since: "2018",
    image: null,
    initials: "YT",
    bio: "Yuki leads AURA's commitment to environmental stewardship and ethical sourcing. Under her guidance, AURA became the first premium spirits brand to achieve carbon-neutral production. Her work with farming communities across Finland, Scotland, and Korea has set new industry standards.",
    quote:
      "The land gives us everything. It is our responsibility to give back.",
    expertise: ["Sustainability", "Ethical Sourcing", "Community Development"],
    linkedin: "#",
    visible: true,
  },
];

export const TRUST_SIGNALS = [
  { icon: "🏆", value: "47+", label: "International Awards" },
  { icon: "🌍", value: "80+", label: "Countries Worldwide" },
  { icon: "📅", value: "35+", label: "Years of Mastery" },
  { icon: "⭐", value: "4.9", label: "Average Rating" },
];

export const CERTIFICATIONS = [
  "ISO 22000 Food Safety Certified",
  "Carbon Neutral Production 2022",
  "Rainforest Alliance Partner",
  "Slow Food Movement Member",
  "European Quality Mark",
];

export const NAV_LINKS = [
  { label: "Our Spirits", href: "/spirits" },
  { label: "Our Story", href: "/story" },
  { label: "Board", href: "/board" },
  { label: "Contact", href: "/contact" },
];

export const CONTACTS_DEFAULT = [
  {
    id: "c1",
    fullName: "James Whitfield",
    email: "james.whitfield@luxurytravel.com",
    subject: "Wholesale Partnership Inquiry",
    message:
      "We are a luxury travel company and would like to discuss stocking AURA spirits in our premium lounges across 12 international airports. Could we schedule a call?",
    date: "2024-12-15T09:23:00Z",
    read: false,
    starred: true,
  },
  {
    id: "c2",
    fullName: "Mei Chen",
    email: "mei.chen@asianspirits.hk",
    subject: "Distribution Rights - Hong Kong",
    message:
      "I represent a premium spirits distributor in Hong Kong and Macau. We are very interested in becoming the exclusive distributor for the AURA range in our region.",
    date: "2024-12-14T14:10:00Z",
    read: true,
    starred: false,
  },
  {
    id: "c3",
    fullName: "Robert Harrington",
    email: "r.harrington@theglenside.co.uk",
    subject: "Press & Media Inquiry",
    message:
      "I'm a spirits journalist writing a feature for Decanter Magazine on premium Asian-inspired spirits. I'd love to arrange a tasting and interview with your master distiller.",
    date: "2024-12-13T11:45:00Z",
    read: false,
    starred: false,
  },
  {
    id: "c4",
    fullName: "Sofia Martinez",
    email: "sofia@cocteleria.es",
    subject: "Product Question - AURA Soju",
    message:
      "Hello, I am a bar owner in Barcelona and we are looking for a premium soju for our cocktail menu. Can you tell me about the minimum order quantities and pricing for the AURA Soju?",
    date: "2024-12-12T16:30:00Z",
    read: true,
    starred: true,
  },
  {
    id: "c5",
    fullName: "Thomas Brennan",
    email: "thomas@brennanwines.ie",
    subject: "Trade Show Collaboration",
    message:
      "We are organizing the Dublin International Spirits Expo 2025 and would love AURA to be a featured brand. This would give you incredible exposure to over 5,000 trade visitors.",
    date: "2024-12-11T08:15:00Z",
    read: false,
    starred: false,
  },
];

export const ADMIN_PROFILE_DEFAULT: AdminProfile = {
  name: "Kritesh Thapa",
  title: "Project Lead",
  email: "kritesh@auraspirits.com",
  phone: "+977 9818863189",
  avatar: null,
  initials: "KTM",
  role: "Super Admin",
  lastLogin: "2024-12-15T08:30:00Z",
  timezone: "Asia/Kathmandu",
};
