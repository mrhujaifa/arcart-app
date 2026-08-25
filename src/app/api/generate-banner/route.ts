import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";

import { bannerTemplate } from "@/templates/banner";

interface BannerPayload {
  name: string;
  username: string;
  avatar?: string;
  country?: string;
  location?: string;
  customText?: string;
  format?: "png" | "jpg";
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function dataUrlToBuffer(dataUrl: string) {
  const base64 = dataUrl.split(",")[1];

  if (!base64) {
    throw new Error("Invalid image data");
  }

  return Buffer.from(base64, "base64");
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as BannerPayload;

    if (!body.name?.trim()) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    if (!body.username?.trim()) {
      return NextResponse.json(
        { error: "Username is required" },
        { status: 400 },
      );
    }

    const backgroundUrl = new URL(bannerTemplate.background, request.url);

    const backgroundResponse = await fetch(backgroundUrl);

    if (!backgroundResponse.ok) {
      throw new Error("Template background not found");
    }

    const backgroundBuffer = await sharp(
      Buffer.from(await backgroundResponse.arrayBuffer()),
    )
      .resize(bannerTemplate.width, bannerTemplate.height, {
        fit: "fill",
      })
      .png()
      .toBuffer();

    const composites: Array<{
      input: Buffer;
      left?: number;
      top?: number;
    }> = [];

    /*
     * Avatar
     */
    const avatarLayer = bannerTemplate.layers.find(
      (layer) => layer.type === "image" && layer.field === "avatar",
    );

    if (body.avatar && avatarLayer?.type === "image") {
      const avatarBuffer = dataUrlToBuffer(body.avatar);

      const avatar = await sharp(avatarBuffer)
        .resize(avatarLayer.width, avatarLayer.height, {
          fit: "cover",
        })
        .composite([
          {
            input: Buffer.from(`
              <svg
                width="${avatarLayer.width}"
                height="${avatarLayer.height}"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="${avatarLayer.width / 2}"
                  cy="${avatarLayer.height / 2}"
                  r="${avatarLayer.width / 2}"
                  fill="white"
                />
              </svg>
            `),
            blend: "dest-in",
          },
        ])
        .png()
        .toBuffer();

      composites.push({
        input: avatar,
        left: avatarLayer.x,
        top: avatarLayer.y,
      });
    }

    /*
     * Text layers
     */
    const textLayers = bannerTemplate.layers.filter(
      (layer) => layer.type === "text",
    );

    const textSvg = `
      <svg
        width="${bannerTemplate.width}"
        height="${bannerTemplate.height}"
        xmlns="http://www.w3.org/2000/svg"
      >
        ${textLayers
          .map((layer) => {
            const value = body[layer.field as keyof BannerPayload];

            if (typeof value !== "string" || !value.trim()) {
              return "";
            }

            return `
              <text
                x="${layer.x}"
                y="${layer.y}"
                font-family="Arial, sans-serif"
                font-size="${layer.fontSize}"
                font-weight="${layer.fontWeight ?? 400}"
                fill="${escapeXml(layer.color)}"
              >
                ${escapeXml(value)}
              </text>
            `;
          })
          .join("")}
      </svg>
    `;

    composites.push({
      input: Buffer.from(textSvg),
      left: 0,
      top: 0,
    });

    /*
     * Render
     */
    let image = sharp(backgroundBuffer).composite(composites);

    const format = body.format ?? "png";

    if (format === "jpg") {
      image = image.jpeg({
        quality: 90,
      });
    } else {
      image = image.png({
        quality: 100,
      });
    }

    const output = await image.toBuffer();

    return new NextResponse(output, {
      status: 200,
      headers: {
        "Content-Type": format === "jpg" ? "image/jpeg" : "image/png",

        "Content-Disposition": `attachment; filename="arcart-banner.${format}"`,

        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Banner generation failed:", error);

    return NextResponse.json(
      {
        error: "Failed to generate banner",
      },
      {
        status: 500,
      },
    );
  }
}
