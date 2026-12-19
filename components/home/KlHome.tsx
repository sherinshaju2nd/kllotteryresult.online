import { FirstPrize, PrizeTiers } from "@/components/DrawResult";
import NextBumper from "@/components/NextBumper";
import ResultList from "@/components/ResultList";
import TicketForm from "@/components/TicketForm";
import type { HomeData } from "@/lib/home";
import { formatWeekday } from "@/lib/i18n/format";
import { t } from "@/lib/i18n/t";
import { site } from "@/lib/site";
import { addDays, formatNumericDate } from "@/lib/time";
import { DrawLine, FullResultLink, HomeFaq, NoResults, TodayDrawCard, TodayStatus } from "./blocks";
import KlGuide, { KlDisclaimer, KlTicketReading } from "./KlGuide";

/**
 * "KL Lottery Result Today 19-12-2026 (Saturday): Karunya KR-780 – Check Your Number".
 * The date and the draw code never break at their hyphen.
 */
const KlHeading = ({ data: { today, todayLottery, todayCode } }: { data: HomeData }) => (
  <h1 className="kl-h1">
    {t("KL Lottery Result Today")} <span className="nowrap">{formatNumericDate(today).replace(/\./g, "-")}</span> (
    {formatWeekday(today)}): {t(todayLottery.name)} <span className="nowrap">{todayCode}</span>{" "}
    {t("– Check Your Number")}
  </h1>
);

/**
 * KL site: the ticket checker leads the banner. Under it, today's draw: before its first prize
 * is out a card with the timer (or the live / postponed notice) and the labelled last result;
 * after it, today's winning ticket. All the other prizes of that ticket's draw follow the banner.
 */
const KlHome = ({ data }: { data: HomeData }) => {
  const { today, todayDraw } = data;
  // Before the start time the last result is "featured"; from the start time it is "previous".
  const last = todayDraw ? null : (data.featured ?? data.previous);
  const shown = todayDraw ?? last;
  const isYesterday = last?.draw_date === addDays(today, -1);
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <KlHeading data={data} />
          <p className="lead">{t(site.home.lead)}</p>
          <TicketForm label={t("Your ticket number")} />
          {todayDraw ? (
            <div className="kl-today-out">
              <p className="kl-label">{t("Today's KL result is out")}</p>
              <DrawLine draw={todayDraw} />
              <FirstPrize draw={todayDraw} />
              <TodayStatus data={data} />
            </div>
          ) : (
            <div className="kl-banner-grid">
              <TodayDrawCard data={data} />
              {last ? (
                <div className="kl-last">
                  <p className="kl-label">{t(isYesterday ? "Yesterday's KL result" : "Last KL result")}</p>
                  <DrawLine draw={last} />
                  <FirstPrize draw={last} />
                </div>
              ) : data.awaiting ? null : (
                <NoResults data={data} />
              )}
            </div>
          )}
          <NextBumper bumper={data.nextBumper} />
        </div>
      </section>
      <div className="wrap stack">
        {shown ? (
          <section className="panel" aria-labelledby="tiers-heading">
            <h2 id="tiers-heading">
              {todayDraw
                ? t("Every winning number in today's KL draw")
                : t(isYesterday ? "All of yesterday's KL winning numbers" : "All winning numbers from the last KL draw")}
            </h2>
            <PrizeTiers draw={shown} />
            <FullResultLink draw={shown} label="Open this draw's page" />
          </section>
        ) : null}
        <KlTicketReading />
        <KlGuide data={data} />
        <section aria-labelledby="recent-heading">
          <h2 id="recent-heading">{t("Earlier KL draws")}</h2>
          <ResultList draws={data.recent.slice(0, 8)} />
        </section>
        <HomeFaq data={data} />
        <KlDisclaimer />
      </div>
    </>
  );
};

export default KlHome;
