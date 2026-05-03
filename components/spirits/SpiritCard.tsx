"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedBottle from "@/components/ui/AnimatedBottle";
import type { Spirit } from "@/types";

interface SpiritCardProps {
  spirit: Spirit;
  index?: number;
}

export default function SpiritCard({ spirit, index = 0 }: SpiritCardProps) {
  return (
    <Link href={`/spirits/${spirit.slug}`}>
      <div
        className="glass-card glass-card-hover rounded-sm overflow-hidden group cursor-pointer h-full"
        style={{
          animationDelay: `${index * 0.15}s`,
        }}
      >
        {/* Top badge */}
        <div className="relative h-80 flex items-center justify-center overflow-hidden">
          {/* Background glow */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: `radial-gradient(ellipse at center, ${spirit.accentColor} 0%, transparent 70%)`,
            }}
          />

          {/* Animated lines decoration */}
          <div className="absolute inset-0 overflow-hidden opacity-10">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute border border-current rounded-full"
                style={{
                  color: spirit.accentColor,
                  width: `${60 + i * 30}px`,
                  height: `${60 + i * 30}px`,
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                  opacity: 1 - i * 0.15,
                }}
              />
            ))}
          </div>

          {/* Bottle */}
          <div className="relative z-10 group-hover:scale-105 transition-transform duration-700">
            <AnimatedBottle
              type={spirit.id as "vodka" | "whiski" | "soju"}
              size="md"
              animated={true}
            />
          </div>

          {/* Badge */}
          <div
            className="absolute top-4 right-4 px-3 py-1 rounded-sm text-xs font-body tracking-wider"
            style={{
              background: `${spirit.accentColor}22`,
              border: `1px solid ${spirit.accentColor}44`,
              color: spirit.accentColor,
            }}
          >
            {spirit.badge}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="section-label mb-3" style={{ color: spirit.accentColor }}>
            {spirit.origin} · {spirit.abv}% ABV
          </div>
          <h3 className="font-display text-2xl font-bold text-white mb-1">
            {spirit.name}
          </h3>
          <p
            className="font-display italic mb-4"
            style={{ color: spirit.accentColor }}
          >
            &ldquo;{spirit.tagline}&rdquo;
          </p>
          <p className="font-body text-sm text-slate-400 leading-relaxed mb-5 line-clamp-3">
            {spirit.story}
          </p>

          {/* Taste notes */}
          <div className="flex flex-wrap gap-2 mb-6">
            {spirit.tastingNotes.slice(0, 4).map((note) => (
              <span
                key={note}
                className="px-2.5 py-1 text-xs font-body tracking-wider rounded-sm"
                style={{
                  background: `${spirit.accentColor}15`,
                  color: spirit.accentColor,
                  border: `1px solid ${spirit.accentColor}25`,
                }}
              >
                {note}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div
            className="flex items-center gap-2 text-sm font-body tracking-wider uppercase group-hover:gap-4 transition-all duration-300"
            style={{ color: spirit.accentColor }}
          >
            <span>Discover More</span>
            <ArrowRight size={14} />
          </div>
        </div>
      </div>
    </Link>
  );
}
