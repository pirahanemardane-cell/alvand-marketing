import Link from "next/link";
import SectionLabel from "./SectionLabel";

export const homeFaqs = [
  {
    q: "هزینه همکاری چطور مشخص می‌شود؟",
    a: "عدد ثابتی روی سایت اعلام نمی‌کنیم؛ برآورد بعد از شناخت کسب‌وکار، هدف و محدوده کار شماست. برای مشاوره و برآورد اختصاصی از فرم تماس یا تلفن پیام بدهید تا جلسه کوتاه رایگان هماهنگ کنیم.",
  },
  {
    q: "قرارداد چند ماهه است؟",
    a: "برای خدمات ماهانه (سئو، محتوا، مدیریت اینستاگرام، تبلیغات) حداقل ۳ ماه پیشنهاد می‌کنیم؛ چون نتیجه واقعی معمولاً بعد از این مدت دیده می‌شود. پروژه‌های مشخص (مثل طراحی سایت) طبق زمان‌بندی همان پروژه بسته می‌شود.",
  },
  {
    q: "اگر نتیجه نداد چه می‌شود؟",
    a: "از اول معیار موفقیت را با هم می‌نویسیم. اگر در مسیر مشخص شد چیزی جواب نمی‌دهد، استراتژی را عوض می‌کنیم. ما قول عدد تضمینی نمی‌دهیم (چون بازار و محصول شما هم نقش دارد)، اما تعهد می‌دهیم شفاف گزارش بدهیم و تا جای ممکن مسیر را اصلاح کنیم.",
  },
  {
    q: "گزارش‌ها چطور و هر چند وقت یک‌بار است؟",
    a: "هر ماه یک گزارش ساده و قابل‌فهم می‌گیرید: چه کارهایی انجام شده، چه اعدادی تغییر کرده، و پیشنهاد ماه بعد چیست. اگر بخواهید، جلسه آنلاین کوتاه هم برگزار می‌کنیم.",
  },
  {
    q: "آیا خودمان هم باید محتوا تولید کنیم؟",
    a: "بستگی به پکیج دارد. در بیشتر همکاری‌ها تولید محتوا را ما انجام می‌دهیم. از شما معمولاً اطلاعات محصول، عکس‌های اولیه و تأیید نهایی را می‌خواهیم. اگر تیم داخلی دارید، می‌توانیم فقط استراتژی و نظارت را بر عهده بگیریم.",
  },
  {
    q: "برای کسب‌وکارهای کوچک هم کار می‌کنید؟",
    a: "بله. اتفاقاً بخش قابل توجهی از مشتریان ما کسب‌وکارهای کوچک و متوسط هستند. مهم این است که هدف مشخص داشته باشید؛ در مشاوره رایگان می‌گوییم آیا همکاری برای شما معنادار است یا نه.",
  },
  {
    q: "چقدر طول می‌کشد تا نتیجه ببینیم؟",
    a: "تبلیغات معمولاً ظرف چند هفته اثرش مشخص می‌شود. سئو و رشد ارگانیک معمولاً ۳ تا ۶ ماه زمان می‌برد. در جلسه اول زمان‌بندی واقع‌بینانه برای هدف شما را می‌گوییم.",
  },
  {
    q: "چطور شروع کنیم؟",
    a: "از فرم تماس یا تلفن پیام بدهید. یک جلسه کوتاه رایگان هماهنگ می‌کنیم. اگر به نتیجه رسیدیم که می‌توانیم کمکتان کنیم، پیشنهاد کتبی می‌فرستیم.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-border bg-background px-5 py-24 sm:px-8 md:px-12 lg:px-16 xl:px-24 w-full"
    >
      <div className="mx-auto w-full">
        <SectionLabel number="۰۹" title="سؤالات" />
        <h2 className="text-3xl md:text-4xl font-bold leading-persian-tight mb-4">
          سؤالات پرتکرار
        </h2>
        <p className="text-caption text-muted-foreground leading-persian mb-10">
          پاسخ‌هایی که معمولاً قبل از شروع همکاری می‌پرسید.
        </p>

        <div className="max-w-3xl">
          {homeFaqs.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className="group border-b border-border first:border-t"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-right [&::-webkit-details-marker]:hidden">
                <span className="font-bold text-base leading-persian-tight">
                  {item.q}
                </span>
                <span className="text-muted-foreground shrink-0 text-lg leading-none mt-0.5 group-open:hidden">
                  +
                </span>
                <span className="text-muted-foreground shrink-0 text-lg leading-none mt-0.5 hidden group-open:inline">
                  −
                </span>
              </summary>
              <p className="pb-5 text-caption text-muted-foreground leading-persian">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground font-bold text-sm px-7 py-3.5"
          >
            درخواست مشاوره و برآورد
            <span>←</span>
          </Link>
          <a
            href="tel:+982186095954"
            className="text-sm font-bold text-accent hover:opacity-80 transition-opacity"
            dir="ltr"
          >
            ۰۲۱-۸۶۰۹۵۹۵۴
          </a>
        </div>
      </div>
    </section>
  );
}
