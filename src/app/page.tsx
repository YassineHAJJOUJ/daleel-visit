import Link from "next/link";
import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import CityGroupSection from "@/components/CityGroupSection";
import Button from "@/components/Button";
import { groupedSites } from "@/data/sites";

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-brand-light to-sand py-16">
        <Container className="space-y-6">
          <h1 className="max-w-3xl text-4xl font-black leading-tight text-slate-900 sm:text-5xl">Book tickets & audio-guides for Morocco’s most iconic cultural sites.</h1>
          <p className="max-w-2xl text-slate-700">We do not just sell access. We turn each visit into an immersive story with multilingual audio-guides, routes, and practical info.</p>
          <Link href="/plan"><Button className="px-6 py-3">Plan your visit</Button></Link>
        </Container>
      </section>

      <Container className="space-y-12 py-12">
        <SectionTitle title="Our sites" subtitle="Grouped by city, with instant discover and booking actions." />
        {groupedSites.map((group) => (
          <CityGroupSection key={group.city} city={group.city} sites={group.sites} />
        ))}

        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <SectionTitle title="Why choose audio-guided visits?" />
          <ul className="grid gap-3 text-slate-700 sm:grid-cols-2">
            <li>• Rich stories with historical context at each stop.</li>
            <li>• Easy navigation with internal routes and maps.</li>
            <li>• EN/FR/AR language options for every profile.</li>
            <li>• Family-friendly mode with short, engaging content.</li>
          </ul>
        </section>
      </Container>
    </div>
  );
}
