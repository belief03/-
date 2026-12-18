import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { EVENT_INFO } from "@/data/event";
import { isReadyHttps } from "@/data/site";
import { tickets } from "@/data/tickets";

export const metadata: Metadata = {
  title: "チケット購入",
  description: `${EVENT_INFO.title}の券種と購入の案内。支払いは公式の購入ページで行います。`,
};

const steps = [
  "このページで、券種と注意事項を確認します。",
  "下のボタンから、公式の購入ページを開きます。",
  "遷移先で金額と販売元を確認し、手続きします。",
];

const faqs = [
  {
    q: "このサイトで支払えますか",
    a: "支払いは公式の購入ページで行います。カード番号は、このサイトでは預かりません。",
  },
  {
    q: "価格はいつ分かりますか",
    a: "券種は掲載しています。金額は決まり次第、このページと購入ページの両方に出します。",
  },
  {
    q: "当日券はありますか",
    a: "当日の枠は用意する予定です。販売の開始は、公式の購入ページで案内します。",
  },
];

export default function TicketPage() {
  const url = EVENT_INFO.ticketPurchaseUrl;
  const canBuy = EVENT_INFO.isTicketOpen && isReadyHttps(url);

  return (
    <>
      <PageHeader
        eyebrow="Ticket"
        title="チケット購入"
        lede="券種を確認してから、公式の購入ページへ進みます。金額と販売元は、遷移先でもう一度確かめてください。"
        crumb="チケット購入"
      />
      <div className="page-wrap">
        <div className="page-prose">
          <section aria-labelledby="tiers-title">
            <h2 id="tiers-title">券種</h2>
            <ul className="tier-list">
              {tickets.map((tier) => (
                <li key={tier.id}>
                  <div>
                    <h3>{tier.name}</h3>
                    {tier.note ? <p className="tier-price">{tier.note}</p> : null}
                  </div>
                  <p className="tier-note">{tier.priceLabel}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="page-block" aria-labelledby="steps-title">
            <h2 id="steps-title">購入の流れ</h2>
            <ol className="step-list">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="page-actions">
              {canBuy ? (
                <a className="btn-primary" href={url} target="_blank" rel="noopener noreferrer">
                  公式の購入ページへ
                </a>
              ) : (
                <span className="btn-primary is-waiting">販売準備中</span>
              )}
              <p className="page-note">
                外部の決済ページへ移動します。このサイトでカード番号は預かりません。
              </p>
            </div>
          </section>

          <section className="page-block" aria-labelledby="faq-title">
            <h2 id="faq-title">注意事項</h2>
            <div className="faq-list">
              {faqs.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
