/**
 * The long homepage text of kllotteryresult.online, filled with today's draw. Written around
 * this site's own job (checking a ticket number) and searches such as "KL lottery result today"
 * and "KL result today". "Jackpot" only ever means the first prize of a draw here, never the name
 * of a lottery.
 */
import type { ReactNode } from "react";
import Link from "@/components/Link";
import { describePostponed } from "@/components/StatusBadge";
import { getDrawTitle, hasFirstPrize, type Draw } from "@/lib/draws";
import type { HomeData } from "@/lib/home";
import { formatDate, formatWeekday } from "@/lib/i18n/format";
import { t } from "@/lib/i18n/t";
import { WEEKLY_LOTTERIES, getWeeklyLotteryForDate, type Lottery } from "@/lib/lotteries";
import { formatAmount, getPrizeTiers, type PrizeTier } from "@/lib/prizes";
import { lotteryPath } from "@/lib/site";
import { DRAW_START_MINUTES, formatDrawTime, formatNumericDate } from "@/lib/time";

/** Where the Kerala State Lotteries Department publishes every official result sheet. */
export const OFFICIAL_RESULTS_URL = "https://statelottery.kerala.gov.in/index.php/lottery-result-view";

const CRORE_WORDS: Record<number, string> = {
  1: "one crore",
  10: "ten crore",
  12: "twelve crore",
  20: "twenty crore",
  25: "twenty-five crore",
  30: "thirty crore",
};

/** Rupees in "₹1,00,00,000" or "₹1 Crore", or NaN. */
const rupees = (amount: string): number => {
  const crore = amount.match(/([\d.]+)\s*crore/i);
  if (crore) return Math.round(Number(crore[1]) * 10_000_000);
  const digits = amount.replace(/[^\d]/g, "");
  return digits ? Number(digits) : Number.NaN;
};

/** "₹1 Crore" → "₹1,00,00,000 – one crore rupees". Anything else is returned as it is. */
const spellPrize = (amount: string): string => {
  const value = rupees(amount);
  if (Number.isNaN(value)) return amount;
  const crore = value / 10_000_000;
  const words = CRORE_WORDS[crore];
  return `₹${new Intl.NumberFormat("en-IN").format(value)}${words ? ` – ${words} rupees` : ""}`;
};

/** The published first prize, spelled out only when it is the catalog amount. */
const firstPrizeText = (published: string, jackpot: string): string =>
  !published || rupees(published) === rupees(jackpot) ? spellPrize(jackpot) : published;

/** "at 10:42 AM IST on 19 December 2026": when this copy of the page was built. */
const builtAt = (now: Date): string => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes): string => parts.find((entry) => entry.type === type)?.value ?? "";
  return `${part("hour")}:${part("minute")} ${part("dayPeriod").toUpperCase()} IST, ${part("day")} ${part("month")} ${part("year")}`;
};

const LOWER_TIERS = ["4th", "5th", "6th", "7th", "8th", "9th"] as const;

interface PrizeRow {
  key: string;
  tier: string;
  amount: string;
  numbers: string;
}

/**
 * The KL prize table of today's draw. Before the draw the amounts come from the same lottery's
 * last draw (they rarely change week to week) and the numbers say when they are expected.
 */
