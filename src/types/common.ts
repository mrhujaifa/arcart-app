export type ExportFormat = "png" | "jpg";

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
