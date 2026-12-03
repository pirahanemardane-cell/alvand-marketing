import SectionLabel from "./SectionLabel";

const points = [
  "گزارش ماهانه ساده و قابل‌فهم",
  "آشنا با تبلیغات و رفتار خریدار در ایران",
  "برای هر پروژه یک مسئول مشخص",
];

export default function Why() {
  return (
    <section
      id="why"
      className="scroll-mt-20 border-t border-border bg-background px-5 py-24 sm:px-8 md:px-12 lg:px-16 xl:px-24 w-full"
    >
      <div className="w-full">
        <SectionLabel number="۰۵" title="چرا الوند" />
        <h2 className="text-3xl md:text-4xl font-bold leading-persian-tight mb-10">
          چرا الوند مارکتینگ؟
        </h2>
        <ul className="grid md:grid-cols-3 gap-5">
          {points.map((point) => (
            <li
              key={point}
              className="rounded-2xl border border-border bg-card p-6 text-lg font-bold leading-persian-tight"
            >
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
