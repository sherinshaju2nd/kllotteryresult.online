import Link from "@/components/Link";
import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { initLocale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/t";
import { CONTACT_EMAIL, LEGAL_UPDATED, pageMetadata, site } from "@/lib/site";
import { CACHE_FLOOR, setCacheFloor } from "@/lib/cacheScope";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return pageMetadata({ title: t("Terms and conditions"), description: `The terms for using ${site.name}: it is for information only, it is not an official source, it is for 18+ only, and our liability is limited.`, path: "/terms" });
};

const TermsPage = async ({ params }: PageProps) => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return (
  <InfoPage
    title="Terms and conditions"
    path="/terms"
    updated={LEGAL_UPDATED}
    numbered
    closing={`Using ${site.name} confirms that you have read and understood these Terms and Conditions and agree to them.`}
    sections={[
      {
        paragraphs: [
          `Welcome to ${site.name} ("we", "us" or "our"). Your access to and use of the website ${site.domain} (the "Service") are governed by these Terms and Conditions ("Terms"). Using the Service means you agree to these Terms; if you do not agree, please do not use it.`,
        ],
      },
      {
        heading: "Informational purpose only",
        paragraphs: [
          "The Service is for information only. It shows Kerala State lottery results, the draw schedule, upcoming draw dates and a ticket number check.",
          "We do not sell lottery tickets, arrange ticket purchases, take bets or pay prize claims. Nothing on the Service is a ticket, a claim form or proof that a prize was won.",
        ],
      },
      {
        heading: "Unofficial service",
        paragraphs: [
          `${site.name} is not affiliated with, endorsed by or connected to the Government of Kerala, the Directorate of Kerala State Lotteries or any other government body. Lottery names and other names mentioned on the Service belong to their respective owners and are used only to describe the results.`,
        ],
      },
      {
        heading: "Accuracy of results",
        paragraphs: [
          "We aim to publish results fast and accurately. Even so, typing mistakes, late updates, technical faults or outages can affect them. Any draw number shown before a draw (such as an expected draw number) is an estimate.",
        ],
        note: "Important: no result shown on the Service is final. Before you claim a prize or throw a ticket away, check every winning ticket against the result the Directorate of Kerala State Lotteries publishes in the Kerala Government Gazette. We accept no liability for loss caused by wrong or late data.",
      },
      {
        heading: "Ticket number check",
        paragraphs: [
          "The ticket check matches the number you type against the published results of recent draws. A match is only a guide: it counts only if your ticket is for that lottery and draw date, and whether a ticket has won is decided by the official result alone.",
        ],
      },
      {
        heading: "Who may use the Service (18+)",
        paragraphs: [
          "To use the Service you must be 18 or older, or the legal age for lottery-related content where you live, and using it confirms that you are. Taking part in lotteries is not legal in every Indian state, and it is your responsibility to follow the law where you are.",
        ],
      },
      {
        heading: "Acceptable use",
        list: [
          "Use the Service only for personal, non-commercial purposes.",
          "Do not copy the Service in bulk with automated tools, or republish its pages as if they were yours.",
          "Do not use the Service to mislead anyone about a result or about who runs it.",
          "Do not try to disrupt the Service or get into the systems behind it.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The Service's design, logo, layout, text and software are owned by us or our licensors and protected by copyright and other laws. The draw results are published by the Directorate of Kerala State Lotteries, and we claim no ownership of them.",
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: [
          `As far as the law permits, neither ${site.name} nor the people who run it are liable for any direct, indirect, incidental or consequential loss that comes from using the Service, or from being unable to use it, including any decision based on a result shown here.`,
        ],
      },
      {
        heading: "Third-party links",
        paragraphs: [
          "The Service may contain links to other websites, official government sites among them. Those sites are outside our control, and we are not responsible for their content, terms or privacy practices.",
        ],
      },
      {
        heading: "Changes to these Terms",
        paragraphs: [
          'We may change these Terms at any time. Changes are posted on this page with a new "Last updated" date. Continuing to use the Service after a change means you accept the updated Terms.',
        ],
      },
      {
        heading: "Contact us",
        paragraphs: [`Send any questions about these Terms to ${CONTACT_EMAIL}.`],
      },
    ]}
  >
    <p>
      See also our <Link href="/privacy-policy">Privacy policy</Link> and <Link href="/disclaimer">Disclaimer</Link>.
    </p>
  </InfoPage>
  );
};

export default TermsPage;
