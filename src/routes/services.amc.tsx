import { createFileRoute, notFound } from "@tanstack/react-router";
import { DetailPage } from "@/components/content-pages";
import { servicePages, pageHead } from "@/lib/catalogue";

const page = servicePages.find((item) => item.path === "/services/amc");
export const Route = createFileRoute("/services/amc")({
  head: () => pageHead(page?.title ?? "Page", page?.intro ?? "", "/services/amc"),
  component: Page,
});
function Page() {
  if (!page) throw notFound();
  return <DetailPage page={page} />;
}
