"use client";
import { useState } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Save,
  X,
  RefreshCw,
  Link2,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Toast from "@/components/ui/Toast";
import ConfirmModal from "@/components/ui/ConfirmModal";
import TagInput from "@/components/ui/TagInput";
import type { Director } from "@/types";
import { useAura } from "@/app/(context)/AuraContext";

const EMPTY_DIRECTOR: Director = {
  id: Date.now(),
  name: "",
  title: "",
  since: "",
  image: null,
  initials: "",
  bio: "",
  quote: "",
  expertise: [],
  linkedin: "#",
  visible: true,
};

const AVATAR_COLORS = [
  "from-aura-cyan to-aura-blue",
  "from-aura-green to-aura-teal",
  "from-purple-500 to-aura-blue",
  "from-amber-500 to-orange-600",
  "from-aura-teal to-aura-green",
  "from-pink-500 to-purple-600",
];

function DirectorForm({
  director,
  onSave,
  onCancel,
}: {
  director: Director;
  onSave: (d: Director) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<Director>({ ...director });
  const [loading, setLoading] = useState(false);

  const upd = (field: keyof Director, val: unknown) =>
    setForm((p) => ({ ...p, [field]: val }));

  const autoInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const handleNameChange = (name: string) => {
    setForm((p) => ({
      ...p,
      name,
      initials: p.initials || autoInitials(name),
    }));
  };

  const handleSave = async () => {
    if (!form.name || !form.title) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    onSave(form);
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div className="modal-box max-w-xl w-full">
        <div className="flex items-center justify-between px-6 py-5 border-b border-aura-cyan/10 sticky top-0 bg-aura-navy z-10">
          <div>
            <div className="section-label mb-0.5">Directors Manager</div>
            <h2 className="font-display text-2xl font-bold text-white">
              {director.name ? `Edit — ${director.name}` : "Add New Director"}
            </h2>
          </div>
          <button className="btn-ghost p-2" onClick={onCancel}>
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Avatar preview */}
          <div className="flex items-center gap-4">
            <div
              className={`w-16 h-16 rounded-sm bg-gradient-to-br ${AVATAR_COLORS[form.id % AVATAR_COLORS.length]} flex items-center justify-center`}
            >
              <span className="font-display text-white text-xl font-bold">
                {form.initials || "?"}
              </span>
            </div>
            <div className="flex-1">
              <label className="aura-label">Initials (auto-filled)</label>
              <input
                className="aura-input"
                maxLength={3}
                value={form.initials}
                onChange={(e) => upd("initials", e.target.value.toUpperCase())}
                placeholder="AM"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="aura-label">Full Name</label>
              <input
                className="aura-input"
                value={form.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Sir Alistair Montgomery"
              />
            </div>
            <div>
              <label className="aura-label">Title / Role</label>
              <input
                className="aura-input"
                value={form.title}
                onChange={(e) => upd("title", e.target.value)}
                placeholder="Chairman & Founder"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="aura-label">Since (Year)</label>
              <input
                className="aura-input"
                value={form.since}
                onChange={(e) => upd("since", e.target.value)}
                placeholder="1987"
              />
            </div>
            <div>
              <label className="aura-label">LinkedIn URL</label>
              <div className="relative">
                <Link2
                  size={13}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  className="aura-input pl-8"
                  value={form.linkedin}
                  onChange={(e) => upd("linkedin", e.target.value)}
                  placeholder="https://linkedin.com/in/..."
                />
              </div>
            </div>
          </div>

          <div>
            <label className="aura-label">Biography</label>
            <textarea
              className="aura-input resize-none"
              rows={4}
              value={form.bio}
              onChange={(e) => upd("bio", e.target.value)}
              placeholder="A short professional biography..."
            />
          </div>

          <div>
            <label className="aura-label">Quote</label>
            <input
              className="aura-input"
              value={form.quote}
              onChange={(e) => upd("quote", e.target.value)}
              placeholder="A memorable quote from this director..."
            />
          </div>

          <TagInput
            label="Areas of Expertise"
            values={form.expertise}
            onChange={(v) => upd("expertise", v)}
            placeholder="e.g. Master Distillation, Brand Strategy..."
          />
        </div>

        <div className="flex items-center justify-between px-6 py-5 border-t border-aura-cyan/10 sticky bottom-0 bg-aura-navy">
          <div className="flex items-center gap-3">
            <span className="font-body text-xs text-slate-500">
              Visible on website
            </span>
            <button
              type="button"
              onClick={() => upd("visible", !form.visible)}
              className={`relative w-10 h-5 rounded-full transition-colors ${form.visible ? "bg-aura-green" : "bg-slate-700"}`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.visible ? "translate-x-5" : "translate-x-0.5"}`}
              />
            </button>
          </div>
          <div className="flex gap-3">
            <button className="btn-outline" onClick={onCancel}>
              Cancel
            </button>
            <button
              className="btn-primary"
              onClick={handleSave}
              disabled={loading || !form.name || !form.title}
            >
              {loading ? (
                <>
                  <RefreshCw size={13} className="animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save size={13} />
                  <span>Save Director</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DirectorsPage() {
  const { directors: directorsData } = useAura();
  const [directors, setDirectors] = useState<Director[]>(directorsData);
  const [editing, setEditing] = useState<Director | null>(null);
  const [adding, setAdding] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Director | null>(null);
  const [toast, setToast] = useState<{
    msg: string;
    type: "success" | "error";
  } | null>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") =>
    setToast({ msg, type });

  const toggleVisible = (id: number) => {
    setDirectors((prev) =>
      prev.map((d) => (d.id === id ? { ...d, visible: !d.visible } : d)),
    );
    showToast("Visibility updated");
  };

  const handleSave = (updated: Director) => {
    setDirectors((prev) => {
      const idx = prev.findIndex((d) => d.id === updated.id);
      if (idx >= 0) return prev.map((d) => (d.id === updated.id ? updated : d));
      return [...prev, { ...updated, id: Date.now() }];
    });
    setEditing(null);
    setAdding(false);
    showToast(adding ? "Director added" : "Director updated");
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setDirectors((prev) => prev.filter((d) => d.id !== deleteTarget.id));
    setDeleteTarget(null);
    showToast("Director removed", "error");
  };

  return (
    <div className="page-enter space-y-6">
      <PageHeader
        label="Content Management"
        title="Directors"
        subtitle={`${directors.filter((d) => d.visible).length} of ${directors.length} directors visible on website`}
        actions={
          <button className="btn-primary" onClick={() => setAdding(true)}>
            <Plus size={14} />
            <span>Add Director</span>
          </button>
        }
      />

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {directors.map((d, i) => (
          <div
            key={d.id}
            className={`glass-card rounded-sm overflow-hidden glass-card-hover transition-all ${!d.visible ? "opacity-50" : ""}`}
          >
            {/* Card header */}
            <div className="p-5 border-b border-aura-cyan/10">
              <div className="flex items-start gap-3">
                <div
                  className={`w-14 h-14 rounded-sm bg-gradient-to-br ${AVATAR_COLORS[i % AVATAR_COLORS.length]} flex items-center justify-center flex-shrink-0`}
                >
                  <span className="font-display text-white text-lg font-bold">
                    {d.initials}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-display text-lg font-bold text-white leading-tight">
                    {d.name}
                  </div>
                  <div className="font-body text-xs text-aura-cyan uppercase tracking-wider mt-0.5">
                    {d.title}
                  </div>
                  <div className="font-body text-xs text-slate-500 mt-0.5">
                    Since {d.since}
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="p-5">
              <p className="font-body text-xs text-slate-400 leading-relaxed mb-3 line-clamp-3">
                {d.bio}
              </p>
              <blockquote className="border-l border-aura-cyan/30 pl-3 mb-4">
                <p className="font-display italic text-xs text-slate-300">
                  &ldquo;{d.quote}&rdquo;
                </p>
              </blockquote>
              <div className="flex flex-wrap gap-1.5">
                {d.expertise.map((e) => (
                  <span key={e} className="tag-pill text-[10px]">
                    {e}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="px-5 py-3 border-t border-aura-cyan/10 flex items-center justify-between">
              <span className={d.visible ? "badge-active" : "badge-hidden"}>
                {d.visible ? "Visible" : "Hidden"}
              </span>
              <div className="flex gap-1">
                <button
                  className="btn-ghost p-2"
                  onClick={() => toggleVisible(d.id)}
                  title={d.visible ? "Hide" : "Show"}
                >
                  {d.visible ? (
                    <Eye size={14} className="text-aura-green" />
                  ) : (
                    <EyeOff size={14} className="text-slate-500" />
                  )}
                </button>
                <button
                  className="btn-ghost p-2"
                  onClick={() => setEditing(d)}
                  title="Edit"
                >
                  <Edit2 size={14} className="text-aura-cyan" />
                </button>
                <button
                  className="btn-ghost p-2"
                  onClick={() => setDeleteTarget(d)}
                  title="Delete"
                >
                  <Trash2 size={14} className="text-red-400" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Add card */}
        <button
          onClick={() => setAdding(true)}
          className="glass-card rounded-sm p-8 flex flex-col items-center justify-center gap-3 border-2 border-dashed border-aura-cyan/20 hover:border-aura-cyan/40 hover:bg-aura-cyan/5 transition-all cursor-pointer group min-h-64"
        >
          <div className="w-12 h-12 rounded-sm bg-aura-cyan/10 border border-aura-cyan/20 flex items-center justify-center group-hover:bg-aura-cyan/20 transition-colors">
            <Plus size={20} className="text-aura-cyan" />
          </div>
          <div className="font-body text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
            Add Director
          </div>
        </button>
      </div>

      {/* Modals */}
      {(editing || adding) && (
        <DirectorForm
          director={editing ?? { ...EMPTY_DIRECTOR, id: Date.now() }}
          onSave={handleSave}
          onCancel={() => {
            setEditing(null);
            setAdding(false);
          }}
        />
      )}

      {deleteTarget && (
        <ConfirmModal
          title="Remove Director"
          message={`Remove "${deleteTarget.name}" from the board? This action cannot be undone.`}
          confirmLabel="Remove"
          danger
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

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
