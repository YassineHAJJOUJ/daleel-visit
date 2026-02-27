import { cn } from "@/lib/utils";

type ChipProps = {
  label: string;
  active?: boolean;
  onClick?: () => void;
};

export default function Chip({ label, active, onClick }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
        active ? "border-brand bg-brand text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
      )}
    >
      {label}
    </button>
  );
}
