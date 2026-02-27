"use client";

import Button from "@/components/Button";

type TicketCounterProps = {
  label: string;
  value: number;
  price: number;
  onChange: (value: number) => void;
};

export default function TicketCounter({ label, value, price, onChange }: TicketCounterProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3">
      <div>
        <p className="font-medium text-slate-800">{label}</p>
        <p className="text-sm text-slate-500">{price} MAD</p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" className="h-8 w-8 px-0" onClick={() => onChange(Math.max(0, value - 1))}>-</Button>
        <span className="w-6 text-center font-semibold">{value}</span>
        <Button variant="outline" className="h-8 w-8 px-0" onClick={() => onChange(value + 1)}>+</Button>
      </div>
    </div>
  );
}
