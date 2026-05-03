"use client";
import { useEffect, useRef, useState } from "react";
import { Shield, Award, Leaf, Star } from "lucide-react";
import { TRUST_SIGNALS, CERTIFICATIONS } from "@/constants";
import SectionHeader from "@/components/ui/SectionHeader";

const icons = [Award, Star, Shield, Leaf];

export default function TrustSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-32 relative bg-aura-navy overflow-hidden" ref={ref}>
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(14, 165, 233, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14, 165, 233, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          label="Quality Assurance"
          title='Trust &amp; <span class="gradient-text">Excellence</span>'
          subtitle="Every bottle carries the weight of decades of expertise, rigorous quality control, and an unwavering commitment to the finest ingredients."
        />

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {TRUST_SIGNALS.map((signal, i) => {
            const Icon = icons[i];
            return (
              <div
                key={signal.label}
                className="glass-card glass-card-hover rounded-sm p-8 text-center"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(40px)",
                  transition: `all 0.7s ease ${i * 0.1}s`,
                }}
              >
                <div className="w-12 h-12 rounded-sm bg-gradient-to-br from-aura-cyan/20 to-aura-green/20 flex items-center justify-center mx-auto mb-4 border border-aura-cyan/20">
                  <Icon size={20} className="text-aura-cyan" />
                </div>
                <div className="font-display text-4xl font-bold gradient-text mb-2">
                  {signal.value}
                </div>
                <div className="font-body text-sm tracking-wider text-slate-400 uppercase">
                  {signal.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Certifications */}
        <div
          className="glass-card rounded-sm p-10"
          style={{
            opacity: visible ? 1 : 0,
            transition: "all 0.8s ease 0.4s",
          }}
        >
          <h3 className="font-body text-xs tracking-[0.3em] uppercase text-aura-cyan text-center mb-8">
            Certifications & Memberships
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {CERTIFICATIONS.map((cert, i) => (
              <div
                key={cert}
                className="flex items-center gap-2 px-4 py-2 border border-aura-green/20 rounded-sm"
              >
                <Shield size={12} className="text-aura-green" />
                <span className="font-body text-sm text-slate-400">{cert}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Experience — Pour effect */}
        <div className="mt-20 grid lg:grid-cols-2 gap-12 items-center">
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-40px)",
              transition: "all 0.9s ease 0.3s",
            }}
          >
            <div className="section-label mb-4">Visual Experience</div>
            <h3 className="font-display text-4xl font-bold text-white mb-6">
              Watch the <span className="gradient-text">Magic</span> Pour
            </h3>
            <p className="font-body text-slate-400 leading-relaxed mb-6">
              There is something deeply satisfying about the sound of a premium
              spirit being poured — the way it catches the light, the gentle
              cascade, the promise of what&apos;s to come. At AURA, we obsess
              over every detail from the distillery to the glass.
            </p>
            <ul className="space-y-3">
              {[
                "Hand-selected casks inspected individually",
                "Color, clarity & aroma tested before bottling",
                "Each batch numbered & signed by Master Distiller",
                "Temperature-controlled shipping worldwide",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-aura-cyan mt-2 flex-shrink-0" />
                  <span className="font-body text-sm text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual pour representation */}
          <div
            className="relative h-80 rounded-sm overflow-hidden glass-card flex items-center justify-center"
            style={{
              opacity: visible ? 1 : 0,
              transition: "all 0.9s ease 0.5s",
            }}
          >
            {/* Animated pour visualization */}
            <div className="absolute inset-0 flex items-start justify-center pt-4">
              {/* Bottle silhouette */}
              <div className="relative">
                <div
                  className="w-20 h-28 rounded-t-full rounded-b-sm"
                  style={{
                    background: "linear-gradient(135deg, #1a4a7a, #0d2240)",
                    border: "1px solid rgba(14,165,233,0.3)",
                  }}
                />
                {/* Pour stream */}
                <div
                  className="absolute -bottom-full left-1/2 -translate-x-1/2 w-2"
                  style={{
                    height: "120px",
                    background: "linear-gradient(to bottom, rgba(14,165,233,0.8), rgba(14,165,233,0.2))",
                    borderRadius: "0 0 50% 50%",
                    animation: "float 2s ease-in-out infinite",
                  }}
                />
              </div>
            </div>

            {/* Liquid pool at bottom */}
            <div
              className="absolute bottom-8 left-1/2 -translate-x-1/2 w-32 h-16 rounded-full"
              style={{
                background: "radial-gradient(ellipse, rgba(14,165,233,0.3) 0%, transparent 70%)",
                animation: "pulse-glow 2s ease-in-out infinite",
              }}
            />

            {/* Light refraction lines */}
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute bottom-16 left-1/2 w-px"
                style={{
                  height: "60px",
                  background: "linear-gradient(to bottom, rgba(14,165,233,0.3), transparent)",
                  transform: `rotate(${-30 + i * 8}deg)`,
                  transformOrigin: "top center",
                  opacity: 0.5,
                }}
              />
            ))}

            <div className="absolute bottom-4 left-0 right-0 text-center">
              <span className="font-body text-xs tracking-[0.2em] uppercase text-aura-cyan/60">
                Pure · Refined · Perfect
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
