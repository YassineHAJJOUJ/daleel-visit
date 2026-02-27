import Image from "next/image";
import Link from "next/link";
import { Site } from "@/types/site";
import Card from "@/components/Card";
import Chip from "@/components/Chip";
import Button from "@/components/Button";

export default function SiteCard({ site, bookingMode = false }: { site: Site; bookingMode?: boolean }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden p-0">
      <div className="relative h-44">
        <Image src={site.images[0]} alt={site.name} fill className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{site.name}</h3>
          <p className="mt-1 text-sm text-slate-600">{site.shortDescription}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {site.tags.map((tag) => (
            <Chip key={tag} label={tag} />
          ))}
        </div>
        <div className="mt-auto flex gap-2">
          {!bookingMode && (
            <Link href={`/sites/${site.slug}`} className="flex-1">
              <Button variant="outline" className="w-full">Discover</Button>
            </Link>
          )}
          <Link href={`/book/${site.slug}`} className="flex-1">
            <Button className="w-full">Book ticket</Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
