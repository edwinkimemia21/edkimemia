import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/types";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="card-hover group flex flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-card"
    >
      {article.coverImage ? (
        <span className="relative block aspect-[16/9] w-full overflow-hidden bg-mist">
          <Image
            src={article.coverImage}
            alt={article.title}
            width={800}
            height={450}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </span>
      ) : null}
      <span className="flex flex-1 flex-col p-7">
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-mist border border-navy/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy/70">
          {article.category.replace(/-/g, " ")}
        </span>
        <span className="text-xs text-navy/50">{article.readMinutes} min read</span>
      </div>
      <h3 className="mt-4 font-heading text-xl font-bold leading-snug tracking-tight text-navy group-hover:text-teal-600">
        {article.title}
      </h3>
      <p className="mt-3 flex-1 text-[15px] leading-7 text-navy/70">{article.excerpt}</p>
      <span className="mt-5 text-sm font-bold text-teal">Read article →</span>
      </span>
    </Link>
  );
}

export function TopicIcon({ name }: { name: string }) {
  const cls = "h-6 w-6";
  switch (name) {
    case "kidney":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 3c-4 0-6.5 2.6-6.5 6 0 2.4 1.2 3.9 2.4 5.2 1.2 1.4 2.4 2.8 2.4 5.3 0 .8.7 1.5 1.7 1.5 3.4 0 6.5-3.6 6.5-9C18.5 6.6 15.8 3 12 3Z" />
          <path d="M12 7.5c-1.8 0-2.8 1.2-2.8 2.7 0 1.1.6 1.8 1.2 2.5.6.7 1.2 1.4 1.2 2.6" />
        </svg>
      );
    case "aki":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z" />
        </svg>
      );
    case "lab":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M9 3h6M10 3v5.5L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 8.5V3" />
          <path d="M7.5 14h9" />
        </svg>
      );
    case "heart":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 20s-7-4.3-9.3-9A5.2 5.2 0 0 1 12 6.5 5.2 5.2 0 0 1 21.3 11C19 15.7 12 20 12 20Z" />
          <path d="M4 12h4l2-3 3 6 2-3h5" />
        </svg>
      );
    case "diabetes":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 3s5.5 6.2 5.5 10.5a5.5 5.5 0 0 1-11 0C6.5 9.2 12 3 12 3Z" />
          <path d="M9.5 13.5a2.5 2.5 0 0 0 2.5 2.5" />
        </svg>
      );
    case "dialysis":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M7 20h10M12 16v4M7 9h4M7 12.5h7" />
          <circle cx="17" cy="10.5" r="1" fill="currentColor" />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Z" />
          <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20" />
        </svg>
      );
    case "pearl":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4l2.5 2.5" />
        </svg>
      );
    case "case":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 11v5M12 8v.1" />
        </svg>
      );
  }
}

export function TopicCard({
  title,
  description,
  href,
  icon,
}: {
  title: string;
  description: string;
  href: string;
  icon: string;
}) {
  return (
    <Link href={href} className="card-hover rounded-3xl border border-navy/10 bg-white p-7 shadow-card block">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold-200 ring-1 ring-gold/50"><TopicIcon name={icon} /></span>
      <h3 className="mt-4 font-heading text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-navy/70">{description}</p>
    </Link>
  );
}
