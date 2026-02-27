"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function StickyCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 150);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1rem)] max-w-2xl -translate-x-1/2 rounded-2xl bg-brand p-3 text-white shadow-xl sm:bottom-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold sm:text-base">Plan your visit now with audio-guided tickets</p>
        <Link href="/plan" className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-brand">Plan now</Link>
      </div>
    </div>
  );
}
