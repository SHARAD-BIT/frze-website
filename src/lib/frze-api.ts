export interface FrzeBlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  category: string;
  readTime: string;
  bannerUrl: string | null;
  author: string;
}

const API_BASE = (process.env.FRZE_API_URL || "https://api.frzeapp.in").replace(/\/+$/, "");
const APP_KEY = process.env.FRZE_APP_KEY || "vibe_os";

export function resolveMediaUrl(pathOrUrl: string | null | undefined): string | null {
  if (!pathOrUrl) return null;
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  return `${API_BASE}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

const FALLBACK_BLOGS: FrzeBlogPost[] = [
  {
    id: "frze-1",
    slug: "reading-mixed-signals-without-spiralling",
    title: "Reading mixed signals without spiralling",
    excerpt:
      "Warm one week, distant the next. A practical way to look at mixed signals: separate facts from guesses, weigh actions over words, ask once, and decide.",
    content: `Mixed signals are rarely a puzzle with a hidden answer. Most of the time they are plain information that is uncomfortable to accept: warm messages one week and short, slow replies the next, or plans that get suggested but never fixed. The trouble starts when you treat every message as a clue and try to decode it.\n\nA more useful habit is to separate what happened from what you think it means. "They replied after two days" is what happened. "They are losing interest" is a guess, and so is "they are just busy". Write down only the facts from the last few weeks and look at them together. One slow reply tells you very little. A pattern over a month tells you a lot.\n\nGive actions more weight than words. Someone who says they miss you but does not make time is showing you two things, and the second is the more reliable one. That does not make them a bad person. It means their effort is at a level you can see, and you get to decide whether that level works for you.\n\nWhen you cannot tell where you stand, ask once, plainly, with no test hidden inside the question. For example: "I enjoy spending time with you and I would like to know whether you see this going somewhere." A clear answer helps you whichever way it goes. A vague answer, or no answer, is also information. You asked directly and did not get clarity, and you are allowed to act on that.\n\nPut a limit on the checking. Rereading old chats, watching when they were last active and asking five friends to interpret one message all feel productive, but mostly they keep the worry going. Pick a point, such as one honest conversation or one more week, after which you stop analysing and decide with what you know.\n\nIf you have been round the same question many times, a view from outside the situation can help you see it more plainly. On Frze, Overthinking & mixed signals is one of the topics you can pick before choosing a guide for a 1-on-1 advice session. A guide offers general perspective based on what you tell them, and the decision stays yours.`,
    publishedAt: "2026-12-09",
    category: "Dating Clarity",
    readTime: "2 min read",
    bannerUrl: null,
    author: "Frze Editorial",
  },
  {
    id: "frze-2",
    slug: "how-a-1-on-1-advice-session-on-frze-works",
    title: "How a 1-on-1 advice session on Frze works",
    excerpt:
      "What happens from picking a topic to ending the call, how per-minute billing from your wallet works, and what to prepare so a short session is worth it.",
    content: `Frze is an Android app for private 1-on-1 advice sessions by voice or video call about dating, breakups and relationships. It is not a dating or matchmaking service. This is a short walk-through of what happens from opening the app to ending a call, and how to get good value from the minutes you pay for.\n\nYou start by choosing what you need help with, for example Moving on from a breakup, Communication issues or Rebuilding trust. Then you browse guides for that topic. Each profile shows the guide's focus and their per-minute fee, so you know the rate before you call. If you would rather not browse, Talk Now will match you with an available guide for your topic.\n\nSessions are paid for by the minute from your in-app wallet. You add money to the wallet first, and the session is charged to your call balance at the guide's per-minute fee. For example, if a guide's rate is ₹18/min, a ten-minute session uses ₹180 of your balance. There is no subscription. You pay only for the minutes a session actually runs. In the Android app, wallet top-ups are processed through Google Play Billing.\n\nA little preparation makes a short session far more useful. Before you call, write two or three lines about what is going on and the one question you most want answered. Decide what a good outcome would be: a decision, a way to word a difficult message, or a clearer view of your options. Keep the key facts ready, such as how long this has been going on and what has already been said, so you do not spend paid minutes trying to remember.\n\nAt the start of the session, say what you want from it: honest practical advice, help making a clear relationship decision, or a second view on how you communicate. Ask the guide to be direct with you. Guides give general perspective on dating and relationships. They do not give medical, legal or financial advice, and what you do next is always your decision.\n\nA few rules keep sessions safe. Calls are not recorded, and your phone number is never shown to a guide. Sharing personal contact details or paying outside the app is prohibited for callers and guides alike. Block and Report are available on the call screen and on profiles, and reports are reviewed within 24 hours. Frze requires users to be 18+ to book 1-on-1 advice sessions.`,
    publishedAt: "2026-12-05",
    category: "How Frze Works",
    readTime: "2 min read",
    bannerUrl: null,
    author: "Frze Editorial",
  },
  {
    id: "frze-3",
    slug: "what-makes-advice-useful-a-note-for-future-guides",
    title: "What makes advice useful: a note for future guides",
    excerpt:
      "For anyone considering becoming a guide on Frze: what good advice looks like in a session, and the limits every guide must stay within.",
    content: `Guides on Frze give 1-on-1 advice by voice or video call to callers who are working through a dating, breakup or relationship question. The role needs good sense, patience and honesty more than polished phrases. If you are thinking of applying, here is what tends to separate advice that helps from advice that only sounds good.\n\nUseful advice starts with understanding the situation before commenting on it. Ask what has actually happened, what the caller has already tried and what they want from the call. Many callers arrive with a decision half made and want help testing it, not a brand new plan. Say back what you understood in a sentence or two, so the caller can correct you early.\n\nBe specific and be honest. "Communicate better" is not advice. "Tell them which evening you are free and ask them to confirm by tomorrow" is. If you think the caller is avoiding an obvious conclusion, say so kindly and plainly, and explain your reasoning. Offer options with their likely trade-offs, then leave the choice with the caller. It is their relationship and their decision.\n\nRespect the caller's time. Callers pay your rate for every minute you talk, so get to the point, stay on their question and do not stretch a call that has done its job. Speak from what you understand well. Your profile should say which relationship situations you understand and how you help callers get clarity, and your sessions should match it.\n\nThere are firm limits. Frze is not a dating, matchmaking or companionship service, so a guide must never offer flirting or romantic companionship, suggest meeting offline, share or ask for phone numbers or social handles, or take payment outside the app. Nudity and sexual content are prohibited. Guides do not give medical, legal or financial advice. If a caller's question needs a qualified professional, say so clearly.\n\nOn the practical side, guides are reviewed and approved before their profile appears. In the Host Hub you set your rate per minute for voice and video sessions. Callers pay your rate for every minute you talk. Frze keeps a platform fee and the rest is yours, paid out to a verified bank account. Read the Community Guidelines on this site before you apply, because they apply to every session.`,
    publishedAt: "2026-12-02",
    category: "For Guides",
    readTime: "2 min read",
    bannerUrl: null,
    author: "Frze Editorial",
  },
];

