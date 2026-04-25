"use client";

import Image from "next/image";

const STORY_ITEMS: (number | string)[] = [
  1,
  2,
  3,
  "retrato",
  "retrato2",
  "retrato3",
  "retrato4",
  6,
];

function storySrc(num: number | string): string | null {
  if (num === "retrato") return "/images/historia-retrato.png";
  if (num === "retrato2") return "/images/historia-retrato-2.png";
  if (num === "retrato3") return "/images/historia-retrato-3.png";
  if (num === "retrato4") return "/images/historia-retrato-4.png";
  if (num === 0) return null;
  return `/images/historia-${num}.png`;
}

function StoryTrack({ idSuffix }: { idSuffix: string }) {
  return (
    <div
      className="flex shrink-0 gap-4 pr-4"
      aria-hidden={idSuffix === "b" ? true : undefined}
    >
      {STORY_ITEMS.map((num, idx) => {
        const src = storySrc(num);
        return (
          <div
            key={`${idSuffix}-${idx}`}
            className="relative h-[280px] w-[220px] shrink-0 overflow-hidden rounded-2xl"
          >
            {src && (
              <Image src={src} alt="" fill className="object-cover" sizes="220px" />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function Story() {
  return (
    <section
      id="nossa-historia"
      className="relative overflow-hidden bg-[#667256] bg-cover bg-center bg-no-repeat py-24"
      style={{
        backgroundImage: "url('/images/folhas-textura.png')",
        backgroundBlendMode: "soft-light",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(102,114,86,0.4)] to-[rgba(102,114,86,0.6)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[120px] bg-gradient-to-t from-[rgba(102,114,86,0.85)] to-transparent pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[720px] px-6 text-center md:px-10">
        <h2 className="mb-16 font-serif text-4xl font-medium text-white md:text-5xl">
          A vida nos uniu
        </h2>
      </div>

      <div className="relative z-10 overflow-hidden">
        {/* Duas faixas idênticas; pr-4 no fim de cada uma = mesmo ritmo que gap-4 → translateX(-50%) fecha o loop sem salto */}
        <div className="flex w-max animate-[scroll_30s_linear_infinite]">
          <StoryTrack idSuffix="a" />
          <StoryTrack idSuffix="b" />
        </div>
      </div>
    </section>
  );
}
