import Link from "./Link";
import { LOGO } from "@/lib/brand";
import { t } from "@/lib/i18n/t";
import { WEEKLY_LOTTERIES } from "@/lib/lotteries";
import { lotteryPath, site } from "@/lib/site";

const LEGAL_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms", label: "Terms and conditions" },
  { href: "/disclaimer", label: "Disclaimer" },
];

const Footer = () => (
  <footer className="site-footer">
    <div className="wrap footer-grid">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size local file */}
        <img
          className="footer-logo"
          src={LOGO.src}
          width={LOGO.width}
          height={LOGO.height}
          alt={t("{site} logo", { site: site.name })}
          loading="lazy"
          decoding="async"
        />
        <p className="footer-name">{site.name}</p>
        <p className="footer-note">
          {t(
            "An independent results website with no link to the Government of Kerala or the Directorate of Kerala State Lotteries. We sell no lottery tickets. Before you claim, check every number against the Kerala Government Gazette.",
          )}
        </p>
      </div>
      <nav aria-label={t("Weekly lotteries")}>
        <p className="footer-head">{t("Weekly lotteries")}</p>
        <ul>
          {WEEKLY_LOTTERIES.map(({ code, name }) => (
            <li key={code}>
              <Link href={lotteryPath(code)}>{t(name)}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label={t("This site")}>
        <p className="footer-head">{t("This site")}</p>
        <ul>
          {LEGAL_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link href={href}>{t(label)}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <p className="wrap footer-base">
      © {new Date().getFullYear()} {site.domain}. {t("Lotteries are for adults aged 18 or over. Please play responsibly.")}
    </p>
  </footer>
);

export default Footer;
