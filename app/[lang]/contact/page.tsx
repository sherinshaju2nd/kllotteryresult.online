import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import Link from "@/components/Link";
import { initLocale } from "@/lib/i18n/locale";
import { m, t } from "@/lib/i18n/t";
import { CONTACT_EMAIL, OPERATOR, pageMetadata, site } from "@/lib/site";
import { CACHE_FLOOR, setCacheFloor } from "@/lib/cacheScope";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return pageMetadata({
    title: t("Contact {site}", { site: site.name }),
    description: t("Tell {site} about a wrong number, ask a question or send feedback. Prize claims go to the Kerala State Lotteries offices.", {
      site: site.name,
    }),
    path: "/contact",
  });
};

const SUBJECT = encodeURIComponent(`${site.name}: question`);

const ContactPage = async ({ params }: PageProps) => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return (
    <InfoPage
      title={m("Contact us")}
      path="/contact"
      vars={{ site: site.name, operator: OPERATOR }}
      sections={[
        {
          paragraphs: [
            m("Spotted a wrong number, have feedback, or found something on {site} that is not working? Write to us and we will check it."),
          ],
        },
        {
          heading: m("Corrections"),
          paragraphs: [m("If a number here does not match the official result, please send us:")],
          list: [
            m("the lottery and its draw number (such as Karunya Plus KN-654);"),
            m("the draw date;"),
            m("the wrong number and the correct one."),
          ],
          after: [m("Every correction request is checked against the official result, and confirmed mistakes are fixed as fast as we can.")],
        },
        {
          heading: m("Response time"),
          paragraphs: [
            m("Every message is read, and we usually answer within two working days. Messages sent during the daily draw may take longer."),
          ],
        },
        {
          heading: m("What we cannot help with"),
          list: [
            m("Paying, verifying or processing prizes: prize claims are not something we handle."),
            m("Buying or selling tickets: we sell none, and Kerala lottery tickets are not sold online."),
            m("Predictions or lucky numbers: we do not give these."),
          ],
        },
        {
          heading: m("Prize claims and official enquiries"),
          paragraphs: [
            m("To claim a prize, go to an authorised lottery agent, your District Lottery Office, or the Directorate of Kerala State Lotteries at Vikas Bhavan, Thiruvananthapuram. The department publishes official notices and results on its own website and in the Kerala Government Gazette."),
          ],
        },
        {
          heading: m("About this website"),
          paragraphs: [
            OPERATOR
              ? m("{operator} runs {site}, an independent information website with no link to the Government of Kerala or the Directorate of Kerala State Lotteries.")
              : m("{site} is an independent information website with no link to the Government of Kerala or the Directorate of Kerala State Lotteries."),
          ],
        },
      ]}
    >
      <p className="contact-email">
        {t("Email")}: <a href={`mailto:${CONTACT_EMAIL}?subject=${SUBJECT}`}>{CONTACT_EMAIL}</a>
      </p>
      <p>
        <Link href="/schedule">{t(site.nav.schedule)}</Link>, <Link href="/check-ticket">{t(site.nav.check)}</Link>,{" "}
        <Link href="/disclaimer">{t("Disclaimer")}</Link>.
      </p>
    </InfoPage>
  );
};

export default ContactPage;
