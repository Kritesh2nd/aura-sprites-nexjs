import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Award, MapPin, Percent } from "lucide-react";
import AnimatedBottle from "@/components/ui/AnimatedBottle";
import { useAura } from "@/app/(context)/AuraContext";
import { Spirit } from "@/types";

interface Props {
  params: { slug: string };
  sprites: Spirit[];
}

export function generateMetadata({ params, sprites }: Props) {
  const { slug } = params;
  const spirit = sprites.find((s) => s.slug === slug);
  if (!spirit) return {};
  return {
    title: `${spirit.name} — AURA Spirits`,
    description: spirit.story.slice(0, 160),
  };
}

export default function SpiritDetailPage({ params }: Props) {
  const { sprites } = useAura();
  const { slug } = params;
  const spirit = sprites.find((s) => s.slug === slug);

  if (!spirit) notFound();

  const otherSpirits = sprites.filter((s) => s.slug !== slug);

  const tasteAttributes = [
    {
      label: "Smoothness",
      value: spirit.id === "vodka" ? 95 : spirit.id === "soju" ? 90 : 80,
    },
    {
      label: "Complexity",
      value: spirit.id === "whiski" ? 95 : spirit.id === "vodka" ? 60 : 55,
    },
    {
      label: "Sweetness",
      value: spirit.id === "soju" ? 75 : spirit.id === "whiski" ? 65 : 30,
    },
    {
      label: "Body",
      value: spirit.id === "whiski" ? 90 : spirit.id === "vodka" ? 40 : 45,
    },
  ];

  return (
    <div className="min-h-screen bg-aura-deep">
      {/* Full-height hero */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          background: `radial-gradient(ellipse at 70% 50%, ${spirit.glowColor} 0%, transparent 50%), linear-gradient(135deg, #020b18 0%, #0a1628 100%)`,
        }}
      >
        {/* Back button */}
        <div className="absolute top-28 left-6 z-20">
          <Link
            href="/spirits"
            className="flex items-center gap-2 text-slate-400 hover:text-aura-cyan transition-colors font-body text-sm"
          >
            <ArrowLeft size={16} />
            Back to Spirits
          </Link>
        </div>

        {/* Decorative rings */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full border"
              style={{
                borderColor: spirit.accentColor,
                width: 300 + i * 150 + "px",
                height: 300 + i * 150 + "px",
                right: -150 + "px",
                top: "50%",
                transform: "translateY(-50%)",
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center w-full pt-32 pb-20">
          {/* Content */}
          <div>
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm mb-6 text-xs font-body tracking-wider"
              style={{
                background: `${spirit.accentColor}20`,
                border: `1px solid ${spirit.accentColor}40`,
                color: spirit.accentColor,
              }}
            >
              {spirit.badge}
            </div>

            <div
              className="section-label mb-4"
              style={{ color: spirit.accentColor }}
            >
              {spirit.origin} · Est. Craft Spirits
            </div>

            <h1
              className="font-display font-bold text-white leading-none mb-4"
              style={{ fontSize: "clamp(3rem, 7vw, 5rem)" }}
            >
              {spirit.name}
            </h1>

            <p
              className="font-display italic text-2xl mb-8"
              style={{ color: spirit.accentColor }}
            >
              &ldquo;{spirit.tagline}&rdquo;
            </p>

            {/* Key stats */}
            <div className="flex gap-8 mb-10">
              <div className="flex items-center gap-2.5">
                <MapPin size={16} style={{ color: spirit.accentColor }} />
                <div>
                  <div className="font-body text-xs text-slate-500">Origin</div>
                  <div className="font-body text-sm text-white font-medium">
                    {spirit.origin}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Percent size={16} style={{ color: spirit.accentColor }} />
                <div>
                  <div className="font-body text-xs text-slate-500">
                    Alcohol
                  </div>
                  <div className="font-body text-sm text-white font-medium">
                    {spirit.abv}% ABV
                  </div>
                </div>
              </div>
            </div>

            <p className="font-body text-slate-400 leading-relaxed mb-10 text-lg">
              {spirit.story}
            </p>

            {/* Tasting notes pills */}
            <div className="mb-8">
              <div className="font-body text-xs tracking-[0.2em] uppercase text-slate-500 mb-3">
                Tasting Notes
              </div>
              <div className="flex flex-wrap gap-2">
                {spirit.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="px-4 py-2 font-body text-sm rounded-sm font-medium"
                    style={{
                      background: `${spirit.accentColor}20`,
                      color: spirit.accentColor,
                      border: `1px solid ${spirit.accentColor}30`,
                    }}
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottle */}
          <div className="flex items-center justify-center">
            <div className="relative">
              {/* Glow behind bottle */}
              <div
                className="absolute inset-0 animate-liquid rounded-full opacity-30"
                style={{
                  background: `radial-gradient(ellipse, ${spirit.accentColor}44 0%, transparent 70%)`,
                  transform: "scale(1.5)",
                }}
              />
              <AnimatedBottle
                type={spirit.id as "vodka" | "whiski" | "soju"}
                size="xl"
                animated={true}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Flavor profile */}
      <section className="py-24 bg-aura-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {[
              { label: "Nose", content: spirit.flavorProfile.nose, icon: "👃" },
              {
                label: "Palate",
                content: spirit.flavorProfile.palate,
                icon: "👅",
              },
              {
                label: "Finish",
                content: spirit.flavorProfile.finish,
                icon: "✨",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="glass-card rounded-sm p-8 border-t-2"
                style={{ borderTopColor: spirit.accentColor }}
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3
                  className="font-body text-xs tracking-[0.3em] uppercase mb-3"
                  style={{ color: spirit.accentColor }}
                >
                  {item.label}
                </h3>
                <p className="font-body text-slate-300 leading-relaxed">
                  {item.content}
                </p>
              </div>
            ))}
          </div>

          {/* Taste attribute bars */}
          <div className="glass-card rounded-sm p-10 mb-8">
            <h3 className="font-display text-2xl font-bold text-white mb-8">
              Taste Profile
            </h3>
            <div className="space-y-6">
              {tasteAttributes.map((attr) => (
                <div key={attr.label}>
                  <div className="flex justify-between mb-2">
                    <span className="font-body text-sm text-slate-400">
                      {attr.label}
                    </span>
                    <span
                      className="font-body text-sm font-medium"
                      style={{ color: spirit.accentColor }}
                    >
                      {attr.value}/100
                    </span>
                  </div>
                  <div className="taste-bar">
                    <div
                      className="taste-fill"
                      style={{
                        width: `${attr.value}%`,
                        background: `linear-gradient(90deg, ${spirit.accentColor}, ${spirit.accentColor}99)`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What makes it different */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="glass-card rounded-sm p-8">
              <h3 className="font-display text-2xl font-bold text-white mb-4">
                What Makes It{" "}
                <span style={{ color: spirit.accentColor }}>Different</span>
              </h3>
              <p className="font-body text-slate-400 leading-relaxed">
                {spirit.whatMakesItDifferent}
              </p>
            </div>

            <div className="glass-card rounded-sm p-8">
              <h3 className="font-display text-xl font-bold text-white mb-5">
                Serving & Pairing
              </h3>
              <div className="mb-5">
                <div
                  className="font-body text-xs tracking-wider uppercase mb-2"
                  style={{ color: spirit.accentColor }}
                >
                  Best Served
                </div>
                <p className="font-body text-sm text-slate-300">
                  {spirit.servingSuggestion}
                </p>
              </div>
              <div>
                <div
                  className="font-body text-xs tracking-wider uppercase mb-3"
                  style={{ color: spirit.accentColor }}
                >
                  Pairs With
                </div>
                <div className="flex flex-wrap gap-2">
                  {spirit.pairsWith.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 text-xs font-body rounded-sm text-slate-300"
                      style={{
                        background: `${spirit.accentColor}15`,
                        border: `1px solid ${spirit.accentColor}20`,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Awards */}
          <div className="mt-8 glass-card rounded-sm p-8">
            <h3 className="font-display text-xl font-bold text-white mb-5 flex items-center gap-3">
              <Award size={20} style={{ color: spirit.accentColor }} />
              Awards & Recognition
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {spirit.awards.map((award) => (
                <div
                  key={award}
                  className="flex items-start gap-3 p-4 rounded-sm"
                  style={{
                    background: `${spirit.accentColor}10`,
                    border: `1px solid ${spirit.accentColor}20`,
                  }}
                >
                  <Award
                    size={14}
                    style={{
                      color: spirit.accentColor,
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                  <span className="font-body text-sm text-slate-300">
                    {award}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Explore other spirits */}
      <section className="py-20 bg-aura-deep">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-3xl font-bold text-white mb-10 text-center">
            Explore Other <span className="gradient-text">AURA</span> Spirits
          </h2>
          <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {otherSpirits.map((s) => (
              <Link key={s.id} href={`/spirits/${s.slug}`}>
                <div className="glass-card glass-card-hover rounded-sm p-6 flex items-center gap-4">
                  <span className="text-4xl">{s.visualEmoji}</span>
                  <div>
                    <div className="font-display text-xl font-bold text-white">
                      {s.name}
                    </div>
                    <div
                      className="font-display italic text-sm"
                      style={{ color: s.accentColor }}
                    >
                      {s.tagline}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
