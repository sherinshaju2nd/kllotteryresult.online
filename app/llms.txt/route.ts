import { ALL_LOTTERIES } from "@/lib/lotteries";
import { absoluteUrl, lotteryPath, site } from "@/lib/site";

export const revalidate = 86400;

/** llms.txt: a short, plain description of the site for AI assistants and answer engines. */
export const GET = (): Response => {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.tagline}. An independent site for KL (Kerala State) lottery results, with no link to the Government of Kerala or the Directorate of Kerala State Lotteries. It sells no tickets and makes no predictions.`,
    "",
    "## Key facts",
    "- There is one Kerala State lottery draw a day at Gorky Bhavan, Thiruvananthapuram: weekly lotteries at 3:00 PM IST and bumper lotteries at 2:00 PM IST.",
    "- The weekly KL lotteries are Samrudhi on Sunday, Bhagyathara on Monday, Sthree Sakthi on Tuesday, Dhanalekshmi on Wednesday, Karunya Plus on Thursday, Suvarna Keralam on Friday and Karunya on Saturday.",
    "- For every result, the Kerala Government Gazette has the final word.",
    "",
    "## Main pages",
    `- [Today's result](${absoluteUrl("/")})`,
    `- [Yesterday's result](${absoluteUrl("/yesterday")})`,
    `- [Result chart by month](${absoluteUrl("/results")})`,
    `- [KL bumper dates and results](${absoluteUrl("/bumper")})`,
    `- [Weekly draw schedule](${absoluteUrl("/schedule")})`,
    `- [Ticket number check](${absoluteUrl("/check-ticket")})`,
    `- [Latest results feed (RSS)](${absoluteUrl("/feed.xml")})`,
    "",
    "## Lotteries",
    ...ALL_LOTTERIES.map(({ code, name, day, jackpot }) => `- [${name}](${absoluteUrl(lotteryPath(code))}): drawn ${day}, top prize ${jackpot}`),
    "",
    "## Draw pages",
    `Every draw has its own page at ${absoluteUrl(lotteryPath("KR"))}/YYYY-MM-DD, listing the first prize ticket and every prize tier.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
