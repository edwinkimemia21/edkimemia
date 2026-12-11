import Image from "next/image";
import Link from "next/link";

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const SOCIALS = [
  { label: "X (Twitter)", href: "https://x.com/edkimemia", Icon: XIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/edkimemia", Icon: LinkedInIcon },
  { label: "YouTube", href: "https://www.youtube.com/@edkimemia", Icon: YouTubeIcon },
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-gold bg-navy-900 text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="ED Kimemia gold EK logo" width={1536} height={1024} className="h-11 w-auto rounded-md" />
            <p className="font-heading text-xl font-bold tracking-wide">ED KIMEMIA</p>
          </div>
          <p className="mt-3 font-heading text-sm font-semibold text-gold-200">
            Advancing Kidney Health Through Knowledge and Evidence.
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/65">
            Evidence-based nephrology education, authored books and one-to-one consultations — from Nairobi, Kenya to
            learners everywhere.
          </p>
          <div className="mt-5 flex gap-2">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 hover:border-gold hover:text-gold-200 transition-colors"
              >
                <Icon />
              </a>
            ))}
            <a
              href="https://wa.me/254729396174"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp 0729 396 174"
              className="flex h-10 items-center gap-2 rounded-full bg-[#25D366] px-4 text-xs font-bold text-white hover:brightness-110"
            >
              0729 396 174
            </a>
          </div>
        </div>

        <nav aria-label="Learn">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-200">Learn</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ["/guide", "Kidney Health Guide"],
              ["/kidney-health", "Kidney Health"],
              ["/nutrition", "Nutrition"],
              ["/medicines", "Medicines & Habits"],
              ["/complications", "Complications"],
              ["/medical-education", "Medical Education"],
              ["/chronic-diseases", "Chronic Diseases"],
              ["/blog", "Blog"],
              ["/about", "About ED Kimemia"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-white/70 hover:text-gold-200">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Professional">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-200">Professional</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ["/about", "About"],
              ["/books", "Books"],
              ["/consult", "Book a Consult"],
              ["/links", "All Links"],
              ["/contact", "Contact & Speaking"],
              ["/privacy-policy", "Privacy Policy"],
              ["/terms", "Terms of Use"],
              ["/disclaimer", "Medical Disclaimer"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-white/70 hover:text-gold-200">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-200">Authored books</p>
          <p className="mt-4 text-sm leading-6 text-white/65">
            Softcopy <strong className="text-white">KSh 499</strong> · Hardcopy{" "}
            <strong className="text-white">KSh 999 + delivery</strong>. Pay securely with M-Pesa.
          </p>
          <div className="mt-4 grid gap-2">
            <Link href="/books" className="rounded-full bg-gold px-5 py-2.5 text-center text-sm font-bold text-navy hover:bg-gold-200">
              Shop the bookshelf
            </Link>
            <Link href="/consult" className="rounded-full border border-white/20 px-5 py-2.5 text-center text-sm font-bold text-white hover:bg-white hover:text-navy">
              Book a Consult
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-white/55 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} ED Kimemia · edkimemia.co.ke · Nairobi, Kenya</p>
          <p>Educational content only — not medical advice · No patient data published</p>
          <a href="#top" className="font-bold text-gold-200 hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
