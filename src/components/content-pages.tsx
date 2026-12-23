import { ArrowRight, ArrowUpRight, Check, ChevronRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { SiteLink } from "@/components/site-shell";
import { businessAddress, businessCallPhone, businessPhone, directionsLink, mapsQuery, whatsappLink } from "@/lib/business";
import { products, servicePages, type ContentPage, type PagePath } from "@/lib/catalogue";

export function Breadcrumbs({ title, parent }: { title: string; parent?: "Products" | "Services" }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb">
    <SiteLink to="/">Home</SiteLink><ChevronRight size={14} />
    {parent === "Products" && <><SiteLink to="/products">Products</SiteLink><ChevronRight size={14} /></>}
    {parent === "Services" && <><SiteLink to="/services">Services</SiteLink><ChevronRight size={14} /></>}
    <span aria-current="page">{title}</span>
  </nav>;
}

export function Heading({ label, title, children }: { label: string; title: string; children?: React.ReactNode }) {
  return <div className="editorial-heading"><span className="eyebrow"><i />{label}</span><h2>{title}</h2>{children}</div>;
}

export function PageHero({ title, label, intro, image, alt, parent }: {
  title: string; label: string; intro: string; image: string; alt: string; parent?: "Products" | "Services";
}) {
  return <section className={image.startsWith("/products/") ? "inner-hero inner-hero-product" : "inner-hero"}>
    <img src={image} alt={alt} />
    <div className="inner-hero-shade" />
    <div className="container inner-hero-content">
      <Breadcrumbs title={title} {...(parent ? { parent } : {})} />
      <span className="hero-kicker"><i />{label}</span>
      <h1>{title}</h1><p>{intro}</p>
    </div>
  </section>;
}

export function QuoteBanner({ topic }: { topic?: string }) {
  return <section className="quote-banner"><div className="container quote-inner">
    <div><span className="hero-kicker"><i /> BUSINESS ENQUIRIES</span><h2>Discuss your compressed air needs.</h2></div>
    <div className="banner-actions">
      <SiteLink to="/contact" className="button button-orange">Get a Quote <ArrowRight size={18} /></SiteLink>
      <a className="button button-outline" href={whatsappLink(topic)} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
    </div>
  </div></section>;
}

export function ProductCards({ items = products }: { items?: ContentPage[] }) {
  return <div className="catalogue-grid">{items.map((p, index) => <article className="catalogue-card" key={p.path}>
    <SiteLink to={p.path} className="catalogue-image"><img src={p.image} alt={p.alt} loading="lazy" /><span>0{index + 1}</span></SiteLink>
    <div className="catalogue-copy"><span className="card-label">PRODUCT CATEGORY</span><h3>{p.title}</h3><p>{p.intro}</p>
      <SiteLink to={p.path} className="text-link">Explore category <ArrowUpRight size={17} /></SiteLink>
    </div>
  </article>)}</div>;
}

export function ServiceLinks({ exclude }: { exclude?: PagePath }) {
  return <div className="service-list">{servicePages.filter((p) => p.path !== exclude).map((p, index) =>
    <SiteLink key={p.path} to={p.path}><span>0{index + 1}</span><strong>{p.title}</strong><ArrowUpRight size={20} /></SiteLink>
  )}</div>;
}

export function LocationPanel() {
  return <section className="section section-tint"><div className="container location-layout">
    <div><Heading label="Find us" title="Our Vapi location" /><p>{businessAddress}</p>
      <a className="button button-blue" href={directionsLink} target="_blank" rel="noreferrer">Get Directions <ArrowUpRight size={18} /></a>
    </div>
    <iframe title="Google Maps location of Krushnam Enterprises" loading="lazy" src={`https://maps.google.com/maps?q=${mapsQuery}&output=embed`} />
  </div></section>;
}

export function DetailPage({ page }: { page: ContentPage }) {
  const isProduct = page.path.startsWith("/products/");
  const related = products.filter((p) => p.path !== page.path);
  const schema = {
    "@context": "https://schema.org", "@type": isProduct ? "Product" : "Service",
    name: page.title, description: page.intro, image: page.image,
    ...(isProduct ? {} : { provider: { "@type": "LocalBusiness", name: "KRUSHNAM ENTERPRISES" } }),
  };
  return <main className={`detail-page detail-${page.path.split("/").at(-1)}`}>
    <PageHero title={page.title} label={page.eyebrow} intro={page.intro} image={page.image} alt={page.alt} parent={isProduct ? "Products" : "Services"} />
    <section className="section"><div className="container detail-layout">
      <div><Heading label={isProduct ? "Category overview" : "Service overview"} title={isProduct ? "Designed around your application" : "Support for your operation"} />
        <p className="lead">{page.intro}</p>
        <a className="button button-blue" href={whatsappLink(page.topic)} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={18} /></a>
      </div>
      <div className="detail-points">{page.sections.map((s, index) => <article key={s.title}>
        <span className="point-index">0{index + 1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div>
      </article>)}</div>
    </div></section>
    <section className="section section-tint detail-visual"><div className="container story-layout">
      <img src={isProduct ? "/screw-compressor.jpg" : "/workshop.jpg"} alt={isProduct ? "Compressor motor assembly" : "Industrial compressor workshop"} loading="lazy" />
      <div><Heading label={isProduct ? "Selection guidance" : "Working with us"} title={isProduct ? "Start with the operating requirement" : "Share your equipment requirements"} />
        <p className="lead">{isProduct
          ? "Tell us about your air-consuming equipment, operating schedule and installation environment. We can discuss the options with you."
          : "Provide your equipment details and the support you need. Our team can discuss the next steps and available service options."}</p>
        <a className="text-link" href={whatsappLink(page.topic)} target="_blank" rel="noreferrer">Discuss your requirements <ArrowUpRight size={17} /></a>
      </div>
    </div></section>
    <section className="section detail-applications"><div className="container">
      <Heading label="Applications" title="Where support can help" />
      <div className="application-row">{page.applications.map((a) => <div key={a}><Check size={20} />{a}</div>)}</div>
    </div></section>
    {page.path === "/services/amc" && <section className="section"><div className="container contact-layout">
      <Heading label="AMC consultation" title="Request a maintenance consultation" />
      <EnquiryForm initialService="AMC" />
    </div></section>}
    <section className="section"><div className="container">
      <Heading label="Continue exploring" title={isProduct ? "Related products" : "Related services"} />
      {isProduct ? <ProductCards items={related} /> : <ServiceLinks exclude={page.path} />}
    </div></section>
    <QuoteBanner topic={page.topic} />
    <script type="application/ld+json">{JSON.stringify(schema)}</script>
  </main>;
}

export function ProductsPage() {
  return <main>
    <PageHero title="Air Compressor Products" label="Product catalogue" intro="Explore compressor categories and parts support for your industrial requirements." image="/compressors-display.jpg" alt="Industrial compressors on display" />
    <section className="section"><div className="container">
      <Heading label="Our catalogue" title="Explore the product range"><p>Choose a category to learn more and discuss your requirements.</p></Heading>
      <ProductCards />
    </div></section>
    <section className="section section-tint"><div className="container detail-layout">
      <Heading label="Selection support" title="Start with your application" />
      <div className="detail-points"><article><span className="point-index">01</span><div><h3>Operating needs</h3><p>Consider the air demand and operating schedule of your equipment.</p></div></article>
      <article><span className="point-index">02</span><div><h3>Ongoing support</h3><p>Discuss servicing, parts and maintenance planning with our team.</p></div></article></div>
    </div></section><QuoteBanner topic="air compressor products" />
  </main>;
}

export function AboutPage() {
  return <main>
    <PageHero title="About KRUSHNAM ENTERPRISES" label="Company profile" intro="Air compressor manufacturing, sales and service support from Dungra, Vapi." image="/workshop.jpg" alt="Industrial compressor assembly workshop" />
    <section className="section"><div className="container story-layout">
      <img src="/screw-compressor.jpg" alt="Compressor assembly and motor" loading="lazy" />
      <div><Heading label="Who we are" title="An industrial air partner" />
        <p className="lead">KRUSHNAM ENTERPRISES works with businesses on air compressor manufacturing, sales, repair, spare parts and annual maintenance contracts.</p>
        <p>Our business approach begins with understanding the application and continues through equipment support.</p>
      </div>
    </div></section>
    <section className="section section-tint"><div className="container">
      <Heading label="Our direction" title="Mission, vision and quality" />
      <div className="application-row">{[
        ["Mission", "Help businesses identify and maintain air compressor solutions for their operations."],
        ["Vision", "Build lasting relationships through practical industrial equipment support."],
        ["Quality commitment", "Focus on application suitability and clear maintenance conversations."],
      ].map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>
    <section className="section"><div className="container"><Heading label="Capabilities" title="Manufacturing and service" /><ServiceLinks /></div></section>
    <Industries />
    <section className="section"><div className="container detail-layout">
      <Heading label="Why choose us" title="One point of contact for compressor support" />
      <div className="detail-points">
        <article><span className="point-index">01</span><div><h3>Connected capabilities</h3><p>Discuss manufacturing, equipment sales, parts and maintenance with the same business.</p></div></article>
        <article><span className="point-index">02</span><div><h3>Local business contact</h3><p>Reach our team in Dungra, Vapi, for equipment and service enquiries.</p></div></article>
      </div>
    </div></section><QuoteBanner />
  </main>;
}

export function Industries() {
  return <section className="section section-tint"><div className="container">
    <Heading label="Industrial applications" title="Support across operating environments" />
    <div className="application-row">{["Manufacturing facilities", "Production workshops", "Industrial utilities"].map((name) => <div key={name}><Check size={20} />{name}</div>)}</div>
  </div></section>;
}

export function ContactPage() {
  return <main>
    <PageHero title="Contact Us" label="Business enquiries" intro="Talk to KRUSHNAM ENTERPRISES about equipment, service, parts and maintenance." image="/compressors-display.jpg" alt="Industrial air compressors" />
    <section className="section"><div className="container contact-layout">
      <div><Heading label="Get in touch" title="Send your requirements" /><p className="lead">Share your equipment or service needs with our team.</p>
        <div className="contact-details">
          <a href={`tel:+91${businessPhone}`}><Phone size={20} /> +91 {businessPhone}</a>
          <a href={`tel:+91${businessCallPhone}`}><Phone size={20} /> +91 {businessCallPhone}</a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={20} /> Chat on WhatsApp</a>
          <a href={directionsLink} target="_blank" rel="noreferrer"><MapPin size={20} /> {businessAddress}</a>
        </div>
      </div><EnquiryForm />
    </div></section>
    <LocationPanel />
    <section className="section"><div className="container"><Heading label="FAQ" title="Before you enquire" />
      <div className="faq-list">{[
        ["What information should I share?", "Include your application, equipment details and the service you need."],
        ["Can I enquire about spare parts?", "Yes. Share the compressor model and component details to help identify the part."],
        ["How do I request AMC support?", "Select AMC in the enquiry form or contact us on WhatsApp."],
      ].map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </div></section>
  </main>;
}
