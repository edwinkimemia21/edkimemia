export type ArticleStatus = "draft" | "published" | "archived";

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  status: ArticleStatus;
  publishedAt: string | null;
  updatedAt: string;
  readMinutes: number;
  featured?: boolean;
  coverImage?: string;
  videoUrl?: string;
  /** Creator/channel credited for the embedded educational video (e.g. "Osmosis from Elsevier"). */
  videoCredit?: string;
  seoTitle?: string;
  seoDescription?: string;
  references?: string[];
  disclaimer?: boolean;
  body: string; // markdown-lite (paragraphs, ## headings, - bullets)
}

export interface Publication {
  id: string;
  title: string;
  venue: string;
  year: string;
  authors: string;
  link?: string;
  type: "journal" | "conference" | "preprint" | "book-chapter" | "other";
  verified: boolean;
}

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  coverImage?: string;
  /** Softcopy PDF file URL (e.g. /uploads/xxx.pdf). Set from Admin → Books. Served only after verified M-Pesa payment. */
  pdfUrl?: string;
  /** All books listed here are authored by ED Kimemia. Nothing is shown as published until confirmed. */
  status: "forthcoming" | "published";
  year: string;
  link?: string;
  isbn?: string;
  /** Pricing in Kenyan Shillings. Softcopy delivered digitally; hardcopy + delivery fee. */
  softPrice?: number;
  hardPrice?: number;
  deliveryFee?: number;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
}

export interface Biography {
  fullName: string;
  tagline: string;
  intro: string;
  bioLong: string[];
  interests: { title: string; description: string }[];
  training: { period: string; title: string; institution: string; detail: string }[];
  experience: { period: string; role: string; organisation: string; detail: string }[];
  researchInterests: string[];
  socials: { label: string; href: string }[];
}

export interface SiteMeta {
  siteName: string;
  tagline: string;
  description: string;
  url: string;
}

export interface DbShape {
  articles: Article[];
  publications: Publication[];
  books: Book[];
  categories: Category[];
  biography: Biography;
  siteMeta: SiteMeta;
}
