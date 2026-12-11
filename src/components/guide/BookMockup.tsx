import Image from "next/image";

export default function BookMockup({ compact = false }: { compact?: boolean }) {
  const src = compact ? "/guide/cover.jpeg" : "/guide/display.jpeg";
  return (
    <div
      className={`relative mx-auto w-full ${compact ? "max-w-[320px]" : "max-w-[440px]"}`}
      role="img"
      aria-label="Kidney Health Education Guide by Edwin Kimemia — book cover showing kidneys illustration"
    >
      {/* soft shadow */}
      <div aria-hidden className="absolute -bottom-8 left-1/2 h-10 w-[78%] -translate-x-1/2 rounded-full bg-navy/30 blur-2xl" />
      {/* floating pages behind */}
      <div
        aria-hidden
        className="absolute -right-3 top-8 h-[92%] w-[88%] rotate-[6deg] rounded-r-2xl rounded-l-md border border-navy/10 bg-white shadow-card"
      />
      <div
        aria-hidden
        className="absolute -right-6 top-12 h-[88%] w-[88%] rotate-[10deg] rounded-r-2xl rounded-l-md border border-navy/10 bg-mist shadow-card"
      />
      {/* real cover */}
      <div className="relative overflow-hidden rounded-2xl shadow-soft ring-1 ring-navy/20">
        <Image
          src={src}
          alt="Kidney Health Education Guide by Edwin Kimemia — Understand Your Kidneys. Prevent Kidney Disease. Protect Your Future."
          width={1024}
          height={1536}
          priority={!compact}
          className="h-auto w-full object-cover"
        />
      </div>

      {/* floating preview cards */}
      {!compact && (
        <>
          <div className="animate-float absolute -right-4 top-8 hidden w-40 rounded-2xl border border-navy/10 bg-white/95 p-3 shadow-card backdrop-blur sm:block">
            <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-teal">Inside</p>
            <p className="mt-1 text-[12px] font-bold leading-snug text-navy">CKD staging reference chart</p>
            <div className="mt-2 grid grid-cols-3 gap-1">
              <span className="h-4 rounded bg-emerald-200" />
              <span className="h-4 rounded bg-amber-200" />
              <span className="h-4 rounded bg-red-300" />
            </div>
          </div>
          <div className="animate-float-delayed absolute -left-4 bottom-16 hidden w-44 rounded-2xl border border-navy/10 bg-white/95 p-3 shadow-card backdrop-blur sm:block">
            <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-gold-600">Bonus</p>
            <p className="mt-1 text-[12px] font-bold leading-snug text-navy">BP tracking template + screening checklist</p>
          </div>
          <div className="absolute -right-3 bottom-8 hidden rounded-full bg-navy px-4 py-2 text-[11px] font-bold text-white shadow-card sm:block">
            Digital PDF · KES 1,499
          </div>
        </>
      )}
    </div>
  );
}
