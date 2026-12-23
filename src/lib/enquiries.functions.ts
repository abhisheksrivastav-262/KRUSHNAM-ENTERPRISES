import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { services } from "@/lib/business";

const enquirySchema = z.object({
  name: z.string().trim().min(1).max(120),
  phone: z.string().regex(/^[6-9][0-9]{9}$/),
  email: z.union([z.literal(""), z.email().max(254)]),
  service: z.enum(services),
  message: z.string().trim().min(1).max(4000),
});

export const saveEnquiry = createServerFn({ method: "POST" })
  .validator((data: z.input<typeof enquirySchema>) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { error } = await supabase.from("contact_submissions").insert({
        name: data.name,
        phone: data.phone,
        service_required: data.service,
        message: data.email ? `Email: ${data.email}\n\n${data.message}` : data.message,
      });
      if (error) return { ok: false, unavailable: true };
      return { ok: true, unavailable: false };
    } catch {
      return { ok: false, unavailable: true };
    }
  });
