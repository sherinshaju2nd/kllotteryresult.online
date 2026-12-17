import { FirstPrize, PrizeTiers } from "@/components/DrawResult";
import NextBumper from "@/components/NextBumper";
import ResultList from "@/components/ResultList";
import TicketForm from "@/components/TicketForm";
import type { HomeData } from "@/lib/home";
import { t } from "@/lib/i18n/t";
import { site } from "@/lib/site";
import { AboutBlock, DrawLine, FullResultLink, HomeFaq, NoResults, TodayStatus, PreviousResult } from "./blocks";

/** KL site: the ticket checker is the hero; the full latest result sits in a card under it. */
const KlHome = ({ data }: { data: HomeData }) => {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>{t(site.home.heading)}</h1>
          <p className="lead">{t(site.home.lead)}</p>
          <TicketForm label={t("Your ticket number")} />
        </div>
      </section>
      <div className="wrap stack">
        <TodayStatus data={data} />
        <NextBumper bumper={data.nextBumper} />
        <section className="panel" aria-labelledby="latest-heading">
          <h2 id="latest-heading">{t(data.awaiting || data.todayDraw ? "Today's result" : "Latest result")}</h2>
          {data.featured ? (
            <>
              <DrawLine draw={data.featured} />
              <FirstPrize draw={data.featured} />
              <PrizeTiers draw={data.featured} />
              <FullResultLink draw={data.featured} label="Open this draw's page" />
            </>
          ) : (
            <NoResults data={data} />
          )}
        </section>
        <section aria-labelledby="recent-heading">
          <h2 id="recent-heading">{t("Earlier draws")}</h2>
          <ResultList draws={data.recent.slice(0, 8)} />
        </section>
        <PreviousResult data={data} />
        <AboutBlock />
        <HomeFaq />
      </div>
    </>
  );
};

export default KlHome;
