import { FirstPrize } from "@/components/DrawResult";
import NextBumper from "@/components/NextBumper";
import ResultList from "@/components/ResultList";
import TicketForm from "@/components/TicketForm";
import type { HomeData } from "@/lib/home";
import { getPrizeTiers } from "@/lib/prizes";
import { site } from "@/lib/site";
import { AboutBlock, DrawLine, FullResultLink, HomeFaq, NoResults, TodayStatus, PreviousResult } from "./blocks";

/** KL site: the ticket checker is the hero; the latest result is a compact card under it. */
const KlHome = ({ data }: { data: HomeData }) => {
  const topTiers = data.featured
    ? getPrizeTiers(data.featured).filter(({ key }) => key === "2nd" || key === "3rd")
    : [];
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>{site.home.heading}</h1>
          <p className="lead">{site.home.lead}</p>
          <TicketForm label="Your ticket number" />
        </div>
      </section>
      <div className="wrap stack">
        <TodayStatus data={data} />
        <NextBumper bumper={data.nextBumper} />
        <section className="panel" aria-labelledby="latest-heading">
          <h2 id="latest-heading">{data.awaiting || data.todayDraw ? "Today's result" : "Latest result"}</h2>
          {data.featured ? (
            <>
              <DrawLine draw={data.featured} />
              <FirstPrize draw={data.featured} />
              {topTiers.length > 0 && (
                <dl className="mini-tiers">
                  {topTiers.map(({ key, label, amount, tickets }) => (
                    <div key={key}>
                      <dt>
                        {label} {amount}
                      </dt>
                      <dd>{tickets.join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <FullResultLink draw={data.featured} label="See all winning numbers" />
            </>
          ) : (
            <NoResults data={data} />
          )}
        </section>
        <section aria-labelledby="recent-heading">
          <h2 id="recent-heading">Earlier draws</h2>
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
