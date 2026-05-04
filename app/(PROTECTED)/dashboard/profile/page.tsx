"use client";
import { useState } from "react";
import { Save, RefreshCw, Shield, Clock, MapPin } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Toast from "@/components/ui/Toast";
import type { AdminProfile } from "@/types";
import { useAuth } from "@/app/(context)/AuthContext";

export default function ProfilePage() {
  const { profile } = useAuth();
  const [form, setForm] = useState<AdminProfile>({ ...profile });
  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [loading, setLoading] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);
  const [toast, setToast] = useState<{
    msg: string;
    type: "success" | "error";
  } | null>(null);
  const [dirty, setDirty] = useState(false);

  const upd = (field: keyof AdminProfile, val: string) => {
    setForm((p) => ({ ...p, [field]: val }));
    setDirty(true);
  };

  const autoInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const handleSave = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setDirty(false);
    setLoading(false);
    setToast({ msg: "Profile updated successfully", type: "success" });
  };

  const handlePasswordChange = async () => {
    if (!passwords.current || !passwords.next)
      return setToast({ msg: "Fill all password fields", type: "error" });
    if (passwords.next !== passwords.confirm)
      return setToast({ msg: "New passwords do not match", type: "error" });
    if (passwords.next.length < 8)
      return setToast({
        msg: "Password must be at least 8 characters",
        type: "error",
      });
    setPwLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setPwLoading(false);
    setPasswords({ current: "", next: "", confirm: "" });
    setToast({ msg: "Password changed successfully", type: "success" });
  };

  const lastLogin = new Date(form.lastLogin);

  return (
    <div className="page-enter space-y-6 max-w-3xl">
      <PageHeader
        label="Account"
        title="My Profile"
        subtitle="Manage your admin account settings and credentials"
        actions={
          <button
            className="btn-primary"
            onClick={handleSave}
            disabled={loading || !dirty}
          >
            {loading ? (
              <>
                <RefreshCw size={13} className="animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save size={13} />
                <span>Save Profile</span>
              </>
            )}
          </button>
        }
      />

      {/* Profile card */}
      <div className="glass-card rounded-sm overflow-hidden">
        <div className="bg-gradient-to-r from-aura-cyan/10 to-aura-green/10 p-8 border-b border-aura-cyan/10">
          <div className="flex items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-20 h-20 rounded-sm bg-gradient-to-br from-aura-cyan to-aura-teal flex items-center justify-center">
                <span className="font-display text-white text-3xl font-bold">
                  {autoInitials(form.name)}
                </span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-aura-green rounded-full border-2 border-aura-navy" />
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                {form.name}
              </h2>
              <div className="font-body text-sm text-aura-cyan">
                {form.title}
              </div>
              <div className="flex items-center gap-4 mt-2">
                <span className="flex items-center gap-1.5 font-body text-xs text-slate-400">
                  <Shield size={11} className="text-aura-cyan" />
                  {form.role}
                </span>
                <span className="flex items-center gap-1.5 font-body text-xs text-slate-400">
                  <Clock size={11} className="text-slate-500" />
                  Last login: {lastLogin.toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 grid sm:grid-cols-2 gap-5">
          <div>
            <label className="aura-label">Full Name</label>
            <input
              className="aura-input"
              value={form.name}
              onChange={(e) => upd("name", e.target.value)}
            />
          </div>
          <div>
            <label className="aura-label">Job Title</label>
            <input
              className="aura-input"
              value={form.title}
              onChange={(e) => upd("title", e.target.value)}
            />
          </div>
          <div>
            <label className="aura-label">Email Address</label>
            <input
              className="aura-input"
              type="email"
              value={form.email}
              onChange={(e) => upd("email", e.target.value)}
            />
          </div>
          <div>
            <label className="aura-label">Phone</label>
            <input
              className="aura-input"
              value={form.phone}
              onChange={(e) => upd("phone", e.target.value)}
            />
          </div>
          <div>
            <label className="aura-label">Timezone</label>
            <div className="relative">
              <MapPin
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                className="aura-input pl-8"
                value={form.timezone}
                onChange={(e) => upd("timezone", e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="aura-label">Role</label>
            <input className="aura-input" value={form.role} disabled />
          </div>
        </div>
      </div>

      {/* Password change */}
      <div className="glass-card rounded-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-aura-cyan/10 bg-aura-blue/10">
          <div className="font-body font-semibold text-white text-sm">
            Change Password
          </div>
          <div className="font-body text-xs text-slate-500 mt-0.5">
            Minimum 8 characters
          </div>
        </div>
        <div className="p-6 grid sm:grid-cols-3 gap-5">
          <div>
            <label className="aura-label">Current Password</label>
            <input
              className="aura-input"
              type="password"
              value={passwords.current}
              onChange={(e) =>
                setPasswords((p) => ({ ...p, current: e.target.value }))
              }
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="aura-label">New Password</label>
            <input
              className="aura-input"
              type="password"
              value={passwords.next}
              onChange={(e) =>
                setPasswords((p) => ({ ...p, next: e.target.value }))
              }
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="aura-label">Confirm New Password</label>
            <input
              className="aura-input"
              type="password"
              value={passwords.confirm}
              onChange={(e) =>
                setPasswords((p) => ({ ...p, confirm: e.target.value }))
              }
              placeholder="••••••••"
            />
          </div>
        </div>
        <div className="px-6 py-4 border-t border-aura-cyan/10 flex justify-end">
          <button
            className="btn-outline"
            onClick={handlePasswordChange}
            disabled={pwLoading}
          >
            {pwLoading ? (
              <>
                <RefreshCw size={13} className="animate-spin" />
                Updating...
              </>
            ) : (
              <>Update Password</>
            )}
          </button>
        </div>
      </div>

      {/* Session info */}
      <div className="glass-card rounded-sm p-6">
        <div className="font-body font-semibold text-white text-sm mb-4">
          Session Information
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { label: "Last Login", val: lastLogin.toLocaleString() },
            { label: "Role", val: form.role },
            { label: "Timezone", val: form.timezone },
          ].map(({ label, val }) => (
            <div key={label}>
              <div className="aura-label">{label}</div>
              <div className="font-body text-sm text-slate-300">{val}</div>
            </div>
          ))}
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.msg}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
