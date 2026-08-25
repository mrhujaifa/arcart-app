export const MAX_AVATAR_SIZE = 2 * 1024 * 1024;

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function validateAvatar(file: File) {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return "Only JPG, PNG and WebP images are allowed.";
  }

  if (file.size > MAX_AVATAR_SIZE) {
    return "Avatar must be smaller than 2MB.";
  }

  return null;
}
