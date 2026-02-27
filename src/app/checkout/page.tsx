"use client";

import { FormEvent, useState } from "react";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";
import Button from "@/components/Button";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { subtotal, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  return (
    <Container className="py-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
        <h1 className="text-3xl font-black">Checkout</h1>
        {submitted ? (
          <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-green-900">
            Booking confirmed. Your audio-guide tickets will be sent by email.
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm">Name<input required className="mt-1 w-full rounded-xl border border-slate-300 p-2" /></label>
              <label className="text-sm">Email<input required type="email" className="mt-1 w-full rounded-xl border border-slate-300 p-2" /></label>
            </div>
            <label className="block text-sm">Phone<input required className="mt-1 w-full rounded-xl border border-slate-300 p-2" /></label>
            <div className="rounded-xl bg-slate-50 p-3 text-sm">
              <p className="font-semibold">Payment method</p>
              <p className="text-slate-600">Visa / Mastercard / Local card (UI placeholder)</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="font-semibold">Total: {subtotal} MAD</p>
              <Button type="submit">Confirm booking</Button>
            </div>
          </form>
        )}
      </div>
    </Container>
  );
}
