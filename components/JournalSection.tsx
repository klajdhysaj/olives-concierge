import Link from "next/link";
import Image from "next/image";

const articles = [
  {
    category: "Travel & Culture", date: "April 2025",
    title: "The Undiscovered Shores of the Adriatic",
    excerpt: "Seeking the final vestiges of authentic luxury in Europe's most storied coastline.",
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=700&q=80",
    alt: "Adriatic coastline",
  },
  {
    category: "Lifestyle", date: "March 2025",
    title: "A Return to the Private Club",
    excerpt: "Why physical exclusivity is becoming the ultimate digital detox for the elite.",
    image: "https://images.unsplash.com/photo-1574096079513-d8259312b785?w=700&q=80",
    alt: "Warm fireplace — private club ambiance",
  },
  {
    category: "Wellness & Space", date: "March 2025",
    title: "The Architecture of Silence",
    excerpt: "Designing your environment to facilitate cognitive rest and creative flow.",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=700&q=80",
    alt: "Minimalist room with mountain view",
  },
];

export default function JournalSection() {
  return (
    <section id="journal" className="bg-[#F9F9F8] py-24 lg:py-40">
      <div className="max-w-[1280px] mx-auto px-8 lg:px-16">
        <div className="flex items-baseline justify-between mb-12">
          <h2 className="font-serif text-[clamp(1.5rem,2.5vw,2rem)] font-semibold text-[#1A1C1B]">The Journal</h2>
          <Link href="#journal" className="text-xs font-bold tracking-[0.1em] uppercase text-[#747876] hover:text-[#1A1C1B] underline underline-offset-4 decoration-[#8C835E] transition-colors duration-200">
            Explore All Stories
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article key={article.title} className="group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden mb-5 rounded-sm">
                <Image src={article.image} alt={article.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:768px) 100vw, 33vw" loading="lazy" />
              </div>
              <p className="text-xs font-bold tracking-[0.1em] uppercase text-[#8C835E] mb-2">{article.category} · {article.date}</p>
              <h3 className="font-serif text-xl font-semibold text-[#1A1C1B] mb-2 group-hover:text-[#8C835E] transition-colors duration-200">{article.title}</h3>
              <p className="text-sm text-[#444846] leading-relaxed">{article.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
