export type Portrait = {
  id: string;
  name: string;
  role: string;
  summary: string;
  image: string | null;
  placeholder: boolean;
};

export type ScheduleItem = {
  id: string;
  timeLabel: string;
  title: string;
  detail: string;
  placeholder: boolean;
};

export type TicketTier = {
  id: string;
  name: string;
  priceLabel: string;
  note: string;
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  body: readonly string[];
  placeholder: boolean;
};

export type ConceptPoint = {
  title: string;
  body: string;
};
