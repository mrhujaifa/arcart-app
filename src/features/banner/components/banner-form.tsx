"use client";

import { ChangeEvent } from "react";
import { useForm, UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { bannerSchema, BannerFormValues } from "../schemas/banner.schema";

import { validateAvatar } from "../utils";

interface Props {
  onChange: (data: BannerFormValues) => void;
}

export function BannerForm({ onChange }: Props) {
  const form = useForm<BannerFormValues>({
    resolver: zodResolver(bannerSchema),

    defaultValues: {
      name: "",
      username: "",
      avatar: "",
      country: "",
      location: "",
      customText: "",
    },
  });

  const handleChange = async () => {
    const valid = await form.trigger();

    if (!valid) return;

    onChange(form.getValues());
  };

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const error = validateAvatar(file);

    if (error) {
      form.setError("avatar", {
        message: error,
      });

      return;
    }

    form.clearErrors("avatar");

    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result;

      if (typeof result !== "string") return;

      form.setValue("avatar", result);

      onChange({
        ...form.getValues(),
        avatar: result,
      });
    };

    reader.readAsDataURL(file);
  };

  return (
    <form onSubmit={(event) => event.preventDefault()} className="space-y-5">
      {/* Avatar */}
      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-200">
          Profile Picture
        </label>

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleAvatarChange}
          className="w-full cursor-pointer rounded-xl border border-dashed border-white/15 bg-white/[0.03] p-3 text-sm text-zinc-400 transition hover:border-indigo-500/40 hover:bg-indigo-500/[0.03] file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-2 file:text-xs file:font-medium file:text-zinc-200"
        />

        {form.formState.errors.avatar && (
          <p className="mt-1.5 text-xs text-red-400">
            {form.formState.errors.avatar.message}
          </p>
        )}
      </div>

      {/* Name */}
      <Field
        label="Name"
        placeholder="John Doe"
        registration={form.register("name")}
        onChange={handleChange}
        error={form.formState.errors.name?.message}
      />

      {/* Username */}
      <Field
        label="Username"
        placeholder="@johndoe"
        registration={form.register("username")}
        onChange={handleChange}
        error={form.formState.errors.username?.message}
      />

      {/* Country */}
      <Field
        label="Country"
        placeholder="Bangladesh"
        registration={form.register("country")}
        onChange={handleChange}
      />

      {/* Location */}
      <Field
        label="Location"
        placeholder="Dhaka, Bangladesh"
        registration={form.register("location")}
        onChange={handleChange}
      />

      {/* Custom text */}
      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-200">
          Custom Text
        </label>

        <textarea
          {...form.register("customText", {
            onChange: handleChange,
          })}
          placeholder="Your custom text"
          rows={4}
          className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-indigo-500/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-indigo-500/10"
        />

        {form.formState.errors.customText && (
          <p className="mt-1.5 text-xs text-red-400">
            {form.formState.errors.customText.message}
          </p>
        )}
      </div>
    </form>
  );
}

interface FieldProps {
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  onChange: () => void;
  error?: string;
}

function Field({
  label,
  placeholder,
  registration,
  onChange,
  error,
}: FieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-200">
        {label}
      </label>

      <input
        {...registration}
        placeholder={placeholder}
        onChange={(event) => {
          registration.onChange(event);
          onChange();
        }}
        className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-indigo-500/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-indigo-500/10"
      />

      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
