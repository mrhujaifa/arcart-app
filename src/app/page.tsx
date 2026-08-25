"use client";

import { useState } from "react";

import { BannerForm } from "@/features/banner/components/banner-form";
import { BannerPreview } from "@/features/banner/components/banner-preview";

import template from "@/templates/banner";

export default function Home() {
  const [data, setData] = useState({
    name: "",
    username: "",
    country: "",
    location: "",
    customText: "",
  });

  return (
    <main className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Arcart Banner Editor</h1>

      <div className="grid md:grid-cols-2 gap-10">
        <BannerForm onSubmit={setData} />

        <BannerPreview template={template} data={data} />
      </div>
    </main>
  );
}
