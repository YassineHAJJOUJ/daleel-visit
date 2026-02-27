import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import Chip from "@/components/Chip";
import StickyCTA from "@/components/StickyCTA";
import SiteCard from "@/components/SiteCard";
import { getSiteBySlug } from "@/lib/utils";
import { sites } from "@/data/sites";

export default async function SiteDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const site = getSiteBySlug(slug);
  if (!site) return notFound();

  const mapUrl = `https://www.google.com/maps?q=${site.coordinates.lat},${site.coordinates.lng}`;
  const otherSites = sites.filter((s) => s.slug !== site.slug).slice(0, 4);

  return (
    <div className="pb-16">
      <section className="relative h-[360px] overflow-hidden">
        <Image src={site.images[0]} alt={site.name} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10" />
        <Container className="relative flex h-full flex-col justify-end pb-8 text-white">
          <p className="text-sm uppercase tracking-wide">{site.city}</p>
          <h1 className="text-4xl font-black sm:text-5xl">{site.name}</h1>
          <p className="mt-2 max-w-2xl">{site.shortDescription}</p>
          <a href={mapUrl} target="_blank" className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-2 font-semibold text-slate-900">
            <MapPin size={16} /> Open in Google Maps
          </a>
        </Container>
      </section>

      <Container className="py-10">
        <div className="sticky top-16 z-20 mb-8 overflow-auto rounded-xl border border-slate-200 bg-white p-3 text-sm">
          <div className="flex min-w-max gap-4">
            {[
              ["The site", "the-site"],
              ["The story", "the-story"],
              ["Audio guides", "audio-guides"],
              ["Admission", "admission"],
              ["Time & location", "time-location"],
              ["Accessibility", "accessibility"]
            ].map(([label, id]) => <a key={id} href={`#${id}`} className="font-medium hover:text-brand">{label}</a>)}
          </div>
        </div>

        <section id="the-site" className="mb-12 space-y-4">
          <SectionTitle title="The site" subtitle={site.description} />
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">Internal places & paths map placeholder</div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="font-semibold">Highlights</p>
              <ul className="mt-2 space-y-2 text-slate-600">{site.audioGuideHighlights.map((h) => <li key={h}>• {h}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="the-story" className="mb-12">
          <SectionTitle title="The story" />
          <div className="grid gap-4 sm:grid-cols-2">
            {site.storySections.map((block) => (
              <article key={block.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="relative h-44"><Image src={block.image} alt={block.title} fill className="object-cover" /></div>
                <div className="p-4"><h3 className="font-bold">{block.title}</h3><p className="mt-2 text-sm text-slate-600">{block.body}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section id="audio-guides" className="mb-12 rounded-2xl border border-slate-200 bg-white p-6">
          <SectionTitle title="Audio guides" subtitle="Compare your experience with and without guidance." />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-green-50 p-4"><p className="font-bold text-green-800">With audio-guide</p><ul className="mt-2 space-y-1 text-sm">{site.audioGuideHighlights.map((h) => <li key={h}>• {h}</li>)}</ul></div>
            <div className="rounded-xl bg-rose-50 p-4"><p className="font-bold text-rose-800">Without audio-guide</p><ul className="mt-2 space-y-1 text-sm"><li>• Limited historical context</li><li>• No guided route between key points</li><li>• Missed stories and symbols</li></ul></div>
          </div>
        </section>

        <section id="admission" className="mb-12">
          <SectionTitle title="Admission" subtitle="Available tickets and visitor rules." />
          <div className="grid gap-3 sm:grid-cols-2">
            {site.admissions.map((a) => <div key={a.label} className="rounded-xl border border-slate-200 bg-white p-4"><p className="font-semibold">{a.label}</p><p className="text-brand">{a.price} MAD</p><p className="text-sm text-slate-500">{a.notes}</p></div>)}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">{site.prohibitedIcons.map((item) => <Chip key={item} label={item} />)}</div>
        </section>

        <section id="time-location" className="mb-12">
          <SectionTitle title="Time & location" />
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              {site.openingHours.map((h) => <div key={h.season} className="mb-3 border-b border-slate-100 pb-2"><p className="font-semibold">{h.season}</p><p className="text-sm text-slate-600">{h.range}</p><p className="text-sm text-slate-600">Daily: {h.daily}</p></div>)}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="font-semibold">{site.coordinates.address}</p>
              <div className="my-3 rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">Map placeholder with site marker</div>
              <a href={mapUrl} target="_blank" className="text-brand underline">Open in Google Maps</a>
            </div>
          </div>
        </section>

        <section id="accessibility" className="mb-12 rounded-2xl border border-slate-200 bg-white p-6">
          <SectionTitle title="Accessibility" />
          <div className="grid gap-4 sm:grid-cols-3">
            <div><p className="font-semibold">Public transport</p><ul className="mt-2 text-sm text-slate-600">{site.accessibility.transport.map((t) => <li key={t}>• {t}</li>)}</ul></div>
            <div><p className="font-semibold">Parking</p><p className="mt-2 text-sm text-slate-600">{site.accessibility.parking}</p></div>
            <div><p className="font-semibold">Reduced mobility</p><p className="mt-2 text-sm text-slate-600">{site.accessibility.reducedMobility}</p></div>
          </div>
        </section>

        <section>
          <SectionTitle title="Other sites" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherSites.map((other) => <SiteCard key={other.slug} site={other} />)}
          </div>
        </section>
      </Container>

      <StickyCTA />
    </div>
  );
}
