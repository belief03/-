import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import heroArt from "@/images/hero.png";
import {
  ANNOUNCEMENTS,
  ARTISTS_PREVIEW,
  EVENT_INFO,
  EXHIBITORS_PREVIEW,
  GREETING_PARAGRAPHS,
  SCHEDULE_HIGHLIGHTS,
  SPONSORS,
  type SponsorTier,
} from "@/data/event";
import { isReadyHttps, site } from "@/data/site";

const heroAlt =
  "川と山を背景に、ステージ、川舟、フードとマーケットの屋台が描かれた音楽祭のメインビジュアル。";

const heroPublicPath = path.join(
  process.cwd(),
  "public",
  "images",
  "hero",
  "hero-main.jpg",
);

function categoryClass(category: string) {
  if (category === "FOOD") return "cat-badge cat-food";
  if (category === "CRAFT") return "cat-badge cat-craft";
  if (category === "MARKET") return "cat-badge cat-market";
  return "cat-badge";
}

function SectionHeading({
  id,
  kicker,
  title,
  lede,
  tone = "river",
}: {
  id: string;
  kicker: string;
  title: string;
  lede: string;
  tone?: "river" | "kinka";
}) {
  return (
    <header className={`section-header section-header--${tone}`}>
      <div className="section-heading">
        <p className="section-label">{kicker}</p>
        <h2 id={id} className="section-title">
          {title}
        </h2>
      </div>
      <p className="section-lead">{lede}</p>
    </header>
  );
}

