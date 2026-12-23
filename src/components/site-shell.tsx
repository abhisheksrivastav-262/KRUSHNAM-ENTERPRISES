import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUp, ChevronDown, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { businessAddress, businessCallPhone, businessPhone, whatsappLink } from "@/lib/business";
import { products, servicePages, type PagePath } from "@/lib/catalogue";

export function SiteLink({ to, children, className, onClick }: {
  to: PagePath | "/"; children: React.ReactNode; className?: string; onClick?: () => void;
}) {
  return <Link to={to} className={className} onClick={onClick} activeProps={{ "aria-current": "page" }}>{children}</Link>;
}

function Brand() {
  return <SiteLink to="/" className="brand">
    <img src="/krushnam-logo.png" alt="" width="48" height="44" />
    <span><strong>KRUSHNAM</strong><small>ENTERPRISES</small></span>
  </SiteLink>;
}

function MenuGroup({ label, items, destination }: {
  label: string; items: { path: PagePath; title: string }[]; destination?: PagePath;
}) {
  const [open, setOpen] = useState(false);
  return <div className="nav-group" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{label} <ChevronDown size={15} /></button>
    {open && <div className="mega-menu">
      <div className="mega-label">{label} directory</div>
      {destination && <SiteLink to={destination} onClick={() => setOpen(false)}>View all {label.toLowerCase()} <ArrowRight size={15} /></SiteLink>}
      {items.map((item) => <SiteLink key={item.path} to={item.path} onClick={() => setOpen(false)}>{item.title} <ArrowRight size={15} /></SiteLink>)}
    </div>}
  </div>;
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const close = () => setMobileOpen(false);
  return <header className="corporate-header" key={pathname}>
    <div className="info-bar"><div className="container info-inner">
      <a href={`tel:+91${businessPhone}`}><Phone size={14} /> +91 {businessPhone}</a><a href={`tel:+91${businessCallPhone}`}><Phone size={14} /> +91 {businessCallPhone}</a>
      <span><MapPin size={14} /> Dungra, Vapi, Gujarat</span>
      <SiteLink to="/contact">Business enquiries <ArrowRight size={14} /></SiteLink>
    </div></div>
    <div className="container header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        <SiteLink to="/">Home</SiteLink><SiteLink to="/about">About Us</SiteLink>
        <MenuGroup label="Products" items={products} destination="/products" />
        <MenuGroup label="Services" items={servicePages} destination="/services" />
        <SiteLink to="/services/amc">AMC</SiteLink><SiteLink to="/gallery">Gallery</SiteLink><SiteLink to="/contact">Contact Us</SiteLink>
      </nav>
      <SiteLink to="/contact" className="button button-orange quote-button">Get a Quote <ArrowRight size={17} /></SiteLink>
      <button className="menu-toggle mobile-toggle" aria-label="Open navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}><Menu /></button>
    </div>
    {mobileOpen && <div className="drawer-backdrop">
      <button className="drawer-dismiss" aria-label="Close navigation overlay" onClick={close} />
      <nav className="mobile-drawer" aria-label="Mobile navigation">
        <div className="drawer-title"><Brand /><button aria-label="Close navigation" onClick={close}><X /></button></div>
        <SiteLink to="/" onClick={close}>Home</SiteLink><SiteLink to="/about" onClick={close}>About Us</SiteLink>
        <SiteLink to="/products" onClick={close}>Products</SiteLink>
        <div className="drawer-sub">{products.map((p) => <SiteLink key={p.path} to={p.path} onClick={close}>{p.title}</SiteLink>)}</div>
        <SiteLink to="/services" onClick={close}>Services</SiteLink>
        <div className="drawer-sub">{servicePages.map((p) => <SiteLink key={p.path} to={p.path} onClick={close}>{p.title}</SiteLink>)}</div>
        <SiteLink to="/gallery" onClick={close}>Gallery</SiteLink><SiteLink to="/contact" onClick={close}>Contact Us</SiteLink>
      </nav>
    </div>}
  </header>;
}

function Footer() {
  return <footer className="corporate-footer">
    <div className="container footer-columns">
      <div><Brand /><p>Air compressor manufacturing, sales and service in Vapi, Gujarat.</p></div>
      <div><h2>Products</h2><SiteLink to="/gallery">Product gallery</SiteLink>{products.map((p) => <SiteLink key={p.path} to={p.path}>{p.title}</SiteLink>)}</div>
      <div><h2>Services</h2>{servicePages.map((p) => <SiteLink key={p.path} to={p.path}>{p.title}</SiteLink>)}</div>
      <div><h2>Contact</h2><p>{businessAddress}</p><a href={`tel:+91${businessPhone}`}>+91 {businessPhone}</a><a href={`tel:+91${businessCallPhone}`}>+91 {businessCallPhone}</a><SiteLink to="/contact">Contact us</SiteLink></div>
    </div>
    <div className="container footer-end"><span>© KRUSHNAM ENTERPRISES</span>
      <details className="photo-credits"><summary>Photo credits</summary>
        <p>Illustrative photography from Wikimedia Commons.</p>
        <ul>
          <li><a href="https://commons.wikimedia.org/wiki/File:Screw_Air_Compressor_for_Fiber_Laser_Cutting_Application.jpg">DEHAHA Compressor</a></li>
          <li><a href="https://commons.wikimedia.org/wiki/File:ปั๊มลม.jpg">Sirotmusic</a></li>
          <li><a href="https://commons.wikimedia.org/wiki/File:Elang_Compressors_Display.jpg">Elanggroup</a></li>
          <li><a href="https://commons.wikimedia.org/wiki/File:Compressor_Workshop_Assembly_Hall_in_Winterthur.jpg">Jürg Fausch / Burckhardt Compression</a></li>
          <li><a href="https://commons.wikimedia.org/wiki/File:Reading_Technologies_Compressed_air_filter.jpg">Jpgflynn</a></li>
        </ul>
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Images cropped or resized for display.
      </details>
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top <ArrowUp size={15} /></button>
    </div>
  </footer>;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return <><Header />{children}<Footer />
    <div className="floating-actions">
      <a className="float-whatsapp" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={22} /></a>
      <a className="float-call" href={`tel:+91${businessCallPhone}`} aria-label={`Call +91 ${businessCallPhone}`}><Phone size={21} /></a>
    </div>
  </>;
}
