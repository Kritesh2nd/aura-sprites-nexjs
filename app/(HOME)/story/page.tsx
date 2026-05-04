"use client";
import { useEffect, useRef, useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedBottle from "@/components/ui/AnimatedBottle";
import Link from "next/link";
import { useAura } from "@/app/(context)/AuraContext";

function useVisible(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

export default function StoryPage() {
  const { brandData, sprites } = useAura();
  const { ref: heroRef, visible: heroVisible } = useVisible(0.1);
  const { ref: valuesRef, visible: valuesVisible } = useVisible(0.2);
  const { ref: originsRef, visible: originsVisible } = useVisible(0.1);

  const values = [
    {
      icon: "🌊",
      title: "Source",
      desc: "We travel to the ends of the earth to find the finest raw ingredients — from Finnish winter wheat to Korean goguma sweet potatoes.",
    },
    {
      icon: "🔥",
      title: "Craft",
      desc: "Every distillation is overseen personally by our Master Distiller. No shortcuts. No compromises. No exceptions.",
    },
    {
      icon: "⏳",
      title: "Patience",
      desc: "We age until the spirit is ready — not a day before. Our oldest expressions have been maturing for over two decades.",
    },
    {
      icon: "✨",
      title: "Perfection",
      desc: "Every bottle is tested, tasted, and approved before it carries the AURA name. Our rejection rate is among the highest in the industry.",
    },
  ];

  return (
    <div className="min-h-screen bg-aura-deep">
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-aura-deep via-aura-navy to-aura-dark" />

        {/* Decorative vertical lines */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: `${10 + i * 12}%`,
              background:
                "linear-gradient(to bottom, transparent, rgba(14,165,233,0.05), transparent)",
            }}
          />
        ))}

        <div
          className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20"
          ref={heroRef}
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div
                className="section-label mb-6"
                style={{
                  opacity: heroVisible ? 1 : 0,
                  transition: "all 0.8s ease 0.2s",
                }}
              >
                Est. {brandData.founded}
              </div>
              <h1
                className="font-display font-bold text-white leading-none mb-6"
                style={{
                  fontSize: "clamp(3rem, 7vw, 5rem)",
                  opacity: heroVisible ? 1 : 0,
                  transform: heroVisible ? "translateY(0)" : "translateY(40px)",
                  transition: "all 0.9s ease 0.3s",
                }}
              >
                Our <span className="gradient-text">Story</span>
              </h1>
              <p
                className="font-body text-slate-400 text-lg leading-relaxed mb-8"
                style={{
                  opacity: heroVisible ? 1 : 0,
                  transition: "all 0.8s ease 0.5s",
                }}
              >
                {brandData.description}
              </p>
              <div
                className="font-display italic text-2xl text-white border-l-2 border-aura-cyan pl-6"
                style={{
                  opacity: heroVisible ? 1 : 0,
                  transition: "all 0.8s ease 0.7s",
                }}
              >
                &ldquo;The finest spirits in the world don&apos;t happen by
                chance. They happen through obsession.&rdquo;
              </div>
            </div>

            {/* Visual representation */}
            <div
              className="flex justify-center"
              style={{
                opacity: heroVisible ? 1 : 0,
                transition: "all 1s ease 0.5s",
              }}
            >
              <div className="relative flex items-end gap-4">
                {sprites.map((spirit, i) => (
                  <div
                    key={spirit.id}
                    style={{
                      transform: `translateY(${i === 1 ? "-20px" : "0"})`,
                      transition: `all 0.6s ease ${i * 0.2}s`,
                    }}
                  >
                    <AnimatedBottle
                      type={spirit.id as "vodka" | "whiski" | "soju"}
                      size={i === 1 ? "lg" : "md"}
                      animated={i === 1}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Origins section */}
      <section className="py-24 bg-aura-navy" ref={originsRef}>
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            label="The Origins"
            title='Three Spirits, <span class="gradient-text">Three Worlds</span>'
            subtitle="Each AURA spirit is rooted in a specific place — a landscape, a climate, a tradition. You can taste the geography in every sip."
          />

          <div className="space-y-16">
            {sprites.map((spirit, i) => (
              <div
                key={spirit.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:grid-flow-dense" : ""}`}
                style={{
                  opacity: originsVisible ? 1 : 0,
                  transform: originsVisible
                    ? "translateY(0)"
                    : "translateY(40px)",
                  transition: `all 0.8s ease ${i * 0.2}s`,
                }}
              >
                {/* Content */}
                <div className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div
                    className="section-label mb-4"
                    style={{ color: spirit.accentColor }}
                  >
                    {spirit.origin}
                  </div>
                  <h3 className="font-display text-4xl font-bold text-white mb-3">
                    {spirit.name}
                  </h3>
                  <p
                    className="font-display italic text-xl mb-6"
                    style={{ color: spirit.accentColor }}
                  >
                    &ldquo;{spirit.tagline}&rdquo;
                  </p>
                  <p className="font-body text-slate-400 leading-relaxed mb-6">
                    {spirit.story}
                  </p>
                  <Link href={`/spirits/${spirit.slug}`}>
                    <button
                      className="btn-outline text-sm"
                      style={{
                        borderColor: `${spirit.accentColor}50`,
                        color: spirit.accentColor,
                      }}
                    >
                      Discover {spirit.shortName}
                    </button>
                  </Link>
                </div>

                {/* Visual */}
                <div
                  className={`flex justify-center ${i % 2 === 1 ? "lg:col-start-1" : ""}`}
                >
                  <div
                    className="glass-card rounded-sm p-12 relative overflow-hidden"
                    style={{
                      background: `radial-gradient(ellipse at center, ${spirit.accentColor}15 0%, transparent 70%)`,
                      border: `1px solid ${spirit.accentColor}20`,
                    }}
                  >
                    <AnimatedBottle
                      type={spirit.id as "vodka" | "whiski" | "soju"}
                      size="lg"
                      animated={true}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values section */}
      <section className="py-24 bg-aura-deep" ref={valuesRef}>
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            label="Our Philosophy"
            title='The AURA <span class="gradient-text">Way</span>'
            subtitle="Four principles guide everything we do — from the field to the final drop in your glass."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon, title, desc }, i) => (
              <div
                key={title}
                className="glass-card glass-card-hover rounded-sm p-8 text-center"
                style={{
                  opacity: valuesVisible ? 1 : 0,
                  transform: valuesVisible
                    ? "translateY(0)"
                    : "translateY(50px)",
                  transition: `all 0.7s ease ${i * 0.12}s`,
                }}
              >
                <div className="text-5xl mb-5">{icon}</div>
                <h3 className="font-display text-2xl font-bold text-white mb-3">
                  {title}
                </h3>
                <div className="divider mb-4" />
                <p className="font-body text-sm text-slate-400 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-aura-navy">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-5xl font-bold text-white mb-6">
            Ready to <span className="gradient-text">Experience</span> AURA?
          </h2>
          <p className="font-body text-slate-400 text-lg mb-10">
            Every bottle is an invitation to experience something extraordinary.
            Discover the spirit that calls to you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/spirits">
              <button className="btn-primary">
                <span>Explore Our Collection</span>
              </button>
            </Link>
            <Link href="/board">
              <button className="btn-outline">Meet Our Team</button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
