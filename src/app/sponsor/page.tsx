import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { EVENT_INFO } from "@/data/event";
import { isReadyContact, site } from "@/data/site";

export const metadata: Metadata = {
  title: "協賛",
  description: `${EVENT_INFO.title}の協賛・協力のご案内。`,
};

const plans = [
  {
    name: "協賛",
    detail: "会場で来場者と出会える参加です。名称をサイトと当日に掲出します。",
  },
  {
    name: "協力",
    detail: "趣旨に沿った協力です。名称を、協力として掲出します。",
  },
];

export default function SponsorPage() {
  const contact = site.links.sponsorContact;
  const canContact = isReadyContact(contact);

  return (
    <>
      <PageHeader
        eyebrow="Sponsor"
        title="協賛"
        lede="協賛と協力を募っています。金額や掲出の範囲は、個別にお伝えします。"
        crumb="協賛"
        tone="kinka"
      />
      <div className="page-wrap">
        <div className="page-prose">
          <div className="essay">
            <p>
              {EVENT_INFO.date}、{EVENT_INFO.venue}で開く一日を、企業や店、作り手の方と一緒に整えたいと考えています。音楽のあいだに、来場者がマルシェや飲食と出会える形です。
            </p>
            <p>
              掲出する名称は、決まり次第このサイトに載せます。いま掲載している名称には、仮のものが含まれます。
            </p>
          </div>

          <section className="page-block" aria-labelledby="plans-title">
            <h2 id="plans-title">プランの概要</h2>
            <table className="ruled-table">
              <thead>
                <tr>
                  <th scope="col">区分</th>
                  <th scope="col">内容</th>
                </tr>
              </thead>
              <tbody>
                {plans.map((plan) => (
                  <tr key={plan.name}>
                    <th scope="row">{plan.name}</th>
                    <td>{plan.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <aside className="inquiry-box" aria-labelledby="inquiry-title">
            <h2 id="inquiry-title">お問い合わせ</h2>
            {canContact ? (
              <p>
                <a href={contact}>協賛・協力のご相談はこちら</a>
              </p>
            ) : (
              <p>問い合わせ先は、決まり次第この欄に掲載します。</p>
            )}
          </aside>
        </div>
      </div>
    </>
  );
}
