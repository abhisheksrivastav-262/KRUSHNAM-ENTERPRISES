import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { products, servicePages } from "@/lib/catalogue";
import { businessPhone, whatsappLink } from "@/lib/business";

describe("Corporate pages", () => {
  it("matches every requested page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = ["/", "/about", "/products", "/contact", "/gallery", ...products.map((p) => p.path), ...servicePages.map((p) => p.path)];
    for (const path of paths) {
      const match = router.matchRoutes(path).at(-1);
      expect(match?.routeId, path).not.toBe(rootRouteId);
      expect(match?.pathname.replace(/\/$/, "") || "/", path).toBe(path);
    }
  });

  it("includes the business number and selected topic in WhatsApp enquiries", () => {
    const link = new URL(whatsappLink("screw air compressors"));
    expect(link.pathname).toBe(`/91${businessPhone}`);
    expect(link.searchParams.get("text")).toContain("screw air compressors");
  });
});
