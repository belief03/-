"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isReadyHttps, site } from "@/data/site";

type Item = {
  href: string;
  label: string;
};

export function TicketLink({ className = "button" }: { className?: string }) {
  const pathname = usePathname();
  const active = pathname === "/ticket";
  return (
    <Link
      className={className}
      href="/ticket"
      aria-current={active ? "page" : undefined}
    >
      チケット購入
    </Link>
  );
}

export function InstagramLink({ className = "nav-link" }: { className?: string }) {
  const href = site.links.instagram;

  if (isReadyHttps(href)) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer">
        インスタ
      </a>
    );
  }

  return (
    <Link className={className} href="/#instagram">
      インスタ
    </Link>
  );
}

export function NavLinks({
  items,
  className = "nav-list",
}: {
  items: readonly Item[];
  className?: string;
}) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {items.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className="nav-link"
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
