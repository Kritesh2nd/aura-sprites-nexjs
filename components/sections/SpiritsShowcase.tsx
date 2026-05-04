"use client";
import { useEffect, useRef, useState } from "react";
import SpiritCard from "@/components/spirits/SpiritCard";
import SectionHeader from "@/components/ui/SectionHeader";
import Link from "next/link";
import { useAura } from "@/app/(context)/AuraContext";

export default function SpiritsShowcase() {
  const { sprites } = useAura();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="py-32 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #020b18 0%, #0a1628 50%, #020b18 100%)",
      }}
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aura-cyan/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aura-green/30 to-transparent" />

      {/* Large decorative text */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-bold text-center pointer-events-none select-none"
        style={{
          fontSize: "clamp(8rem, 20vw, 16rem)",
          color: "rgba(14, 165, 233, 0.02)",
          letterSpacing: "0.1em",
          whiteSpace: "nowrap",
        }}
      >
        SPIRITS
      </div>

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <SectionHeader
          label="Our Collection"
          title='The <span class="gradient-text">AURA</span> Trinity'
          subtitle="Three spirits. Three continents. Three extraordinary expressions of the distiller's art. Each crafted to perfection, each with a story worth telling."
        />

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {sprites.map((spirit, index) => (
            <div
              key={spirit.id}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(60px)",
                transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.2}s`,
              }}
            >
              <SpiritCard spirit={spirit} index={index} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <Link href="/spirits">
            <button className="btn-outline">View Full Collection</button>
          </Link>
        </div>
      </div>
    </section>
  );
}
