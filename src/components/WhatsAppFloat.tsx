"use client";

import { usePathname } from "next/navigation";

const WHATSAPP = "254729396174";

function messageFor(pathname: string): { text: string; label: string } {
  if (pathname.startsWith("/guide")) {
    return {
      text: "Hello Edwin Kimemia, I'd like to order the Kidney Health Education Guide (KSh 1499, digital PDF).",
      label: "Order the Kidney Guide on WhatsApp",
    };
  }
  if (pathname.startsWith("/checkout")) {
    return {
      text: "Hello Edwin Kimemia, I just paid on edkimemia.co.ke and need help with my order/download.",
      label: "Get help with your payment on WhatsApp",
    };
  }
  if (pathname.startsWith("/books")) {
    return {
      text: "Hello Edwin Kimemia, I'd like to order a book. The title is ___, my preferred format is: softcopy / hardcopy. My name is ___.",
      label: "Order a book on WhatsApp",
    };
  }
  if (pathname.startsWith("/consult")) {
    return {
      text: "Hello ED Kimemia, I'd like to book a consultation. My name is ___, I'd like to discuss ___, and I'm available ___.",
      label: "Book a consult on WhatsApp",
    };
  }
  if (pathname.startsWith("/contact")) {
    return {
      text: "Hello ED Kimemia, I'd like to make an enquiry.",
      label: "Chat on WhatsApp: 0729 396 174",
    };
  }
  if (pathname.startsWith("/blog")) {
    return {
      text: "Hello ED Kimemia, I read an article on edkimemia.co.ke and have a follow-up question.",
      label: "Ask about this article on WhatsApp",
    };
  }
  if (pathname.startsWith("/kidney-health") || pathname.startsWith("/chronic-diseases") || pathname.startsWith("/medical-education") || pathname.startsWith("/nutrition") || pathname.startsWith("/medicines") || pathname.startsWith("/complications")) {
    return {
      text: "Hello ED Kimemia, I have a question about kidney health education on your site.",
      label: "Ask a kidney health question on WhatsApp",
    };
  }
  if (pathname.startsWith("/about")) {
    return {
      text: "Hello ED Kimemia, I'd like to connect regarding your work.",
      label: "Connect on WhatsApp",
    };
  }
  return {
    text: "Hello ED Kimemia, I'd like to make an enquiry.",
    label: "Chat on WhatsApp: 0729 396 174",
  };
}

export default function WhatsAppFloat() {
  const pathname = usePathname() || "/";

  // Never show inside admin or API areas
  if (pathname.startsWith("/admin") || pathname.startsWith("/api")) return null;

  const { text, label } = messageFor(pathname);
  // Lift above the /guide sticky buy bar so the two never overlap.
  const lifted = pathname.startsWith("/guide");

  return (
    <a
      href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={`group fixed right-5 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft transition-all hover:scale-105 ${
        lifted ? "bottom-24" : "bottom-5"
      }`}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" aria-hidden />
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden>
        <path d="M16 3C9.4 3 4 8.4 4 15c0 2.4.7 4.6 1.9 6.5L4 29l7.7-1.8c1.8 1 3.9 1.5 6 1.5h.3c6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.8c-1.7 0-3.4-.5-4.8-1.3l-.3-.2-4.6 1.1 1.1-4.5-.2-.4c-1-1.5-1.5-3.2-1.5-5C5.7 9.4 10.1 5 16 5s10.3 4.4 10.3 10c0 5.5-4.5 9.8-10.3 9.8zm5.6-7.3c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.6.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.2-.9.5-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.4c.2.2 2.2 3.4 5.4 4.8 1.9.8 2.7.9 3.6.8.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4z" />
      </svg>
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-navy-900 px-4 py-2 text-xs font-bold text-white group-hover:block">
        {label}
      </span>
    </a>
  );
}
