import Image from "next/image";

const services = [
  {
    id: "01", title: "Expedition & Travel",
    description: "Seamless global travel arrangements, private aviation, and access to the world's most exclusive estates.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&q=80",
    alt: "Alpine road — expedition and travel",
  },
  {
    id: "02", title: "Lifestyle Curation & Access",
    description: "Privileged access to exclusive events, private clubs, and cultural experiences.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    alt: "Elegant interior — lifestyle curation",
  },
  {
    id: "03", title: "Wellness & Restoration",
    description: "Curated retreats and private wellness programs to restore clarity and vitality.",
    image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=600&q=80",
    alt: "Serene interior — wellness and restoration",
  },
];

export default function CapabilitiesSection() {
  return (
    <section id="services" className="bg-[#F3F4F2] py-24 lg:py-40">
      <div className="max-w-[1280px] mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div>
            <p className="text-xs font-bold tracking-[0.1em] uppercase text-[#747876] mb-4">Our Expertise</p>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.75rem)] font-semibold text-[#1A1C1B]">
              A spectrum of bespoke capabilities.
            </h2>
          </div>
          <div className="flex items-end">
            <p className="text-base text-[#444846] leading-relaxed max-w-sm">
              Tailored solutions for every facet of your modern existence, delivered with discretion and impeccable taste.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 relative overflow-hidden group cursor-pointer rounded-sm" style={{ minHeight: "460px" }}>
            <Image src={services[0].image} alt={services[0].alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:1024px) 100vw, 66vw" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C1B]/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <p className="text-xs font-bold tracking-[0.1em] uppercase text-[#C4C7C4] mb-2">{services[0].id}</p>
              <h3 className="font-serif text-2xl font-semibold text-white mb-2">{services[0].title}</h3>
              <p className="text-sm text-[#C4C7C4] max-w-xs leading-relaxed">{services[0].description}</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            {services.slice(1).map((s) => (
              <div key={s.id} className="relative overflow-hidden group cursor-pointer flex-1 rounded-sm" style={{ minHeight: "220px" }}>
                <Image src={s.image} alt={s.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:1024px) 100vw, 33vw" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C1B]/65 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-serif text-lg font-semibold text-white">{s.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
