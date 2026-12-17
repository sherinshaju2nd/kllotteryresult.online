import Link from "next/link";
import type { SiteConfig } from "@/sites/config";

/** The site's mark, drawn as inline SVG so it stays sharp and needs no image request. */
const Mark = ({ site }: { site: SiteConfig }) => {
  const { brand, brandDark, accent, paper, ink } = site.colors;
    return (
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
        <circle cx="25.5" cy="25.5" r="20" fill={ink} />
        <circle cx="22.5" cy="22.5" r="20" fill={brand} stroke={ink} strokeWidth="2.5" />
        <path d="M12 14h4.2v7l5.6-7h5l-6 7.2 6.4 9.8h-5l-4.2-6.7-1.8 2.1V31H12zM29 14h4.2v13.4H39V31H29z" fill={ink} />
      </svg>
    );
};

const Logo = ({ site }: { site: SiteConfig }) => (
  <Link className="logo" href="/" aria-label={`${site.name} home`}>
    <Mark site={site} />
    <span className="logo-text">{site.name}</span>
  </Link>
);

export default Logo;
