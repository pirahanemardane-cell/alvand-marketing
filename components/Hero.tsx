"use client";

import InkRidges from "@/components/ui/ink-ridges";
import { useTheme } from "./ThemeProvider";

export default function Hero() {
  const { mode } = useTheme();
  const isMorning = mode === "morning";

  return (
    <InkRidges
      // Explicit day/night paper + ink (no transition-colors): InkRidges moon:auto
      // samples backgroundColor/color; a color transition left luminance on the
      // previous theme and inverted sun/moon relative to the صبح/شب toggle.
      className={
        isMorning
          ? "min-h-[100svh] w-full max-w-full bg-[#fafafa] text-[#18181b]"
          : "min-h-[100svh] w-full max-w-full bg-[#0a0a0b] text-[#f4f4f5]"
      }
      label="نقاشی جوهر رشته‌کوه الوند"
      seed={11}
      layers={4}
      mist={0.55}
      horizon={0.58}
      drift={0.04}
      parallax={0.025}
      paintIn={2200}
      sun
      sunColor="#c8372d"
      sunSize={0.065}
      sunPosition={[0.78, 0.72]}
      moon={isMorning ? false : true}
      scrollDepth={0.3}
      grain={0.28}
      clouds={0.3}
      glow={0.4}
      birds={4}
      birdsEvery={16}
    >
      <div className="flex h-full min-h-[100svh] flex-col items-center justify-center px-5 sm:px-8 md:px-12 lg:px-16 xl:px-24 pt-24 pb-16 text-center w-full">
        {/* Static above-the-fold copy avoids motion-driven LCP render delay. */}
        <p
          className={
            isMorning
              ? "mb-4 text-sm sm:text-base font-thin tracking-wide text-[#000000] text-center text-no-justify"
              : "mb-4 text-sm sm:text-base font-thin tracking-wide text-accent text-center text-no-justify"
          }
        >
          الوند مارکتینگ
        </p>

        <p className="mb-4 text-xl sm:text-2xl font-bold leading-persian-tight text-center text-no-justify">
          مثل کوه پشتتیم
        </p>

        <h1 className="w-full max-w-4xl px-1 text-display break-words text-center text-no-justify font-heavy">
          طراحی سایت، سئو و هوش مصنوعی برای رشد فروش
        </h1>

        <p className="mt-8 max-w-2xl text-body text-muted-foreground text-center text-no-justify">
          کنار شما می‌مانیم تا بازدید به تماس و فروش برسد، نه فقط به گزارش.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center gap-3">
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90"
          >
            مشاوره رایگان
          </a>
          <a
            href="#results"
            className={
              isMorning
                ? "inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-7 py-3 text-sm font-bold text-[#18181b] transition-colors hover:bg-white/90"
                : "inline-flex items-center justify-center rounded-full border border-border px-7 py-3 text-sm font-bold transition-colors hover:bg-white/5"
            }
          >
            نتایج واقعی
          </a>
        </div>
      </div>
    </InkRidges>
  );
}
