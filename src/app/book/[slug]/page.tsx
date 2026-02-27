import { notFound } from "next/navigation";
import Container from "@/components/Container";
import { getSiteBySlug } from "@/lib/utils";
import BookingClient from "@/app/book/[slug]/BookingClient";

export default async function BookSitePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const site = getSiteBySlug(slug);
  if (!site) return notFound();

  return (
    <Container className="py-10">
      <BookingClient site={site} />
    </Container>
  );
}
