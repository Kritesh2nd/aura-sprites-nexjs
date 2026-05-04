"use client";
import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { useAuth } from "@/app/(context)/AuthContext";

const BREADCRUMBS: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/brand": "Brand Settings",
  "/spirits": "Spirits Management",
  "/directors": "Directors",
  "/contacts": "Contact Messages",
  "/profile": "My Profile",
  "/logout": "Log Out",
};

export default function TopBar() {
  const { profile: adminProfil } = useAuth();
  const pathname = usePathname();
  const label = BREADCRUMBS[pathname] || "Page";
  const profile = adminProfil;

  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-aura-cyan/10 bg-aura-navy/50 backdrop-blur-sm sticky top-0 z-30 flex-shrink-0">
      {/* Left — breadcrumb */}
      <div className="flex items-center gap-3 ml-10 lg:ml-0">
        <span className="font-body text-xs text-slate-500 tracking-wider hidden sm:block">
          AURA Admin
        </span>
        <span className="text-slate-700 hidden sm:block">/</span>
        <span className="font-body text-sm text-slate-300">{label}</span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-aura-dark border border-aura-cyan/10 rounded-sm px-3 py-1.5">
          <Search size={13} className="text-slate-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none font-body text-xs text-slate-400 placeholder-slate-600 w-32"
          />
        </div>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-sm border border-aura-cyan/15 flex items-center justify-center text-slate-400 hover:text-aura-cyan hover:border-aura-cyan/30 transition-all">
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-aura-cyan rounded-full" />
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-sm bg-gradient-to-br from-aura-cyan to-aura-teal flex items-center justify-center cursor-pointer">
          <span className="font-display text-white text-xs font-bold">
            {profile.initials}
          </span>
        </div>
      </div>
    </header>
  );
}
