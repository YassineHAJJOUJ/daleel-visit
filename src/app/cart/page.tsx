"use client";

import { useRouter } from "next/navigation";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";
import OrderSummary from "@/components/OrderSummary";
import TicketItemCard from "@/components/TicketItemCard";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const router = useRouter();
  const { items, updateItem, subtotal } = useCart();

  return (
    <Container className="py-10">
      <div className="space-y-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
        <h1 className="text-3xl font-black">Your cart</h1>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {items.length === 0 ? (
              <p className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">Your cart is empty.</p>
            ) : (
              items.map((item) => (
                <TicketItemCard key={item.id} item={item} onChange={(quantity) => updateItem(item.id, quantity)} />
              ))
            )}
          </div>
          <OrderSummary subtotal={subtotal} total={subtotal} ctaLabel="Go to checkout" onClick={() => router.push("/checkout")} />
        </div>
      </div>
    </Container>
  );
}
