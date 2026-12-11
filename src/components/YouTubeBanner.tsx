"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const YT_URL = "https://www.youtube.com/@edkimemia?sub_confirmation=1";

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
    </svg>
  );
}

export default function YouTubeBanner() {
  const pathname = usePathname() || "/";
  const [collapsed, setCollapsed] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("yt-banner-dismissed") === "1") setDismissed(true);
    } catch {
      // ignore
    }
    const onScroll = () => setCollapsed(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith("/admin") || pathname.startsWith("/api")) return null;
  // The /guide sales page has its own dedicated nav — no YouTube chrome there.
  if (pathname.startsWith("/guide")) return null;
  if (dismissed) return null;

  const dismiss = () => {
    try {
      sessionStorage.setItem("yt-banner-dismissed", "1");
    } catch {
      // ignore
    }
    setDismissed(true);
  };

  return (
    <>
      <div
        className={`overflow-hidden bg-gradient-to-r from-[#c00] via-[#e62117] to-[#c00] text-white transition-all duration-300 ${
          collapsed ? "max-h-0 opacity-0" : "max-h-20 opacity-100"
        }`}
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-center gap-2 px-4 py-2.5 text-center sm:gap-3 sm:px-8">
          <YouTubeIcon className="h-5 w-5 shrink-0" />
          <p className="truncate text-[13px] font-semibold sm:text-sm">
            <span className="hidden sm:inline">Watch kidney-health explainers — </span>Subscribe to ED Kimemia on YouTube
          </p>
          <a
            href={YT_URL}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#c00] transition-transform hover:scale-105"
          >
            Subscribe
          </a>
          <button onClick={dismiss} aria-label="Dismiss" className="shrink-0 rounded-full px-2 text-lg font-bold leading-none text-white/70 hover:text-white">
            ×
          </button>
        </div>
      </div>
      <a
        href={YT_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Subscribe to ED Kimemia on YouTube"
        className={`fixed right-4 top-[76px] z-40 flex items-center gap-2 rounded-full bg-[#c00] py-2 pl-3 pr-4 text-xs font-bold text-white shadow-soft transition-all duration-300 hover:brightness-110 ${
          collapsed ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <YouTubeIcon className="h-4 w-4" />
        Subscribe
      </a>
    </>
  );
}
