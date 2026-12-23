import { createFileRoute, notFound } from "@tanstack/react-router";
import { DetailPage } from "@/components/content-pages";
import { servicePages, pageHead } from "@/lib/catalogue";

const page = servicePages.find((item) => item.path === "/services/air-dryer-service");
export const Route = createFileRoute("/services/air-dryer-service")({
  head: () => pageHead("Air Dryer Sales & Service", "Air dryer sales and servicing for industrial compressed air systems in Vapi.", "/services/air-dryer-service"),
  component: DryerService,
});
function DryerService() {
  if (!page) throw notFound();
  return <DetailPage page={page} />;
}
