"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Clock,
  Languages,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import {
  EmptyState,
  UnavailablePanel,
} from "@/components/features/pending-service";
import { LANGUAGES } from "@/lib/languages";

export function ImageView() {
  return (
    <Container className="py-10 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900 focus-visible:outline-none focus-visible:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>

      <div className="mt-6 max-w-2xl">
        <Badge tone="coral" className="gap-1.5">
          <Clock className="h-3 w-3" aria-hidden="true" />
          UI ready · External OCR required
        </Badge>
        <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-navy-900 sm:text-5xl">
          Image Translation
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Upload a photo of a sign, menu or notice, review the extracted text,
          then translate it into your chosen language.
        </p>
      </div>

      <div className="mt-8">
        <div className="space-y-6">
          <UnavailablePanel
            title="Image translation is not connected yet"
            description="No OCR provider is connected and no language has passed OCR quality testing. Uploads are disabled; no image is accepted, stored or analysed."
            details={[
              "JPG, JPEG, PNG and WEBP validation with configured size limits",
              "Preview without permanent storage",
              "Editable extracted text reviewed before translation",
              "Translation only for language pairs with verified OCR support",
            ]}
          />

          <Card className="p-6 sm:p-7">
            <h2 className="flex items-center gap-2 text-base font-semibold text-navy-900">
              <Camera
                className="h-4 w-4 text-navy-700"
                aria-hidden="true"
              />
              Upload an image
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="image-upload"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Image file
                </label>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  disabled
                  title="External OCR service required"
                  className="mt-1.5 block w-full rounded-xl border border-dashed border-navy-200 bg-ivory-50 px-3 py-3 text-sm text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-ivory-200 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-navy-800"
                />
                <p className="mt-2 text-xs text-muted">
                  Accepted formats, size limits and storage rules will be
                  enforced by the external OCR service when enabled.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="image-target"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Translate extracted text to
                </label>
                <select
                  id="image-target"
                  disabled
                  title="External OCR service required"
                  className="w-full rounded-xl border border-navy-200 bg-ivory-50 px-3 py-2.5 text-sm font-medium text-muted"
                >
                  {LANGUAGES.map((language) => (
                    <option key={language.code} value={language.code}>
                      {language.name} — {language.nativeName}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-muted">
                  Source language will be detected or chosen after OCR is
                  verified per language.
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <Button
                type="button"
                variant="primary"
                disabled
                title="External OCR service required"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                Extract &amp; translate
              </Button>
            </div>
          </Card>

          <Card className="p-6 sm:p-7">
            <h2 className="text-base font-semibold text-navy-900">
              Extracted text &amp; translation
            </h2>
            <div className="mt-4">
              <EmptyState
                title="No extracted text shown"
                description="When connected, OCR output will be editable for review before translation, with uncertainty noted whenever letters or diacritics are unclear."
              />
            </div>
          </Card>

          <Alert tone="info" title="Privacy and quality gating">
            <p className="flex items-start gap-2">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-navy-700"
                aria-hidden="true"
              />
              <span>
                No image is uploaded or retained today. OCR will be enabled
                only for languages and scripts whose recognition accuracy has
                passed competent-speaker review.
              </span>
            </p>
          </Alert>

          <Link
            href="/translator"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:underline"
          >
            <Languages className="h-4 w-4" aria-hidden="true" />
            Use text translation instead
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Container>
  );
}
