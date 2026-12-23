import { createFileRoute, notFound } from "@tanstack/react-router";
import { DetailPage } from "@/components/content-pages";
import { servicePages, pageHead } from "@/lib/catalogue";

const page = servicePages.find((item) => item.path === "/services/manufacturing");
export const Route = createFileRoute("/services/manufacturing")({
  head: () => pageHead(page?.title ?? "Page", page?.intro ?? "", "/services/manufacturing"),
  component: Page,
});
function Page() {
  if (!page) throw notFound();
  return <DetailPage page={page} />;
}
