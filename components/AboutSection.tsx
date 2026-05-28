import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#F9F9F8] py-24 lg:py-40">
      <div className="max-w-[1280px] mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80"
              alt="Minimal editorial still life — olive branch, notebook, pen"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#1A1C1B] mb-6">
              The Art of Living Well
            </h2>
            <p className="text-base text-[#444846] leading-relaxed mb-4">
              At Olive&apos;s Concierge, we believe that luxury is not about excess,
              but about the precision of care and the preservation of time. Our
              mission is to provide an invisible layer of support that enhances
              every aspect of your life.
            </p>
            <blockquote className="font-serif italic text-lg text-[#1A1C1B] border-l-2 border-[#8C835E] pl-5 my-8">
              &ldquo;We do not simply manage requests; we curate legacies.&rdquo;
            </blockquote>
            <div className="grid grid-cols-2 gap-8 pt-4 border-t border-[#C4C7C4]">
              <div>
                <p className="font-serif text-3xl font-semibold text-[#1A1C1B]">98%</p>
                <p className="text-xs font-bold tracking-[0.1em] uppercase text-[#747876] mt-1">Client Retention</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-[#1A1C1B]">24/7</p>
                <p className="text-xs font-bold tracking-[0.1em] uppercase text-[#747876] mt-1">Global Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
