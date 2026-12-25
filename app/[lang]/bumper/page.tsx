import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import ScreenTabs from "@/components/ScreenTabs";
import Link from "@/components/Link";
import Countdown from "@/components/Countdown";
import ResultList from "@/components/ResultList";
import { getBumperSummaries, hasFirstPrize } from "@/lib/draws";
import { formatDate, formatWeekday } from "@/lib/i18n/format";
import { initLocale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/t";
import { BUMPER_LOTTERIES } from "@/lib/lotteries";
import { getDayDraw, getUpcomingBumpers, type DatedDraw } from "@/lib/schedule";
import { fillTemplate, lotteryPath, pageMetadata, site, webPageSchema } from "@/lib/site";
import { BUMPER_START_MINUTES, formatDrawTime, getISTDate } from "@/lib/time";
import type { FaqItem } from "@/sites/config";
import { screenTab } from "@/lib/screenTabs";

export const revalidate = 86400;

const PATH = "/bumper";

interface PageProps {
  params: Promise<{ lang: string }>;
}

/** The year in the title follows the next announced bumper (a February draw is next year's). */
const titles = (nextDate?: string) => {
  const values = { year: (nextDate ?? getISTDate()).slice(0, 4) };
  return {
    title: fillTemplate(site.seo.bumperTitle, values),
    description: fillTemplate(site.seo.bumperDescription, values),
  };
};

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  await initLocale(params);
  const [next] = await getUpcomingBumpers(getISTDate());
  return pageMetadata({ ...titles(next?.date), path: PATH, absoluteTitle: true });
};

/** Tabs of this screen on phones. The first one holds every section the others do not name. */
const TABS = [
  screenTab("dates", t("Dates")),
  screenTab("results", t("Results"), ["results-heading"]),
  screenTab("questions", t("Questions"), ["faq-heading"]),
];

