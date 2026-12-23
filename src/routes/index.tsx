import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Factory, Gauge, Package, Wrench } from "lucide-react";
import { Heading, Industries, LocationPanel, ProductCards, QuoteBanner, ServiceLinks } from "@/components/content-pages";
import { ProductGallery } from "@/components/product-gallery";
import { SiteLink } from "@/components/site-shell";
import { pageHead } from "@/lib/catalogue";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead("Air Compressor Manufacturer in Vapi", "Air compressor manufacturing, sales, servicing, spare parts and AMC in Vapi, Gujarat.", "/"),
  }),
  component: Home,
});

function Home() {
  return <main>
    <section className="corporate-hero">
      <div className="corporate-hero-photo" role="img" aria-label="Close-up of a blue industrial screw compressor" />
      <div className="corporate-hero-overlay" />
      <div className="container corporate-hero-content">
        <span className="hero-kicker"><i /> KRUSHNAM ENTERPRISES · VAPI</span>
        <h1>ENGINEERING RELIABLE <em>AIR COMPRESSOR</em> SOLUTIONS</h1>
        <p>Air compressor manufacturing, sales, servicing, spare parts and annual maintenance support for industrial operations.</p>
        <div className="hero-actions">
          <SiteLink to="/contact" className="button button-orange">Get a Quote <ArrowRight size={18} /></SiteLink>
          <SiteLink to="/products" className="button button-outline">Explore Products <ArrowRight size={18} /></SiteLink>
        </div>
      </div>
      <div className="hero-caption"><span /> INDUSTRIAL COMPRESSED AIR</div>
    </section>
    <div className="capability-bar"><div className="container capability-inner">
      {[
        { icon: Factory, title: "Manufacturing", sub: "Industrial equipment" },
        { icon: Gauge, title: "Compressor Sales", sub: "Selection support" },
        { icon: Wrench, title: "Service & Repair", sub: "Equipment maintenance" },
        { icon: Package, title: "Spare Parts", sub: "Component support" },
      ].map(({ icon: Icon, title, sub }) => <div className="capability" key={title}>
        <div className="cap-icon"><Icon size={24} /></div><div><strong>{title}</strong><small>{sub}</small></div>
      </div>)}
    </div></div>
    <section className="section"><div className="container story-layout">
      <img src="/workshop.jpg" alt="Compressor assembly workshop" loading="lazy" />
      <div><Heading label="Company introduction" title="Industrial air expertise, from supply to service" />
        <p className="lead">Based in Dungra, Vapi, KRUSHNAM ENTERPRISES supports businesses throughout the compressor equipment lifecycle.</p>
        <SiteLink to="/about" className="text-link">About our company <ArrowRight size={17} /></SiteLink>
      </div>
    </div></section>
    <section className="section section-tint"><div className="container">
      <Heading label="Featured categories" title="Air Compressor Products" /><ProductCards />
      <SiteLink to="/products" className="text-link section-link">View product catalogue <ArrowRight size={17} /></SiteLink>
    </div></section>
    <section className="section"><div className="container story-layout">
      <div><Heading label="Manufacturing capabilities" title="Engineering around operating needs" />
        <p className="lead">Discuss your application, operating conditions and equipment requirements with our manufacturing team.</p>
        <SiteLink to="/services/manufacturing" className="text-link">Manufacturing overview <ArrowRight size={17} /></SiteLink>
      </div><img src="/screw-compressor.jpg" alt="Compressor motor and assembly" loading="lazy" />
    </div></section>
    <section className="section section-dark"><div className="container detail-layout">
      <Heading label="Our services" title="Support across the equipment lifecycle" /><ServiceLinks />
    </div></section>
    <section className="section"><div className="container">
      <Heading label="Why choose us" title="Practical support for industrial air" />
      <div className="application-row">
        <article><h3>Application focus</h3><p>Discuss equipment needs in the context of your operation.</p></article>
        <article><h3>Connected services</h3><p>Access manufacturing, sales, repairs and parts support.</p></article>
        <article><h3>Local contact</h3><p>Connect with our team in Vapi, Gujarat.</p></article>
      </div>
    </div></section>
    <Industries />
    <section className="section"><div className="container story-layout">
      <img src="/air-filter.jpg" alt="Compressed air filter component" loading="lazy" />
      <div><Heading label="Parts & maintenance" title="Keep maintenance in the plan" />
        <p className="lead">Enquire about replacement components and ongoing servicing for your compressor.</p>
        <SiteLink to="/products/spare-parts" className="text-link">Explore spare parts <ArrowRight size={17} /></SiteLink>
      </div>
    </div></section>
    <section className="amc-section"><div className="container amc-inner">
      <div><span className="hero-kicker"><i /> ANNUAL MAINTENANCE CONTRACT</span><h2>Plan your compressor maintenance.</h2>
        <p>Discuss a maintenance schedule suited to your equipment.</p></div>
      <SiteLink to="/services/amc" className="button button-orange">Explore AMC <ArrowRight size={18} /></SiteLink>
    </div></section>
    <section className="section section-tint"><div className="container">
      <Heading label="Product photography" title="Our Equipment Gallery" />
      <ProductGallery />
      <SiteLink to="/gallery" className="text-link section-link">Visit full gallery <ArrowRight size={17} /></SiteLink>
    </div></section>
    <QuoteBanner /><LocationPanel />
  </main>;
}
