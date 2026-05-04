"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import { useAura } from "@/app/(context)/AuraContext";

export default function StorySection() {
  const { brandData } = useAura();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const milestones = [
    {
      year: "1987",
      event: "AURA founded in Edinburgh",
      detail:
        "Sir Alistair Montgomery establishes the first distillery in the Scottish Highlands.",
    },
    {
      year: "1998",
      event: "First international award",
      detail:
        "AURA Whiski takes Gold at the World Spirits Championships, London.",
    },
    {
      year: "2009",
      event: "Asian expansion",
      detail:
        "AURA Soju launches in South Korea, bridging East and West in a single bottle.",
    },
    {
      year: "2019",
      event: "Carbon neutral",
      detail:
        "AURA becomes the first premium spirits brand to achieve full carbon neutrality.",
    },
    {
      year: "2024",
      event: "80 countries",
      detail:
        "AURA spirits are now enjoyed in over 80 countries across six continents.",
    },
  ];

  return (
    <section className="py-32 bg-aura-deep relative overflow-hidden" ref={ref}>
      {/* Side decorations */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-aura-cyan/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-50px)",
              transition: "all 0.9s ease 0.2s",
            }}
          >
            <div className="section-label mb-6">Our Heritage</div>
            <h2
              className="font-display font-bold text-white leading-tight mb-6"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              A Story Told in <span className="gradient-text">Every Sip</span>
            </h2>
            <p className="font-body text-slate-400 leading-relaxed mb-6 text-lg">
              {brandData.description}
            </p>
            <p className="font-body text-slate-400 leading-relaxed mb-10">
              From the frost-swept Finnish plains where our vodka wheat grows,
              to the ancient peat bogs of the Scottish Highlands where our
              whiski malt dries, to the volcanic springs of Jeju Island that
              give our soju its ethereal softness — AURA&apos;s story is written
              in the land itself.
            </p>

            {/* Pull quote */}
            <blockquote className="border-l-2 border-aura-cyan pl-6 mb-10">
              <p className="font-display italic text-2xl text-white leading-relaxed mb-3">
                &ldquo;We don&apos;t make spirits. We steward them — from earth
                to glass.&rdquo;
              </p>
              <footer className="font-body text-sm text-aura-cyan tracking-wider">
                — Sir Alistair Montgomery, Founder
              </footer>
            </blockquote>

            <Link href="/story">
              <button className="btn-primary">
                <span>Read Our Full Story</span>
              </button>
            </Link>
          </div>

          {/* Right — Timeline */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(50px)",
              transition: "all 0.9s ease 0.4s",
            }}
          >
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-aura-cyan via-aura-green to-transparent" />

              <div className="space-y-10">
                {milestones.map((m, i) => (
                  <div
                    key={m.year}
                    className="relative flex gap-8"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? "translateX(0)" : "translateX(30px)",
                      transition: `all 0.6s ease ${0.5 + i * 0.12}s`,
                    }}
                  >
                    {/* Dot */}
                    <div className="relative flex-shrink-0 w-16 h-16 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-aura-cyan border-2 border-aura-deep shadow-lg shadow-aura-cyan/50" />
                    </div>

                    <div className="glass-card rounded-sm p-5 flex-1">
                      <div className="font-display text-3xl font-bold gradient-text mb-1">
                        {m.year}
                      </div>
                      <div className="font-body font-semibold text-white mb-2 text-sm tracking-wide">
                        {m.event}
                      </div>
                      <p className="font-body text-xs text-slate-400 leading-relaxed">
                        {m.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
