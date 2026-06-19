export const BRAND = {
  name: "Yolkd",
  tagline: "The Egg Atelier",
};

export type Variant = {
  id: string;
  name: string;
  hex: string;
  ring: string;
  image: string;
};

export const VARIANTS: Variant[] = [
  { id: "matte-black", name: "Matte Black", hex: "#1c1c1c", ring: "#3a3a3a", image: "/product/cooker-black.svg" },
  { id: "warm-cream", name: "Warm Cream", hex: "#efe9dc", ring: "#d8cfba", image: "/product/cooker-cream.svg" },
  { id: "soft-gold", name: "Soft Gold", hex: "#c9a84c", ring: "#e0c876", image: "/product/cooker-gold.svg" },
];

export const PRODUCT = {
  name: "Yolkd Cooker",
  subtitle: "Precision Egg Cooker",
  price: 89,
  compareAt: 119,
  currency: "usd",
  rating: 4.9,
  reviewCount: 2438,
  description:
    "Soft, jammy, or hard — the Yolkd Cooker reads the water, not the clock, so every egg lands exactly the way you like it. One dial. Six eggs. Zero guesswork.",
  gallery: [
    "/product/cooker-black.svg",
    "/product/angle-poached.svg",
    "/product/angle-open.svg",
    "/product/angle-detail.svg",
  ],
};

export type Step = { n: string; title: string; copy: string };

export const STEPS: Step[] = [
  { n: "01", title: "Fill", copy: "Add water to the etched line for your perfect doneness, then place up to six eggs in the tray." },
  { n: "02", title: "Set", copy: "Turn the single brushed-metal dial to soft, medium, or hard. The Yolkd does the thinking." },
  { n: "03", title: "Enjoy", copy: "A gentle chime tells you it's ready. Auto shut-off keeps eggs flawless, never rubbery." },
];

export type Feature = { title: string; copy: string; icon: string };

export const FEATURES: Feature[] = [
  { icon: "eggs", title: "6-Egg Capacity", copy: "Cook a full tray at once — breakfast for the whole table in under ten minutes." },
  { icon: "power", title: "Auto Shut-Off", copy: "Senses doneness and powers down automatically, so eggs never overcook." },
  { icon: "leaf", title: "BPA-Free", copy: "Food-grade, BPA-free materials throughout. Nothing but clean steam touches your food." },
  { icon: "droplet", title: "Dishwasher Safe", copy: "The tray and lid lift out and go straight in the dishwasher. Wipe the base and done." },
  { icon: "dial", title: "One-Dial Control", copy: "No app, no menus. A single tactile dial for soft, medium, and hard." },
  { icon: "volume", title: "Whisper Quiet", copy: "A soft chime, not a shrill buzz. Calm mornings stay calm." },
];

export type Review = {
  name: string;
  location: string;
  rating: number;
  quote: string;
  avatar: string;
};

export const REVIEWS: Review[] = [
  { name: "Maya R.", location: "Brooklyn, NY", rating: 5, avatar: "#c9a84c", quote: "I've returned every gadget I've ever impulse-bought. This one lives on the counter. Jammy eggs in 8 minutes, every single time." },
  { name: "Daniel K.", location: "Austin, TX", rating: 5, avatar: "#1c1c1c", quote: "Bought it for the looks, kept it for the eggs. The matte black is genuinely beautiful and the eggs are foolproof." },
  { name: "Priya S.", location: "Seattle, WA", rating: 5, avatar: "#8a8a82", quote: "Meal prep changed overnight. Six perfect hard-boiled eggs on Sunday, peeled like a dream all week." },
  { name: "Tom & Lara", location: "Portland, OR", rating: 5, avatar: "#d8bd6e", quote: "Our kids ask for 'dippy eggs' daily now. The dial is so simple they can almost do it themselves." },
  { name: "Elena V.", location: "Chicago, IL", rating: 4, avatar: "#6b6b66", quote: "Sleek, quiet, and consistent. Wish it did eight eggs, but six is plenty for the two of us most mornings." },
  { name: "Marcus B.", location: "Denver, CO", rating: 5, avatar: "#b08d3a", quote: "I've owned three egg cookers. This is the only one that nailed soft-boiled on the first try. Worth every penny." },
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  { q: "How does the Yolkd know when my eggs are done?", a: "Instead of a timer, the Yolkd measures the water as it cooks. You add water to the etched line that matches your preferred doneness, and the device powers off the moment that water has evaporated — so results stay consistent regardless of how many eggs you cook or how cold they started." },
  { q: "How many eggs can it cook at once?", a: "Up to six eggs at a time using the included tray. The piercer in the measuring cup helps prevent cracking and makes peeling effortless." },
  { q: "Can it do more than boiled eggs?", a: "Yes. The Yolkd Cooker includes a poaching tray and an omelette tray, so you can poach two eggs or steam a fluffy omelette using the same single-dial workflow." },
  { q: "Is it easy to clean?", a: "Very. The cooking tray, lid, and poaching insert are all top-rack dishwasher safe. The heating base simply needs a quick wipe with a damp cloth." },
  { q: "What's included in the box?", a: "The Yolkd Cooker base, six-egg tray, poaching tray, omelette tray, measuring cup with built-in piercer, and a quick-start guide. It ships free and arrives in 2–4 business days." },
  { q: "What's your return policy?", a: "We offer a 30-day, no-questions-asked return window. If the Yolkd isn't the best egg you've ever made at home, send it back for a full refund — return shipping is on us." },
];

export const TRUST_BADGES = [
  { label: "Free Shipping", sub: "On every order" },
  { label: "30-Day Returns", sub: "Love it or send it back" },
  { label: "Secure Checkout", sub: "256-bit encryption" },
];
