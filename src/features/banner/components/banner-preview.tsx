"use client";

import { bannerTemplate } from "@/templates/banner";
import { BannerData } from "../types";

interface Props {
  data: BannerData;
}

const CANVAS_WIDTH = bannerTemplate.width;
const CANVAS_HEIGHT = bannerTemplate.height;

export function BannerPreview({ data }: Props) {
  return (
    <div className="w-full overflow-hidden">
      <div
        className="relative mx-auto w-full max-w-[750px]"
        style={{
          aspectRatio: `${CANVAS_WIDTH} / ${CANVAS_HEIGHT}`,
        }}
      >
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{
            width: CANVAS_WIDTH,
            height: CANVAS_HEIGHT,
            transform: "scale(0.5)",
          }}
        >
          <div
            className="relative h-full w-full overflow-hidden rounded-2xl"
            style={{
              backgroundImage: `url(${bannerTemplate.background})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {bannerTemplate.layers.map((layer, index) => {
              if (layer.type === "text") {
                const value = data[layer.field as keyof BannerData];

                if (typeof value !== "string" || !value.trim()) {
                  return null;
                }

                return (
                  <div
                    key={`${layer.type}-${index}`}
                    style={{
                      position: "absolute",
                      left: layer.x,
                      top: layer.y,
                      fontSize: layer.fontSize,
                      color: layer.color,
                      fontWeight: layer.fontWeight ?? 400,
                      lineHeight: 1.2,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {value}
                  </div>
                );
              }

              if (layer.type === "image" && data.avatar) {
                return (
                  <img
                    key={`${layer.type}-${index}`}
                    src={data.avatar}
                    alt="Profile"
                    draggable={false}
                    style={{
                      position: "absolute",
                      left: layer.x,
                      top: layer.y,
                      width: layer.width,
                      height: layer.height,
                      objectFit: "cover",
                      borderRadius: layer.radius ?? layer.width / 2,
                    }}
                  />
                );
              }

              return null;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
