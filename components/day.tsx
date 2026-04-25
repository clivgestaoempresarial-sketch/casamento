"use client";

import Link from "next/link";

export function Day() {
  return (
    <section
      id="o-grande-dia"
      className="relative flex min-h-[600px] items-center justify-center overflow-hidden bg-[#667256] bg-cover bg-center bg-no-repeat py-24"
      style={{
        backgroundImage: "url('/images/folhas-textura.png')",
        backgroundBlendMode: "soft-light",
      }}
    >
      {/* Overlay sutil esverdeado */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#667256]/40 to-[#667256]/60 mix-blend-multiply" />
      
      {/* Gradiente de transição no topo */}
      <div className="absolute top-0 left-0 right-0 h-[150px] bg-gradient-to-b from-[#667256] via-[#667256]/80 to-transparent pointer-events-none" />

      {/* Gradiente de transição na base */}
      <div className="absolute bottom-0 left-0 right-0 h-[150px] bg-gradient-to-t from-[#667256] to-transparent pointer-events-none" />

      <div className="relative z-10 container max-w-[520px]">
        <div className="flex flex-col items-start text-left p-8">
          <p className="font-mono text-[16px] md:text-[20px] font-medium leading-[35px] tracking-[0.2em] text-[#e8e0d5] mb-4">
            22.08.2026 16h
          </p>
          
          <h2 className="font-serif text-[60px] md:text-[80px] font-normal leading-[1.1] tracking-[0.05em] text-transparent bg-clip-text bg-gradient-to-r from-[#f4eae2] to-[#d7a170] mb-6">
            Laura &<br />Guilherme
          </h2>
          
          <p className="font-sans text-[16px] md:text-[18px] text-[#e8e0d5]/90 tracking-[0.05em] mb-12">
            Casa Bella Cerimonial
          </p>
          
          <Link
            href="#"
            className="inline-flex h-[50px] items-center justify-center rounded-full border border-[#e8e0d5]/60 px-8 font-sans text-xs font-medium tracking-[0.2em] text-[#e8e0d5] transition-all hover:bg-[#e8e0d5] hover:text-[#5F7160]"
          >
            esperamos por você
          </Link>
        </div>
      </div>
    </section>
  );
}
