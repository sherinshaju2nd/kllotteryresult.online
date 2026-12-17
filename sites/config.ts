/** Name, look, URL pattern, search focus and wording of kllotteryresult.online. */

export type SiteId = "kl";

export interface FaqItem {
  q: string;
  a: string;
}

export interface SiteConfig {
  id: SiteId;
  domain: string;
  name: string;
  shortName: string;
  tagline: string;
  /** Added to lottery slugs so every site has its own URL pattern (/karunya-jackpot-result …). */
  slugSuffix: string;
  colors: { brand: string; brandDark: string; accent: string; paper: string; ink: string };
  /** Letters drawn inside the icon. */
  monogram: string;
  seo: {
    homeTitle: string;
    homeDescription: string;
    titleSuffix: string;
    keywords: string[];
    /** "{lottery}" and "{date}" are replaced. */
    lotteryTitle: string;
    lotteryDescription: string;
    drawTitle: string;
    drawDescription: string;
    /** Before the draw. Also takes "{weekday}", "{time}" and "{jackpot}". */
    upcomingTitle: string;
    upcomingDescription: string;
    upcomingLead: string;
  };
  home: {
    heading: string;
    lead: string;
    aboutHeading: string;
    aboutParagraphs: string[];
    faqHeading: string;
    faq: FaqItem[];
  };
  about: string[];
  nav: { results: string; check: string; schedule: string; lotteries: string };
}

export const site: SiteConfig = {
  id: "kl",
  domain: "kllotteryresult.online",
  name: "KL Lottery Result",
  shortName: "KL Result",
  tagline: "Type your number. See if it won.",
  slugSuffix: "-result",
  colors: { brand: "#FFC928", brandDark: "#1A1723", accent: "#5B2A86", paper: "#FFFDF5", ink: "#1A1723" },
  monogram: "KL",
  seo: {
    homeTitle: "KL Lottery Result Today – Check Your Ticket Number",
    homeDescription:
      "KL lottery result today. Enter your Kerala lottery ticket number to check it against recent draws, or see the latest winning numbers.",
    titleSuffix: "KL Lottery Result",
    keywords: ["kl lottery result", "kl lottery result today", "kerala lottery ticket check", "kl result check number"],
    lotteryTitle: "{lottery} Result – KL Lottery Winning Numbers",
    lotteryDescription:
      "Latest {lottery} KL lottery result. Check your {lottery} ticket number and browse earlier draws.",
    drawTitle: "{lottery} {code} Result {date} – KL Lottery",
    drawDescription:
      "KL lottery {lottery} {code} winning numbers for {date}. Check your ticket against all prize tiers.",
    upcomingTitle: "{lottery} {code} Result {date} – KL Lottery Draw Time and Countdown",
    upcomingDescription:
      "KL lottery {lottery} {code} is drawn on {weekday}, {date} at {time}. Countdown to the draw, first prize {jackpot}, and a ticket check once the numbers are out.",
    upcomingLead:
      "{lottery} {code} is drawn on {weekday}, {date} at {time}. Come back after the draw to check your ticket number on this page.",
  },
  home: {
    heading: "KL lottery result",
    lead: "Enter your ticket number and we will check it against the recent draws.",
    aboutHeading: "How the ticket check works",
    aboutParagraphs: [
      "Type the full ticket number with its series, for example DN 814011. We compare it with the first, second, third and consolation prizes, which need an exact match.",
      "We also compare the last four digits with the lower prize tiers. Those prizes go to every ticket ending in the winning digits, in any series.",
      "No result yet for today? The draw starts at 3:00 PM and the numbers appear here as they are published. A match on this site is a guide only, so confirm it with the Gazette result or an authorised agent before you claim.",
    ],
    faqHeading: "Quick answers",
    faq: [
      {
        q: "What does KL lottery mean?",
        a: "KL is the short code for Kerala. KL lottery is simply another name people use for the Kerala State lottery.",
      },
      {
        q: "Can I check with only the last four digits?",
        a: "Yes. Four digits are enough for the 4th prize and below. To check the top prizes, enter the series letters and all six digits.",
      },
      {
        q: "How far back does the check go?",
        a: "The checker looks at roughly the last five weeks of draws. For anything older, open the result archive and pick the draw date.",
      },
      {
        q: "My number matched. What now?",
        a: "Sign the back of the ticket and keep it safe. Prizes up to ₹5,000 are paid by any authorised agent. Larger prizes go to the lottery office or a bank, with ID proof.",
      },
    ],
  },
  about: [
    "KL Lottery Result is a small, fast site for one job: checking a Kerala lottery ticket number.",
    "Type a number and we compare it with recent results. If you would rather read the full list, every draw has its own page.",
    "We are an independent site. We are not part of the Kerala State Lotteries Department, and we do not sell tickets or take payments.",
  ],
  nav: { results: "All results", check: "Check ticket", schedule: "Which day?", lotteries: "Lotteries" },
};
