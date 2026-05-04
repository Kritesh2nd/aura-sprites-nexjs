import { ReactNode } from "react";

interface PageHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export default function PageHeader({ label, title, subtitle, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
      <div>
        {label && <div className="section-label mb-2">{label}</div>}
        <h1 className="font-display text-3xl font-bold text-white">{title}</h1>
        {subtitle && <p className="font-body text-sm text-slate-400 mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-3 flex-shrink-0">{actions}</div>}
    </div>
  );
}
