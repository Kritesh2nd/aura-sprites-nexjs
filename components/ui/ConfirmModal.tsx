"use client";
import { AlertTriangle } from "lucide-react";

interface ConfirmModalProps {
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  danger?: boolean;
}

export default function ConfirmModal({ title, message, confirmLabel = "Confirm", onConfirm, onCancel, danger = false }: ConfirmModalProps) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-box max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="p-8 text-center">
          <div className={`w-14 h-14 rounded-sm mx-auto mb-5 flex items-center justify-center ${danger ? "bg-red-500/10 border border-red-500/20" : "bg-aura-cyan/10 border border-aura-cyan/20"}`}>
            <AlertTriangle size={24} className={danger ? "text-red-400" : "text-aura-cyan"} />
          </div>
          <h3 className="font-display text-2xl font-bold text-white mb-3">{title}</h3>
          <p className="font-body text-sm text-slate-400 mb-8 leading-relaxed">{message}</p>
          <div className="flex gap-3 justify-center">
            <button className="btn-outline" onClick={onCancel}>Cancel</button>
            <button
              onClick={onConfirm}
              className={danger ? "btn-danger" : "btn-primary"}
            >
              <span>{confirmLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
