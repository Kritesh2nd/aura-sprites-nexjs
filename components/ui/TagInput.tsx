"use client";
import { useState, KeyboardEvent } from "react";
import { X, Plus } from "lucide-react";

interface TagInputProps {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}

export default function TagInput({ label, values, onChange, placeholder = "Type and press Enter" }: TagInputProps) {
  const [input, setInput] = useState("");

  const add = () => {
    const v = input.trim();
    if (v && !values.includes(v)) {
      onChange([...values, v]);
    }
    setInput("");
  };

  const remove = (idx: number) => {
    onChange(values.filter((_, i) => i !== idx));
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") { e.preventDefault(); add(); }
    if (e.key === "Backspace" && !input && values.length) {
      remove(values.length - 1);
    }
  };

  return (
    <div>
      <label className="aura-label">{label}</label>
      <div className="aura-input min-h-[44px] h-auto flex flex-wrap gap-2 items-center cursor-text" style={{ paddingTop: "8px", paddingBottom: "8px" }}>
        {values.map((v, i) => (
          <span key={i} className="tag-pill flex-shrink-0">
            {v}
            <button type="button" onClick={() => remove(i)} className="hover:text-red-400 transition-colors">
              <X size={10} />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKey}
          placeholder={values.length === 0 ? placeholder : ""}
          className="flex-1 min-w-24 bg-transparent outline-none text-slate-300 placeholder-slate-600 text-sm font-body"
        />
      </div>
      <p className="text-xs text-slate-600 mt-1.5">Press Enter to add · Backspace to remove last</p>
    </div>
  );
}
