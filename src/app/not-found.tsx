import Link from "next/link";

export default function NotFound() {
  return (
    <header className="page-hero">
      <div className="wrap prose">
        <p className="eyebrow">
          <span className="eyebrow-index">404</span>
          Not found
        </p>
        <h1>ページが見つかりません</h1>
        <p>アドレスが変わったか、まだ公開前のページです。</p>
        <Link className="button" href="/">
          トップへ戻る
        </Link>
      </div>
    </header>
  );
}
