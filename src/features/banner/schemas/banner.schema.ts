import { z } from "zod";

export const bannerSchema = z.object({
  name: z.string().min(2, "Name is required"),

  username: z.string().min(2, "Username is required"),

  country: z.string().optional(),

  location: z.string().optional(),

  customText: z.string().optional(),
});

export type BannerFormValues = z.infer<typeof bannerSchema>;
