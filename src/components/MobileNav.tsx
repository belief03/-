"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { primaryNav } from "@/data/site";
import { InstagramLink, NavLinks, TicketLink } from "./NavLinks";

export function MobileNav() {
  const pathname = usePathname();
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (detailsRef.current) detailsRef.current.open = false;
  }, [pathname]);

  return (
    <details className="mobile-nav" ref={detailsRef}>
      <summary>メニュー</summary>
      <div className="mobile-panel">
        <nav aria-label="主要">
          <NavLinks items={primaryNav} />
          <InstagramLink />
        </nav>
        <TicketLink />
      </div>
    </details>
  );
}
