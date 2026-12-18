import Link from "next/link";

export function PageHeader({
  eyebrow,
  title,
  lede,
  crumb,
  tone,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  crumb: string;
  tone?: "kinka" | "warm";
}) {
  const toneClass = tone ? ` page-header--${tone}` : "";

  return (
    <header className={`page-header${toneClass}`}>
      <div className="container">
        <p className="page-crumb">
          <Link href="/">TOP</Link>
          <span aria-hidden="true"> / </span>
          {crumb}
        </p>
        <p className="page-label">{eyebrow}</p>
        <h1>{title}</h1>
        {lede ? <p className="page-lede">{lede}</p> : null}
      </div>
    </header>
  );
}
