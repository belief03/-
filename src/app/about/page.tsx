import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ABOUT_DATA, EVENT_INFO } from "@/data/event";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "ご挨拶",
  description: ABOUT_DATA.message[0],
};

const facts = [
  { label: "名称", value: EVENT_INFO.title },
  { label: "日時", value: `${EVENT_INFO.date}　${EVENT_INFO.time}` },
  { label: "会場", value: `${EVENT_INFO.venue}（${site.venue.locality}）` },
  { label: "形式", value: site.venue.format },
  { label: "アクセス", value: site.venue.accessNote },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="ご挨拶"
        lede="奏でる人も、つくる人も、訪れる人も。"
        crumb="ご挨拶"
      />
      <div className="page-wrap">
        <div className="page-prose">
          <section aria-label="ご挨拶">
            <div className="essay">
              {ABOUT_DATA.message.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className="page-block" aria-labelledby="purposes-title">
            <h2 id="purposes-title">{ABOUT_DATA.purposesTitle}</h2>
            <ul className="point-list">
              {ABOUT_DATA.purposes.map((point) => (
                <li key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="page-block" aria-labelledby="program-title">
            <h2 id="program-title">{ABOUT_DATA.programTitle}</h2>
            <ul className="point-list">
              {ABOUT_DATA.program.map((point) => (
                <li key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="page-block" aria-labelledby="facts-title">
            <h2 id="facts-title">開催概要</h2>
            <table className="ruled-table">
              <tbody>
                {facts.map((fact) => (
                  <tr key={fact.label}>
                    <th scope="row">{fact.label}</th>
                    <td>{fact.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      </div>
    </>
  );
}
