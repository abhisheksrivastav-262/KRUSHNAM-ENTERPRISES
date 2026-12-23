import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/content-pages";
import { informationPages, pageHead } from "@/lib/catalogue";

const page = informationPages.find((item) => item.path === "/contact");
export const Route = createFileRoute("/contact")({
  head: () => pageHead(page?.title ?? "ContactPage", page?.description ?? "", "/contact"),
  component: ContactPage,
});
