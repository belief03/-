import Link from "next/link";
import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  lede?: string;
  tone?: "default" | "mountain" | "river";
  action?: { href: string; label: string };
  children: ReactNode;
};

export function Section({
  id,
  index,
  eyebrow,
  title,
  lede,
  tone = "default",
  action,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`section section-${tone}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">
            <span className="eyebrow-index">{index}</span>
            {eyebrow}
          </p>
          <div className="section-head-row">
            <h2 id={`${id}-title`}>{title}</h2>
            {action ? (
              <Link className="section-link" href={action.href}>
                {action.label}
              </Link>
            ) : null}
          </div>
          {lede ? <p className="lede">{lede}</p> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
