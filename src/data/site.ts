import { EVENT_INFO } from "./event";

/**
 * イベント名・日程・外部URLの差し替え口。
 * 名称・日程・チケットURLは EVENT_INFO を参照する。
 */
export const site = {
  name: EVENT_INFO.title,
  nameEn: EVENT_INFO.enTitle,
  nameStatus: "final" as "provisional" | "final",
  tagline: "音楽を楽しみにお客様が集まり、マルシェや飲食を楽しむ一日。",
  description: `${EVENT_INFO.title}。${EVENT_INFO.date}、${EVENT_INFO.venue}。音楽を楽しみにお客様が集まり、マルシェや飲食を楽しむ一日です。`,
  dateLabel: EVENT_INFO.date,
  dateISO: EVENT_INFO.dateISO,
  timeLabel: EVENT_INFO.time,
  organizer: "運営名未定",
  venue: {
    name: EVENT_INFO.venue,
    locality: "岐阜市",
    format: "屋内・1日開催",
    accessNote: "アクセスの詳細は、順次掲載します。",
  },
  links: {
    ticketCheckout: EVENT_INFO.isTicketOpen ? EVENT_INFO.ticketPurchaseUrl : "",
    instagram: EVENT_INFO.instagramUrl,
    x: "",
    contact: "",
    sponsorContact: "",
  },
};

export const primaryNav = [
  { href: "/about", label: "ご挨拶" },
  { href: "/artists", label: "出演" },
  { href: "/exhibitors", label: "出店" },
  { href: "/schedule", label: "プログラム" },
  { href: "/sponsor", label: "協賛" },
] as const;

function isAllowedUrl(url: string, protocols: string[]): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.username || parsed.password) return false;
    return protocols.includes(parsed.protocol);
  } catch {
    return false;
  }
}

/** 決済など、外部の正規ページへ進めてよいURLか。http は不可。 */
export function isReadyHttps(url: string): boolean {
  return isAllowedUrl(url, ["https:"]);
}

/** 連絡先。https か mailto だけをリンクにする。 */
export function isReadyContact(url: string): boolean {
  return isAllowedUrl(url, ["https:", "mailto:"]);
}
