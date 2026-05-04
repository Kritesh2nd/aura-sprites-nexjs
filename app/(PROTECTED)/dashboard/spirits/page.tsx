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
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Toast from "@/components/ui/Toast";
import ConfirmModal from "@/components/ui/ConfirmModal";
import TagInput from "@/components/ui/TagInput";
import type { Spirit, FlavorProfile } from "@/types";
import { useAura } from "@/app/(context)/AuraContext";

const EMPTY_SPIRIT: Spirit = {
  id: "",
  name: "",
  shortName: "",
  slug: "",
  tagline: "",
  story: "",
  origin: "",
  abv: 40,
  color: "#E8F4FD",
  accentColor: "#0EA5E9",
  bottleGradient: "from-sky-400 via-blue-500 to-indigo-600",
  glowColor: "rgba(14, 165, 233, 0.4)",
  tastingNotes: [],
  flavorProfile: { nose: "", palate: "", finish: "" },
  whatMakesItDifferent: "",
  awards: [],
  servingSuggestion: "",
  pairsWith: [],
  visualEmoji: "🍾",
  badge: "",
  visible: true,
};

function SpiritForm({
  spirit,
  onSave,
  onCancel,
}: {
  spirit: Spirit;
  onSave: (s: Spirit) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<Spirit>({ ...spirit });
  const [section, setSection] = useState<"basic" | "flavor" | "arrays">(
    "basic",
  );
  const [loading, setLoading] = useState(false);

  const upd = (field: keyof Spirit, val: unknown) =>
    setForm((p) => ({ ...p, [field]: val }));
  const updFlavor = (field: keyof FlavorProfile, val: string) =>
    setForm((p) => ({
      ...p,
      flavorProfile: { ...p.flavorProfile, [field]: val },
    }));

  const handleSave = async () => {
    if (!form.name || !form.id) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    onSave(form);
  };

  const tabs = ["basic", "flavor", "arrays"] as const;
  const tabLabels = {
    basic: "Basic Info",
    flavor: "Flavor Profile",
    arrays: "Lists & Tags",
  };

  return (
    <div
      className="modal-overlay h-full"
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div className="modal-box max-w-2xl w-full">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-aura-cyan/10 sticky top-0 bg-(--aura-navy) z-50 ">
          <div className="">
            <div className="section-label mb-0.5">Spirits Manager</div>
            <h2 className="font-display text-2xl font-bold text-white">
              {spirit.id ? `Edit ${spirit.name}` : "Add New Spirit"}
            </h2>
          </div>
          <button className="btn-ghost p-2" onClick={onCancel}>
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-aura-cyan/10 px-6 z-10">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setSection(t)}
              className={`font-body text-xs tracking-wider uppercase py-3.5 px-4 border-b-2 transition-colors ${
                section === t
                  ? "border-aura-cyan text-aura-cyan"
                  : "border-transparent text-slate-500 hover:text-slate-300"
              }`}
            >
              {tabLabels[t]}
            </button>
          ))}
        </div>

        <div className="p-6 space-y-5">
          {/* Basic Info */}
          {section === "basic" && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="aura-label">ID (unique)</label>
                  <input
                    className="aura-input"
                    value={form.id}
                    onChange={(e) => upd("id", e.target.value)}
                    placeholder="vodka"
                  />
                </div>
                <div>
                  <label className="aura-label">Emoji</label>
                  <input
                    className="aura-input"
                    value={form.visualEmoji}
                    onChange={(e) => upd("visualEmoji", e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="aura-label">Full Name</label>
                  <input
                    className="aura-input"
                    value={form.name}
                    onChange={(e) => upd("name", e.target.value)}
                    placeholder="AURA Vodka"
                  />
                </div>
                <div>
                  <label className="aura-label">Short Name</label>
                  <input
                    className="aura-input"
                    value={form.shortName}
                    onChange={(e) => upd("shortName", e.target.value)}
                    placeholder="Vodka"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="aura-label">Slug (URL)</label>
                  <input
                    className="aura-input"
                    value={form.slug}
                    onChange={(e) => upd("slug", e.target.value)}
                    placeholder="vodka"
                  />
                </div>
                <div>
                  <label className="aura-label">Badge</label>
                  <input
                    className="aura-input"
                    value={form.badge}
                    onChange={(e) => upd("badge", e.target.value)}
                    placeholder="Ultra Premium"
                  />
                </div>
              </div>
              <div>
                <label className="aura-label">Tagline</label>
                <input
                  className="aura-input"
                  value={form.tagline}
                  onChange={(e) => upd("tagline", e.target.value)}
                  placeholder="Purity Redefined"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="aura-label">Origin Country</label>
                  <input
                    className="aura-input"
                    value={form.origin}
                    onChange={(e) => upd("origin", e.target.value)}
                  />
                </div>
                <div>
                  <label className="aura-label">ABV (%)</label>
                  <input
                    className="aura-input"
                    type="number"
                    min={0}
                    max={100}
                    value={form.abv}
                    onChange={(e) => upd("abv", Number(e.target.value))}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="aura-label">Accent Color</label>
                  <div className="flex gap-2">
                    <input
                      className="aura-input flex-1"
                      value={form.accentColor}
                      onChange={(e) => upd("accentColor", e.target.value)}
                    />
                    <input
                      type="color"
                      value={form.accentColor}
                      onChange={(e) => upd("accentColor", e.target.value)}
                      className="w-10 h-10 rounded-sm border border-aura-cyan/20 bg-transparent cursor-pointer"
                    />
                  </div>
                </div>
                <div>
                  <label className="aura-label">Background Color</label>
                  <div className="flex gap-2">
                    <input
                      className="aura-input flex-1"
                      value={form.color}
                      onChange={(e) => upd("color", e.target.value)}
                    />
                    <input
                      type="color"
                      value={form.color}
                      onChange={(e) => upd("color", e.target.value)}
                      className="w-10 h-10 rounded-sm border border-aura-cyan/20 bg-transparent cursor-pointer"
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="aura-label">Story</label>
                <textarea
                  className="aura-input resize-none"
                  rows={5}
                  value={form.story}
                  onChange={(e) => upd("story", e.target.value)}
                />
              </div>
              <div>
                <label className="aura-label">What Makes It Different</label>
                <textarea
                  className="aura-input resize-none"
                  rows={3}
                  value={form.whatMakesItDifferent}
                  onChange={(e) => upd("whatMakesItDifferent", e.target.value)}
                />
              </div>
              <div>
                <label className="aura-label">Serving Suggestion</label>
                <input
                  className="aura-input"
                  value={form.servingSuggestion}
                  onChange={(e) => upd("servingSuggestion", e.target.value)}
                />
              </div>
            </>
          )}

          {/* Flavor Profile */}
          {section === "flavor" && (
            <div className="space-y-5">
              {(["nose", "palate", "finish"] as const).map((key) => (
                <div key={key}>
                  <label className="aura-label capitalize">{key}</label>
                  <textarea
                    className="aura-input resize-none"
                    rows={3}
                    value={form.flavorProfile[key]}
                    onChange={(e) => updFlavor(key, e.target.value)}
                    placeholder={`Describe the ${key}...`}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Arrays */}
          {section === "arrays" && (
            <div className="space-y-5">
              <TagInput
                label="Tasting Notes"
                values={form.tastingNotes}
                onChange={(v) => upd("tastingNotes", v)}
                placeholder="e.g. Crisp, Smoky, Vanilla..."
              />
              <TagInput
                label="Awards"
                values={form.awards}
                onChange={(v) => upd("awards", v)}
                placeholder="e.g. World Spirits Gold 2024"
              />
              <TagInput
                label="Pairs With"
                values={form.pairsWith}
                onChange={(v) => upd("pairsWith", v)}
                placeholder="e.g. Caviar, Salmon..."
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-5 border-t border-aura-cyan/10 sticky bottom-0 bg-(--aura-navy)">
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
              disabled={loading || !form.name || !form.id}
            >
              {loading ? (
                <>
                  <RefreshCw size={13} className="animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save size={13} />
                  <span>Save Spirit</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SpiritsPage() {
  const { sprites: SpritesData } = useAura();
  const [spirits, setSpirits] = useState<Spirit[]>(SpritesData);
  const [editing, setEditing] = useState<Spirit | null>(null);
  const [adding, setAdding] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Spirit | null>(null);
  const [toast, setToast] = useState<{
    msg: string;
    type: "success" | "error";
  } | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") =>
    setToast({ msg, type });

  const toggleVisible = (id: string) => {
    setSpirits((prev) =>
      prev.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)),
    );
    showToast("Visibility updated");
  };

  const handleSave = (updated: Spirit) => {
    setSpirits((prev) => {
      const idx = prev.findIndex((s) => s.id === updated.id);
      if (idx >= 0) return prev.map((s) => (s.id === updated.id ? updated : s));
      return [...prev, updated];
    });
    setEditing(null);
    setAdding(false);
    showToast(
      adding ? "Spirit added successfully" : "Spirit updated successfully",
    );
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setSpirits((prev) => prev.filter((s) => s.id !== deleteTarget.id));
    setDeleteTarget(null);
    showToast("Spirit removed", "error");
  };

  return (
    <div className="page-enter space-y-6 h-full">
      <PageHeader
        label="Content Management"
        title="Spirits"
        subtitle={`${spirits.filter((s) => s.visible).length} of ${spirits.length} spirits visible on website`}
        actions={
          <button className="btn-primary" onClick={() => setAdding(true)}>
            <Plus size={14} />
            <span>Add Spirit</span>
          </button>
        }
      />

      {/* Spirits list */}
      <div className="space-y-3">
        {spirits.map((spirit) => (
          <div
            key={spirit.id}
            className={`glass-card rounded-sm overflow-hidden transition-all ${!spirit.visible ? "opacity-60" : ""}`}
          >
            {/* Row */}
            <div className="flex items-center gap-4 px-6 py-4">
              {/* Emoji + color dot */}
              <div
                className="w-12 h-12 rounded-sm flex items-center justify-center text-2xl flex-shrink-0"
                style={{
                  background: `${spirit.accentColor}20`,
                  border: `1px solid ${spirit.accentColor}30`,
                }}
              >
                {spirit.visualEmoji}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-display text-lg font-bold text-white">
                    {spirit.name}
                  </span>
                  <span
                    className="text-xs font-body px-2 py-0.5 rounded-sm"
                    style={{
                      background: `${spirit.accentColor}20`,
                      color: spirit.accentColor,
                    }}
                  >
                    {spirit.badge}
                  </span>
                  <span
                    className={spirit.visible ? "badge-active" : "badge-hidden"}
                  >
                    {spirit.visible ? "Visible" : "Hidden"}
                  </span>
                </div>
                <div className="font-body text-xs text-slate-500 mt-0.5 flex gap-4">
                  <span>{spirit.origin}</span>
                  <span>{spirit.abv}% ABV</span>
                  <span>{spirit.tastingNotes.slice(0, 3).join(", ")}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  className="btn-ghost p-2"
                  onClick={() => toggleVisible(spirit.id)}
                  title={spirit.visible ? "Hide" : "Show"}
                >
                  {spirit.visible ? (
                    <Eye size={15} className="text-aura-green" />
                  ) : (
                    <EyeOff size={15} className="text-slate-500" />
                  )}
                </button>
                <button
                  className="btn-ghost p-2"
                  onClick={() => setEditing(spirit)}
                  title="Edit"
                >
                  <Edit2 size={15} className="text-aura-cyan" />
                </button>
                <button
                  className="btn-ghost p-2"
                  onClick={() => setDeleteTarget(spirit)}
                  title="Delete"
                >
                  <Trash2 size={15} className="text-red-400" />
                </button>
                <button
                  className="btn-ghost p-2"
                  onClick={() =>
                    setExpanded(expanded === spirit.id ? null : spirit.id)
                  }
                >
                  {expanded === spirit.id ? (
                    <ChevronUp size={15} />
                  ) : (
                    <ChevronDown size={15} />
                  )}
                </button>
              </div>
            </div>

            {/* Expanded details */}
            {expanded === spirit.id && (
              <div className="border-t border-aura-cyan/10 px-6 py-5 bg-aura-deep/30 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <div>
                  <div className="aura-label">Tagline</div>
                  <div className="font-body text-sm text-slate-300 italic">
                    &ldquo;{spirit.tagline}&rdquo;
                  </div>
                </div>
                <div>
                  <div className="aura-label">Serving Suggestion</div>
                  <div className="font-body text-sm text-slate-300">
                    {spirit.servingSuggestion}
                  </div>
                </div>
                <div>
                  <div className="aura-label">Pairs With</div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {spirit.pairsWith.map((p) => (
                      <span key={p} className="tag-pill">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="aura-label">Tasting Notes</div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {spirit.tastingNotes.map((n) => (
                      <span key={n} className="tag-pill">
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="aura-label">Awards</div>
                  <ul className="space-y-1 mt-1">
                    {spirit.awards.map((a) => (
                      <li
                        key={a}
                        className="font-body text-xs text-slate-400 flex items-center gap-1.5"
                      >
                        <span className="w-1 h-1 rounded-full bg-aura-gold flex-shrink-0" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="aura-label">Flavor — Nose</div>
                  <div className="font-body text-xs text-slate-400 leading-relaxed">
                    {spirit.flavorProfile.nose}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty state */}
      {spirits.length === 0 && (
        <div className="glass-card rounded-sm p-16 text-center">
          <div className="text-5xl mb-4">🍾</div>
          <div className="font-display text-2xl font-bold text-white mb-2">
            No Spirits Yet
          </div>
          <p className="font-body text-sm text-slate-400 mb-6">
            Add your first spirit to get started
          </p>
          <button className="btn-primary" onClick={() => setAdding(true)}>
            <Plus size={14} />
            <span>Add Spirit</span>
          </button>
        </div>
      )}

      {/* Modals */}
      {(editing || adding) && (
        <SpiritForm
          spirit={editing ?? { ...EMPTY_SPIRIT }}
          onSave={handleSave}
          onCancel={() => {
            setEditing(null);
            setAdding(false);
          }}
        />
      )}

      {deleteTarget && (
        <ConfirmModal
          title="Delete Spirit"
          message={`Are you sure you want to remove "${deleteTarget.name}"? This cannot be undone.`}
          confirmLabel="Delete"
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
