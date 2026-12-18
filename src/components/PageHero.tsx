type PageHeroProps = {
  index: string;
  eyebrow: string;
  title: string;
  lede?: string;
};

export function PageHero({ index, eyebrow, title, lede }: PageHeroProps) {
  return (
    <header className="page-hero">
      <div className="wrap">
        <p className="eyebrow">
          <span className="eyebrow-index">{index}</span>
          {eyebrow}
        </p>
        <h1>{title}</h1>
        {lede ? <p className="lede">{lede}</p> : null}
      </div>
    </header>
  );
}
