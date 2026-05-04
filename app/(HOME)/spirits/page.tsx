"use client";

import SpiritCard from "@/components/spirits/SpiritCard";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedBottle from "@/components/ui/AnimatedBottle";
import { useAura } from "@/app/(context)/AuraContext";

export default function SpiritsPage() {
  const { sprites } = useAura();
  return (
    <div className="min-h-screen bg-aura-deep">
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-aura-deep via-aura-navy to-aura-dark" />

        {/* Floating bottles decoration */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute right-10 top-20">
            <AnimatedBottle type="whiski" size="lg" animated={false} />
          </div>
          <div className="absolute right-40 bottom-10">
            <AnimatedBottle type="soju" size="md" animated={false} />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="section-label mb-6">AURA Collection</div>
          <h1
            className="font-display font-bold text-white leading-none mb-6"
            style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}
          >
            Our <span className="gradient-text">Spirits</span>
          </h1>
          <p className="font-body text-slate-400 text-lg max-w-2xl leading-relaxed">
            Each spirit in the AURA collection represents years of mastery,
            sourced from the world&apos;s finest distilling regions and crafted
            to an uncompromising standard of excellence.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aura-cyan/30 to-transparent" />
      </section>

      {/* Spirits grid */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {sprites.map((spirit, index) => (
            <SpiritCard key={spirit.id} spirit={spirit} index={index} />
          ))}
        </div>

        {/* Visual comparison table */}
        <div className="glass-card rounded-sm overflow-hidden">
          <div className="p-8 border-b border-aura-cyan/10">
            <h2 className="font-display text-3xl font-bold text-white">
              Spirit Comparison
            </h2>
            <p className="font-body text-slate-400 mt-2">
              Find the spirit that speaks to you
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left p-5 font-body text-xs tracking-wider text-aura-cyan uppercase">
                    Spirit
                  </th>
                  <th className="text-left p-5 font-body text-xs tracking-wider text-aura-cyan uppercase">
                    Origin
                  </th>
                  <th className="text-left p-5 font-body text-xs tracking-wider text-aura-cyan uppercase">
                    ABV
                  </th>
                  <th className="text-left p-5 font-body text-xs tracking-wider text-aura-cyan uppercase">
                    Character
                  </th>
                  <th className="text-left p-5 font-body text-xs tracking-wider text-aura-cyan uppercase">
                    Best For
                  </th>
                </tr>
              </thead>
              <tbody>
                {sprites.map((spirit, i) => (
                  <tr
                    key={spirit.id}
                    className="border-b border-white/5 hover:bg-aura-cyan/5 transition-colors"
                  >
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{spirit.visualEmoji}</span>
                        <div>
                          <div className="font-display font-bold text-white">
                            {spirit.shortName}
                          </div>
                          <div className="font-body text-xs text-slate-500">
                            {spirit.badge}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-5 font-body text-sm text-slate-400">
                      {spirit.origin}
                    </td>
                    <td className="p-5">
                      <span
                        className="font-display text-xl font-bold"
                        style={{ color: spirit.accentColor }}
                      >
                        {spirit.abv}%
                      </span>
                    </td>
                    <td className="p-5">
                      <div className="flex flex-wrap gap-1.5">
                        {spirit.tastingNotes.slice(0, 3).map((n) => (
                          <span
                            key={n}
                            className="px-2 py-0.5 text-xs font-body rounded-sm"
                            style={{
                              background: `${spirit.accentColor}15`,
                              color: spirit.accentColor,
                            }}
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-5 font-body text-sm text-slate-400">
                      {spirit.servingSuggestion.slice(0, 50)}...
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
