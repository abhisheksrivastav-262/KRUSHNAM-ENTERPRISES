import { useState, type FormEvent } from "react";
import { services, whatsappEnquiryLink, type Service } from "@/lib/business";
import { MessageCircle } from "lucide-react";

function formText(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function EnquiryForm({ initialService = "" }: { initialService?: Service | "" }) {
  const [shareLink, setShareLink] = useState("");
  const [invalid, setInvalid] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = formText(data, "name");
    const phone = formText(data, "phone");
    const email = formText(data, "email");
    const service = formText(data, "service");
    const message = formText(data, "message");
    if (!name || !/^[6-9][0-9]{9}$/.test(phone) || !message || !services.some((item) => item === service)) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    const link = whatsappEnquiryLink({ name, phone, email, service, message });
    setShareLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="enquiry-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Full name <input name="name" placeholder="Your full name" required maxLength={120} /></label>
        <label>Phone number <input name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" pattern="[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number starting with 6–9" required /></label>
        <label>Email <span className="optional">(optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} /></label>
        <label>Service required <select name="service" defaultValue={initialService} required>
          <option value="" disabled>Select a service</option>
          {services.map((service) => <option key={service} value={service}>{service}</option>)}
        </select></label>
      </div>
      <label>Message <textarea name="message" placeholder="Tell us about your requirements" rows={4} required maxLength={4000} /></label>
      <button className="button button-orange" type="submit">
        <MessageCircle size={18} /> Enquire on WhatsApp
      </button>
      {invalid && <p className="form-error" role="alert">Please enter your name, a valid mobile number, service and message.</p>}
      {shareLink && <p className="form-success" role="status">Your WhatsApp message is ready. Tap Send in WhatsApp to deliver it. <a className="text-link" href={shareLink} target="_blank" rel="noreferrer">Open WhatsApp again</a></p>}
    </form>
  );
}
