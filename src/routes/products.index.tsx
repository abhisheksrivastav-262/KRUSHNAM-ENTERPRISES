import { createFileRoute } from "@tanstack/react-router";
import { ProductsPage } from "@/components/content-pages";
import { informationPages, pageHead } from "@/lib/catalogue";

const page = informationPages.find((item) => item.path === "/products");
export const Route = createFileRoute("/products/")({
  head: () => pageHead(page?.title ?? "ProductsPage", page?.description ?? "", "/products"),
  component: ProductsPage,
});
