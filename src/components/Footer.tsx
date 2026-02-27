import Link from "next/link";
import Container from "@/components/Container";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <Container className="py-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row">
          <p className="font-semibold text-brand">daleel.visit</p>
          <div className="flex gap-4 text-sm text-slate-600">
            <Link href="/sites">Sites</Link>
            <Link href="/plan">Plan your visit</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <p className="mt-6 text-xs text-slate-500">© {new Date().getFullYear()} daleel.visit — Moroccan cultural experiences.</p>
      </Container>
    </footer>
  );
}
