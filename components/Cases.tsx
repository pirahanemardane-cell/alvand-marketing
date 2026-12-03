import SectionLabel from "./SectionLabel";

/**
 * Qualitative samples only. The repo has no real screenshot or logo for these
 * four projects (previous cards used Unsplash files). Typographic cards until
 * a real project image is available — do not substitute stock photography.
 */
const cases = [
  {
    title: "فروشگاه اینترنتی پیراهن مردانه",
    kind: "طراحی سایت",
    problem:
      "برند پیراهن مردانه نیاز به فروشگاه آنلاین حرفه‌ای داشت تا فروش انواع پیراهن مردانه را در فضای دیجیتال به فروش برساند.",
    work: "طراحی و پیاده‌سازی فروشگاه اینترنتی با تجربه خرید روان، فیلتر محصول، سبد خرید و پرداخت آنلاین.",
    result:
      "راه‌اندازی فروشگاه آنلاین و مسیر فروش دیجیتال برای عرضه انواع پیراهن مردانه",
  },
  {
    title: "تعاونی اتوبوس رانی",
    kind: "کدنویسی اختصاصی + سئو + محتوا + تبلیغات",
    problem:
      "تعاونی اتوبوس‌رانی به حضور دیجیتال یکپارچه نیاز داشت: معرفی خدمات، جذب مسافر و دیده شدن در جستجو.",
    work: "طراحی و کدنویسی اختصاصی سایت، سئو، تولید محتوا و اجرای تبلیغات اینترنتی برای پوشش کامل مسیر جذب مسافر.",
    result:
      "حضور آنلاین منسجم با امکان پیگیری ترافیک، محتوا و کمپین‌های تبلیغاتی",
  },
  {
    title: "نسپرسو — سایت شرکتی وردپرس",
    kind: "وردپرس شرکتی",
    problem:
      "نیاز به وب‌سایت شرکتی مرتب و قابل مدیریت برای معرفی برند و خدمات در بستر وردپرس.",
    work: "طراحی و پیاده‌سازی سایت شرکتی وردپرس با ساختار صفحات، ظاهر حرفه‌ای و پنل مدیریت آسان.",
    result: "سایت شرکتی آماده انتشار با امکان به‌روزرسانی محتوا توسط تیم داخلی",
  },
  {
    title: "امور تجاری — سایت شرکتی وردپرس",
    kind: "وردپرس شرکتی",
    problem:
      "شرکت امور تجاری به وب‌سایت رسمی برای معرفی خدمات و ایجاد اعتماد در مخاطب سازمانی نیاز داشت.",
    work: "طراحی سایت وردپرس شرکتی با تمرکز بر معرفی خدمات، اعتبار برند و مسیر تماس واضح.",
    result: "وب‌سایت شرکتی حرفه‌ای به‌عنوان مرجع رسمی معرفی کسب‌وکار",
  },
];

export default function Cases() {
  return (
    <section
      id="cases"
      className="scroll-mt-20 border-t border-border bg-background px-5 py-24 sm:px-8 md:px-12 lg:px-16 xl:px-24 w-full"
    >
      <div className="mx-auto w-full">
        <SectionLabel number="۰۳" title="نمونه‌کار" />
        <h2 className="text-3xl md:text-4xl font-bold leading-persian-tight mb-4">
          نمونه‌کارها
        </h2>
        <p className="text-caption text-muted-foreground leading-persian mb-10 max-w-2xl">
          چهار نمونه از کار تحویل‌شده: مسئله، کاری که انجام شد، و نتیجه.
        </p>

        <div className="grid lg:grid-cols-2 gap-5">
          {cases.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-border bg-card overflow-hidden flex flex-col"
            >
              <div className="border-b border-border bg-muted/40 px-6 py-8">
                <p className="text-caption font-bold text-accent mb-3 text-no-justify">
                  {item.kind}
                </p>
                <h3 className="text-2xl font-bold leading-persian-tight">
                  {item.title}
                </h3>
              </div>
              <div className="p-6 space-y-3">
                <p className="text-sm leading-persian">
                  <span className="text-muted-foreground">مشکل: </span>
                  {item.problem}
                </p>
                <p className="text-sm leading-persian">
                  <span className="text-muted-foreground">کار ما: </span>
                  {item.work}
                </p>
                <p className="text-sm font-bold leading-persian text-accent">
                  نتیجه: {item.result}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
