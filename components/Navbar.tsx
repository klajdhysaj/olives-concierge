"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#F9F9F8]/95 backdrop-blur-md shadow-[0_1px_0_#C4C7C4]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-8 lg:px-16 flex items-center justify-between h-16">
        <Link href="/" className="font-serif text-lg font-semibold text-[#1A1C1B] tracking-tight">
          Olive&apos;s Concierge
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {["Services", "Membership", "Locations", "Journal"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-[#444846] hover:text-[#1A1C1B] tracking-wide transition-colors duration-200"
            >
              {item}
            </Link>
          ))}
        </nav>
        <Link
          href="#membership"
          className="hidden md:inline-flex items-center px-5 py-2 bg-[#1A1C1B] text-[#F4F1ED] text-sm font-semibold tracking-widest hover:bg-[#2f3130] transition-colors duration-200 rounded-sm"
        >
          INQUIRE
        </Link>
        <button className="md:hidden p-2 text-[#1A1C1B]" aria-label="Open menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
    </header>
  );
}
