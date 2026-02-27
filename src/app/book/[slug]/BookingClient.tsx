"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ImageCarousel from "@/components/ImageCarousel";
import Chip from "@/components/Chip";
import Button from "@/components/Button";
import DatePickerModal from "@/components/DatePickerModal";
import TicketCounter from "@/components/TicketCounter";
import Modal from "@/components/Modal";
import { Site } from "@/types/site";
import { useCart } from "@/context/CartContext";

export default function BookingClient({ site }: { site: Site }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [date, setDate] = useState("");
  const [openDate, setOpenDate] = useState(false);
  const [openAdded, setOpenAdded] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const totalQuantity = Object.values(quantities).reduce((a, b) => a + b, 0);

  const handleAddToCart = () => {
    if (!date || totalQuantity === 0) return;

    site.admissions.forEach((adm) => {
      const qty = quantities[adm.label] ?? 0;
      if (qty > 0) {
        addItem({
          id: `${site.slug}-${adm.label}-${date}`,
          siteSlug: site.slug,
          siteName: site.name,
          image: site.images[0],
          ticketType: adm.label,
          price: adm.price,
          quantity: qty,
          date
        });
      }
    });

    setOpenAdded(true);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-5">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Plan", href: "/plan" }, { label: site.name }]} />
        <Link href="/plan" className="text-sm text-brand underline">← Back to planning</Link>
        <h1 className="text-3xl font-black">{site.name}</h1>
        <ImageCarousel images={site.images} alt={site.name} />
        <p className="text-slate-700">{site.description}</p>
        <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">Map of the site placeholder</div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h3 className="font-bold">Audio-guide explained</h3>
          <ul className="mt-2 text-sm text-slate-600">{site.audioGuideHighlights.map((h) => <li key={h}>• {h}</li>)}</ul>
        </div>
        <div className="flex flex-wrap gap-2">{site.prohibitedIcons.map((rule) => <Chip key={rule} label={rule} />)}</div>
      </div>

      <aside className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-24">
        <h2 className="text-xl font-bold">Book your tickets</h2>
        <Button variant="outline" className="w-full justify-start" onClick={() => setOpenDate(true)}>
          {date ? `Date: ${date}` : "Pick a date"}
        </Button>
        <div className="space-y-2">
          {site.admissions.map((ticket) => (
            <TicketCounter
              key={ticket.label}
              label={ticket.label}
              value={quantities[ticket.label] ?? 0}
              price={ticket.price}
              onChange={(value) => setQuantities((prev) => ({ ...prev, [ticket.label]: value }))}
            />
          ))}
        </div>
        <Button className="w-full" onClick={handleAddToCart}>Add to cart</Button>
        <p className="text-xs text-slate-500">Select a date and at least one ticket category.</p>
      </aside>

      <DatePickerModal isOpen={openDate} onClose={() => setOpenDate(false)} onSelect={setDate} />
      <Modal isOpen={openAdded} onClose={() => setOpenAdded(false)} title="Tickets added to cart">
        <div className="space-y-3">
          <p>Your tickets for {site.name} are in the cart.</p>
          <div className="flex gap-2">
            <Button className="flex-1" onClick={() => router.push("/cart")}>Go to cart</Button>
            <Button className="flex-1" variant="outline" onClick={() => setOpenAdded(false)}>Continue booking</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
