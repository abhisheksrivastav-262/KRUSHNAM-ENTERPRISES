import { createFileRoute, notFound } from "@tanstack/react-router";
import { DetailPage } from "@/components/content-pages";
import { products, pageHead } from "@/lib/catalogue";

const page = products.find((item) => item.path === "/products/spare-parts");
export const Route = createFileRoute("/products/spare-parts")({
  head: () => pageHead(page?.title ?? "Page", page?.intro ?? "", "/products/spare-parts"),
  component: Page,
});
function Page() {
  if (!page) throw notFound();
  return <DetailPage page={page} />;
}
