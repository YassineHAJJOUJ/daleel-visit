import Container from "@/components/Container";
import CityGroupSection from "@/components/CityGroupSection";
import { groupedSites } from "@/data/sites";

export default function PlanPage() {
  return (
    <div>
      <section className="bg-[radial-gradient(circle_at_top,_#99f6e4,_#f8f4ec_60%)] py-16">
        <Container>
          <h1 className="text-4xl font-black sm:text-5xl">Plan your visit</h1>
          <p className="mt-3 max-w-2xl text-slate-700">Choose a city, pick your site, and build your tickets with audio-guided options in minutes.</p>
        </Container>
      </section>
      <Container className="space-y-10 py-12">
        {groupedSites.map((group) => (
          <CityGroupSection key={group.city} city={group.city} sites={group.sites} bookingMode />
        ))}
      </Container>
    </div>
  );
}
