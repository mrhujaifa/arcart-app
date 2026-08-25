import { ArrowDownToLine, ImageIcon, Sparkles } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { BannerEditor } from "@/features/banner/components/banner-editor";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Intro */}
        <section className="border-b border-border/60">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="max-w-3xl">
              <div className="mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                <ImageIcon className="size-3.5" />
                Banner Studio
              </div>

              <h1 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                Build your profile banner.
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
                Add your details, adjust your profile information, and export a
                polished banner ready to use anywhere.
              </p>
            </div>
          </div>
        </section>

        {/* Workspace */}
        <section id="editor" className="scroll-mt-20">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-medium">Banner workspace</h2>

                <p className="mt-1 text-xs text-muted-foreground">
                  1500 × 500 px
                </p>
              </div>

              <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Live preview
              </div>
            </div>

            <BannerEditor />
          </div>
        </section>

        {/* Small product information */}
        <section className="border-y border-border/60">
          <div className="mx-auto grid max-w-7xl divide-y divide-border/60 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
            <InfoItem
              icon={<Sparkles className="size-4" />}
              title="Designed for you"
              text="Personalize the information shown on your banner."
            />

            <InfoItem
              icon={<ImageIcon className="size-4" />}
              title="Live canvas"
              text="Your preview stays synchronized with your changes."
            />

            <InfoItem
              icon={<ArrowDownToLine className="size-4" />}
              title="Ready to export"
              text="Download the final result as PNG or JPG."
            />
          </div>
        </section>
      </main>

      <footer />
    </div>
  );
}

function InfoItem({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-4 px-0 py-6 md:px-7 lg:py-8 first:md:pl-0 last:md:pr-0">
      <div className="mt-0.5 text-muted-foreground">{icon}</div>

      <div>
        <h3 className="text-sm font-medium">{title}</h3>

        <p className="mt-1 text-xs leading-5 text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}
