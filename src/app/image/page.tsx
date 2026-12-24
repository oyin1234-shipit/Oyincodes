import type { Metadata } from "next";
import { ImageView } from "@/components/features/image-view";

export const metadata: Metadata = {
  title: "Image Translator",
  description:
    "Planned language-gated image OCR and translation. Requires an external OCR service.",
};

export default function ImagePage() {
  return <ImageView />;
}
