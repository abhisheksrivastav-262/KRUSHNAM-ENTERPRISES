import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { galleryImages } from "@/lib/product-gallery";
import { whatsappLink } from "@/lib/business";

export function ProductGallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = selected === null ? undefined : galleryImages[selected];

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (selected !== null && !element.open) element.showModal();
    if (selected === null && element.open) element.close();
  }, [selected]);

  return <>
    <div className="customer-gallery">
      {galleryImages.map((item, index) => <article className="gallery-card" key={item.image}>
        <button className="gallery-image" onClick={() => setSelected(index)} aria-label={`Enlarge ${item.title}`}>
          <img src={item.image} alt={item.title} loading="lazy" />
        </button>
        <div className="gallery-caption"><span className="card-label">{item.category}</span><h3>{item.title}</h3></div>
      </article>)}
    </div>
    <dialog ref={dialog} className="gallery-dialog" onClose={() => setSelected(null)} aria-label={current?.title ?? "Product photograph"}>
      {current && <>
        <button className="gallery-close" aria-label="Close photograph" onClick={() => setSelected(null)}><X size={22} /></button>
        <img src={current.image} alt={current.title} />
        <div className="gallery-dialog-caption"><h2>{current.title}</h2>
          <a className="text-link" href={whatsappLink(current.title)} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={17} /></a>
        </div>
      </>}
    </dialog>
  </>;
}
