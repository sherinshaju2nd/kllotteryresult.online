import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import JsonLd from "@/components/JsonLd";
import Link from "@/components/Link";
import { LOGO } from "@/lib/brand";
import { initLocale } from "@/lib/i18n/locale";
import { m, t } from "@/lib/i18n/t";
import { CONTACT_EMAIL, OPERATOR, SITE_URL, absoluteUrl, pageMetadata, site } from "@/lib/site";
import { CACHE_FLOOR, setCacheFloor } from "@/lib/cacheScope";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return pageMetadata({
    title: t("About {site}", { site: site.name }),
    description: t("Who runs {site}, where its KL results come from, how errors get fixed and what the site does not do.", {
      site: site.name,
    }),
    path: "/about",
  });
};

const AboutPage = async ({ params }: PageProps) => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return (
    <InfoPage
      title={m("About {site}")}
      path="/about"
      vars={{ site: site.name, operator: OPERATOR }}
      sections={[
        { paragraphs: site.about },
        {
          heading: m("Who runs this website"),
          paragraphs: [
            OPERATOR
              ? m("{operator} runs {site} as an independent information service.")
              : m("{site} is a privately run, independent information service."),
            m("The Government of Kerala and the Directorate of Kerala State Lotteries do not run, endorse or have any link with it."),
          ],
        },
        {
          heading: m("Where the numbers come from"),
          paragraphs: [
            m("After every draw, we enter the results from the sheet the Directorate of Kerala State Lotteries releases. While the draw runs, numbers go up as soon as they are read out, beginning with the first prize."),
            m("All draws take place at Gorky Bhavan, Thiruvananthapuram. Weekly lotteries start at 3:00 PM and bumpers at 2:00 PM, Indian time."),
          ],
        },
        {
          heading: m("How we handle mistakes"),
          paragraphs: [
            m("Copying errors do happen. Whenever we spot one, or a visitor tells us about one, we compare it with the official result and fix the page. Only the Kerala Government Gazette result counts for a claim, so check your ticket against that."),
          ],
        },
        {
          heading: m("What we do not do"),
          list: [
            m("We neither sell nor deliver lottery tickets. Buying Kerala lottery tickets online is not legal."),
            m("We publish no predictions and no guessing numbers."),
            m("We will never ask you for money, bank details or a fee to release a prize."),
            m("We have no part in paying, verifying or processing prize claims."),
          ],
        },
        {
          heading: m("How the website is funded"),
          paragraphs: [
            m("Using the website costs nothing, and it carries no advertising at present. Any advertising added later will be clearly labelled and will never affect the results we show."),
          ],
        },
      ]}
    >
      <p>
        {t("Contact")}: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. <Link href="/contact">{t("Contact")}</Link>,{" "}
        <Link href="/disclaimer">{t("Disclaimer")}</Link>, <Link href="/terms">{t("Terms and conditions")}</Link>,{" "}
        <Link href="/privacy-policy">{t("Privacy policy")}</Link>.
      </p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: absoluteUrl("/about"),
          name: t("About {site}", { site: site.name }),
          mainEntity: {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: site.name,
            url: SITE_URL,
            logo: `${SITE_URL}${LOGO.png}`,
            email: CONTACT_EMAIL,
            description: t(site.tagline),
          },
        }}
      />
    </InfoPage>
  );
};

export default AboutPage;
