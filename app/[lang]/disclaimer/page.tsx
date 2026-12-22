import Link from "@/components/Link";
import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { initLocale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/t";
import { LEGAL_UPDATED, pageMetadata, site } from "@/lib/site";
import { CACHE_FLOOR, setCacheFloor } from "@/lib/cacheScope";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return pageMetadata({ title: t("Disclaimer"), description: `${site.name} is an independent KL results website. It is not official, sells no tickets and makes no predictions. Always check results with the Kerala Government Gazette.`, path: "/disclaimer" });
};

const DisclaimerPage = async ({ params }: PageProps) => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return (
  <InfoPage
    title="Disclaimer"
    path="/disclaimer"
    updated={LEGAL_UPDATED}
    numbered
    closing="Thanks for visiting. Before you make any decision, check every lottery result with official government sources."
    sections={[
      {
        paragraphs: [
          `Everything on ${site.name} is general information only. We aim to make Kerala lottery results, winning numbers, prize details and draw schedules easy to find.`,
          "We try hard to keep the information clear, correct and current, but we cannot guarantee it is always complete, accurate or up to date. Using this website means you accept the terms of this Disclaimer.",
        ],
      },
      {
        heading: "No official affiliation",
        paragraphs: [
          `${site.name} is an independent information website. It is not affiliated with, authorised by, sponsored by or officially connected to the Government of Kerala or the Directorate of Kerala State Lotteries, and it does not represent any government authority.`,
          'The words "Kerala lottery" are used only to describe the subject of the information. For authentic announcements and official results, refer to the Directorate of Kerala State Lotteries and government publications.',
        ],
      },
      {
        heading: "No ticket sales or distribution",
        paragraphs: [
          "We neither sell, buy or distribute Kerala lottery tickets or any other lottery tickets, nor promote their sale. We play no part in ticket sales, running draws, paying prizes or collecting payments, and we never ask for a purchase fee or registration charge.",
          "The Lotteries (Regulation) Act, 1998 allows only State Governments to organise lotteries, and Kerala's lotteries are run under the Kerala Paper Lotteries (Regulation) Rules, 2005. Kerala State lottery tickets are paper tickets sold by authorised agents, not online. Anyone selling Kerala lottery tickets online acts neither for this website nor for the lottery department.",
        ],
      },
      {
        heading: "Verifying results",
        paragraphs: [
          "From time to time there may be errors, technical problems, delays or differences between this website and the official records. Check every winning number, prize amount and eligibility rule with the Kerala Government Gazette and the announcements of the Directorate of Kerala State Lotteries. The official record is always the final word.",
        ],
        note: "Do not treat this website as an official source for confirming a win or claiming a prize.",
      },
      {
        heading: "Accuracy and updates",
        paragraphs: [
          "Lottery details can change, and an official announcement may not be reflected here straight away. Expected draw numbers and prize structures shown before a draw come from earlier draws and may differ from the real one. We can update, correct or remove content at any time without notice.",
        ],
      },
      {
        heading: "No predictions, no guarantee of winning",
        paragraphs: [
          "Every lottery result is down to chance. We do not predict results, publish guessing or lucky numbers, or promise anyone a win. Past results, result charts and prize details are not a forecast of any future draw.",
          "Nothing published here is meant to encourage anyone to spend money on lottery tickets.",
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: ["We accept no responsibility for any direct or indirect loss, damage or inconvenience caused by:"],
        list: [
          "errors, inaccuracies or gaps in the lottery information we publish;",
          "results or announcements being updated late;",
          "any decision based on information on this website;",
          "our information differing from official government records;",
          "losses from buying lottery tickets or taking part in any lottery;",
          "technical interruptions, or the website not being available.",
        ],
        after: ["Before relying on any information, visitors must verify it independently."],
      },
      {
        heading: "External links",
        paragraphs: [
          "Some links lead to external websites, official government sites among them. They are outside our control, and we are not responsible for their accuracy, availability, security or privacy practices. You visit them at your own discretion.",
        ],
      },
      {
        heading: "Responsible use and age limit (18+)",
        paragraphs: [
          "This website is meant only for adults aged 18 or over. Taking part in a lottery carries financial risk, and no prize is ever guaranteed. Never borrow money for tickets or make financial commitments because of lottery information. We give no financial or investment advice.",
        ],
      },
      {
        heading: "Copyright",
        paragraphs: [
          "Except where the law allows it, the original text, design and other material on this website may not be copied, republished or used commercially without our permission. Names and marks of government departments or third parties belong to their owners, and mentioning them here does not suggest any partnership or endorsement.",
        ],
      },
      {
        heading: "Changes to this Disclaimer",
        paragraphs: [
          "This Disclaimer may be revised when our website or the rules that apply to it change. Any change is published on this page, and if you keep using the website you accept the updated Disclaimer, as far as the law permits.",
        ],
      },
    ]}
  >
    <p>
      Questions or corrections: see our <Link href="/contact">Contact</Link> page. See also the{" "}
      <Link href="/terms">Terms and conditions</Link> and <Link href="/privacy-policy">Privacy policy</Link>.
    </p>
  </InfoPage>
  );
};

export default DisclaimerPage;
