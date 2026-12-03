import SectionLabel from "./SectionLabel";

const steps = [
  {
    num: "۱",
    title: "جلسه آشنایی",
    desc: "۳۰ تا ۴۵ دقیقه، رایگان.",
  },
  {
    num: "۲",
    title: "پیشنهاد شفاف",
    desc: "ظرف ۳ تا ۵ روز کاری، کتبی.",
  },
  {
    num: "۳",
    title: "شروع کار",
    desc: "یک مسئول پروژه و هماهنگی دسترسی‌ها.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-20 border-t border-border bg-background px-5 py-24 sm:px-8 md:px-12 lg:px-16 xl:px-24 w-full"
    >
      <div className="mx-auto w-full">
        <SectionLabel number="۰۴" title="فرآیند" />
        <h2 className="text-3xl md:text-4xl font-bold leading-persian-tight mb-12">
          چطور با هم کار می‌کنیم؟
        </h2>

        <ol className="grid md:grid-cols-3 gap-5">
          {steps.map((step) => (
            <li
              key={step.num}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <span className="text-2xl font-bold text-accent">{step.num}</span>
              <h3 className="text-lg font-bold mt-3 mb-2 leading-persian-tight">
                {step.title}
              </h3>
              <p className="text-caption text-muted-foreground leading-persian">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
