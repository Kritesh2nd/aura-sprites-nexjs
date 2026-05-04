"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Palette,
  Wine,
  Users,
  MessageSquare,
  UserCircle,
  LogOut,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/app/(context)/AuthContext";

const NAV = [
  { href: "/dashboard/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/brand", label: "Brand Settings", icon: Palette },
  { href: "/dashboard/spirits", label: "Spirits", icon: Wine },
  { href: "/dashboard/directors", label: "Directors", icon: Users },
  {
    href: "/dashboard/contacts",
    label: "Messages",
    icon: MessageSquare,
    badge: "5",
  },
  { href: "/dashboard/profile", label: "My Profile", icon: UserCircle },
];

const SidebarContent = ({
  setMobileOpen,
}: {
  setMobileOpen: (val: boolean) => void;
}) => {
  const { profile: adminProfil } = useAuth();
  const pathname = usePathname();
  const profile = adminProfil;
  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-aura-cyan/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-linear-to-br from-aura-cyan to-aura-green rounded-sm flex items-center justify-center shrink-0">
            <span className="font-display font-bold text-white text-base">
              A
            </span>
          </div>
          <div>
            <div className="font-display text-base font-semibold tracking-widest text-white">
              AURA Admin
            </div>
            <div className="text-[9px] font-body tracking-[0.2em] text-aura-cyan/60 uppercase">
              Control Panel
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        <div className="section-label px-3 mb-4">Navigation</div>
        {NAV.map(({ href, label, icon: Icon, badge }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 group relative font-body text-sm ${
                active
                  ? "sidebar-link-active"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5 border-l-2 border-transparent"
              }`}
            >
              <Icon
                size={16}
                className={
                  active
                    ? "text-aura-cyan"
                    : "text-slate-500 group-hover:text-slate-300"
                }
              />
              <span className="flex-1">{label}</span>
              {badge && !active && (
                <span className="bg-aura-cyan/20 text-aura-cyan text-[10px] px-1.5 py-0.5 rounded-sm font-body">
                  {badge}
                </span>
              )}
              {active && (
                <ChevronRight size={12} className="text-aura-cyan/60" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Profile + Logout */}
      <div className="px-3 py-4 border-t border-aura-cyan/10 space-y-1">
        {/* Profile mini */}
        <div className="flex items-center gap-3 px-3 py-3 mb-2">
          <div className="w-8 h-8 rounded-sm bg-linear-to-br from-aura-cyan to-aura-teal flex items-center justify-center shrink-0">
            <span className="font-display text-white text-xs font-bold">
              {profile.initials}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-body text-xs text-white truncate">
              {profile.name}
            </div>
            <div className="font-body text-[10px] text-aura-cyan/60 uppercase tracking-wider">
              {profile.role}
            </div>
          </div>
        </div>

        <Link
          href="/dashboard/logout"
          className="flex items-center gap-3 px-3 py-2.5 rounded-sm text-slate-500 hover:text-red-400 hover:bg-red-500/5 transition-all font-body text-sm border-l-2 border-transparent"
        >
          <LogOut size={16} />
          <span>Log Out</span>
        </Link>
      </div>
    </div>
  );
};

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-60 shrink-0 bg-aura-navy border-r border-aura-cyan/10 h-screen sticky top-0 overflow-hidden">
        <SidebarContent setMobileOpen={setMobileOpen} />
      </aside>

      {/* Mobile toggle button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 glass-card rounded-sm flex items-center justify-center text-slate-300 hover:text-aura-cyan transition-colors"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="absolute inset-0 bg-aura-deep/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-64 bg-aura-navy border-r border-aura-cyan/10 h-full flex flex-col">
            <SidebarContent setMobileOpen={setMobileOpen} />
          </aside>
        </div>
      )}
    </>
  );
}
