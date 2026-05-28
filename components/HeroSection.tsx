import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=85"
          alt="Mediterranean coastline at golden hour"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C1B]/80 via-[#1A1C1B]/20 to-transparent" />
      </div>
      <div className="relative z-10 max-w-[1280px] mx-auto px-8 lg:px-16 pb-20 pt-32">
        <p className="text-xs font-bold tracking-[0.1em] uppercase text-[#C4C7C4] mb-6">
          Bespoke Lifestyle Management
        </p>
        <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] font-semibold text-white leading-[1.1] max-w-3xl mb-6">
          Crafting moments of{" "}
          <em className="italic font-normal">unrivaled distinction.</em>
        </h1>
        <p className="text-base text-[#C4C7C4] max-w-md mb-10 leading-relaxed">
          A private membership service dedicated to the world&apos;s most discerning
          individuals. From global travel to intimate wellness retreats, we handle
          the details, so you can live the experience.
        </p>
        <div className="flex flex-wrap gap-4 items-center">
          <Link
            href="#membership"
            className="inline-flex items-center px-6 py-3 bg-[#F4F1ED] text-[#1A1C1B] text-sm font-semibold tracking-widest hover:bg-white transition-colors duration-200 rounded-sm"
          >
            DISCOVER MEMBERSHIP
          </Link>
          <Link
            href="#about"
            className="text-sm text-[#C4C7C4] hover:text-white underline underline-offset-4 decoration-[#8C835E] transition-colors duration-200"
          >
            Our Philosophy
          </Link>
        </div>
      </div>
    </section>
  );
}
