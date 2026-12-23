import { createFileRoute, notFound } from "@tanstack/react-router";
import { DetailPage } from "@/components/content-pages";
import { products, pageHead } from "@/lib/catalogue";

const page = products.find((item) => item.path === "/products/screw-air-compressors");
export const Route = createFileRoute("/products/screw-air-compressors")({
  head: () => pageHead(page?.title ?? "Page", page?.intro ?? "", "/products/screw-air-compressors"),
  component: Page,
});
function Page() {
  if (!page) throw notFound();
  return <DetailPage page={page} />;
}
