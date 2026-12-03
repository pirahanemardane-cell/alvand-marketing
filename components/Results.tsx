import SectionLabel from "./SectionLabel";
import { PUBLIC_TRACK_RECORD } from "@/lib/site-stats";

export default function Results() {
  return (
    <section
      id="results"
      className="scroll-mt-20 border-t border-border bg-background px-5 py-24 sm:px-8 md:px-12 lg:px-16 xl:px-24 w-full"
    >
      <div className="w-full">
        <SectionLabel number="۰۲" title="نتایج" />
        <h2 className="text-3xl md:text-4xl font-bold leading-persian-tight mb-10">
          نتایج واقعی
        </h2>
        <ul className="grid sm:grid-cols-2 gap-4 max-w-3xl">
          {PUBLIC_TRACK_RECORD.map((item) => (
            <li
              key={item}
              className="rounded-2xl border border-border bg-card px-6 py-8 text-xl md:text-2xl font-bold leading-persian-tight text-center text-no-justify"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