const prizeRows = (draw: Draw | null, reference: Draw | null, lottery: Lottery, time: string): PrizeRow[] => {
  const tiers = draw ? getPrizeTiers(draw) : [];
  const tierOf = (key: PrizeTier["key"]) => tiers.find((entry) => entry.key === key);
  const amountOf = (key: string): string =>
    formatAmount(draw?.prizes?.amounts?.[key] || reference?.prizes?.amounts?.[key]) || "–";
  const pending = t("Expected after {time}", { time });
  const numbersOf = (entry: PrizeTier | undefined): string => (entry ? entry.tickets.join(", ") : pending);
  const lowerAmounts = LOWER_TIERS.map(amountOf).filter((amount) => amount !== "–");
  const lowerCount = tiers
    .filter(({ key }) => (LOWER_TIERS as readonly string[]).includes(key))
    .reduce((sum, { tickets }) => sum + tickets.length, 0);
  const top = tierOf("1st");
  const highest = lowerAmounts[0];
  const lowest = lowerAmounts[lowerAmounts.length - 1];
  return [
    {
      key: "1st",
      tier: t("First prize (the jackpot)"),
      amount: firstPrizeText(formatAmount(draw?.prizes?.amounts?.["1st"]), lottery.jackpot),
      numbers: top && draw && hasFirstPrize(draw) ? top.tickets[0] : pending,
    },
    { key: "consolation", tier: t("Consolation"), amount: amountOf("consolation"), numbers: numbersOf(tierOf("consolation")) },
    { key: "2nd", tier: t("Second prize"), amount: amountOf("2nd"), numbers: numbersOf(tierOf("2nd")) },
    { key: "3rd", tier: t("Third prize"), amount: amountOf("3rd"), numbers: numbersOf(tierOf("3rd")) },
    {
      key: "lower",
      tier: t("Fourth prize and below"),
      amount: !highest ? "–" : highest === lowest ? highest : t("{high} down to {low}", { high: highest, low: lowest }),
      numbers: lowerCount > 0 ? t("{count} four-digit endings – see the full list above", { count: lowerCount }) : pending,
    },
  ];
};

const BUMPER_SEASONS: ReadonlyArray<{ name: string; when: string; note: string }> = [
  { name: "Christmas New Year Bumper", when: "January – February", note: "2026-27 edition (BR-113): ₹25 crore top prize, drawn 1 February 2027" },
  { name: "Summer Bumper", when: "March", note: "Check the department's notice for this year's edition" },
  { name: "Vishu Bumper", when: "April – May", note: "2026 edition (BR-109): ₹12 crore top prize, drawn 23 May 2026" },
  { name: "Monsoon Bumper", when: "June – July", note: "2026 edition (BR-110): ₹10 crore top prize" },
  { name: "Thiruvonam (Onam) Bumper", when: "September – early October", note: "2026 edition: ₹30 crore top prize, drawn 26 September 2026" },
  { name: "Pooja Bumper", when: "October – December", note: "2026 edition (BR-112): ₹12 crore top prize, drawn 28 November 2026" },
];

const Block = ({ id, title, children, className = "prose" }: { id: string; title: string; children: ReactNode; className?: string }) => (
  <section className={className} aria-labelledby={id}>
    <h2 id={id}>{title}</h2>
    {children}
  </section>
);

/** This site's own explainer: how to read a ticket number before checking it. */
export const KlTicketReading = () => (
  <Block id="read-ticket-heading" title={t("How to Read Your KL Lottery Ticket Number")} className="panel kl-read">
    <p>
      {t(
        "Before you check your number, it helps to know what the printed number on a Kerala lottery ticket means. Every ticket carries two parts, and different prizes look at different parts.",
      )}
    </p>
    <ol className="kl-steps">
      <li>
        <strong>{t("Series letters.")}</strong>{" "}
        {t("Two capital letters at the start, such as KU or RZ. The first letter usually tells you which lottery the ticket belongs to, and the second is its series.")}
      </li>
      <li>
        <strong>{t("Six digits.")}</strong> {t("The number that follows the letters, for example 810864. Leading zeros count, so 040611 is not the same as 40611.")}
      </li>
      <li>
        <strong>{t("First, second and third prize:")}</strong> {t("letters and all six digits must match exactly.")}
      </li>
      <li>
        <strong>{t("Consolation prize:")}</strong> {t("the six digits match the first prize, but your series letters are different.")}
      </li>
      <li>
        <strong>{t("Fourth prize and below:")}</strong> {t("only the last four digits count, and they win in every series.")}
      </li>
    </ol>
    <h3>{t("Two quick examples")}</h3>
    <ul>
      <li>
        {t(
          "The first prize is RZ 810864 and your ticket reads RN 810864. The digits match but the letters do not, so you have the consolation prize.",
        )}
      </li>
      <li>
        {t(
          "A lower prize lists 2066 and your ticket reads KU 412066. Your last four digits are 2066, so that prize is yours whatever your series.",
        )}
      </li>
    </ul>
    <h3>{t("Mistakes people make")}</h3>
    <ul>
      <li>{t("Checking a ticket against the wrong day: the date and lottery name are printed on the ticket, so match those first.")}</li>
      <li>{t("Dropping a leading zero when typing the number into a checker.")}</li>
      <li>{t("Reading only the last four digits and missing a top prize that needed the full number and series.")}</li>
    </ul>
  </Block>
);

