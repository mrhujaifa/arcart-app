export type BannerLayer = TextLayer | ImageLayer;

export interface TextLayer {
  type: "text";
  field: string;
  x: number;
  y: number;
  fontSize: number;
  color: string;
}

export interface ImageLayer {
  type: "image";
  field: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface BannerTemplate {
  id: string;
  width: number;
  height: number;
  background: string;
  layers: BannerLayer[];
}
