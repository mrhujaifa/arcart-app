import { BannerTemplate } from "@/templates/banner/types";
import { BannerData } from "../types";

interface Props {
  template: BannerTemplate;
  data: BannerData;
}

export function BannerPreview({ template, data }: Props) {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        width: template.width / 3,
        height: template.height / 3,
        backgroundImage: `url(${template.background})`,
        backgroundSize: "cover",
      }}
    >
      {template.layers.map((layer, index) => {
        if (layer.type === "text") {
          return (
            <div
              key={index}
              style={{
                position: "absolute",
                left: layer.x / 3,
                top: layer.y / 3,
                fontSize: layer.fontSize / 3,
                color: layer.color,
              }}
            >
              {data[layer.field as keyof BannerData]}
            </div>
          );
        }

        if (layer.type === "image") {
          const image = data[layer.field as keyof BannerData];

          if (!image) return null;

          return (
            <img
              key={index}
              src={image as string}
              alt=""
              style={{
                position: "absolute",
                left: layer.x / 3,
                top: layer.y / 3,
                width: layer.width / 3,
                height: layer.height / 3,
                objectFit: "cover",
                borderRadius: "50%",
              }}
            />
          );
        }

        return null;
      })}
    </div>
  );
}
