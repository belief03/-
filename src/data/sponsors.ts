export type Sponsor = {
  id: string;
  name: string;
  href: string;
  image: string | null;
};

/** ロゴが揃ってから要素を足す。空のあいだは募集ページを案内する。 */
export const sponsors: Sponsor[] = [];
