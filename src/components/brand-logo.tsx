import Link from "next/link";

export function BrandLogo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <div className="relative flex size-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-lg shadow-indigo-500/20">
        <div className="absolute inset-1 rounded-lg border border-white/20" />

        <span className="relative text-sm font-black tracking-tight text-white">
          A
        </span>
      </div>

      <span className="text-lg font-bold tracking-tight">Arcart</span>
    </Link>
  );
}