const BumperPage = async ({ params }: PageProps) => {
  await initLocale(params);
  const today = getISTDate();
  const [later, results, todayDraw] = await Promise.all([getUpcomingBumpers(today), getBumperSummaries(), getDayDraw(today)]);
  // On a bumper's draw day that bumper stays the featured one all day (countdown, then live).
  const upcoming: DatedDraw[] = todayDraw.isBumper ? [{ date: today, ...todayDraw }, ...later] : later;
  const next = upcoming[0] ?? null;
  const { title, description } = titles(next?.date);
  const biggest = BUMPER_LOTTERIES.find(({ code }) => code === "TH") ?? BUMPER_LOTTERIES[0];
  const startTime = formatDrawTime(BUMPER_START_MINUTES);

  const faq: FaqItem[] = [
    {
      q: t("When is the next KL bumper draw?"),
      a: next
        ? t(
            "Next up is the {lottery} on {date}, with the draw at {time}. Its first prize is {jackpot} and a ticket costs {price}.",
            {
              lottery: next.lottery.name,
              date: formatDate(next.date),
              time: formatDrawTime(next.startMinutes),
              jackpot: next.lottery.jackpot,
              price: next.lottery.ticketPrice,
            },
          )
        : t("No KL bumper date has been announced yet. We add it here the day the department confirms it."),
    },
    {
      q: t("How many bumper lotteries does Kerala run each year?"),
      a: t("Six: {list}.", { list: BUMPER_LOTTERIES.map(({ name }) => t(name)).join(", ") }),
    },
    {
      q: t("How much does a Kerala bumper ticket cost?"),
      a: t("{list}. The price can change from one year's edition to the next.", {
        list: BUMPER_LOTTERIES.map(({ name, ticketPrice }) => `${t(name)} ${ticketPrice}`).join(", "),
      }),
    },
    {
      q: t("Which Kerala bumper pays the largest first prize?"),
      a: t("It is the {lottery}, whose first prize is {jackpot}.", { lottery: biggest.name, jackpot: biggest.jackpot }),
    },
    {
      q: t("At what time do Kerala bumper results come out?"),
      a: t(
        "KL bumper numbers are drawn from {time} IST at Gorky Bhavan in Thiruvananthapuram. That day's weekly lottery is skipped, so the bumper is the only draw.",
        { time: startTime },
      ),
    },
  ];

  return (
    <ScreenTabs label={t("Parts of this page")} tabs={TABS}>
    <>
      <section className="kb-hero" aria-labelledby="bumper-title">
        <div className="wrap">
          <Breadcrumbs items={[{ label: t("Bumper lotteries"), path: PATH }]} />
          <p className="kb-eyebrow">{t("Festival bumpers · KL lottery")}</p>
          <h1 id="bumper-title">{title.split(/ – |: /)[0]}</h1>
          <p className="kb-lead">
            {t(
              "Six festival bumpers a year, each with a crore-sized first prize. Here is the next one with its countdown, then every bumper's price, date and last winning number – so you can check your bumper ticket fast.",
            )}
          </p>

          {next ? (
            <article className="kb-feature" aria-labelledby="next-bumper-name">
              <div className="kb-main">
                <span className="kb-tag">{t("Up next")}</span>
                <h2 id="next-bumper-name">{t(next.lottery.name)}</h2>
                <p className="kb-prize-label">{t("Top prize")}</p>
                <p className="kb-prize">{t(next.lottery.jackpot)}</p>
                <dl className="kb-facts">
                  <div>
                    <dt>{t("Date")}</dt>
                    <dd>
                      <time dateTime={next.date}>
                        {formatWeekday(next.date)}, {formatDate(next.date)}
                      </time>
                    </dd>
                  </div>
                  <div>
                    <dt>{t("Time")}</dt>
                    <dd>{formatDrawTime(next.startMinutes)} IST</dd>
                  </div>
                  <div>
                    <dt>{t("Ticket")}</dt>
                    <dd>{next.lottery.ticketPrice}</dd>
                  </div>
                </dl>
              </div>
              <div className="kb-clock">
                <p className="kb-clock-label">{t("Countdown")}</p>
                <Countdown date={next.date} startMinutes={next.startMinutes} />
                <Link className="kb-cta" href={lotteryPath(next.lottery.code, next.date)}>
                  {t("Open the {lottery} page", { lottery: next.lottery.name })}
                </Link>
              </div>
            </article>
          ) : (
            <p className="kb-none">{t("No KL bumper date has been announced yet. We add it here the day the department confirms it.")}</p>
          )}
        </div>
      </section>

      <div className="wrap stack">
        <section aria-labelledby="list-heading">
          <h2 id="list-heading">{t("KL bumper price list and draw dates")}</h2>
          <p className="lead">{t("Tap a bumper to see its results. The highlighted one is the next to be drawn; dates appear once the department announces them.")}</p>
          <ul className="kb-grid">
            {BUMPER_LOTTERIES.map(({ code, name, day, jackpot, ticketPrice }) => {
              const announced = upcoming.find(({ lottery }) => lottery.code === code);
              const last = results.find((draw) => draw.lottery_code === code && hasFirstPrize(draw));
              const isNext = next?.lottery.code === code;
              return (
                <li key={code} className={isNext ? "kb-card is-next" : "kb-card"}>
                  {isNext ? <span className="kc-ribbon">{t("Next up")}</span> : null}
                  <p className="kc-season">{t(day)}</p>
                  <h3 className="kc-name">
                    <Link href={lotteryPath(code)}>{t(name)}</Link>
                  </h3>
                  <p className="kc-prize">
                    <span>{t("Top prize")}</span>
                    {t(jackpot)}
                  </p>
                  <dl className="kc-facts">
                    <div>
                      <dt>{t("Ticket")}</dt>
                      <dd>{ticketPrice}</dd>
                    </div>
                    <div>
                      <dt>{t("Draw date")}</dt>
                      <dd>
                        {announced ? (
                          <Link href={lotteryPath(code, announced.date)}>{formatDate(announced.date)}</Link>
                        ) : (
                          t("To be announced")
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt>{t("Last winner")}</dt>
                      <dd>
                        {last ? (
                          <Link href={lotteryPath(code, last.draw_date)}>
                            {last.draw_code}: {last.first.ticket}
                          </Link>
                        ) : (
                          "–"
                        )}
                      </dd>
                    </div>
                  </dl>
                </li>
              );
            })}
          </ul>
        </section>

      <section aria-labelledby="results-heading">
        <h2 id="results-heading">{t("Kerala bumper lottery result chart")}</h2>
        <ResultList draws={results} emptyText={t("No bumper result is on this site yet.")} />
      </section>

      <Faq heading={t("Kerala bumper lottery questions")} items={faq} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            webPageSchema({ path: PATH, title, description, date: today })["@graph"][0],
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
    </>
    </ScreenTabs>
  );
};

export default BumperPage;
