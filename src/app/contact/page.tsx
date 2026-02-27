import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";

export default function ContactPage() {
  return (
    <Container className="py-12">
      <SectionTitle title="Contact" subtitle="For partnerships and visitor support." />
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <p>Email: hello@daleel.visit</p>
        <p>Phone: +212 5 00 00 00 00</p>
      </div>
    </Container>
  );
}
