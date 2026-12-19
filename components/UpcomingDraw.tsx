import Countdown from "./Countdown";
import Faq from "./Faq";
import Link from "./Link";
import ResultList from "./ResultList";
import { hasFirstPrize, type Draw } from "@/lib/draws";
import { formatDate, formatWeekday } from "@/lib/i18n/format";
import { t, tCount } from "@/lib/i18n/t";
import { getPrizeTiers } from "@/lib/prizes";
import type { DatedDraw } from "@/lib/schedule";
import { fillTemplate, lotteryPath, site } from "@/lib/site";
import { titleCase } from "@/lib/text";
import { formatDrawTime } from "@/lib/time";
import type { FaqItem } from "@/sites/config";

export interface UpcomingDrawInfo extends DatedDraw {
  /** Draw number this draw is expected to carry ("KN-554"), or "" when it cannot be worked out. */
  expectedCode: string;
}

/**
 * Values for the {placeholders} in upcoming-draw wording. `lottery` and `jackpot` are English
 * text (t() fills their placeholders).
 */
export const upcomingValues = ({ lottery, date, startMinutes, expectedCode }: UpcomingDrawInfo): Record<string, string> => ({
  lottery: lottery.name,
  code: expectedCode,
  date: formatDate(date),
  weekday: formatWeekday(date),
  time: formatDrawTime(startMinutes),
  jackpot: lottery.jackpot,
  price: lottery.ticketPrice,
});

/** How long after the start the complete result is normally out. */
const RESULT_MINUTES = 90;

/** Questions people search for before a draw, answered from this draw's own details. */
export const buildUpcomingFaq = (info: UpcomingDrawInfo, previous: Draw | null): FaqItem[] => {
  const values = { ...upcomingValues(info), end: formatDrawTime(info.startMinutes + RESULT_MINUTES) };
  const place = titleCase(previous?.first.location);
  return [
    {
      q: t("When is the {lottery} {code} draw?", values),
      a: t(
        "{lottery} {code} is drawn on {weekday}, {date}, at {time} Indian time, at Gorky Bhavan near Bakery Junction, Thiruvananthapuram.",
        values,
      ),
    },
    {
      q: t("How much is the {lottery} {code} first prize?", values),
      a: t("It is {jackpot}, and a {lottery} ticket costs {price}.", values),
    },
    {
      q: t("When does the {lottery} result come out?", values),
      a: t(
        "The first prize usually comes out a few minutes after the {time} start, and the full {lottery} result is normally complete by about {end}.",
        values,
      ),
    },
    {
      q: t("Where do I check my number in the {lottery} {code} result?", values),
      a: t(
        "Right here. Winning numbers are added to this page during the draw, and you can check your number with the ticket checker. Confirm any prize with the Kerala Government Gazette result before claiming.",
      ),
    },
    ...(previous && hasFirstPrize(previous)
      ? [
          {
            q: t("What was the last {lottery} result?", values),
            a: t(
              place
                ? "{prevCode} was drawn on {prevDate}. Ticket {ticket}, sold in {place}, won the first prize."
                : "{prevCode} was drawn on {prevDate}, and ticket {ticket} won the first prize.",
              { prevCode: previous.draw_code, prevDate: formatDate(previous.draw_date), ticket: previous.first.ticket, place },
            ),
          },
        ]
      : []),
  ];
};

/**
 * The page of a draw that has not happened yet: countdown, draw facts, prize structure from the
 * last draw, the previous result and the questions people ask beforehand. The same URL shows the
 * result once the draw starts.
 */
