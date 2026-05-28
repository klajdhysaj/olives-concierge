import Link from "next/link";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Membership", href: "#membership" },
  { label: "Locations", href: "#locations" },
  { label: "Journal", href: "#journal" },
];
const companyLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Careers", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#F9F9F8] border-t border-[#C4C7C4] py-16 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div>
            <p className="font-serif text-lg font-semibold text-[#1A1C1B] mb-3">Olive&apos;s Concierge</p>
            <p className="text-sm text-[#444846] leading-relaxed max-w-xs">Excellence in lifestyle management for the modern global citizen.</p>
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.1em] uppercase text-[#747876] mb-4">Navigation</p>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.label}><Link href={l.href} className="text-sm text-[#444846] hover:text-[#1A1C1B] transition-colors duration-200">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.1em] uppercase text-[#747876] mb-4">Company</p>
            <ul className="space-y-2">
              {companyLinks.map((l) => (
                <li key={l.label}><Link href={l.href} className="text-sm text-[#444846] hover:text-[#1A1C1B] transition-colors duration-200">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.1em] uppercase text-[#747876] mb-4">Connect</p>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="w-8 h-8 flex items-center justify-center border border-[#C4C7C4] text-[#444846] hover:border-[#1A1C1B] hover:text-[#1A1C1B] transition-colors duration-200 rounded-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href="#" aria-label="X" className="w-8 h-8 flex items-center justify-center border border-[#C4C7C4] text-[#444846] hover:border-[#1A1C1B] hover:text-[#1A1C1B] transition-colors duration-200 rounded-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="pt-6 border-t border-[#C4C7C4]">
          <p className="text-xs text-[#747876]">© 2025 Olive&apos;s Concierge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
