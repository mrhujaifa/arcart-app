import Link from "next/link";
import { GitBranch, Sparkles } from "lucide-react";

import { BrandLogo } from "./brand-logo";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-black/40 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="#editor"
            className="rounded-lg px-4 py-2 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            Editor
          </Link>

          <Link
            href="#features"
            className="rounded-lg px-4 py-2 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            Features
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-lg p-2.5 text-zinc-400 transition hover:bg-white/5 hover:text-white sm:block"
            aria-label="GitHub"
          >
            <GitBranch className="size-4" />
          </a>

          <Link
            href="#editor"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-black transition hover:bg-zinc-200"
          >
            <Sparkles className="size-4" />
            <span className="hidden sm:inline">Create Banner</span>
            <span className="sm:hidden">Create</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
