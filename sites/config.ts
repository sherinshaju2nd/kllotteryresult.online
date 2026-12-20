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
  /** Which optional page furniture this site uses. */
  layout: {
    /** Prize tiers as number blocks, or as one ruled table. */
    tiers: "blocks" | "table";
    /** Seven-day strip above draw pages. */
    weekStrip: boolean;
    /** Standing list of lotteries beside the page. */
    sidebar: boolean;
    /** Fixed navigation bar at the bottom on phones. */
    bottomNav: boolean;
    /** "Not the official site" line above the header. */
    notice: boolean;
  };
  /** Letters drawn inside the icon. */
  monogram: string;
  seo: {
    homeTitle: string;
    /** Opens the daily homepage title: "<phrase> 17.12.2026: Karunya Plus KN-654 Live". */
    homePhrase: string;
    homeDescription: string;
    /**
     * The homepage title and description of the day. Take "{phrase}", "{dashed}" (19-12-2026),
     * "{numeric}" (19.12.2026), "{weekday}", "{date}", "{time}" and "{name}" (Karunya KR-780).
     */
    homeDatedTitle: string;
    homeDatedDescription: string;
    titleSuffix: string;
    keywords: string[];
    /** "{lottery}", "{code}", "{date}" and "{numeric}" (16.12.2026) are replaced. */
    lotteryTitle: string;
    lotteryDescription: string;
    drawTitle: string;
    drawDescription: string;
    /** Before the draw. Also takes "{weekday}", "{time}" and "{jackpot}". */
    upcomingTitle: string;
    upcomingDescription: string;
    upcomingLead: string;
    /** Takes "{date}", "{numeric}" (16.12.2026) and "{weekday}". */
    yesterdayTitle: string;
    yesterdayDescription: string;
    /** Takes "{month}". */
    chartTitle: string;
    chartDescription: string;
    /** Takes "{year}". */
    bumperTitle: string;
    bumperDescription: string;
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
  layout: { tiers: "blocks", weekStrip: false, sidebar: false, bottomNav: true, notice: false },
  monogram: "KL",
  seo: {
    homeTitle: "LIVE KL Lottery Result Today 3 PM – Check Your Number",
    homePhrase: "KL Lottery Result Today",
    homeDescription:
      "KL lottery result today, live from 3 PM. Enter your Kerala lottery ticket number to check it, or see today's and yesterday's winning numbers.",
    homeDatedTitle: "LIVE {phrase} {dashed} – {name}",
    homeDatedDescription:
      "KL lottery result today {numeric} ({weekday}): {name} live from {time}. Kerala lottery result with every prize, check your number, and yesterday's KL result.",
    titleSuffix: "KL Lottery Result",
    keywords: [
      "kl lottery result",
      "kl lottery result today",
      "kl lottery results today",
      "kl lottery result today live",
      "kl lottery live",
      "kl lottery today",
      "kl result today",
      "kl lottery result yesterday",
      "kl lottery result chart",
      "kl lottery chart",
      "kl jackpot result",
      "kerala lottery result today",
      "kerala lottery result today live",
      "kerala lottery ticket result",
      "kerala lottery check",
      "kerala lottery result",
      "kerala lottery",
      "kerala state today lottery result",
      "kerala lottery chart",
      "kerala lottery results chart",
      "kerala result",
      "kerala lottery result yesterday",
      "kerala lottery today",
      "kerala lottery result today 3pm",
      "kerala lottery result today live 3pm",
      "kerala lottery monthly chart",
      "kerala jackpot result today",
      "karunya lottery result today",
      "karunya lottery result",
      "sthree sakthi lottery result today",
      "karunya plus lottery result today",
      "kerala chart",
      "kerala state lottery",
      "kerala lottery live",
      "kerala lottery ticket today",
      "kerala lottery weekly chart",
      "kerala result today",
      "kl lottery results",
      "suvarna keralam lottery result",
      "bhagyathara lottery result",
      "samrudhi lottery result",
      "kerala bumper lottery result",
    ],
    lotteryTitle: "{lottery} Result Today Live – KL Lottery Result",
    lotteryDescription:
      "Latest {lottery} KL lottery result. Check your {lottery} ticket number and browse earlier draws.",
    drawTitle: "{lottery} {code} Result {date} – KL Lottery",
    drawDescription:
      "KL lottery result {numeric}: {lottery} {code} winning numbers for {date}. Check your ticket against all prize tiers.",
    upcomingTitle: "{lottery} {code} Result {date} – KL Lottery Draw Time",
    upcomingDescription:
      "KL lottery {lottery} {code} is drawn on {weekday}, {date} at {time}. Countdown to the draw, first prize {jackpot}, and a ticket check once the numbers are out.",
    upcomingLead:
      "{lottery} {code} is drawn on {weekday}, {date} at {time}. Come back after the draw to check your ticket number on this page.",
    yesterdayTitle:
      "KL Lottery Result Yesterday – {date}",
    yesterdayDescription:
      "KL lottery result yesterday ({numeric}): winning numbers of the {weekday} draw. Check your ticket number against yesterday's result.",
    chartTitle:
      "KL Lottery Result Chart {month}",
    chartDescription:
      "KL lottery result chart for {month}: date, lottery and first prize number of every draw this month.",
    bumperTitle:
      "KL Bumper Lottery {year} – Next Date and Ticket Price",
    bumperDescription:
      "KL bumper lottery {year}: next bumper date, ticket prices and past bumper results in one list.",
  },
  home: {
    heading: "KL lottery result",
    lead: "Type your ticket number: we check it against today's KL draw and the last five weeks.",
    aboutHeading: "How the ticket check works",
    aboutParagraphs: [
      "Type the full ticket number with its series, for example DN 814011. We compare it with the first, second, third and consolation prizes, which need an exact match.",
      "We also compare the last four digits with the lower prize tiers. Those prizes go to every ticket ending in the winning digits, in any series.",
      "No result yet for today? The draw starts at 3:00 PM and the numbers appear here as they are published. A match on this site is a guide only, so confirm it with the Gazette result or an authorised agent before you claim.",
    ],
    faqHeading: "KL lottery result: quick answers",
    // {lottery}, {code}, {weekday}, {date} and {time} are today's draw (see getHomeFaq).
    // "Jackpot" only ever means the first prize of a draw, never the name of a lottery.
    faq: [
      {
        q: "Which KL lottery is drawn today?",
        a: "Today, {weekday} {date}, it is {lottery} {code}. Numbers start coming in at {time}, and the prize table on this page fills in as they are read out.",
      },
      {
        q: "What time does the KL result come out?",
        a: "The draw starts at {time}. The first prize is usually out within minutes, and the lower prizes follow over roughly the next hour.",
      },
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
      {
        q: "Is there a lottery called KL jackpot?",
        a: "No. \"Jackpot\" is only a nickname for the first prize of a Kerala State lottery draw, such as today's {lottery}. The lotteries are run by the Government of Kerala; this website only publishes their results.",
      },
      {
        q: "Can I buy a KL lottery ticket online?",
        a: "No. Kerala lottery tickets are paper tickets sold by licensed agents and sellers in Kerala. Sites or apps offering online tickets or guaranteed numbers are not official.",
      },
      {
        q: "How long do I have to claim a KL lottery prize?",
        a: "Normally 30 days from the draw date. Check the department's current rules well before that deadline.",
      },
      {
        q: "When did Kerala start its state lottery?",
        a: "The Kerala State Lotteries Department was formed in 1967 and its first ticket went on sale on 1 November 1967, Kerala Piravi day.",
      },
      {
        q: "Is kllotteryresult.online an official website?",
        a: "No. It is an independent site, separate from the Kerala State Lotteries Department. Always confirm a win on the official result or in the Kerala Government Gazette.",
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
