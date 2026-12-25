import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import ScreenTabs from "@/components/ScreenTabs";
import Link from "@/components/Link";
import { formatDate, formatWeekday } from "@/lib/i18n/format";
import { initLocale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/t";
import { WEEKLY_LOTTERIES, getWeeklyLotteryForDate } from "@/lib/lotteries";
import { getPreDraws, type DatedDraw } from "@/lib/schedule";
import { lotteryPath, pageMetadata, site, webPageSchema } from "@/lib/site";
import { DRAW_START_MINUTES, formatDrawTime, getISTDate } from "@/lib/time";
import type { FaqItem } from "@/sites/config";
import { CACHE_FLOOR, setCacheFloor } from "@/lib/cacheScope";
import { screenTab } from "@/lib/screenTabs";

const PATH = "/lotteries";

const titles = () => ({
  title: t("KL Lotteries by Day: Weekly Draws, Prizes and Ticket Price"),
  description: t(
    "All seven weekly KL lotteries with their draw day, top prize and ticket price. See which KL lottery runs today and tomorrow, then check your number.",
  ),
});

/** "Karunya is drawn today, Saturday 19 December 2026, at 3:00 PM." or the bumper drawn in its place. */
const describeDay = ({ lottery, date, startMinutes, isBumper }: DatedDraw, when: string): string =>
  t(
    isBumper
      ? "{when}, {weekday} {date}, it is the {lottery} at {time} – a bumper day, so there is no weekly draw. Top prize {jackpot}."
      : "{when}, {weekday} {date}, it is {lottery} at {time}. Top prize {jackpot}; a ticket costs {price}.",
    {
      when,
      weekday: formatWeekday(date),
      date: formatDate(date),
      lottery: lottery.name,
      time: formatDrawTime(startMinutes),
      jackpot: lottery.jackpot,
      price: lottery.ticketPrice,
    },
  );

/**
 * Questions people ask about the weekly lotteries, answered from the catalog and today's schedule.
 * "Jackpot" only ever means a draw's first prize here, never the name of a lottery.
 */
const buildFaq = (days: DatedDraw[], today: string): FaqItem[] => {
  const todayDraw = days.find(({ date }) => date === today);
  const tomorrowDraw = days.find(({ date }) => date > today);
  const time = formatDrawTime(DRAW_START_MINUTES);
  return [
    ...(todayDraw ? [{ q: t("Which KL lottery runs today?"), a: describeDay(todayDraw, t("Today")) }] : []),
    ...(tomorrowDraw ? [{ q: t("And which one is tomorrow?"), a: describeDay(tomorrowDraw, t("Tomorrow")) }] : []),
    {
      q: t("How many KL lotteries are there in a week?"),
      a: t("Seven – one a day: {list}.", {
        list: WEEKLY_LOTTERIES.map(({ name, day, code }) => `${t(day)} ${t(name)} (${code})`).join(", "),
      }),
    },
    {
      q: t("When do the KL numbers come out?"),
      a: t(
        "Each weekly draw begins at {time} IST at Gorky Bhavan in Thiruvananthapuram. The first prize, also called the jackpot, is read out first; the rest of the list follows over about an hour.",
        { time },
      ),
    },
    {
      q: t("What does a weekly KL lottery pay?"),
      a: t(
        "₹1 crore for the first prize in every weekly lottery. The same six digits in another series earn the consolation prize, and from the fourth prize down a matching four-digit ending wins in any series.",
      ),
    },
    {
      q: t("How much is a KL lottery ticket?"),
      a: t("{price} for any weekly lottery. The Kerala State Lotteries Department sets the price and can change it.", {
        price: WEEKLY_LOTTERIES[0]?.ticketPrice ?? "₹50",
      }),
    },
    {
      q: t("Is there an online KL ticket?"),
      a: t(
        "No. Every genuine KL ticket is a paper ticket from a licensed agent or seller in Kerala. Neither the department nor this website sells tickets online.",
      ),
    },
    {
      q: t("How long is a winning KL ticket valid?"),
      a: t("Normally 30 days from the draw. Check the department's current rules and claim well before then."),
    },
  ];
};

export const revalidate = 86400;

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  setCacheFloor(CACHE_FLOOR.listing);
  await initLocale(params);
  return pageMetadata({ ...titles(), path: PATH });
};

