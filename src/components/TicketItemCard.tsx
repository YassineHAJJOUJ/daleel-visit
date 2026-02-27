"use client";

import Image from "next/image";
import { CartItem } from "@/context/CartContext";
import TicketCounter from "@/components/TicketCounter";

type Props = {
  item: CartItem;
  onChange: (quantity: number) => void;
};

export default function TicketItemCard({ item, onChange }: Props) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm before:absolute before:-left-3 before:top-1/2 before:h-6 before:w-6 before:-translate-y-1/2 before:rounded-full before:bg-sand after:absolute after:-right-3 after:top-1/2 after:h-6 after:w-6 after:-translate-y-1/2 after:rounded-full after:bg-sand">
      <div className="grid gap-4 sm:grid-cols-[120px_1fr]">
        <div className="relative h-24 overflow-hidden rounded-xl">
          <Image src={item.image} alt={item.siteName} fill className="object-cover" />
        </div>
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-4 border-b border-dashed border-slate-300 pb-3">
            <div>
              <h3 className="font-semibold text-slate-900">{item.siteName}</h3>
              <p className="text-sm text-slate-600">{item.ticketType}</p>
            </div>
            <p className="font-semibold text-brand">{item.price} MAD</p>
          </div>
          <TicketCounter label="Quantity" value={item.quantity} price={item.price} onChange={onChange} />
        </div>
      </div>
    </div>
  );
}
