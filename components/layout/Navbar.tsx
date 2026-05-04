"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useAura } from "@/app/(context)/AuraContext";
import { NAV_LINKS } from "@/constants";

export default function Navbar() {
  const { brandData } = useAura();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`global-container fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-aura-navy/95 backdrop-blur-xl border-b border-aura-cyan/10 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 bg-gradient-to-br from-aura-cyan to-aura-green rounded-sm opacity-80 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white font-display font-bold text-lg tracking-tight">
                A
              </span>
            </div>
          </div>
          <div>
            <span className="font-display text-xl font-semibold tracking-[0.15em] text-white">
              {brandData.name}
            </span>
            <div className="text-[9px] font-body tracking-[0.25em] text-aura-cyan/70 uppercase -mt-0.5">
              Spirits
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-sm tracking-[0.1em] uppercase text-slate-300 hover:text-aura-cyan transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-aura-cyan to-aura-green group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
          <Link href="/spirits">
            <button className="btn-primary text-xs py-2.5 px-6">
              <span>Explore Spirits</span>
            </button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-400 overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-aura-navy/98 backdrop-blur-xl border-t border-aura-cyan/10 px-6 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-body text-sm tracking-[0.1em] uppercase text-slate-300 hover:text-aura-cyan transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/spirits" onClick={() => setMenuOpen(false)}>
            <button className="btn-primary w-full justify-center text-xs py-3">
              <span>Explore Spirits</span>
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
