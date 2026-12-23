import { createFileRoute } from "@tanstack/react-router";
import { Heading, PageHero, QuoteBanner, ServiceLinks } from "@/components/content-pages";
import { pageHead } from "@/lib/catalogue";
export const Route = createFileRoute("/services/")({
  head: () => pageHead("Air Compressor Services", "Explore compressor manufacturing, sales, repair and AMC services in Vapi.", "/services"),
  component: Services,
});
function Services() {
  return <main>
    <PageHero title="Air Compressor Services" label="Service directory" intro="Explore manufacturing, sales and maintenance support." image="/workshop.jpg" alt="Compressor assembly workshop" />
    <section className="section"><div className="container"><Heading label="Our services" title="Support for your equipment" /><ServiceLinks /></div></section>
    <QuoteBanner />
  </main>;
}