interface StrapiBlogRaw {
  id: number | string;
  documentId?: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  blog_published_date?: string;
  createdAt?: string;
  BannerImg?: { url?: string } | null;
}

export async function getBlogPosts(): Promise<{ posts: FrzeBlogPost[]; source: "strapi" | "editorial" }> {
  const token = process.env.STRAPI_API_TOKEN;
  if (token) {
    try {
      const res = await fetch(
        `${API_BASE}/api/blogs?populate=BannerImg&sort=blog_published_date:desc&pagination[pageSize]=12`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "x-ce-app": APP_KEY,
            Accept: "application/json",
          },
          next: { revalidate: 120 },
        }
      );
      if (res.ok) {
        const json = (await res.json()) as { data?: StrapiBlogRaw[] };
        if (json.data && json.data.length > 0) {
          return {
            source: "strapi",
            posts: json.data.map((item) => ({
              id: String(item.documentId || item.id),
              slug: item.slug || String(item.id),
              title: item.title || "Frze Update",
              excerpt: item.excerpt || "Read the latest article from Frze.",
              content: item.content || item.excerpt || "",
              publishedAt: item.blog_published_date || item.createdAt?.slice(0, 10) || "2026-11-14",
              category: "Articles",
              readTime: "4 min read",
              bannerUrl: resolveMediaUrl(item.BannerImg?.url),
              author: "Frze Team",
            })),
          };
        }
      }
    } catch {
      // Fall back to curated Frze editorial posts
    }
  }
  return { posts: FALLBACK_BLOGS, source: "editorial" };
}

export async function getBlogPostBySlug(slug: string): Promise<FrzeBlogPost | null> {
  const { posts } = await getBlogPosts();
  return posts.find((p) => p.slug === slug) || null;
}
