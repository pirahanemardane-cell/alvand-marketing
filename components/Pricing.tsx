import Link from "next/link";
import SectionLabel from "./SectionLabel";

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-t border-border bg-background px-5 py-24 sm:px-8 md:px-12 lg:px-16 xl:px-24 w-full"
    >
      <div className="w-full max-w-3xl">
        <SectionLabel number="۰۶" title="برآورد" />
        <h2 className="text-3xl md:text-4xl font-bold leading-persian-tight mb-4">
          برآورد، بعد از شناخت کار
        </h2>
        <p className="text-muted-foreground leading-persian mb-8">
          عدد ثابتی روی سایت اعلام نمی‌کنیم. برآورد بعد از جلسه آشنایی، ظرف ۳ تا
          ۵ روز کاری و به‌صورت کتبی مشخص می‌شود.
        </p>
        <div className="flex flex-wrap items-center gap-4">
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
