import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Adrian Mercer's office for strategic partnerships, speaking engagements, media enquiries, and advisory opportunities (Illustrative Demo).",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactClient />;
}
