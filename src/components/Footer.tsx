import Link from "next/link";
import { InstagramLink } from "@/components/NavLinks";
import { isReadyContact, primaryNav, site } from "@/data/site";

const socials = [{ label: "X", href: site.links.x }].filter((item) =>
  isReadyContact(item.href),
);

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <p className="footer-name">{site.name}</p>
          <p className="footer-note">
            {site.dateLabel}
            <span aria-hidden="true"> · </span>
            {site.venue.name}
          </p>
        </div>
        <nav aria-label="フッター">
          <ul className="footer-nav">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <InstagramLink />
            </li>
            <li>
              <Link href="/ticket">チケット</Link>
            </li>
            {socials.map((item) => (
              <li key={item.label}>
                <a href={item.href} rel="noopener noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
