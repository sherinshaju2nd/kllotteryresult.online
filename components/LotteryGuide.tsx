import Faq from "@/components/Faq";
import Link from "@/components/Link";
import ResultList from "@/components/ResultList";
import ScanButton from "@/components/ScanButton";
import { hasFirstPrize, type Draw } from "@/lib/draws";
import { formatDate, formatWeekday } from "@/lib/i18n/format";
import { t, tCount } from "@/lib/i18n/t";
import { WEEKDAYS, type Lottery } from "@/lib/lotteries";
import { getPrizeTiers, type PrizeTier } from "@/lib/prizes";
import { lotteryPath } from "@/lib/site";
import { screenTab } from "@/lib/screenTabs";
import { titleCase } from "@/lib/text";
import { DRAW_TIME_LABEL, addDays } from "@/lib/time";
import type { FaqItem } from "@/sites/config";

export interface GuideProps {
  lottery: Lottery;
  /** The newest draw with its prize lists, if any has been published. */
  latest: Draw | null;
  /** Older draws, newest first. */
  earlier: Draw[];
  /** Date of the next draw, when it is known. */
  nextDate: string | null;
  /** Draw number the next draw should carry ("" when unknown). */
  nextCode: string;
}

/** The next date on which a weekly lottery is drawn. Today counts until its result is in. */
export const nextWeeklyDate = (today: string, day: string, drawnAlready: boolean): string | null => {
  const dates = Array.from({ length: 8 }, (_, offset) => addDays(today, offset));
  return dates.find((date, offset) => WEEKDAYS[new Date(`${date}T00:00:00Z`).getUTCDay()] === day && !(offset === 0 && drawnAlready)) ?? null;
};

/** "Saturday, 26 December 2026". */
const longDate = (date: string): string => `${formatWeekday(date)}, ${formatDate(date)}`;

/** Tabs of a lottery's screen on phones. */
export const GUIDE_TABS = [
  screenTab("latest", t("Latest")),
  screenTab("check", t("Check ticket"), ["check-heading", "match-heading", "wins-heading"]),
  screenTab("earlier", t("Earlier"), ["history-heading"]),
  screenTab("about", t("About"), ["short-heading", "faq-heading"]),
];

/** How many past draws the ticket check looks at (app/[lang]/check-ticket). */
const DRAWS_CHECKED = 36;

export const buildLotteryFaq = ({ lottery, nextDate }: GuideProps): FaqItem[] => {
  const name = lottery.name;
  return [
    {
      q: t("How do I check my {name} ticket here?", { name }),
      a: t("Type the two letters and six digits from your ticket into the box and press Check ticket; your number is then compared with the winning numbers of the last {count} KL draws, and every possible prize is listed.", { count: DRAWS_CHECKED }),
    },
    {
      q: t("I only have the last four digits. Is that enough?"),
      a: t("Four digits are enough for the smaller prizes only: from the 4th prize downwards just the last four digits matter, while the top prizes require the series letters and all six digits."),
    },
    {
      q: t("My six digits match the first prize, but my letters do not. Did I win?"),
      a: t("That ticket has not won the first prize, but it is still a winner, because the same six digits in any other series receive the consolation prize of that draw."),
    },
    {
      q: t("Can I scan a {name} ticket with my phone?", { name }),
      a: t("Scanning is available on this website: tap Scan with camera and hold the ticket so that the printed number sits inside the frame, then confirm the number displayed, correcting any character that was misread."),
    },
    {
      q: t("When can I check the next {name} draw?", { name }),
      a: nextDate
        ? t("The next {name} draw is on {date}, and the first numbers usually arrive a few minutes after {time}.", { name, date: longDate(nextDate), time: lottery.isBumper ? "2:00 PM" : DRAW_TIME_LABEL })
        : t("A date for the next {name} draw has not been announced yet, so please return once the department has confirmed it.", { name }),
    },
  ];
};

/** What a ticket needs to win one prize, in plain words. */
const tierNeeds = ({ key }: PrizeTier): string =>
  key === "consolation"
    ? "the six digits must match the first prize, while the series letters are different"
    : ["1st", "2nd", "3rd"].includes(key)
      ? "the two series letters and all six digits must match exactly"
      : "only the last four digits have to match, whatever the series";

/**
 * KL site: the lottery page as a place to check a ticket. It walks through one real winning
 * ticket, then says what each prize of the latest draw asks for.
 */
