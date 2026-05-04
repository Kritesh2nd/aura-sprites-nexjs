"use client";

import Link from "next/link";
import {
  Share2 as Instagram,
  Share as Facebook,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { NAV_LINKS } from "@/constants";
import { useAura } from "@/app/(context)/AuraContext";

export default function Footer() {
  const { brandData, sprites } = useAura();

  return (
    <footer
      className="global-container bg-aura-deep border-t border-aura-cyan/10 pt-20 pb-8"
      id="contact"
    >
      {/* Decorative line */}
      <div className="h-px bg-gradient-to-r from-transparent via-aura-cyan/40 to-transparent mb-16" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-aura-cyan to-aura-green rounded-sm flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">
                  A
                </span>
              </div>
              <div>
                <div className="font-display text-xl font-semibold tracking-[0.15em] text-white">
                  {brandData.name}
                </div>
                <div className="text-[9px] font-body tracking-[0.25em] text-aura-cyan/70 uppercase">
                  Spirits
                </div>
              </div>
            </div>
            <p className="font-body text-sm text-slate-400 leading-relaxed mb-6">
              {brandData.description.slice(0, 140)}...
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-sm border border-aura-cyan/20 flex items-center justify-center text-slate-400 hover:text-aura-cyan hover:border-aura-cyan/50 transition-all"
              >
                <Instagram size={15} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-sm border border-aura-cyan/20 flex items-center justify-center text-slate-400 hover:text-aura-cyan hover:border-aura-cyan/50 transition-all"
              >
                <Facebook size={15} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-sm border border-aura-cyan/20 flex items-center justify-center text-slate-400 hover:text-aura-cyan hover:border-aura-cyan/50 transition-all"
              >
                <Mail size={15} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-body text-xs tracking-[0.25em] uppercase text-aura-cyan mb-5">
              Navigate
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Spirits */}
          <div>
            <h4 className="font-body text-xs tracking-[0.25em] uppercase text-aura-cyan mb-5">
              Our Spirits
            </h4>
            <ul className="space-y-3">
              {sprites.map((spirit) => (
                <li key={spirit.id}>
                  <Link
                    href={`/spirits/${spirit.slug}`}
                    className="font-body text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <span>{spirit.visualEmoji}</span>
                    <span>{spirit.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs tracking-[0.25em] uppercase text-aura-cyan mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail
                  size={14}
                  className="text-aura-cyan mt-0.5 flex-shrink-0"
                />
                <span className="font-body text-sm text-slate-400">
                  {brandData.email}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  size={14}
                  className="text-aura-cyan mt-0.5 flex-shrink-0"
                />
                <span className="font-body text-sm text-slate-400">
                  {brandData.phone}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  size={14}
                  className="text-aura-cyan mt-0.5 flex-shrink-0"
                />
                <span className="font-body text-sm text-slate-400">
                  {brandData.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-slate-600 tracking-wider">
            © {new Date().getFullYear()} {brandData.name} Spirits. All rights
            reserved. Est. {brandData.founded}.
          </p>
          <p className="font-body text-xs text-slate-600 tracking-wider italic">
            Please drink responsibly. 18+ only.
          </p>
        </div>
      </div>
    </footer>
  );
}