/** The guide that follows the ticket explainer. */
const KlGuide = ({ data }: { data: HomeData }) => {
  const { today, todayLottery, todayCode, todayDraw, lastOfTodayLottery, startMinutes, postponed, recent } = data;
  const lottery = t(todayLottery.name);
  const name = `${lottery} ${todayCode}`.trim();
  const weekday = formatWeekday(today);
  const longDate = formatDate(today);
  const numeric = formatNumericDate(today);
  const dashed = numeric.replace(/\./g, "-");
  const time = formatDrawTime(startMinutes);
  const rows = prizeRows(todayDraw, lastOfTodayLottery, todayLottery, time);
  const skipped = todayLottery.isBumper ? t(getWeeklyLotteryForDate(today).name) : "";
  const pastDraws = recent.filter(({ draw_date }) => draw_date < today).slice(0, 6);

  return (
    <>
      <Block id="kl-table-heading" title={t("KL Result Today: {name} Prize Table ({dashed})", { name, dashed })} className="stack">
        <p>
          {t("Looking for the")} <strong>{t("KL lottery result today")}</strong>
          {"? "}
          {t(
            "Today, {weekday} {date}, the draw is {name}. The table lists every prize tier with its amount, and the winning numbers are filled in as soon as they are read out at the draw.",
            { weekday, date: longDate, name },
          )}{" "}
          {t("This copy of the page was built at {time}.", { time: builtAt(new Date()) })}
        </p>
        {postponed && !todayDraw ? (
          <p className="empty">{describePostponed(postponed, todayLottery.name)}</p>
        ) : (
          <div className="sheet-scroll">
            <table className="kl-table">
              <caption>{t("KL result today – {name} – {numeric}, {weekday}, {time}", { name, numeric, weekday, time })}</caption>
              <thead>
                <tr>
                  <th scope="col">{t("Prize tier")}</th>
                  <th scope="col">{t("Amount")}</th>
                  <th scope="col">{t("Winning number(s)")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ key, tier, amount, numbers }) => (
                  <tr key={key}>
                    <th scope="row">{tier}</th>
                    <td>{amount}</td>
                    <td>{numbers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="legal-note">
          {t("Use this table as a quick guide. A prize is only confirmed by the department's official result or the Kerala Government Gazette.")}
        </p>
      </Block>

      <Block id="steps-heading" title={t("Check Your Number in Four Steps")}>
        <ol>
          <li>{t("Look at the date and lottery name printed on your ticket, for example {name}.", { name })}</li>
          <li>{t("Type the series letters and six digits into the box at the top of this page, or just the last four digits.")}</li>
          <li>
            {t("No match today? Use the checker again for an older ticket, or open the")} <Link href="/results">{t("full KL result list")}</Link>
            {t(" and pick the date.")}
          </li>
          <li>{t("If something matches, confirm it on the official result before you take the ticket anywhere.")}</li>
        </ol>
      </Block>

      <Block id="glance-heading" title={t("Today's KL Draw at a Glance: {name}", { name })}>
        <dl className="facts">
          <div>
            <dt>{t("Lottery")}</dt>
            <dd>{lottery}</dd>
          </div>
          {todayCode ? (
            <div>
              <dt>{t("Draw number")}</dt>
              <dd>{todayCode}</dd>
            </div>
          ) : null}
          <div>
            <dt>{t("Date")}</dt>
            <dd>
              <time dateTime={today}>
                {weekday}, {longDate} ({dashed})
              </time>
            </dd>
          </div>
          <div>
            <dt>{t("Draw starts")}</dt>
            <dd>{time} IST</dd>
          </div>
          <div>
            <dt>{t("Top prize")}</dt>
            <dd>{spellPrize(todayLottery.jackpot)}</dd>
          </div>
          <div>
            <dt>{t("Ticket costs")}</dt>
            <dd>{todayLottery.ticketPrice}</dd>
          </div>
          <div>
            <dt>{t("Drawn at")}</dt>
            <dd>{t("Gorky Bhavan, Thiruvananthapuram")}</dd>
          </div>
          <div>
            <dt>{t("Run by")}</dt>
            <dd>{t("Kerala State Lotteries Department")}</dd>
          </div>
        </dl>
        <h3>{t("Can I watch the KL draw live?")}</h3>
        <p>
          {t(
            "The draw is held in public, and the department has shown draws on TV and online in the past. Which channel carries it can change, so follow the department's own announcements for that. This site does not stream the draw: it posts the numbers as text, which is quicker to check against a ticket.",
          )}
        </p>
      </Block>

      <Block id="official-heading" title={t("Where to Confirm the Official KL Result")}>
        <p>
          {t(
            "Every number here is taken from the Kerala State Lotteries Department's own result. When you think you have won, open the department's page and compare again: if anything ever differs, the department's sheet is the one that counts.",
          )}
        </p>
        <p>
          <a className="btn btn-quiet" href={OFFICIAL_RESULTS_URL} target="_blank" rel="noopener noreferrer">
            {t("Official result page (statelottery.kerala.gov.in)")}
          </a>
        </p>
        <p>{t("The full printed result sheet usually follows about an hour after the {time} start.", { time })}</p>
      </Block>

      <Block id="matched-heading" title={t("Your Number Matched? Next Steps and Claim Rules")}>
        <ul>
          <li>{t("Sign the back of the ticket straight away and keep a photocopy.")}</li>
          <li>{t("Never hand the original to someone who offers to claim it for you.")}</li>
          <li>{t("Smaller prizes are paid by authorised lottery agents in Kerala.")}</li>
          <li>
            {t(
              "Bigger prizes are claimed at the Directorate of State Lotteries or through a bank, with the original ticket, a claim form, identity proof such as Aadhaar and PAN, and bank details.",
            )}
          </li>
          <li>{t("The usual deadline is 30 days from the draw date. Late claims are refused.")}</li>
          <li>{t("Income tax (TDS) and the agent's commission are taken out of large prizes before payment.")}</li>
        </ul>
        <p>{t("These are the usual rules. Check the department's current notice before you act, because they can change.")}</p>
      </Block>

      <Block id="days-heading" title={t("KL Lottery Days of the Week")} className="sched">
        <p>
          {t("Each day of the week has its own KL lottery, and each one pays its own first prize at the {start} draw.", {
            start: formatDrawTime(DRAW_START_MINUTES),
          })}
          {skipped
            ? ` ${t("Today is different: the {lottery} is drawn at {time} instead of the weekly {weekly} lottery.", { lottery, time, weekly: skipped })}`
            : ""}
        </p>
        <div className="sheet-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">{t("Day")}</th>
                <th scope="col">{t("KL lottery")}</th>
                <th scope="col">{t("Code")}</th>
                <th scope="col">{t("Top prize")}</th>
              </tr>
            </thead>
            <tbody>
              {WEEKLY_LOTTERIES.map((entry) => (
                <tr key={entry.code} className={entry.day === weekday && !todayLottery.isBumper ? "is-today" : undefined}>
                  <th scope="row">{t(entry.day)}</th>
                  <td>
                    <Link href={lotteryPath(entry.code)}>{t(entry.name)}</Link>
                  </td>
                  <td>{entry.code}</td>
                  <td>{t(entry.jackpot)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <Link href="/schedule">{t("See which KL lottery is on which day")}</Link>
        </p>
      </Block>

      <Block id="bumper-season-heading" title={t("KL Bumper Lotteries Through the Year")}>
        <p>
          {t(
            "Six times a year a festival bumper replaces the usual draw on its day. Bumpers cost more and pay far bigger first prizes. Their dates come from official notices and can move, so check before your draw.",
          )}
        </p>
        <div className="sheet-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">{t("Bumper")}</th>
                <th scope="col">{t("Usually drawn")}</th>
                <th scope="col">{t("Latest edition")}</th>
              </tr>
            </thead>
            <tbody>
              {BUMPER_SEASONS.map(({ name: bumper, when, note }) => (
                <tr key={bumper}>
                  <th scope="row">{t(bumper)}</th>
                  <td>{t(when)}</td>
                  <td>{t(note)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <Link href="/bumper">{t("KL bumper dates, prices and results")}</Link>
        </p>
      </Block>

      <Block id="payout-heading" title={t("First Prize and Lower Prizes: How a KL Draw Pays Out")}>
        <p>
          {t(
            "A KL draw picks one first prize ticket, the jackpot of that draw, by random draw in front of officials and the public. The same draw then picks the second and third prize tickets, while the consolation prize goes to the first prize's six digits in every other series.",
          )}
        </p>
        <p>
          {t(
            "From the fourth prize down, the draw picks four-digit endings instead of whole tickets, which is why so many tickets win something small. Amounts differ between lotteries and can be revised, so the official notice for each draw is the final word.",
          )}
        </p>
        <p>
          {t(
            "Nothing can predict a winning number: no app, chart or \"lucky number\" changes the odds. Buy only what you can afford, and remember that lottery tickets are for adults.",
          )}
        </p>
      </Block>

      <Block id="online-heading" title={t("Watch Out: No KL Tickets Are Sold Online")}>
        <p>
          {t(
            "There is no official way to buy a Kerala lottery ticket online. Genuine tickets are paper tickets sold by licensed agents and sellers inside Kerala. A website, app or message that sells KL tickets online, promises a sure number, or asks for a fee before paying out a prize is a scam. Never share OTPs, bank details or photos of your ticket with it.",
          )}
        </p>
      </Block>

      <Block id="story-heading" title={t("From 1967 to Today: The Kerala State Lottery Story")}>
        <p>
          {t(
            "Kerala was the first Indian state to run its own lottery department. It was formed on 1 September 1967, on a proposal by Finance Minister P. K. Kunju Sahib in the E. M. S. Namboodiripad government, and the first ticket went on sale on 1 November 1967, Kerala Piravi day. That ticket cost ₹1 and its first prize was ₹50,000.",
          )}
        </p>
        <p>
          {t(
            "Today the Directorate of State Lotteries in Thiruvananthapuram, under the Taxes Department, runs seven weekly lotteries and six bumpers under the Kerala Paper Lotteries (Regulation) Rules, 2005. The lotteries give thousands of sellers a living, and the net proceeds of Karunya and Karunya Plus support the Karunya Benevolent Fund for patients who need costly treatment.",
          )}
        </p>
      </Block>

      <Block id="about-site-heading" title={t("About KL Lottery Result")}>
        <p>
          {t(
            "KL Lottery Result is an independent website built for one thing: letting you check a Kerala lottery ticket quickly. We copy each result from the department's official sheet, keep a dated archive and explain how prizes work. We do not sell tickets or take payments. Spotted a mistake? Tell us on the",
          )}{" "}
          <Link href="/contact">{t("contact page")}</Link> {t("and we will put it right.")}
        </p>
      </Block>

      {pastDraws.length > 0 ? (
        <Block id="past-heading" title={t("Past KL Results by Date")}>
          <p>{t("Missed a day? These are the latest KL lottery results before today. Each one opens with every prize tier.")}</p>
          <ul>
            {pastDraws.map((draw) => (
              <li key={`${draw.lottery_code}-${draw.draw_date}`}>
                <Link href={lotteryPath(draw.lottery_code, draw.draw_date)}>
                  {t("KL result {date} ({weekday}) – {lottery} {code}", {
                    date: formatNumericDate(draw.draw_date).replace(/\./g, "-"),
                    weekday: formatWeekday(draw.draw_date),
                    lottery: t(getDrawTitle(draw)),
                    code: draw.draw_code,
                  })}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            <Link href="/results">{t("Every KL lottery result")}</Link>
          </p>
        </Block>
      ) : null}
    </>
  );
};

/** The disclaimer at the foot of the homepage. */
export const KlDisclaimer = () => (
  <Block id="kl-disclaimer-heading" title={t("Please Note")}>
    <p className="legal-note">
      {t(
        "kllotteryresult.online is a privately run information site. It has no link with the Government of Kerala or the Kerala State Lotteries Department and is not endorsed by them. We do not sell lottery tickets, collect money or run any game. When this site says \"jackpot\" it means the first prize of a Kerala State lottery draw, nothing more. We work carefully, but mistakes can happen, so check every number against the official result or the Kerala Government Gazette before claiming. Lotteries are for adults and are not legal everywhere; follow your local law and keep your spending within limits.",
      )}
    </p>
  </Block>
);

export default KlGuide;
