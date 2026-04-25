"use client";

import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#f5e6d3]"
    >
      {/* Base gradient - fundo da paleta para unificar */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#f9ead6] via-[#f5e6d3] to-[#f0dcc4]" />

      {/* Textura silk - preenche todo o fundo de forma uniforme */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#f5e6d3]">
        <Image
          src="/images/silk-bg.png"
          alt="Silk Texture Background"
          fill
          className="object-cover object-center opacity-100 mix-blend-multiply scale-105"
          priority
          quality={80}
          sizes="100vw"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex w-full flex-col items-center justify-center text-center gap-6 md:gap-8 px-4 sm:px-6 md:px-8 py-12 md:py-16">
        {/* Date */}
        <p className="font-sans text-[11px] sm:text-[12px] md:text-[13px] font-medium tracking-[0.2em] text-[#5F5F5F] uppercase opacity-0 animate-fade-up">
          22 • agosto • 2026
        </p>

        {/* Names */}
        <div className="relative py-2">
          <h1 className="font-display text-[60px] sm:text-[52px] md:text-[64px] lg:text-[80px] font-normal leading-[1.1] text-[#5F7160] opacity-0 animate-fade-up animation-delay-150 px-4">
            Laura & Guilherme
          </h1>
        </div>

        {/* Quote */}
        <p className="font-serif text-[20px] sm:text-[20px] md:text-[25px] italic tracking-[0.05em] text-[#5F7160] h-[36px] w-[378px] opacity-0 animate-fade-up animation-delay-300 max-w-[90%] sm:max-w-[520px]">
          O amor é paciente, o amor é bondoso.
        </p>

        {/* Button */}
        <Link
          href="#o-grande-dia"
          className="mt-2 md:mt-4 inline-flex h-[44px] md:h-[48px] items-center justify-center rounded-full bg-[#5F7160] px-8 md:px-10 font-sans text-[12px] md:text-[13px] font-medium tracking-[0.1em] text-[#fdf5ed] uppercase transition-all hover:bg-[#4a584b] hover:scale-105 opacity-0 animate-fade-up animation-delay-450 focus:outline-none"
        >
          O Grande Dia
        </Link>
      </div>
    </section>
  );
}
