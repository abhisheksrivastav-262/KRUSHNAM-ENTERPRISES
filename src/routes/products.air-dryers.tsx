import { createFileRoute } from "@tanstack/react-router";
import { DetailPage } from "@/components/content-pages";
import { products, pageHead } from "@/lib/catalogue";

const page = products.find((item) => item.path === "/products/air-dryers");
export const Route = createFileRoute("/products/air-dryers")({
  head: () => pageHead("Air Dryers", "Air dryer sales and service in Vapi.", "/products/air-dryers"),
  component: AirDryers,
});
function AirDryers() {
  return page ? <DetailPage page={page} /> : null;
}
