"use client";

import { useState } from "react";

import { BannerForm } from "./banner-form";
import { BannerPreview } from "./banner-preview";
import { BannerFormValues } from "../schemas/banner.schema";

export function BannerEditor() {
  const [data, setData] = useState<BannerFormValues>({
    name: "",
    username: "",
    avatar: "",
    country: "",
    location: "",
    customText: "",
  });

  const [loading, setLoading] = useState(false);

  async function download(format: "png" | "jpg") {
    try {
      setLoading(true);

      const response = await fetch("/api/generate-banner", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          format,
        }),
      });

      if (!response.ok) {
        const error = await response.json();

        throw new Error(error.error ?? "Generation failed");
      }

      const blob = await response.blob();

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = `arcart-banner.${format}`;

      link.click();

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error ? error.message : "Failed to generate banner",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[380px_minmax(0,1fr)]">
      {/* Controls */}
      <section className="order-2 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 shadow-2xl shadow-black/20 sm:p-6 xl:order-1">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Customize
          </p>

          <h2 className="mt-1 text-xl font-bold">Banner Details</h2>

          <p className="mt-1 text-sm text-zinc-500">
            Add your information and personalize your banner.
          </p>
        </div>

        <BannerForm onChange={setData} />

        <div className="mt-7 border-t border-white/[0.07] pt-5">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-500">
            Download
          </p>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={loading}
              onClick={() => download("png")}
              className="h-11 rounded-xl bg-white text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              PNG
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => download("jpg")}
              className="h-11 rounded-xl border border-white/10 bg-white/[0.04] text-sm font-semibold transition hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-50"
            >
              JPG
            </button>
          </div>
        </div>
      </section>

      {/* Preview */}
      <section className="order-1 flex min-h-[320px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-black/20 p-4 sm:min-h-[450px] sm:p-8 xl:order-2">
        <div className="w-full">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Live Preview</p>

              <p className="text-xs text-zinc-600">1500 × 500 px</p>
            </div>
          </div>

          <div className="flex justify-center">
            <BannerPreview data={data} />
          </div>
        </div>
      </section>
    </div>
  );
}
