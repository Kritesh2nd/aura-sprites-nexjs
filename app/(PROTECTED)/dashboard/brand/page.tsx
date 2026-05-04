"use client";
import { useEffect, useState } from "react";
import {
  Save,
  RefreshCw,
  Globe,
  Mail,
  Phone,
  MapPin,
  Share2 as Instagram,
  Users as Facebook,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Toast from "@/components/ui/Toast";
import type { Brand } from "@/types";
import { useAura } from "@/app/(context)/AuraContext";
import { updateBrand } from "./action";

const Field = ({
  label,
  field,
  multiline = false,
  icon,
  form,
  update,
}: {
  label: string;
  field: keyof Brand;
  multiline?: boolean;
  icon?: React.ReactNode;
  form: Brand;
  update: (field: keyof Brand, value: string) => void;
}) => (
  <div>
    <label className="aura-label">{label}</label>
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
          {icon}
        </div>
      )}
      {multiline ? (
        <textarea
          value={form[field] as string}
          onChange={(e) => update(field, e.target.value)}
          rows={4}
          className="aura-input resize-none"
        />
      ) : (
        <input
          type="text"
          value={form[field] as string}
          onChange={(e) => update(field, e.target.value)}
          className={`aura-input ${icon ? "pl-9" : ""}`}
        />
      )}
    </div>
  </div>
);

export default function BrandPage() {
  const { brandData, setBrandData } = useAura();
  const [form, setForm] = useState<Brand>({ ...brandData });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{
    msg: string;
    type: "success" | "error";
  } | null>(null);
  const [dirty, setDirty] = useState(false);

  const update = (field: keyof Brand, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setDirty(true);
  };

  const handleSave = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    // TODO: replace with API call
    // await fetch('/api/brand', { method: 'PUT', body: JSON.stringify(form) });
    const { id, createdAt, updatedAt, ...cleanData } = form;

    const res = await updateBrand(cleanData);
    setLoading(false);
    setDirty(false);
    setToast({ msg: "Brand settings saved successfully", type: "success" });
  };

  const handleReset = () => {
    setForm({ ...brandData });
    setDirty(false);
  };

  useEffect(() => {
    // console.log("brandData i pro layout", brandData);
    setForm(brandData);
  }, [brandData]);

  return (
    <div className="page-enter space-y-6 max-w-4xl">
      <PageHeader
        label="Settings"
        title="Brand Settings"
        subtitle="Manage your brand identity, contact info and social presence"
        actions={
          <div className="flex gap-3">
            {dirty && (
              <button className="btn-ghost" onClick={handleReset}>
                <RefreshCw size={14} />
                Reset
              </button>
            )}
            <button
              className="btn-primary"
              onClick={handleSave}
              disabled={loading || !dirty}
            >
              {loading ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save size={14} />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        }
      />

      {dirty && (
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-sm bg-aura-gold/10 border border-aura-gold/25 text-aura-gold font-body text-xs">
          <div className="w-1.5 h-1.5 rounded-full bg-aura-gold" />
          You have unsaved changes
        </div>
      )}

      {/* Identity */}
      <div className="glass-card rounded-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-aura-cyan/10 bg-aura-cyan/5">
          <div className="font-body font-semibold text-white text-sm">
            Brand Identity
          </div>
          <div className="font-body text-xs text-slate-500 mt-0.5">
            Core brand name and messaging
          </div>
        </div>
        <div className="p-6 grid sm:grid-cols-2 gap-5">
          <Field label="Brand Name" field="name" form={form} update={update} />
          <Field
            label="Founded Year"
            field="founded"
            form={form}
            update={update}
          />
          <Field label="Origin" field="origin" form={form} update={update} />
          <div className="sm:col-span-2">
            <Field
              label="Tagline"
              field="tagline"
              form={form}
              update={update}
            />
          </div>
          <div className="sm:col-span-2">
            <Field
              label="Sub-Tagline"
              field="subTagline"
              form={form}
              update={update}
            />
          </div>
          <div className="sm:col-span-2">
            <Field
              label="Brand Description"
              field="description"
              multiline
              form={form}
              update={update}
            />
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="glass-card rounded-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-aura-cyan/10 bg-aura-green/5">
          <div className="font-body font-semibold text-white text-sm">
            Contact Information
          </div>
          <div className="font-body text-xs text-slate-500 mt-0.5">
            Public-facing contact details
          </div>
        </div>
        <div className="p-6 grid sm:grid-cols-2 gap-5">
          <Field
            label="Email Address"
            field="email"
            icon={<Mail size={14} />}
            form={form}
            update={update}
          />
          <Field
            label="Phone Number"
            field="phone"
            icon={<Phone size={14} />}
            form={form}
            update={update}
          />
          <div className="sm:col-span-2">
            <Field
              label="Address"
              field="address"
              icon={<MapPin size={14} />}
              form={form}
              update={update}
            />
          </div>
        </div>
      </div>

      {/* Social */}
      <div className="glass-card rounded-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-aura-cyan/10 bg-purple-500/5">
          <div className="font-body font-semibold text-white text-sm">
            Social Media
          </div>
          <div className="font-body text-xs text-slate-500 mt-0.5">
            Social profile handles and page names
          </div>
        </div>
        <div className="p-6 grid sm:grid-cols-2 gap-5">
          <Field
            label="Instagram Handle"
            field="instagram"
            icon={<Instagram size={14} />}
            form={form}
            update={update}
          />
          <Field
            label="Facebook Page"
            field="facebook"
            icon={<Facebook size={14} />}
            form={form}
            update={update}
          />
        </div>
      </div>

      {/* Preview */}
      <div className="glass-card rounded-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-aura-cyan/10">
          <div className="font-body font-semibold text-white text-sm">
            Preview
          </div>
          <div className="font-body text-xs text-slate-500 mt-0.5">
            How brand info appears on the website
          </div>
        </div>
        <div className="p-6 space-y-3">
          <div>
            <div className="font-display text-4xl font-bold gradient-text">
              {form.name}
            </div>
          </div>
          <div className="font-display italic text-xl text-slate-300">
            {form.tagline}
          </div>
          <div className="font-body text-sm text-slate-400">
            {form.subTagline}
          </div>
          <div className="aura-divider my-4" />
          <p className="font-body text-sm text-slate-400 leading-relaxed max-w-2xl">
            {form.description}
          </p>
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
