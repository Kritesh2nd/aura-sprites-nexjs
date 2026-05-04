"use client";
import { useEffect, useRef, useState } from "react";
import DirectorCard from "@/components/board/DirectorCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { useAura } from "@/app/(context)/AuraContext";

export default function BoardPage() {
  const { brandData, directors } = useAura();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.05 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-aura-deep">
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-aura-deep via-aura-navy to-aura-dark" />

        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-3"
          style={{
            backgroundImage: `linear-gradient(rgba(14, 165, 233, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(14, 165, 233, 0.15) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Large decorative text */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-bold text-center pointer-events-none select-none whitespace-nowrap"
          style={{
            fontSize: "clamp(6rem, 15vw, 14rem)",
            color: "rgba(14, 165, 233, 0.02)",
            letterSpacing: "0.1em",
          }}
        >
          LEADERS
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="section-label justify-center mb-6">Leadership</div>
          <h1
            className="font-display font-bold text-white leading-none mb-6"
            style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}
          >
            Board of <span className="gradient-text">Directors</span>
          </h1>
          <p className="font-body text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            The visionary leaders behind AURA — a team of world-class experts
            united by a shared belief that exceptional spirits can only come
            from exceptional people.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aura-cyan/30 to-transparent" />
      </section>

      {/* Directors Grid */}
      <section className="py-20 max-w-7xl mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {directors.map((director, index) => (
            <DirectorCard
              key={director.id}
              director={director}
              index={index}
              visible={visible}
            />
          ))}
        </div>

        {/* Mission statement from leadership */}
        <div className="glass-card rounded-sm p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-aura-cyan/5 to-aura-green/5" />
          <div className="relative z-10">
            <div className="section-label justify-center mb-6">
              Our Collective Vision
            </div>
            <blockquote
              className="font-display italic text-white mb-8 leading-relaxed"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}
            >
              &ldquo;We are united by a single purpose: to create spirits that
              stand the test of time — products that will still be celebrated a
              century from now, long after we are gone.&rdquo;
            </blockquote>
            <div className="divider mb-6" />
            <p className="font-body text-slate-400 text-sm tracking-[0.15em] uppercase">
              The AURA Board of Directors
            </p>
          </div>
        </div>

        {/* Board values */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {[
            {
              icon: "🎯",
              value: "Excellence",
              desc: "We accept nothing less than perfection in every bottle we produce.",
            },
            {
              icon: "🌱",
              value: "Sustainability",
              desc: "Stewardship of the land that gives us our ingredients is non-negotiable.",
            },
            {
              icon: "🤝",
              value: "Integrity",
              desc: "Every decision we make reflects our commitment to honesty and transparency.",
            },
            {
              icon: "💡",
              value: "Innovation",
              desc: "We respect tradition while never stopping our pursuit of what comes next.",
            },
          ].map(({ icon, value, desc }, i) => (
            <div
              key={value}
              className="glass-card rounded-sm p-6 text-center"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s ease ${0.6 + i * 0.1}s`,
              }}
            >
              <div className="text-3xl mb-3">{icon}</div>
              <div className="font-display text-xl font-bold text-white mb-2">
                {value}
              </div>
              <p className="font-body text-xs text-slate-400 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact section */}
      <section className="py-20 bg-aura-navy">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <SectionHeader
            label="Get In Touch"
            title="Connect With <span class='gradient-text'>Leadership</span>"
            subtitle="For press inquiries, partnerships, or investor relations — our board is always open to meaningful conversations."
          />
          <div className="flex flex-wrap gap-4 justify-center">
            <a href={`mailto:${brandData.email}`} className="btn-primary">
              <span>Email Board Relations</span>
            </a>
            <a href="#" className="btn-outline">
              Investor Relations
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
