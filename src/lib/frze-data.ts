export const FRZE_CONFIG = {
  brandName: "Frze",
  tagline: "Freeze the moment",
  description:
    "Private 1-on-1 advice sessions for dating clarity, breakup recovery and relationship decisions. Speak to a guide on the Frze app by voice or video and pay by the minute, with no subscription.",
  legalEntity: "FY Technologies",
  domain: "frzeapp.in",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://frzeapp.in",
  apiUrl: "https://api.frzeapp.in",
  packageId: "com.frze.app",
  shareScheme: "frze://",
  supportEmail: "frzeapp@gmail.com",
  grievanceEmail: "frzeapp@gmail.com",
  supportPhone: "+91 96253 51900",
  supportPhoneHref: "tel:+919625351900",
  supportPhone2: "+91 98997 80308",
  supportPhone2Href: "tel:+919899780308",
  instagramUrl: "https://www.instagram.com/frzeapp",
  whatsappUrl: "https://wa.me/919625351900",
  playStoreUrl:
    process.env.NEXT_PUBLIC_PLAY_STORE_URL ||
    "https://play.google.com/store/apps/details?id=com.frze.app",
  /**
   * The app is not published on Google Play yet. While this is false, store
   * buttons read "Coming soon on Google Play" instead of linking to a 404, and
   * the home page's structured data leaves the app and its listing out.
   * Set NEXT_PUBLIC_PLAY_STORE_LIVE=true (or change this line) on launch day,
   * after checking that playStoreUrl above opens the real listing.
   */
  playStoreLive: process.env.NEXT_PUBLIC_PLAY_STORE_LIVE === "true",
  location: "New Delhi, India",
  eligibility: "Frze requires users to be 18+ to book 1-on-1 advice sessions.",
};

export const NAV_LINKS = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/join-us", label: "Become a guide" },
  { href: "/safety", label: "Safety" },
  { href: "/help", label: "Help" },
  { href: "/blog", label: "Blog" },
];

/** Example per-minute rates (₹). The real rate is shown on every profile before a call. */
export const EXAMPLE_RATES = { voice: 18, video: 30 };

export interface Topic {
  id: string;
  /** Label used across the site (same as the app's onboarding). */
  label: string;
  /** Short label the app's filter screen uses for the same topic. */
  filterLabel: string;
  /** What a session on this topic is usually about. */
  about: string;
  /** Questions callers typically bring. */
  questions: string[];
}

export const TOPICS: Topic[] = [
  {
    id: "breakup",
    label: "Moving on from a breakup",
    filterLabel: "Breakup Recovery",
    about: "Working out what to do in the weeks after it ends, one practical decision at a time.",
    questions: [
      "They texted me again. Do I reply, and what do I say?",
      "How do I stop checking their profile every day?",
      "How will I know I am ready to meet someone new?",
    ],
  },
  {
    id: "dating-clarity",
    label: "Dating clarity",
    filterLabel: "Dating Advice",
    about: "Understanding where things stand with someone, and what you actually want from it.",
    questions: [
      "We have been seeing each other for months. How do I ask where this is going?",
      "Are we looking for the same thing?",
      "Is this a warning sign, or am I being unfair?",
    ],
  },
  {
    id: "rough-patches",
    label: "Navigating rough patches",
    filterLabel: "Relationship Doubts",
    about: "Getting an outside view when things have been tense for a while.",
    questions: [
      "We keep having the same argument. How do we break the loop?",
      "How do I bring this up without it turning into a fight?",
      "Is this a phase or a pattern?",
    ],
  },
  {
    id: "boundaries",
    label: "Self-worth & boundaries",
    filterLabel: "Self-Worth & Confidence",
    about: "Saying what you need clearly, and deciding what you will and will not accept.",
    questions: [
      "How do I say no without feeling guilty about it?",
      "Why do I keep settling for less than I ask for?",
      "What would a fair boundary look like here?",
    ],
  },
  {
    id: "mixed-signals",
    label: "Overthinking & mixed signals",
    filterLabel: "Overthinking & Clarity",
    about: "Separating what actually happened from what you are guessing.",
    questions: [
      "They reply late but are warm in person. What do I make of that?",
      "Am I reading too much into this?",
      "What should I ask instead of guessing?",
    ],
  },
  {
    id: "communication",
    label: "Communication issues",
    filterLabel: "Communication Issues",
    about: "Finding words that get your point across without starting another argument.",
    questions: [
      "How do I explain what I need without blaming them?",
      "They go quiet whenever we talk about it. What can I try?",
      "How do we disagree fairly?",
    ],
  },
  {
    id: "long-distance",
    label: "Long-distance challenges",
    filterLabel: "Long Distance",
    about: "Keeping things steady across cities, time zones and different routines.",
    questions: [
      "How often should we talk so it does not feel like a duty?",
      "Our schedules never match. What works for other couples?",
      "When do we talk about living in the same city?",
    ],
  },
  {
    id: "trust",
    label: "Rebuilding trust",
    filterLabel: "Trust & Boundaries",
    about: "Deciding whether trust can come back, and what would have to change first.",
    questions: [
      "Can trust return after it has been broken?",
      "What do I need to see before I believe them again?",
      "How do I stop bringing up the past in every argument?",
    ],
  },
  {
    id: "marriage",
    label: "Marriage & partner alignment",
    filterLabel: "Marriage Advice",
    about: "Checking that the two of you want the same things before, or after, you commit.",
    questions: [
      "Our families expect different things. How do we decide together?",
      "How do we talk about careers and where we will live?",
      "How do I know we want the same future?",
    ],
  },
  {
    id: "first-date",
    label: "First-date confidence",
    filterLabel: "First-Date Confidence",
    about: "Going in prepared, so the nerves do not do the talking.",
    questions: [
      "What do I talk about so it does not feel like an interview?",
      "How do I handle the nerves beforehand?",
      "How do I say I am interested, or that I am not?",
    ],
  },
];

