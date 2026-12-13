import type { Metadata } from "next";
import { EditorClient } from "@/components/EditorClient";

export const metadata: Metadata = {
  title: "Editorial Studio Preview",
  description:
    "Simulated content management interface demonstrating how an executive can update biography, organisations, insights, and SEO metadata.",
  alternates: { canonical: "/editor-preview" },
};

export default function EditorPreviewPage() {
  return <EditorClient />;
}
