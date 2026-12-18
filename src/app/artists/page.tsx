import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ARTISTS_PREVIEW, EVENT_INFO } from "@/data/event";

export const metadata: Metadata = {
  title: "出演アーティスト",
  description: `${EVENT_INFO.title}の出演アーティスト。`,
};

export default function ArtistsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Artists"
        title="出演アーティスト"
        lede="ジャズの歌、アコースティックギター、シンガーの声。近い距離で、生音を聴く一日です。"
        crumb="出演アーティスト"
        tone="warm"
      />
      <div className="page-wrap artists">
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
      </div>
    </>
  );
}
