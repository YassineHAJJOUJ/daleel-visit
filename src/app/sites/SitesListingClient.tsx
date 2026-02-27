"use client";

import { useMemo, useState } from "react";
import Container from "@/components/Container";
import CityGroupSection from "@/components/CityGroupSection";
import Chip from "@/components/Chip";
import SectionTitle from "@/components/SectionTitle";
import { cities, sites } from "@/data/sites";

const allTags = Array.from(new Set(sites.flatMap((site) => site.tags)));

export default function SitesListingClient() {
  const [city, setCity] = useState<string>("All cities");
  const [activeTags, setActiveTags] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return sites.filter((site) => {
      const cityMatch = city === "All cities" || site.city === city;
      const tagMatch = activeTags.length === 0 || activeTags.every((tag) => site.tags.includes(tag));
      return cityMatch && tagMatch;
    });
  }, [city, activeTags]);

  const grouped = (city === "All cities" ? cities : [city]).map((cityName) => ({
    city: cityName,
    sites: filtered.filter((site) => site.city === cityName)
  }));

  return (
    <Container className="space-y-8 py-12">
      <SectionTitle title="All sites" subtitle="Find destinations by city and visit style." />
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="grid gap-4 sm:grid-cols-[220px_1fr]">
          <select className="rounded-xl border border-slate-300 p-2" value={city} onChange={(e) => setCity(e.target.value)}>
            <option>All cities</option>
            {cities.map((c) => <option key={c}>{c}</option>)}
          </select>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                active={activeTags.includes(tag)}
                onClick={() => setActiveTags((prev) => prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag])}
              />
            ))}
          </div>
        </div>
      </div>

      {grouped.map((group) => group.sites.length > 0 && <CityGroupSection key={group.city} city={group.city} sites={group.sites} />)}
    </Container>
  );
}
