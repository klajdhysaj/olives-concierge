import Link from "next/link";

export default function CTASection() {
  return (
    <section id="membership" className="relative bg-[#1A1C1B] py-32 lg:py-48 overflow-hidden">
      <div
        className="absolute right-8 lg:right-16 top-1/2 -translate-y-1/2 font-serif font-bold select-none pointer-events-none"
        style={{ fontSize: "clamp(12rem,25vw,22rem)", lineHeight: 1, color: "transparent", WebkitTextStroke: "1px rgba(196,199,196,0.12)" }}
        aria-hidden="true"
      >
        O
      </div>
      <div className="relative z-10 max-w-[640px] mx-auto px-8 text-center">
        <h2 className="font-serif font-bold text-white mb-6" style={{ fontSize: "clamp(2.5rem,6vw,5rem)", lineHeight: 1.05 }}>
          Begin your curated journey.
        </h2>
        <p className="text-base text-[#C4C7C4] mb-10 leading-relaxed max-w-md mx-auto">
          Membership is limited to ensure the highest standards of personalized attention. Inquire today to schedule a private consultation.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="#contact" className="inline-flex items-center px-7 py-3 border border-[#F4F1ED] text-[#F4F1ED] text-sm font-semibold tracking-widest hover:bg-[#F4F1ED] hover:text-[#1A1C1B] transition-colors duration-300 rounded-sm">
            APPLY FOR MEMBERSHIP
          </Link>
          <Link href="#services" className="inline-flex items-center px-7 py-3 bg-[#F4F1ED] text-[#1A1C1B] text-sm font-semibold tracking-widest hover:bg-white transition-colors duration-300 rounded-sm">
            VIEW PROSPECTUS
          </Link>
        </div>
      </div>
    </section>
  );
}
