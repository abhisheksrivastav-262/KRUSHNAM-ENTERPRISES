import { createFileRoute } from "@tanstack/react-router";
import { DetailPage } from "@/components/content-pages";
import { products, pageHead } from "@/lib/catalogue";

const page = products.find((item) => item.path === "/products/air-receiver-tanks");
export const Route = createFileRoute("/products/air-receiver-tanks")({
  head: () => pageHead("Air Receiver Tanks", "Enquire about air receiver tanks from 100 to 3,000 liters in Vapi.", "/products/air-receiver-tanks"),
  component: ReceiverTanks,
});
function ReceiverTanks() {
  return page ? <DetailPage page={page} /> : null;
}
