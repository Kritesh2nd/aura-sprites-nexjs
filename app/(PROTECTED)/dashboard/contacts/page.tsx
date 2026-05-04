"use client";
import { useState } from "react";
import {
  Star,
  Trash2,
  Mail,
  MailOpen,
  Search,
  Filter,
  X,
  RefreshCw,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Toast from "@/components/ui/Toast";
import ConfirmModal from "@/components/ui/ConfirmModal";
import type { Contact } from "@/types";
import { useAura } from "@/app/(context)/AuraContext";

function ContactModal({
  contact,
  onClose,
  onToggleStar,
  onMarkRead,
}: {
  contact: Contact;
  onClose: () => void;
  onToggleStar: (id: string) => void;
  onMarkRead: (id: string) => void;
}) {
  const date = new Date(contact.date);
  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box max-w-xl w-full">
        <div className="flex items-start justify-between px-6 py-5 border-b border-aura-cyan/10">
          <div className="flex-1 min-w-0 pr-4">
            <div className="section-label mb-1">Message Detail</div>
            <h2 className="font-display text-2xl font-bold text-white">
              {contact.subject}
            </h2>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              className="btn-ghost p-2"
              onClick={() => onToggleStar(contact.id)}
              title={contact.starred ? "Unstar" : "Star"}
            >
              <Star
                size={16}
                className={
                  contact.starred
                    ? "text-aura-gold fill-aura-gold"
                    : "text-slate-500"
                }
              />
            </button>
            <button className="btn-ghost p-2" onClick={onClose}>
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Sender info */}
          <div className="glass-card rounded-sm p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-sm bg-gradient-to-br from-aura-cyan/30 to-aura-green/30 flex items-center justify-center flex-shrink-0">
              <span className="font-display text-aura-cyan text-base font-bold">
                {contact.fullName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-body font-semibold text-white">
                {contact.fullName}
              </div>
              <div className="font-body text-sm text-aura-cyan">
                {contact.email}
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="font-body text-xs text-slate-500">
                {date.toLocaleDateString()}
              </div>
              <div className="font-body text-xs text-slate-600">
                {date.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>
          </div>

          {/* Subject */}
          <div>
            <div className="aura-label">Subject</div>
            <div className="font-body text-sm text-white">
              {contact.subject}
            </div>
          </div>

          {/* Message */}
          <div>
            <div className="aura-label">Message</div>
            <div className="aura-input min-h-32 h-auto leading-relaxed text-slate-300">
              {contact.message}
            </div>
          </div>
        </div>

        <div className="flex gap-3 justify-end px-6 py-5 border-t border-aura-cyan/10">
          {!contact.read && (
            <button
              className="btn-outline"
              onClick={() => {
                onMarkRead(contact.id);
                onClose();
              }}
            >
              <MailOpen size={13} />
              Mark as Read
            </button>
          )}
          <a
            href={`mailto:${contact.email}?subject=Re: ${encodeURIComponent(contact.subject)}`}
            className="btn-primary"
          >
            <Mail size={13} />
            <span>Reply via Email</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function ContactsPage() {
  const { contacts: contactsData } = useAura();
  const [contacts, setContacts] = useState<Contact[]>(contactsData);
  const [selected, setSelected] = useState<Contact | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Contact | null>(null);
  const [toast, setToast] = useState<{
    msg: string;
    type: "success" | "error";
  } | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "unread" | "starred">("all");
  const [bulkLoading, setBulkLoading] = useState(false);

  const showToast = (msg: string, type: "success" | "error" = "success") =>
    setToast({ msg, type });

  const toggleStar = (id: string) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, starred: !c.starred } : c)),
    );
  };

  const markRead = (id: string) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, read: true } : c)),
    );
  };

  const markAllRead = async () => {
    setBulkLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    setContacts((prev) => prev.map((c) => ({ ...c, read: true })));
    setBulkLoading(false);
    showToast("All messages marked as read");
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setContacts((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    setDeleteTarget(null);
    if (selected?.id === deleteTarget.id) setSelected(null);
    showToast("Message deleted", "error");
  };

  const filtered = contacts.filter((c) => {
    const matchSearch =
      !search ||
      c.fullName.toLowerCase().includes(search.toLowerCase()) ||
      c.subject.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === "all" ||
      (filter === "unread" && !c.read) ||
      (filter === "starred" && c.starred);
    return matchSearch && matchFilter;
  });

  const unreadCount = contacts.filter((c) => !c.read).length;

  return (
    <div className="page-enter space-y-6">
      <PageHeader
        label="Inbox"
        title="Contact Messages"
        subtitle={`${unreadCount} unread · ${contacts.length} total`}
        actions={
          <button
            className="btn-outline"
            onClick={markAllRead}
            disabled={bulkLoading || unreadCount === 0}
          >
            {bulkLoading ? (
              <RefreshCw size={13} className="animate-spin" />
            ) : (
              <MailOpen size={13} />
            )}
            Mark All Read
          </button>
        }
      />

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            type="text"
            placeholder="Search by name, subject or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="aura-input pl-9"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "unread", "starred"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2.5 rounded-sm font-body text-xs tracking-wider uppercase transition-all ${
                filter === f
                  ? "bg-aura-cyan/15 border border-aura-cyan/40 text-aura-cyan"
                  : "border border-white/10 text-slate-500 hover:border-aura-cyan/20 hover:text-slate-300"
              }`}
            >
              {f === "all"
                ? `All (${contacts.length})`
                : f === "unread"
                  ? `Unread (${unreadCount})`
                  : `Starred`}
            </button>
          ))}
        </div>
      </div>

      {/* Messages list */}
      <div className="glass-card rounded-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-16 text-center">
            <Mail size={32} className="text-slate-700 mx-auto mb-3" />
            <div className="font-body text-sm text-slate-500">
              No messages found
            </div>
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {filtered.map((c) => {
              const date = new Date(c.date);
              return (
                <div
                  key={c.id}
                  className={`flex items-start gap-4 px-6 py-4 cursor-pointer hover:bg-white/5 transition-colors group ${!c.read ? "bg-aura-cyan/3" : ""}`}
                  onClick={() => {
                    setSelected(c);
                    if (!c.read) markRead(c.id);
                  }}
                >
                  {/* Avatar */}
                  <div
                    className={`w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5 ${!c.read ? "bg-aura-cyan/20" : "bg-aura-blue/20"}`}
                  >
                    <span
                      className={`font-display text-xs font-bold ${!c.read ? "text-aura-cyan" : "text-slate-400"}`}
                    >
                      {c.fullName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span
                        className={`font-body text-sm ${!c.read ? "text-white font-semibold" : "text-slate-300"}`}
                      >
                        {c.fullName}
                      </span>
                      {!c.read && (
                        <span className="badge-unread text-[9px] px-1.5 py-0">
                          New
                        </span>
                      )}
                    </div>
                    <div
                      className={`font-body text-sm ${!c.read ? "text-slate-200" : "text-slate-400"}`}
                    >
                      {c.subject}
                    </div>
                    <div className="font-body text-xs text-slate-600 truncate mt-0.5">
                      {c.message.slice(0, 80)}...
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <div className="font-body text-xs text-slate-600">
                      {date.toLocaleDateString([], {
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        className="p-1.5 hover:text-aura-gold transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStar(c.id);
                        }}
                      >
                        <Star
                          size={13}
                          className={
                            c.starred
                              ? "text-aura-gold fill-aura-gold"
                              : "text-slate-600"
                          }
                        />
                      </button>
                      <button
                        className="p-1.5 hover:text-red-400 transition-colors text-slate-600"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteTarget(c);
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: "Total Messages",
            val: contacts.length,
            color: "text-slate-300",
          },
          { label: "Unread", val: unreadCount, color: "text-aura-cyan" },
          {
            label: "Starred",
            val: contacts.filter((c) => c.starred).length,
            color: "text-aura-gold",
          },
        ].map(({ label, val, color }) => (
          <div key={label} className="glass-card rounded-sm p-4 text-center">
            <div className={`font-display text-3xl font-bold ${color}`}>
              {val}
            </div>
            <div className="font-body text-xs text-slate-500 uppercase tracking-wider mt-1">
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Modals */}
      {selected && (
        <ContactModal
          contact={selected}
          onClose={() => setSelected(null)}
          onToggleStar={(id) => {
            toggleStar(id);
            setSelected((p) => (p ? { ...p, starred: !p.starred } : p));
          }}
          onMarkRead={(id) => {
            markRead(id);
            setSelected((p) => (p ? { ...p, read: true } : p));
          }}
        />
      )}

      {deleteTarget && (
        <ConfirmModal
          title="Delete Message"
          message={`Delete message from "${deleteTarget.fullName}"? This cannot be undone.`}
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
