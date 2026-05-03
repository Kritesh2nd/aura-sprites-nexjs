"use client";
import { useEffect, useRef, useState } from "react";

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${centered ? "text-center" : ""} mb-16`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      {label && (
        <div className={`section-label mb-4 ${centered ? "justify-center" : ""}`}>
          {label}
        </div>
      )}
      <h2
        className={`font-display font-bold leading-tight ${
          light ? "text-white" : "text-white"
        }`}
        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {subtitle && (
        <p
          className={`font-body mt-4 leading-relaxed max-w-2xl ${
            centered ? "mx-auto" : ""
          } ${light ? "text-slate-300" : "text-slate-400"}`}
          style={{ fontSize: "clamp(0.9rem, 2vw, 1.05rem)" }}
        >
          {subtitle}
        </p>
      )}
      {centered && (
        <div className="divider mt-6" />
      )}
    </div>
  );
}
