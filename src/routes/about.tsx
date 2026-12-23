import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/content-pages";
import { informationPages, pageHead } from "@/lib/catalogue";

const page = informationPages.find((item) => item.path === "/about");
export const Route = createFileRoute("/about")({
  head: () => pageHead(page?.title ?? "AboutPage", page?.description ?? "", "/about"),
  component: AboutPage,
});
