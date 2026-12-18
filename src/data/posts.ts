import { BLOG_PREVIEW, EVENT_INFO, GREETING_PARAGRAPHS } from "./event";
import type { Post } from "./types";

const bodies: Record<string, readonly string[]> = {
  "booths-under-one-roof": [
    `マルシェや飲食も、演奏と同じ${EVENT_INFO.venue}の中です。聴きに来た人が、その足で楽しめます。`,
    "別会場にはしません。ブースは祭りの外側ではなく、一日の真ん中に置きます。",
  ],
  "why-we-gather": [GREETING_PARAGRAPHS[1]],
  "opening-note": [
    `${EVENT_INFO.date}、${EVENT_INFO.venue}で開く${EVENT_INFO.title}に向けて、特設サイトを開きました。`,
    "音楽ライブは、1枚のチケットで全出演者を鑑賞できます。同じ会場で、マルシェや飲食も楽しめます。",
  ],
};

export const posts: Post[] = BLOG_PREVIEW.map((post) => ({
  slug: post.slug,
  title: post.title,
  date: post.date,
  category: post.category,
  excerpt: post.excerpt,
  body: bodies[post.slug] ?? [post.excerpt],
  placeholder: true,
}));

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