const UpcomingDraw = ({
  info,
  previous,
  history,
  started = false,
}: {
  info: UpcomingDrawInfo;
  previous: Draw | null;
  history: Draw[];
  /** The start time has passed but no number is published yet. */
  started?: boolean;
}) => {
  const { lottery, date, startMinutes, isBumper } = info;
  const values = upcomingValues(info);
  const tiers = previous ? getPrizeTiers(previous) : [];

  return (
    <>
      <section className="upcoming panel" aria-labelledby="countdown-heading">
        <h2 id="countdown-heading">
          {started ? t("{lottery} {code} numbers are being drawn now", values) : t("{lottery} {code} draw starts in", values)}
        </h2>
        <Countdown date={date} startMinutes={startMinutes} />
        <p>
          {started
            ? t(
                "The draw began at {time}. Keep your ticket handy: the first prize number shows up here the moment it is read out, and the page refreshes on its own.",
                values,
              )
            : fillTemplate(site.seo.upcomingLead, values)}
        </p>
      </section>

      <dl className="facts">
        <div>
          <dt>{t("Draw date")}</dt>
          <dd>
            <time dateTime={date}>
              {values.weekday}, {values.date}
            </time>
          </dd>
        </div>
        <div>
          <dt>{t("Draw time")}</dt>
          <dd>{values.time} IST</dd>
        </div>
        {values.code ? (
          <div>
            <dt>{t("Expected draw number")}</dt>
            <dd>{values.code}</dd>
          </div>
        ) : null}
        <div>
          <dt>{t("First prize")}</dt>
          <dd>{t(lottery.jackpot)}</dd>
        </div>
        <div>
          <dt>{t("Ticket price")}</dt>
          <dd>{lottery.ticketPrice}</dd>
        </div>
        <div>
          <dt>{t("Venue")}</dt>
          <dd>{t("Gorky Bhavan, Thiruvananthapuram")}</dd>
        </div>
      </dl>

      {previous && tiers.length > 0 ? (
        <section aria-labelledby="structure-heading">
          <h2 id="structure-heading">{t("{lottery} prize structure", values)}</h2>
          <p className="lead">
            {t("Prize amounts as paid in the last {lottery} draw, {prevCode}.", { lottery: lottery.name, prevCode: previous.draw_code })}
            {isBumper
              ? ` ${t("A new bumper can have different amounts, so check the back of your ticket.")}`
              : ""}
          </p>
          <div className="sheet-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">{t("Prize")}</th>
                  <th scope="col">{t("Amount")}</th>
                  <th scope="col">{t("Drawn last time")}</th>
                </tr>
              </thead>
              <tbody>
                {tiers.map(({ key, label, amount, tickets }) => (
                  <tr key={key}>
                    <th scope="row">{t(label)}</th>
                    <td>{amount || "–"}</td>
                    <td>
                      {/[A-Z]/i.test(tickets[0] ?? "")
                        ? tCount(tickets.length, "{count} ticket", "{count} tickets")
                        : tCount(tickets.length, "{count} number", "{count} numbers")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {previous && hasFirstPrize(previous) ? (
        <section className="prose" aria-labelledby="last-heading">
          <h2 id="last-heading">{t("Last {lottery} result", values)}</h2>
          <p>
            {t("{lottery} {prevCode} took place on {prevWeekday}, {prevDate}, and ticket {ticket} won the first prize.", {
              lottery: lottery.name,
              prevCode: previous.draw_code,
              prevWeekday: formatWeekday(previous.draw_date),
              prevDate: formatDate(previous.draw_date),
              ticket: previous.first.ticket,
            })}
            {previous.first.location ? ` ${t("Sold in {place}", { place: titleCase(previous.first.location) })}.` : ""}
          </p>
          <p>
            <Link href={lotteryPath(lottery.code, previous.draw_date)}>
              {t("Open the complete {lottery} {prevCode} result", { lottery: lottery.name, prevCode: previous.draw_code })}
            </Link>
          </p>
        </section>
      ) : null}

      {history.length > 0 ? (
        <section aria-labelledby="recent-heading">
          <h2 id="recent-heading">{t("Recent {lottery} first prize numbers", values)}</h2>
          <ResultList draws={history.slice(0, 6)} />
        </section>
      ) : null}

      <section className="prose" aria-labelledby="how-heading">
        <h2 id="how-heading">{t("Checking your number in the {lottery} {code} result", values)}</h2>
        <p>
          {t(
            "Have your ticket ready before {time} on {date}. The first prize is read out first and shows at the top of this page. Next come the consolation, 2nd and 3rd prizes, and the four-digit lower prizes are added over the following hour.",
            values,
          )}
        </p>
        <p>
          {t(
            "Top prizes need your series letters and all six digits to match. Lower prizes only need the last four digits, in any series. Once the result is out, you can also type your number into the ticket checker below.",
          )}
        </p>
      </section>

      <Faq heading={t("{lottery} {code} questions", values)} items={buildUpcomingFaq(info, previous)} />
    </>
  );
};

export default UpcomingDraw;