function AnnouncementTicker() {
  const groups = [false, true] as const;

  return (
    <div className="ticker">
      <div className="ticker-track">
        {groups.map((hidden) => (
          <p
            key={hidden ? "announcements-copy" : "announcements"}
            className="ticker-group"
            aria-hidden={hidden ? true : undefined}
          >
            {ANNOUNCEMENTS.map((text) => (
              <span className="ticker-item" key={text}>
                {text}
              </span>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}

function TicketPurchaseLink() {
  if (!EVENT_INFO.isTicketOpen) {
    return (
      <Link className="btn-primary" href="/ticket">
        チケット案内を見る
      </Link>
    );
  }

  return (
    <a
      className="btn-primary"
      href={EVENT_INFO.ticketPurchaseUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      チケットを購入する
      <span className="btn-external">外部サイト</span>
    </a>
  );
}

export default function HomePage() {
  const hasPublicHero = existsSync(heroPublicPath);
  const sponsorTiers: SponsorTier[] = ["協賛", "協力"];

  return (
    <>
      <section className="hero" aria-label="メインビジュアル">
        <div className="hero-media">
          {hasPublicHero ? (
            <Image
              src="/images/hero/hero-main.jpg"
              alt={heroAlt}
              width={1920}
              height={1080}
              priority
              sizes="100vw"
              className="hero-photo"
            />
          ) : (
            <Image
              src={heroArt}
              alt={heroAlt}
              priority
              sizes="100vw"
              className="hero-photo"
            />
          )}
        </div>
      </section>

      <section className="hero-identity" aria-labelledby="hero-title">
        <div className="container hero-identity-inner">
          <div className="hero-identity-copy">
            <p className="hero-identity-kicker">{EVENT_INFO.enTitle}</p>
            <h1 id="hero-title">{EVENT_INFO.title}</h1>
            <p className="hero-identity-meta">
              <span>{EVENT_INFO.date}</span>
              <span>{EVENT_INFO.venue}</span>
            </p>
          </div>
          <div className="hero-cta">
            <div className="hero-actions">
              <TicketPurchaseLink />
              <Link className="btn-outline" href="/schedule">
                プログラム
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AnnouncementTicker />

      <section className="section greeting" aria-labelledby="greeting-title">
        <div className="container">
          <div className="greeting-column">
            <SectionHeading
              id="greeting-title"
              kicker="Message"
              title="ご挨拶"
              lede="企画者から、この一日をひらく理由です。"
            />
            <div className="greeting-copy">
              {GREETING_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Link className="btn-outline" href="/about">
              ご挨拶を読む
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--river artists" aria-labelledby="artists-title">
        <div className="container">
          <SectionHeading
            id="artists-title"
            kicker="Artists"
            title="出演アーティスト"
            lede="ジャズの歌、アコースティックギター、シンガーの声。近い距離で、生音を聴く一日です。"
          />
          <ul className="preview-grid artists-grid">
            {ARTISTS_PREVIEW.map((artist) => (
              <li key={artist.id}>
                <article className="preview-card">
                  <div className="portrait-slot" aria-hidden="true">
                    写真準備中
                  </div>
                  <div className="preview-body">
                    <h3>{artist.name}</h3>
                    <p className="role-badge">{artist.role}</p>
                    <p>{artist.comment}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <p className="section-more">
            <Link className="btn-outline" href="/artists">
              出演アーティストを見る
            </Link>
          </p>
        </div>
      </section>

      <section className="section schedule" aria-labelledby="schedule-title">
        <div className="container">
          <SectionHeading
            id="schedule-title"
            kicker="Timetable"
            title="プログラム"
            lede="歌、ギター、ブース。屋内で過ごす一日です。時刻は予定です。"
          />
          <ol className="day-flow">
            {SCHEDULE_HIGHLIGHTS.map((item) => (
              <li key={`${item.time}-${item.title}`}>
                <time className="time-badge" dateTime={item.time}>
                  {item.time}
                </time>
                <div className="day-flow-body">
                  <div className="day-flow-top">
                    <span className="stage-tag">{item.stage}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="section-more">
            <Link className="btn-outline" href="/schedule">
              プログラムを見る
            </Link>
          </p>
        </div>
      </section>

      <section
        className="section section--kinka exhibitors"
        aria-labelledby="exhibitors-title"
      >
        <div className="container">
          <SectionHeading
            id="exhibitors-title"
            kicker="Exhibitors"
            title="出店情報"
            lede="食事も、作り手も、演奏と同じ館の中です。音を聴きに来た人が、その足で出会えます。"
            tone="kinka"
          />
          <ul className="preview-grid exhibitors-grid">
            {EXHIBITORS_PREVIEW.map((booth) => (
              <li key={booth.id}>
                <article className="preview-card">
                  <div className="portrait-slot" aria-hidden="true">
                    写真準備中
                  </div>
                  <div className="preview-body">
                    <h3>{booth.name}</h3>
                    <p className={categoryClass(booth.category)}>{booth.category}</p>
                    <p>{booth.description}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <p className="section-more">
            <Link className="btn-outline" href="/exhibitors">
              出店情報を見る
            </Link>
          </p>
        </div>
      </section>

      <section className="section" id="instagram" aria-labelledby="instagram-title">
        <div className="container">
          <SectionHeading
            id="instagram-title"
            kicker="Instagram"
            title="インスタ"
            lede="最新の様子は、インスタグラムでお知らせします。"
          />
          {isReadyHttps(site.links.instagram) ? (
            <a
              className="btn-primary"
              href={site.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              インスタを見る
            </a>
          ) : (
            <p className="section-lead">公式アカウントのリンクは、決まり次第こちらに掲載します。</p>
          )}
        </div>
      </section>

      <section className="section sponsors" aria-labelledby="sponsors-title">
        <div className="container">
          <SectionHeading
            id="sponsors-title"
            kicker="Sponsors"
            title="協賛"
            lede="ロゴを置くだけでは終わりません。会場で、来た人と出会える参加を歓迎しています。"
            tone="kinka"
          />
          <div className="sponsor-groups">
            {sponsorTiers.map((tier) => (
              <section key={tier} aria-label={tier}>
                <h3 className="sponsor-tier-label">{tier}</h3>
                <ul className="sponsor-grid">
                  {SPONSORS.filter((sponsor) => sponsor.tier === tier).map((sponsor) => (
                    <li key={sponsor.id} className="sponsor-slot">
                      <span className="sponsor-name">{sponsor.name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <aside className="sponsor-call">
            <p className="section-label">Join</p>
            <h3>協賛の募集</h3>
            <p>
              音を聴きに来た人と、店や活動が自然に出会える形を一緒に考えます。趣旨は協賛ページにまとめています。
            </p>
            <Link className="btn-primary" href="/sponsor">
              協賛を見る
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
