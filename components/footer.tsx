"use client";

export function Footer() {
  return (
    <footer className="bg-sage py-16 text-center">
      <div className="mx-auto max-w-[720px] px-6 md:px-10">
        <p className="mb-2 font-display text-2xl text-white">Laura & Guilherme</p>
        <p className="mb-4 font-sans text-sm text-white/80">22 de agosto de 2026</p>
        <p className="flex items-center justify-center gap-2 font-sans text-xs text-white/60">
          feito com amor
          <span className="inline-block h-3 w-3 text-red-400" aria-hidden="true">
            ♥
          </span>
        </p>
      </div>
    </footer>
  );
}