/** A weekly lottery drawn today or tomorrow: when, and which page has its countdown. */
interface DrawMark {
  label: string;
  date: string;
  startMinutes: number;
}

/** Tabs of this screen on phones. The first one holds every section the others do not name. */
const TABS = [
  screenTab("weekly", t("Weekly lotteries")),
  screenTab("questions", t("Questions"), ["faq-heading"]),
];

/**
 * The seven weekly lotteries only (bumpers have their own page, /bumper). The lotteries drawn
 * today and tomorrow are highlighted and link straight to that draw's page.
 */
const LotteriesPage = async ({ params }: PageProps) => {
  setCacheFloor(CACHE_FLOOR.listing);
  await initLocale(params);
  const today = getISTDate();
  // On a bumper day the weekly lottery is not drawn, so it is not marked.
  const days = await getPreDraws(today);
  const faq = buildFaq(days, today);
  const marks: Record<string, DrawMark> = Object.fromEntries(
    days
      .filter(({ isBumper }) => !isBumper)
      .map(({ lottery, date, startMinutes }) => [
        lottery.code,
        { label: date === today ? "Today" : "Tomorrow", date, startMinutes },
      ]),
  );
  return (
    <ScreenTabs label={t("Parts of this page")} tabs={TABS}>
    <div className="wrap stack">
      <Breadcrumbs items={[{ label: t(site.nav.lotteries), path: PATH }]} />
      <header className="page-head">
        <h1>{t("KL lotteries by day")}</h1>
        <p className="lead">
          {t("Tap a lottery for its latest result and past draws. Looking for a festival bumper? They have")}{" "}
          <Link href="/bumper">{t("their own page")}</Link>.
        </p>
      </header>
      {days
        .filter(({ isBumper }) => isBumper)
        .map(({ lottery, date, startMinutes }) => (
          <p key={date} className="alert">
            {t("Heads up: {when} ({date}) the {lottery} replaces the weekly {weekly} draw, starting at {time}.", {
              when: date === today ? t("today") : t("tomorrow"),
              date: formatDate(date),
              lottery: lottery.name,
              time: formatDrawTime(startMinutes),
              weekly: getWeeklyLotteryForDate(date).name,
            })}{" "}
            <Link href={lotteryPath(lottery.code, date)}>{t("Go to the {lottery} page", { lottery: lottery.name })}</Link>
          </p>
        ))}
      <ul className="lottery-cards">
        {WEEKLY_LOTTERIES.map(({ code, name, nameMl, day, jackpot, ticketPrice }) => {
          const mark = marks[code];
          return (
            <li key={code} className={mark ? "is-next" : undefined}>
              <Link href={mark ? lotteryPath(code, mark.date) : lotteryPath(code)}>
                {mark ? <span className="lc-tag">{t(mark.label)}</span> : null}
                <span className="lc-name">{t(name)}</span>
                {/* The Malayalam name under the English one. */}
                <span className="lc-ml" lang="ml">
                  {nameMl}
                </span>
                <span className="lc-meta">
                  {t("{day} · first prize {jackpot} · ticket {price}", { day, jackpot, price: ticketPrice })}
                </span>
                {mark ? (
                  <span className="lc-next">
                    {t("{label}: numbers from {time}, {date}", {
                      label: t(mark.label),
                      date: formatDate(mark.date),
                      time: formatDrawTime(mark.startMinutes),
                    })}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
      <Faq heading={t("KL lottery days: your questions")} items={faq} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            webPageSchema({ path: PATH, ...titles(), date: today })["@graph"][0],
            {
              "@type": "FAQPage",
              mainEntity: faq.map(({ q, a }) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
          ],
        }}
      />
    </div>
    </ScreenTabs>
  );
};

export default LotteriesPage;
