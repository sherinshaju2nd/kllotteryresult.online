import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { initLocale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/t";
import { CONTACT_EMAIL, OPERATOR, pageMetadata, site } from "@/lib/site";
import { CACHE_FLOOR, setCacheFloor } from "@/lib/cacheScope";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return pageMetadata({ title: t("Privacy policy"), description: `What ${site.name} collects when you visit, what it is used for, which service providers are involved and what your rights are.`, path: "/privacy-policy" });
};

const PrivacyPage = async ({ params }: PageProps) => {
  setCacheFloor(CACHE_FLOOR.content);
  await initLocale(params);
  return (
  <InfoPage
    title="Privacy policy"
    path="/privacy-policy"
    updated="2026-12-24"
    numbered
    sections={[
      {
        paragraphs: [
          `This Privacy Policy sets out how ${site.name} ("we", "us" or "our") handles information when you use the website ${site.domain} (the "Service").${OPERATOR ? ` The Service is run by ${OPERATOR}.` : ""} Using the Service means you agree to the practices set out here.`,
        ],
      },
      {
        heading: "Purpose of the Service",
        paragraphs: [
          `${site.name} is an independent website that publishes Kerala State lottery results for information only. We are not a lottery operator, we are not affiliated with the Directorate of Kerala State Lotteries, and we do not sell tickets or handle prize claims.`,
        ],
      },
      {
        heading: "Information we collect",
        list: [
          "Data collected automatically: your IP address, browser and device type, the page you asked for and when. Our hosting provider keeps these in its standard server logs.",
          "Ticket numbers you check: when you type a number into the ticket check, it goes to our server to be compared with published results. As the Service has no accounts, it is never stored with your name or an account.",
          "Camera ticket check: if you choose to, you can check a ticket with your camera or a photo. The picture is read inside your browser and is never uploaded to us or stored. Only the number you confirm is sent to our server.",
          "Information you give us: if you email us, your email address and whatever you write.",
        ],
        after: [
          "No registration is needed to use the Service. We collect no payment details, no government ID numbers and no lottery ticket purchase data.",
        ],
      },
      {
        heading: "How we use information",
        list: [
          "To run, secure and improve the Service.",
          "To show lottery results and run ticket checks.",
          "To answer questions and correction requests.",
          "To meet legal obligations and prevent abuse.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "The Service sets no advertising or tracking cookies and works without cookies. Blocking cookies in your browser will not break anything on the Service.",
        ],
      },
      {
        heading: "Advertising and analytics",
        paragraphs: [
          "At present the Service has no advertising and no analytics or tracking tools. Before either is added, we will update this policy to name the provider, say what it collects and explain how to opt out.",
        ],
      },
      {
        heading: "Service providers",
        list: [
          "Vercel hosts the website and, for security and reliability, keeps standard server logs (for example IP address and request time).",
          "Supabase holds the lottery results database the Service reads from. Nothing about visitors is written to it.",
          "Any email you send us is handled by our email provider.",
        ],
        after: ["Each of these providers processes data under its own privacy policy."],
      },
      {
        heading: "Sharing and disclosure",
        paragraphs: ["We never sell personal information, and we share it only:"],
        list: [
          "with the service providers named above, so they can run the Service on our behalf;",
          "where law, regulation or legal process requires it;",
          "to protect our rights, our visitors or the public from fraud, security problems or misuse.",
        ],
      },
      {
        heading: "Retention and security",
        paragraphs: [
          "Personal data is kept only for as long as the purposes above need it, or as long as the law requires. Emails stay until your question is settled and are deleted within 12 months. We protect information with reasonable technical and organisational measures, though no way of sending or storing data is fully secure.",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "The Service is meant for adults aged 18 or over, and we do not knowingly collect personal information from anyone younger. If you think a minor has sent us information, tell us and we will delete it.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: ["Where you live may give you the right to:"],
        list: [
          "find out what personal data we hold about you;",
          "ask us to correct or delete it;",
          "object to some processing, or limit it;",
          "make a complaint to your local data protection authority.",
        ],
        after: [`To use any of these rights, email ${CONTACT_EMAIL}. You will get a reply within 30 days.`],
      },
      {
        heading: "Changes to this policy",
        paragraphs: ['We may update this policy from time to time. Changes are posted on this page with a new "Last updated" date.'],
      },
      {
        heading: "Contact us",
        paragraphs: [`For questions about this policy or your data: ${OPERATOR ? `${OPERATOR}, ` : ""}${CONTACT_EMAIL}.`],
      },
    ]}
  />
  );
};

export default PrivacyPage;