export const topicById = (id: string) => TOPICS.find((t) => t.id === id);

export const SESSION_GOALS = [
  "Get honest practical advice",
  "Make a clear relationship decision",
  "Improve how I communicate",
  "Set healthy boundaries",
  "Build dating confidence",
  "Gain perspective & move forward",
];

/** The app's SITUATION filter (first eight are shown by default in the app). */
export const SITUATIONS = [
  "Stressed",
  "Confused",
  "Anxious",
  "Overwhelmed",
  "Demotivated",
  "Sad",
  "Reflective",
  "Hopeful",
];

export const LANGUAGES = ["Hindi", "English", "Punjabi", "Marathi", "Bengali", "Gujarati", "Tamil", "Telugu"];

export interface SampleGuide {
  id: string;
  name: string;
  initials: string;
  city: string;
  tagline: string;
  bio: string;
  /** ids from TOPICS */
  topics: string[];
  languages: string[];
  /** An AI-generated portrait. It does not show a real person or a real guide. */
  photo: string;
}

/**
 * Sample profiles for the interactive app preview only. They are illustrations,
 * not real guides, and are labelled as samples wherever they are shown.
 */
export const SAMPLE_GUIDES: SampleGuide[] = [
  {
    id: "g1",
    name: "Professional A",
    initials: "A",
    city: "Delhi",
    tagline: "Honest perspective on dating clarity and finding your next step.",
    bio: "I help callers navigate dating confusion, mixed signals, and relationship stress with calm, practical perspective.",
    topics: ["dating-clarity", "mixed-signals", "first-date"],
    languages: ["Hindi", "English"],
    photo: "/app/guide-a.webp",
  },
  {
    id: "g2",
    name: "Professional B",
    initials: "B",
    city: "Mumbai",
    tagline: "Clear, grounded guidance for breakup recovery and moving on.",
    bio: "I give honest second opinions on relationships, breakups, and boundaries, helping you see your situation from a clearer angle.",
    topics: ["breakup", "boundaries", "trust"],
    languages: ["Hindi", "English", "Marathi"],
    photo: "/app/guide-b.webp",
  },
  {
    id: "g3",
    name: "Professional C",
    initials: "C",
    city: "Bengaluru",
    tagline: "Real-world advice on communication, trust, and relationship calls.",
    bio: "Whether you're healing from a breakup or trying to strengthen your relationship, I offer grounded, respectful advice.",
    topics: ["communication", "rough-patches", "long-distance"],
    languages: ["English", "Tamil", "Hindi"],
    photo: "/app/guide-c.webp",
  },
  {
    id: "g4",
    name: "Professional D",
    initials: "D",
    city: "Chandigarh",
    tagline: "Helping you untangle relationship doubts and think clearly.",
    bio: "I help callers sort through dating, breakup, and relationship confusion with honest, practical perspective.",
    topics: ["marriage", "rough-patches", "communication"],
    languages: ["Punjabi", "Hindi", "English"],
    photo: "/app/guide-d.webp",
  },
];
