import { z } from "zod";

export const bannerSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(60),

  username: z.string().trim().min(1, "Username is required").max(60),

  avatar: z.string().optional(),

  country: z.string().trim().max(60).optional(),

  location: z.string().trim().max(100).optional(),

  customText: z.string().trim().max(150).optional(),
});

export type BannerFormValues = z.infer<typeof bannerSchema>;
