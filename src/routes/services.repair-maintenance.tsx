import { createFileRoute, notFound } from "@tanstack/react-router";
import { DetailPage } from "@/components/content-pages";
import { servicePages, pageHead } from "@/lib/catalogue";

const page = servicePages.find((item) => item.path === "/services/repair-maintenance");
export const Route = createFileRoute("/services/repair-maintenance")({
  head: () => pageHead(page?.title ?? "Page", page?.intro ?? "", "/services/repair-maintenance"),
  component: Page,
});
function Page() {
  if (!page) throw notFound();
  return <DetailPage page={page} />;
}
