"use client";

import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-0 px-4 sm:px-6 py-3 sm:py-4 md:px-10 bg-gradient-to-r from-[#667256] via-[#5a6b4a] to-[#667256] border-b border-white/5">
      <Link href="#inicio" className="block leading-none transition-opacity hover:opacity-90">
        <Image
          src="/images/header-logo.png"
          alt="Laura e Guilherme"
          width={120}
          height={42}
          className="h-[32px] sm:h-[38px] md:h-[42px] w-auto object-contain brightness-[0.92] contrast-[1.15] mix-blend-lighten"
        />
      </Link>
      <nav className="flex w-full sm:w-auto flex-wrap items-center justify-center sm:justify-end gap-2 sm:gap-4 md:gap-6 lg:gap-10">
        <Link
          href="https://lauradsgoncalves.my.canva.site/hospedamedicas"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-[0.65rem] sm:text-[0.75rem] md:text-[0.8125rem] font-medium tracking-wide text-[#fff3dc] transition-colors hover:text-white active:text-[#a37253] focus:text-[#a37253] whitespace-nowrap"
        >
          Hospedagem & Dicas
        </Link>
        <Link
          href="https://sites.wedy.com/laura-guilherme-zhoc/confirmacao-de-presenca"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-[0.65rem] sm:text-[0.75rem] md:text-[0.8125rem] font-medium tracking-wide text-[#fff3dc] transition-colors hover:text-white active:text-[#a37253] focus:text-[#a37253] whitespace-nowrap"
        >
          Confirme a sua Presença
        </Link>
        <Link
          href="https://sites.icasei.com.br/guilhermeelaura10/pages/37351567"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-[0.65rem] sm:text-[0.75rem] md:text-[0.8125rem] font-medium tracking-wide text-[#fff3dc] transition-colors hover:text-white active:text-[#a37253] focus:text-[#a37253] whitespace-nowrap"
        >
          Lista de Presentes
        </Link>
      </nav>
    </header>
  );
}
