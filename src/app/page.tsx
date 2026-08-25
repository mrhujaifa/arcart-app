"use client";

import { BannerForm } from "@/features/banner/components/banner-form";

export default function Home() {
  function handleSubmit(data: any) {
    console.log(data);
  }

  return (
    <main className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Arcart Banner Editor</h1>

      <div className="max-w-xl">
        <BannerForm onSubmit={handleSubmit} />
      </div>
    </main>
  );
}
