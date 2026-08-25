"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { bannerSchema, BannerFormValues } from "../schemas/banner.schema";

interface Props {
  onSubmit: (data: BannerFormValues) => void;
}

export function BannerForm({ onSubmit }: Props) {
  const form = useForm<BannerFormValues>({
    resolver: zodResolver(bannerSchema),

    defaultValues: {
      name: "",
      username: "",
      country: "",
      location: "",
      customText: "",
    },
  });

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <input
        {...form.register("name")}
        placeholder="Name"
        className="border p-2 rounded w-full"
      />

      <input
        {...form.register("username")}
        placeholder="Username"
        className="border p-2 rounded w-full"
      />

      <input
        {...form.register("country")}
        placeholder="Country"
        className="border p-2 rounded w-full"
      />

      <input
        {...form.register("location")}
        placeholder="Location"
        className="border p-2 rounded w-full"
      />

      <textarea
        {...form.register("customText")}
        placeholder="Custom text"
        className="border p-2 rounded w-full"
      />

      <button type="submit" className="bg-black text-white px-4 py-2 rounded">
        Update Preview
      </button>
    </form>
  );
}
