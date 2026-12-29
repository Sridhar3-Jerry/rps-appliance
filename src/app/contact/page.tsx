import type { Metadata } from "next";
import { ContactPageSection } from "@/components/sections/ContactPageSection";
import { buildPageMetadata } from "@/lib/seo";
import { en } from "@/locales/en";

export const metadata: Metadata = buildPageMetadata({
  title: en.meta.contact.title,
  description: en.meta.contact.description,
  path: "/contact",
});

export default function ContactPage() {
  return <ContactPageSection />;
}
