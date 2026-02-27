import SectionTitle from "@/components/SectionTitle";
import SiteCard from "@/components/SiteCard";
import { Site } from "@/types/site";

export default function CityGroupSection({ city, sites, bookingMode = false }: { city: string; sites: Site[]; bookingMode?: boolean }) {
  return (
    <section className="space-y-4">
      <SectionTitle title={city} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sites.map((site) => (
          <SiteCard key={site.slug} site={site} bookingMode={bookingMode} />
        ))}
      </div>
    </section>
  );
}
