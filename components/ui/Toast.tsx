"use client";
import { useEffect } from "react";
import { CheckCircle, XCircle, X } from "lucide-react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
  duration?: number;
}

export default function Toast({ message, type = "success", onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [onClose, duration]);

  return (
    <div className={`toast toast-${type}`}>
      {type === "success" && <CheckCircle size={16} className="text-aura-green flex-shrink-0" />}
      {type === "error" && <XCircle size={16} className="text-red-400 flex-shrink-0" />}
      <span>{message}</span>
      <button onClick={onClose} className="ml-4 text-slate-500 hover:text-white transition-colors">
        <X size={14} />
      </button>
    </div>
  );
}
