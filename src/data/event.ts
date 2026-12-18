/**
 * イベント基本情報と、TOPページ用の仮データ。
 * チケット購入URLとインスタのURLはここだけを書き換え、表示側には直書きしない。
 */

export const EVENT_INFO = {
  title: "ながら川 音楽祭",
  enTitle: "NAGARAGAWA MUSIC FES",
  date: "2027年5月9日（月・祝）",
  dateISO: "2027-05-09",
  time: "OPEN 10:00 / START 10:30 / CLOSE 18:00（予定）",
  venue: "うかいミュージアム 四阿",
  ticketPurchaseUrl: "https://example.com/tickets",
  isTicketOpen: true,
  instagramUrl: "",
} as const;

/** TOPのご挨拶。本文はこの2段落だけを使う。 */
export const GREETING_PARAGRAPHS = [
  "「ながら川 音楽祭」は、音楽を楽しみにお客様が集まり、その心地よい空気の中でマルシェや飲食を楽しむ、今までにない新しいイベントスタイルです。",
  "奏でる人も、つくる人も、訪れる人も心をひとつに。互いが価値を届け合い、地域に親しまれながら何年も続いていく――そんなあたたかなイベントを目指しています。",
] as const;

/** 概要ページの本文。企画者の想い・開催目的・ライブの内容。 */
export const ABOUT_DATA = {
  messageTitle: "立ち上げの背景",
  message: GREETING_PARAGRAPHS,
  purposesTitle: "3つの開催目的",
  purposes: [
    {
      title: "音楽を楽しむ",
      body: "音楽を楽しみにお客様が集まる場をつくります。",
    },
    {
      title: "マルシェと飲食",
      body: "その心地よい空気の中で、マルシェや飲食を楽しめます。",
    },
    {
      title: "地域に続いていく",
      body: "奏でる人も、つくる人も、訪れる人も心をひとつに。互いが価値を届け合い、地域に親しまれながら何年も続いていくことを目指します。",
    },
  ],
  programTitle: "イベント内容",
  program: [
    {
      title: "音楽ライブ",
      body: "1枚のチケットで、この日の全出演者を鑑賞できます。",
    },
    {
      title: "マルシェと飲食",
      body: "ライブと同じ会場で、マルシェや飲食も楽しめます。",
    },
  ],
} as const;

export const ANNOUNCEMENTS = [
  "ホームページを開設しました",
  "協賛・協力企業様を募集中です",
  `${EVENT_INFO.date} ${EVENT_INFO.venue}にて開催`,
  "出演アーティスト・プログラムは順次公開予定",
] as const;

export type ArtistPreview = {
  id: string;
  name: string;
  role: string;
  comment: string;
};

export const ARTISTS_PREVIEW: readonly ArtistPreview[] = [
  {
    id: "kawa-quartet",
    name: "川辺みずき（仮）",
    role: "ジャズシンガー",
    comment:
      "ピアノとベースに寄り添い、話しかけるような距離で歌います。川の見える館に、声を置きます。",
  },
  {
    id: "kinka-voices",
    name: "金華弦（仮）",
    role: "アコースティックギタリスト",
    comment:
      "一本のギターで、昼の光に合う曲を弾きます。会話が自然に続く音量です。",
  },
  {
    id: "nagara-dj",
    name: "長良あかり（仮）",
    role: "ボーカリスト／シンガーソングライター",
    comment:
      "自作の歌を、飾らずに。聴いている人が、自分の午後を思い出せる時間にします。",
  },
  {
    id: "ukai-session",
    name: "うかいセッション（仮）",
    role: "ジャズ・セッション",
    comment:
      "この日集まる歌とギターで、終わりに一つの曲を重ねます。つながりを、演奏のかたちにします。",
  },
];

export type ScheduleHighlight = {
  time: string;
  stage: string;
  title: string;
  detail: string;
};

export const SCHEDULE_HIGHLIGHTS: readonly ScheduleHighlight[] = [
  {
    time: "10:00",
    stage: "エントランス",
    title: "開場",
    detail: "館の扉が開きます。飲食とクラフトのブースも、同じ時刻からです。",
  },
  {
    time: "10:30",
    stage: "メインホール",
    title: "オープニング",
    detail: "短い挨拶のあと、一日の最初の音を出します。",
  },
  {
    time: "12:30",
    stage: "ラウンジ",
    title: "昼のアコースティック",
    detail: "ギターと歌。食事をしながら、近い距離で聴けます。",
  },
  {
    time: "15:00",
    stage: "メインホール",
    title: "ジャズの時間",
    detail: "声と少人数のアンサンブル。ホールの空気を、ゆっくり満たします。",
  },
  {
    time: "17:30",
    stage: "館内",
    title: "クロージング",
    detail: "終演です。余韻は、ブースの最後のひとときまで続きます。",
  },
];

export type ExhibitorPreview = {
  id: string;
  name: string;
  category: string;
  description: string;
};

export const EXHIBITORS_PREVIEW: readonly ExhibitorPreview[] = [
  {
    id: "nagara-kitchen",
    name: "長良食堂（仮）",
    category: "FOOD",
    description:
      "館の中で食べられる、あたたかい食事です。演奏の合間に立ち寄りやすいメニューにします。",
  },
  {
    id: "kinka-craft",
    name: "金華クラフト（仮）",
    category: "CRAFT",
    description:
      "岐阜の作り手による器や小物です。音を聴きに来た人が、手に取れる距離に置きます。",
  },
  {
    id: "music-market",
    name: "音楽マーケット（仮）",
    category: "MARKET",
    description:
      "レコード、ZINE、出演者の品々。奏でる人と、持ち帰るものが同じ屋根の下にあります。",
  },
  {
    id: "machi-cha",
    name: "まちの茶屋（仮）",
    category: "FOOD",
    description: "お茶とお菓子です。少し腰を下ろして、隣の人と話せる席を用意します。",
  },
];

export type BlogPreview = {
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
};

export const BLOG_PREVIEW: readonly BlogPreview[] = [
  {
    slug: "booths-under-one-roof",
    date: "2026-07-08",
    category: "出展",
    title: "ブースは、別会場にしません",
    excerpt:
      "マルシェや飲食も、演奏と同じ会場の中です。聴きに来た人が、その足で楽しめます。",
  },
  {
    slug: "why-we-gather",
    date: "2026-05-20",
    category: "企画",
    title: "奏でる人、つくる人、訪れる人",
    excerpt:
      "心をひとつに、互いが価値を届け合う一日を目指しています。",
  },
  {
    slug: "opening-note",
    date: "2026-04-02",
    category: "お知らせ",
    title: "特設サイトを開きました",
    excerpt: `${EVENT_INFO.date}、${EVENT_INFO.venue}で開く一日に向けて、特設サイトを開きました。`,
  },
];

export type SponsorTier = "協賛" | "協力";

export type SponsorPreview = {
  id: string;
  name: string;
  tier: SponsorTier;
};

export const SPONSORS: readonly SponsorPreview[] = [
  { id: "nagara-brewery", name: "長良川醸造（仮）", tier: "協賛" },
  { id: "kinka-tea", name: "金華山茶舗（仮）", tier: "協賛" },
  { id: "river-light", name: "川明かり電気（仮）", tier: "協賛" },
  { id: "ukai-stationery", name: "うかい文具店（仮）", tier: "協力" },
  { id: "gifu-music-circle", name: "岐阜音楽サークル連絡会（仮）", tier: "協力" },
  { id: "town-edit", name: "まちの編集室（仮）", tier: "協力" },
];
