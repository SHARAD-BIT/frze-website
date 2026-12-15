import { EXAMPLE_RATES, FRZE_CONFIG, TOPICS } from "@/lib/frze-data";

export interface FaqItem {
  q: string;
  /** Plain text, so the help page can search it. */
  a: string;
  /** Optional follow-up link shown under the answer. */
  link?: { href: string; label: string };
}

export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}

const topicList = TOPICS.map((t) => t.label).join(", ");

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "sessions",
    title: "Sessions & topics",
    items: [
      {
        q: "What is Frze?",
        a: "Frze is an Android app for private 1-on-1 advice sessions about dating, breakups and relationships, held by voice or video call. You pick what you need help with, choose a guide, see the guide's focus and per-minute rate, and pay by the minute from your in-app wallet.",
        link: { href: "/how-it-works", label: "See how a session works" },
      },
      {
        q: "Is Frze a dating, matchmaking or companionship service?",
        a: "No. Frze is not a dating, matchmaking or companionship service. A session is advice about your own dating life or relationship: a guide helps you think a situation through and decide what to do next. Flirting, romantic companionship and arranging to meet offline are not allowed, for callers or for guides.",
        link: { href: "/community-guidelines", label: "Read the Community Guidelines" },
      },
      {
        q: "What can I get advice on?",
        a: `Sessions cover these topics: ${topicList}. You choose the topic first, and the app shows guides who focus on it.`,
      },
      {
        q: "How do I choose a guide?",
        a: "Browse by what you need help with, see each person's focus and rate, then call by voice or video. Every profile lists the guide's advice style, topics and languages. If you would rather not pick, Talk Now will match you with an available guide for your topic.",
      },
      {
        q: "Do guides give medical, legal or financial advice?",
        a: "No. Guides offer honest, practical perspective on dating and relationships. They do not give medical, legal or financial advice. For those, please speak to a qualified professional.",
      },
    ],
  },
  {
    id: "wallet",
    title: "Wallet & payments",
    items: [
      {
        q: "How much does a session cost?",
        a: `Each guide has a rate per minute in ₹, and it is shown on their profile before you call. For example, a guide might charge ₹${EXAMPLE_RATES.voice}/min for a voice session and ₹${EXAMPLE_RATES.video}/min for a video session. No subscription. You pay only for the minutes a session actually runs.`,
      },
      {
        q: "How do I add money to my wallet?",
        a: "Open the wallet in the app, choose an amount and tap Add money. In the Android app, wallet top-ups are processed through Google Play. Your call balance is then used for voice and video sessions.",
      },
      {
        q: "Can I get a refund on a wallet top-up?",
        a: "Purchases are generally final once they are credited to your wallet, except where the law requires otherwise.",
        link: { href: "/refund-policy", label: "Read the Refund Policy" },
      },
      {
        q: "I think I was charged incorrectly. What should I do?",
        a: "Tell support within 7 days of the charge and include the transaction reference, so the team can find the payment and check it.",
        link: { href: "/contact?type=Wallet%20%26%20Billing", label: "Report a billing error" },
      },
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    items: [
      {
        q: "Are calls recorded?",
        a: "No. Voice and video calls on Frze are not recorded.",
      },
      {
        q: "Can a guide see my phone number?",
        a: "No. Your phone number is never shown to a guide. Sharing personal contact details during a session is also against the rules, for both sides.",
      },
      {
        q: "Where can I read how Frze handles my data?",
        a: "The Privacy Policy sets out what Frze collects, what it is used for, and the choices you have.",
        link: { href: "/privacy", label: "Read the Privacy Policy" },
      },
    ],
  },
  {
    id: "safety",
    title: "Safety & reporting",
    items: [
      {
        q: "How are guides checked?",
        a: "Guides apply inside the app. Each profile is reviewed and approved before it appears to callers.",
      },
      {
        q: "How do I report or block someone?",
        a: `During a call, tap the flag at the top of the call screen. "Report this call" ends the call and sends it for review. "Block" ends the call and stops that person contacting you. You can also report or block from a profile, using the menu at the top right. Reports are reviewed within 24 hours.`,
        link: { href: "/safety", label: "Try the safety controls" },
      },
      {
        q: "What is not allowed on Frze?",
        a: "Flirting or romantic companionship, arranging to meet offline, sharing phone numbers, social handles or payment details, paying outside the app, sexual content or nudity, and medical, legal or financial advice. These rules apply to callers and guides alike.",
        link: { href: "/community-guidelines", label: "Read the Community Guidelines" },
      },
      {
        q: "Can I share my number or pay a guide directly?",
        a: "No. Sharing personal contact details and paying outside the app are both prohibited. Before every call the app shows this reminder: Keep conversations in the app. For your safety, please don't share personal contact details or arrange to meet offline.",
      },
    ],
  },
  {
    id: "guides",
    title: "For guides",
    items: [
      {
        q: "How do I become a guide?",
        a: "You apply inside the Frze app. You describe how you help callers, choose your topics and languages, and set your rate per minute. Your profile is reviewed, and it appears to callers only after it is approved.",
        link: { href: "/join-us", label: "About becoming a guide" },
      },
      {
        q: "How are guides paid?",
        a: "Callers pay your rate for every minute you talk. Frze keeps a platform fee and the rest is yours. Earnings are paid out to a verified bank account.",
      },
    ],
  },
  {
    id: "account",
    title: "Account",
    items: [
      {
        q: "How do I sign in?",
        a: "Sign in with your Google account, or with a one-time code (OTP) sent to your mobile number.",
      },
      {
        q: "Who can use Frze?",
        a: `Frze is an Android app for people in India. ${FRZE_CONFIG.eligibility}`,
      },
      {
        q: "How do I delete my account?",
        a: "You can delete your account in the app. If you no longer have the app installed, you can request deletion on this website.",
        link: { href: "/delete-account", label: "Go to account deletion" },
      },
    ],
  },
];