const LotteryGuide = (props: GuideProps) => {
  const { lottery, latest, earlier, nextDate, nextCode } = props;
  const name = lottery.name;
  const tiers = latest ? getPrizeTiers(latest) : [];
  const sample = latest && hasFirstPrize(latest) ? (latest.first.ticket ?? "") : "";
  const [letters = "", digits = ""] = sample.split(" ");
  return (
    <>
      <section className="panel" aria-labelledby="match-heading">
        <h2 id="match-heading">{t("Does your {name} ticket win? Four quick steps", { name })}</h2>
        <ol className="kl-steps">
          <li>
            <strong>{t("Find the draw.")}</strong>{" "}
            {t("Look at the draw date and the draw number printed on your ticket, because a {name} ticket can only win a prize in the particular draw it was issued for.", { name })}
          </li>
          <li>
            <strong>{t("Read the number.")}</strong>{" "}
            {sample
              ? t("Every ticket carries two letters followed by six digits, as in the most recent winning ticket {sample}, where {letters} identifies the series and {digits} is the number.", { sample, letters, digits })
              : t("Every ticket carries two letters followed by six digits; the letters are called the series and the digits are the number.")}
          </li>
          <li>
            <strong>{t("Check it.")}</strong> {t("Type the complete number into the box on this page or scan the ticket with your camera, and it will be compared automatically with every prize announced in recent draws.")}
          </li>
          <li>
            <strong>{t("Got a match?")}</strong>{" "}
            {t("If your number matches, sign the back of the ticket immediately, keep it flat and dry, and confirm the number in the official result before you submit a claim.")}
          </li>
        </ol>
        <ScanButton className="scan-link" label="Scan with camera" />
        <p>
          {t(
            "A ticket that matches should be handled carefully from that moment, because the department pays a prize only against the original ticket. Smaller prizes are normally paid by any authorised lottery agent, while larger amounts are claimed through a district lottery office, the Directorate or a bank, together with identity documents.",
          )}
        </p>
      </section>

      {latest && tiers.length > 0 ? (
        <section className="prose" aria-labelledby="wins-heading">
          <h2 id="wins-heading">{t("What each prize in {code} asks for", { code: latest.draw_code })}</h2>
          <p>{t("The prizes of a KL draw are not all won in the same way, so it helps to understand exactly what has to match before you compare a ticket. This list goes through the draw one prize at a time and explains which part of your ticket number is considered.")}</p>
          <ul>
            {tiers.map((tier) => (
              <li key={tier.key}>
                <strong>
                  {t(tier.label)}
                  {tier.amount ? ` ${tier.amount}` : ""}:
                </strong>{" "}
                {t(tierNeeds(tier))}, {tCount(tier.tickets.length, "and this draw announced {count} winning number at this level.", "and this draw announced {count} winning numbers at this level.")}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="history-heading">
        <h2 id="history-heading">{t("Older {name} results", { name })}</h2>
        <ResultList draws={earlier} emptyText={t("No earlier draws to show yet.")} />
      </section>

      <section className="prose" aria-labelledby="short-heading">
        <h2 id="short-heading">{t("{name} in short", { name })}</h2>
        <ul>
          <li>
            {lottery.isBumper
              ? t("{name} is a bumper lottery, drawn once a year and usually in {season}.", { name, season: lottery.day })
              : t("{name} is one of the seven weekly KL lotteries, and its draw takes place every {day} at {time}.", { name, day: lottery.day, time: DRAW_TIME_LABEL })}
          </li>
          <li>{t("A single ticket costs {price}, and the first prize awarded in every draw is {amount}.", { price: lottery.ticketPrice, amount: lottery.jackpot })}</li>
          {latest ? (
            <li>
              {t("The most recent draw was {code}, held on {date}.", { code: latest.draw_code, date: formatDate(latest.draw_date) })}{" "}
              <Link href={lotteryPath(lottery.code, latest.draw_date)}>{t("See all its numbers")}</Link>
            </li>
          ) : null}
          {nextDate ? (
            <li>
              {t("The next draw is planned for {date}{code}.", { date: longDate(nextDate), code: nextCode ? t(" and should carry the number {code}", { code: nextCode }) : "" })}
            </li>
          ) : null}
          <li>{t("Tickets are printed on paper and sold by authorised agents in Kerala, so any offer to sell one online is not genuine.")}</li>
        </ul>
      </section>

      <Faq heading={t("Checking a {name} ticket: your questions", { name })} items={buildLotteryFaq(props)} />
    </>
  );
};

export default LotteryGuide;
