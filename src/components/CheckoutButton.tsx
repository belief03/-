import { isReadyHttps, site } from "@/data/site";

export function CheckoutButton({ onDark = false }: { onDark?: boolean }) {
  const url = site.links.ticketCheckout;
  const waitingClass = onDark ? "button button-on-dark is-waiting" : "button is-waiting";

  if (!isReadyHttps(url)) {
    return (
      <div className="checkout">
        <span className={waitingClass}>販売準備中</span>
        <p className="checkout-note">
          このサイトでカード番号は預かりません。
        </p>
      </div>
    );
  }

  return (
    <div className="checkout">
      <a
        className={onDark ? "button button-on-dark" : "button"}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
      >
        公式の購入ページへ
      </a>
      <p className="checkout-note">
        外部の決済ページへ移動します。遷移先で、金額と運営者名を確認してください。
      </p>
    </div>
  );
}
