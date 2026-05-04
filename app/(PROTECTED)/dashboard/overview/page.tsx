"use client";
import {
  Wine,
  Users,
  MessageSquare,
  Eye,
  TrendingUp,
  Star,
  Globe,
  Award,
} from "lucide-react";
import Link from "next/link";
import { useAura } from "@/app/(context)/AuraContext";

const stats = [
  {
    label: "Active Spirits",
    value: "3",
    icon: Wine,
    color: "text-aura-cyan",
    bg: "bg-aura-cyan/10",
    border: "border-aura-cyan/20",
    delta: "+1 this year",
  },
  {
    label: "Directors",
    value: "6",
    icon: Users,
    color: "text-aura-green",
    bg: "bg-aura-green/10",
    border: "border-aura-green/20",
    delta: "Full board",
  },
  {
    label: "New Messages",
    value: "3",
    icon: MessageSquare,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    delta: "2 unread today",
  },
  {
    label: "Countries",
    value: "80+",
    icon: Globe,
    color: "text-aura-gold",
    bg: "bg-aura-gold/10",
    border: "border-aura-gold/20",
    delta: "Global reach",
  },
];

const quickLinks = [
  {
    label: "Edit Brand",
    href: "/brand",
    desc: "Update brand identity & info",
    color: "from-aura-cyan/20 to-aura-teal/20",
    border: "border-aura-cyan/20",
  },
  {
    label: "Manage Spirits",
    href: "/spirits",
    desc: "Add, edit or hide spirit listings",
    color: "from-aura-green/20 to-teal-500/20",
    border: "border-aura-green/20",
  },
  {
    label: "Manage Directors",
    href: "/directors",
    desc: "Board member profiles & visibility",
    color: "from-purple-500/20 to-aura-blue/20",
    border: "border-purple-500/20",
  },
  {
    label: "View Messages",
    href: "/contacts",
    desc: "Respond to contact inquiries",
    color: "from-aura-gold/20 to-orange-500/20",
    border: "border-aura-gold/20",
  },
];

export default function DashboardPage() {
  const { sprites, contacts, brandData } = useAura();

  const unread = contacts.filter((c) => !c.read).length;
  const visible = sprites.filter((s) => s.visible).length;

  return (
    <div className="page-enter space-y-8">
      {/* Welcome */}
      <div className="glass-card rounded-sm p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-aura-cyan/5 to-aura-green/5" />
        <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-5">
          <div
            className="font-display font-bold text-white"
            style={{ fontSize: "8rem", letterSpacing: "0.1em" }}
          >
            AURA
          </div>
        </div>
        <div className="relative z-10">
          <div className="section-label mb-2">Welcome Back</div>
          <h1 className="font-display text-4xl font-bold text-white mb-2">
            Command Center
          </h1>
          <p className="font-body text-slate-400 text-sm">
            Manage your AURA brand, spirits, directors and incoming messages
            from one place.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg, border, delta }) => (
          <div
            key={label}
            className={`glass-card rounded-sm p-5 border ${border}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-10 h-10 rounded-sm ${bg} border ${border} flex items-center justify-center`}
              >
                <Icon size={18} className={color} />
              </div>
              <TrendingUp size={12} className="text-slate-600 mt-1" />
            </div>
            <div className={`font-display text-3xl font-bold mb-0.5 ${color}`}>
              {value}
            </div>
            <div className="font-body text-xs text-slate-400 uppercase tracking-wider">
              {label}
            </div>
            <div className="font-body text-[10px] text-slate-600 mt-1">
              {delta}
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <div className="section-label mb-4">Quick Actions</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map(({ label, href, desc, color, border }) => (
            <Link key={href} href={href}>
              <div
                className={`glass-card glass-card-hover rounded-sm p-5 h-full cursor-pointer bg-linear-to-br ${color} border ${border}`}
              >
                <div className="font-body font-semibold text-white text-sm mb-1.5">
                  {label}
                </div>
                <div className="font-body text-xs text-slate-400 leading-relaxed">
                  {desc}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent content */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Spirits status */}
        <div className="glass-card rounded-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-aura-cyan/10 flex items-center justify-between">
            <div className="font-body font-semibold text-white text-sm">
              Spirits Status
            </div>
            <Link
              href="/spirits"
              className="section-label hover:text-aura-cyan transition-colors text-[10px]"
            >
              Manage →
            </Link>
          </div>
          <div className="divide-y divide-white/5">
            {sprites.map((s) => (
              <div key={s.id} className="flex items-center gap-4 px-6 py-3.5">
                <span className="text-xl flex-shrink-0">{s.visualEmoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-body text-sm text-white">{s.name}</div>
                  <div className="font-body text-xs text-slate-500">
                    {s.origin} · {s.abv}% ABV
                  </div>
                </div>
                <span className={s.visible ? "badge-active" : "badge-hidden"}>
                  {s.visible ? "Visible" : "Hidden"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent messages */}
        <div className="glass-card rounded-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-aura-cyan/10 flex items-center justify-between">
            <div className="font-body font-semibold text-white text-sm">
              Recent Messages
            </div>
            <Link
              href="/contacts"
              className="section-label hover:text-aura-cyan transition-colors text-[10px]"
            >
              View All →
            </Link>
          </div>
          <div className="divide-y divide-white/5">
            {contacts.slice(0, 4).map((c) => (
              <div key={c.id} className="flex items-start gap-3 px-6 py-3.5">
                <div className="w-7 h-7 rounded-sm bg-aura-blue/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="font-display text-aura-cyan text-xs font-bold">
                    {c.fullName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-body text-xs text-white">
                      {c.fullName}
                    </span>
                    {!c.read && (
                      <span className="badge-unread text-[9px] px-1.5 py-0">
                        New
                      </span>
                    )}
                  </div>
                  <div className="font-body text-xs text-slate-500 truncate">
                    {c.subject}
                  </div>
                </div>
                {c.starred && (
                  <Star
                    size={12}
                    className="text-aura-gold flex-shrink-0 mt-1"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Brand preview */}
      <div className="glass-card rounded-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="font-body font-semibold text-white text-sm">
            Brand Overview
          </div>
          <Link href="/brand" className="btn-outline text-xs py-2 px-4">
            Edit Brand
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: "Brand Name", val: brandData.name },
            { label: "Tagline", val: brandData.tagline },
            { label: "Founded", val: brandData.founded },
            { label: "Origin", val: brandData.origin },
            { label: "Email", val: brandData.email },
            { label: "Phone", val: brandData.phone },
          ].map(({ label, val }) => (
            <div key={label}>
              <div className="aura-label">{label}</div>
              <div className="font-body text-sm text-slate-300">{val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
