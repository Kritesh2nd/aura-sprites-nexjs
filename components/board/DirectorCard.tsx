"use client";
import { Link2 as Linkedin } from "lucide-react";
import type { Director } from "@/types";

interface DirectorCardProps {
  director: Director;
  index?: number;
  visible?: boolean;
}

export default function DirectorCard({ director, index = 0, visible = true }: DirectorCardProps) {
  const avatarColors = [
    "from-aura-cyan to-aura-blue",
    "from-aura-green to-aura-teal",
    "from-purple-500 to-aura-blue",
    "from-amber-500 to-orange-600",
    "from-aura-teal to-aura-green",
    "from-pink-500 to-purple-600",
  ];
  const gradient = avatarColors[index % avatarColors.length];

  return (
    <div
      className="glass-card glass-card-hover rounded-sm overflow-hidden group"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`,
      }}
    >
      {/* Top section with avatar */}
      <div className="relative p-6 pb-0">
        {/* Background gradient for card top */}
        <div
          className="absolute top-0 left-0 right-0 h-24 opacity-10"
          style={{
            background: `linear-gradient(135deg, ${index % 2 === 0 ? "#0ea5e9" : "#059669"} 0%, transparent 100%)`,
          }}
        />

        <div className="relative flex items-start gap-4">
          {/* Avatar */}
          <div
            className={`w-16 h-16 rounded-sm bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 font-display text-white text-xl font-bold`}
          >
            {director.initials}
          </div>

          {/* Name & title */}
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-lg font-bold text-white leading-tight">
              {director.name}
            </h3>
            <p className="font-body text-xs tracking-wider text-aura-cyan uppercase mt-1">
              {director.title}
            </p>
            <p className="font-body text-xs text-slate-500 mt-0.5">
              Since {director.since}
            </p>
          </div>

          <a
            href={director.linkedin}
            className="w-8 h-8 rounded-sm border border-aura-cyan/20 flex items-center justify-center text-slate-500 hover:text-aura-cyan hover:border-aura-cyan/50 transition-all flex-shrink-0"
          >
            <Linkedin size={13} />
          </a>
        </div>
      </div>

      {/* Bio */}
      <div className="p-6">
        <p className="font-body text-sm text-slate-400 leading-relaxed mb-5 line-clamp-3">
          {director.bio}
        </p>

        {/* Quote */}
        <blockquote className="border-l border-aura-cyan/40 pl-4 mb-5">
          <p className="font-display italic text-sm text-slate-300 leading-relaxed">
            &ldquo;{director.quote}&rdquo;
          </p>
        </blockquote>

        {/* Expertise tags */}
        <div className="flex flex-wrap gap-2">
          {director.expertise.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 text-xs font-body tracking-wider rounded-sm bg-aura-cyan/10 text-aura-cyan border border-aura-cyan/15"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
