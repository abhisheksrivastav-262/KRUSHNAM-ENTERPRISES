import { createFileRoute } from "@tanstack/react-router";
import { Heading, PageHero, QuoteBanner } from "@/components/content-pages";
import { ProductGallery } from "@/components/product-gallery";
import { pageHead } from "@/lib/catalogue";

export const Route = createFileRoute("/gallery")({
  head: () => pageHead("Product Gallery", "View KRUSHNAM ENTERPRISES air compressors, dryers, receiver tanks and spare parts.", "/gallery"),
  component: Gallery,
});

function Gallery() {
  return <main>
    <PageHero title="Product Gallery" label="Equipment photographs" intro="Explore our compressor equipment, air dryers, receiver tanks and spare parts." image="/products/workshop-compressor.jpg" alt="Workshop air compressor" />
    <section className="section"><div className="container">
      <Heading label="Equipment gallery" title="Explore the equipment" />
      <p className="lead gallery-intro">Select any photograph to view it in full.</p>
      <ProductGallery />
    </div></section>
    <QuoteBanner />
  </main>;
}
