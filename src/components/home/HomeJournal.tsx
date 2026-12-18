import Link from "next/link";
import { Section } from "@/components/Section";
import { posts } from "@/data/posts";
import { sponsors } from "@/data/sponsors";
import { isReadyHttps } from "@/data/site";
import { formatDateLabel } from "@/lib/format";

export function HomeJournal() {
  return (
    <Section
      id="journal"
      index="07"
      eyebrow="Journal"
      title="お知らせ"
      action={{ href: "/#instagram", label: "インスタ" }}
    >
      <div className="journal-grid">
        <ul className="news-list">
          {posts.slice(0, 3).map((post) => (
            <li key={post.slug}>
              <time dateTime={post.date}>{formatDateLabel(post.date)}</time>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </li>
          ))}
        </ul>
        <aside className="panel">
          <p className="role">Sponsor</p>
          <h3>協賛は、会場の中で一緒に。</h3>
          {sponsors.length > 0 ? (
            <ul className="sponsor-logos">
              {sponsors.map((sponsor) =>
                isReadyHttps(sponsor.href) ? (
                  <li key={sponsor.id}>
                    <a href={sponsor.href} rel="noopener noreferrer">
                      {sponsor.name}
                    </a>
                  </li>
                ) : (
                  <li key={sponsor.id}>{sponsor.name}</li>
                ),
              )}
            </ul>
          ) : null}
          <Link className="section-link" href="/sponsor">
            協賛について
          </Link>
        </aside>
      </div>
    </Section>
  );
}
