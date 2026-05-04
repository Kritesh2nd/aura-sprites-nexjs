"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import AnimatedBottle from "@/components/ui/AnimatedBottle";
import { useAura } from "@/app/(context)/AuraContext";

export default function HeroSection() {
  const { brandData } = useAura();
  const [loaded, setLoaded] = useState(false);
  const [activeBottle, setActiveBottle] = useState(0);
  const bottles = ["vodka", "whiski", "soju"] as const;

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
    const interval = setInterval(() => {
      setActiveBottle((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-aura-deep">
      {/* Background constellation effect */}
      <div className="absolute inset-0">
        {[...Array(80)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              background:
                i % 3 === 0 ? "#0ea5e9" : i % 3 === 1 ? "#059669" : "#d4af37",
              opacity: Math.random() * 0.5 + 0.1,
              animation: `pulse-glow ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: Math.random() * 3 + "s",
            }}
          />
        ))}
      </div>

      {/* Deep background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-aura-deep via-aura-navy to-aura-dark opacity-90" />

      {/* Bottom fade for wave effect */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{
          background: "linear-gradient(to top, #020b18, transparent)",
        }}
      />

      {/* Decorative circle rings */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-aura-cyan"
            style={{
              width: 200 + i * 120 + "px",
              height: 200 + i * 120 + "px",
              right: -100 + "px",
              top: "50%",
              transform: "translateY(-50%)",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left content */}
        <div>
          {/* Pre-title */}
          <div
            className="section-label mb-6"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateX(0)" : "translateX(-30px)",
              transition: "all 0.8s ease 0.2s",
            }}
          >
            Est. {brandData.founded} · Premium Spirits
          </div>

          {/* Main headline */}
          <h1
            className="font-display font-bold text-white leading-none mb-6"
            style={{
              fontSize: "clamp(3rem, 8vw, 6rem)",
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(50px)",
              transition: "all 0.9s cubic-bezier(0.4, 0, 0.2, 1) 0.4s",
            }}
          >
            Crafted
            <br />
            <span className="gradient-text">Beyond</span>
            <br />
            Ordinary
          </h1>

          {/* Divider line */}
          <div
            className="flex items-center gap-4 mb-8"
            style={{
              opacity: loaded ? 1 : 0,
              transition: "all 0.8s ease 0.7s",
            }}
          >
            <div className="h-px flex-1 bg-gradient-to-r from-aura-cyan to-transparent max-w-20" />
            <p className="font-display italic text-lg text-slate-300">
              &ldquo;{brandData.subTagline}&rdquo;
            </p>
          </div>

          <p
            className="font-body text-slate-400 leading-relaxed mb-10 max-w-lg"
            style={{
              fontSize: "1.05rem",
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s ease 0.8s",
            }}
          >
            Three iconic spirits. Three extraordinary stories. One
            uncompromising standard of quality. Welcome to AURA — where every
            sip is an experience worth remembering.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s ease 1s",
            }}
          >
            <Link href="/spirits">
              <button className="btn-primary">
                <span>Explore Our Spirits</span>
              </button>
            </Link>
            <Link href="/story">
              <button className="btn-outline">Our Story</button>
            </Link>
          </div>

          {/* Stats row */}
          <div
            className="grid grid-cols-3 gap-6 mt-14 pt-8 border-t border-white/5"
            style={{
              opacity: loaded ? 1 : 0,
              transition: "all 0.8s ease 1.2s",
            }}
          >
            {[
              { val: "35+", label: "Years Crafting" },
              { val: "47+", label: "Global Awards" },
              { val: "80+", label: "Countries" },
            ].map(({ val, label }) => (
              <div key={label}>
                <div className="font-display text-3xl font-bold gradient-text">
                  {val}
                </div>
                <div className="font-body text-xs tracking-wider text-slate-500 uppercase mt-1">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Bottle showcase */}
        <div
          className="relative flex items-center justify-center"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "scale(1)" : "scale(0.8)",
            transition: "all 1.2s cubic-bezier(0.4, 0, 0.2, 1) 0.5s",
          }}
        >
          {/* Outer glow ring */}
          <div
            className="absolute w-80 h-80 rounded-full animate-liquid"
            style={{
              background:
                "radial-gradient(ellipse, rgba(14,165,233,0.08) 0%, transparent 70%)",
              border: "1px solid rgba(14,165,233,0.08)",
            }}
          />

          {/* Rotating ring */}
          <div
            className="absolute w-72 h-72 rounded-full"
            style={{
              border: "1px dashed rgba(14,165,233,0.1)",
              animation: "spin 30s linear infinite",
            }}
          />

          {/* Main bottle */}
          <div className="relative z-10 flex gap-4 items-end">
            {/* Secondary bottles (smaller, faded) */}
            <div className="opacity-40 scale-75 origin-bottom transition-all duration-700 -mr-10">
              <AnimatedBottle type="whiski" size="lg" animated={false} />
            </div>

            {/* Hero bottle */}
            <div className="relative z-20">
              <AnimatedBottle type="vodka" size="xl" animated={true} />

              {/* Floating tags */}
              <div
                className="absolute -left-24 top-16 glass-card px-4 py-2.5 rounded-sm"
                style={{
                  animation: "float 5s ease-in-out infinite",
                  animationDelay: "0.5s",
                }}
              >
                <div className="font-body text-xs text-slate-400 mb-0.5">
                  Purity
                </div>
                <div className="font-display text-lg font-bold text-aura-cyan">
                  6x Distilled
                </div>
              </div>

              <div
                className="absolute -right-20 bottom-32 glass-card px-4 py-2.5 rounded-sm"
                style={{
                  animation: "float 7s ease-in-out infinite",
                  animationDelay: "1.5s",
                }}
              >
                <div className="font-body text-xs text-slate-400 mb-0.5">
                  Score
                </div>
                <div className="font-display text-lg font-bold text-aura-green">
                  97 / 100
                </div>
              </div>
            </div>

            {/* Third bottle */}
            <div className="opacity-40 scale-75 origin-bottom transition-all duration-700 -ml-10">
              <AnimatedBottle type="soju" size="lg" animated={false} />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="font-body text-xs tracking-[0.2em] uppercase text-slate-400">
          Scroll
        </span>
        <ChevronDown size={16} className="text-aura-cyan animate-bounce" />
      </div>
    </section>
  );
}
