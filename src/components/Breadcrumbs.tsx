import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
      {items.map((item, idx) => (
        <div key={item.label} className="flex items-center gap-2">
          {item.href ? <Link href={item.href} className="hover:text-brand">{item.label}</Link> : <span>{item.label}</span>}
          {idx < items.length - 1 && <ChevronRight size={16} />}
        </div>
      ))}
    </nav>
  );
}
