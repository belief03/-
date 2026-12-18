"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { EVENT_INFO } from "@/data/event";
import { primaryNav } from "@/data/site";
import { MobileNav } from "./MobileNav";
import { InstagramLink, NavLinks, TicketLink } from "./NavLinks";

export function Header() {
  const isHome = usePathname() === "/";

  return (
    <header className={isHome ? "site-header site-header--home" : "site-header"}>
      <div className="wrap site-header-inner">
        <Link href="/" className="brand">
          <span className="brand-en">{EVENT_INFO.enTitle}</span>
          <span className="brand-line">
            <span className="brand-ja">{EVENT_INFO.title}</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="主要">
          <NavLinks items={primaryNav} />
          <InstagramLink />
          <TicketLink />
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}
