"use client";

import Link from "next/link";
import Button from "@/components/Button";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-black text-brand">daleel.visit</Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
          <Link href="/">Home</Link>
          <Link href="/sites">Sites</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/plan" className="hidden sm:block"><Button>Plan your visit</Button></Link>
          <select className="rounded-lg border border-slate-300 px-2 py-1 text-sm">
            <option>EN</option>
            <option>FR</option>
            <option>AR</option>
          </select>
        </div>
      </div>
    </header>
  );
}
