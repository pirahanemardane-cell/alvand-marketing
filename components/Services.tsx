import Link from "next/link";
import SectionLabel from "./SectionLabel";
import { serviceHref } from "@/lib/services";
import { getServiceIcon } from "@/lib/category-icons";

const leadServices: { slug: string; title: string; text: string }[] = [
  {
    slug: "طراحی-سایت",
    title: "طراحی سایت",
    text: "بازدیدکننده در چند ثانیه می‌فهمد چه می‌دهید و چطور باید تماس بگیرد یا خرید کند.",
  },
  {
    slug: "سئو",
    title: "سئو",
    text: "روی کلماتی کار می‌کنیم که به تماس و فروش می‌رسند، نه فقط عدد بازدید.",
  },
  {
    slug: "هوش-مصنوعی",
    title: "هوش مصنوعی",
    text: "ابزارها را با کنترل انسانی به محتوا یا پشتیبانی وصل می‌کنیم، با لحن برند شما.",
  },
];

/** Compact links only — labels are the approved short names; hrefs are existing pages. */
const otherServices: { slug: string; label: string }[] = [
  { slug: "تولید-محتوا", label: "تولید محتوا" },
  { slug: "تبلیغات-اینترنتی", label: "تبلیغات اینترنتی" },
  { slug: "شبکه-های-اجتماعی", label: "شبکه‌های اجتماعی" },
  { slug: "پشتیبانی-سایت", label: "پشتیبانی سایت" },
  { slug: "اپلیکیشن-و-وب-اپ", label: "طراحی اپلیکیشن" },
  { slug: "آنالیتیکس", label: "آنالیتیکس" },
  { slug: "ای-پی-آی-و-یکپارچه-سازی", label: "API و یکپارچه‌سازی" },
  { slug: "ایمیل-مارکتینگ", label: "ایمیل مارکتینگ" },
  { slug: "مشاوره-دیجیتال-مارکتینگ", label: "مشاوره" },
  { slug: "برندینگ", label: "برندینگ و هویت بصری" },
];

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-border bg-background px-5 py-24 sm:px-8 md:px-12 lg:px-16 xl:px-24 w-full"
    >
      <div className="w-full">
        <SectionLabel number="۰۱" title="خدمات" />
        <h2 className="text-3xl md:text-4xl font-bold leading-persian-tight mb-10">
          خدمات اصلی
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {leadServices.map((item) => {
            const Icon = getServiceIcon(item.slug);
            return (
              <Link
                key={item.slug}
                href={serviceHref(item.slug)}
                className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-3 hover:border-accent transition-colors"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-accent">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="text-lg font-bold leading-persian-tight">
                  {item.title}
                </h3>
                <p className="text-caption text-muted-foreground leading-persian">
                  {item.text}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="mt-12">
          <h3 className="text-base font-bold mb-4">سایر خدمات</h3>
          <ul className="flex flex-wrap gap-2">
            {otherServices.map((item) => (
              <li key={item.slug}>
                <Link
                  href={serviceHref(item.slug)}
                  className="inline-flex rounded-full border border-border px-4 py-2 text-sm font-bold text-foreground hover:border-accent hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/services"
            className="inline-flex items-center gap-1 mt-6 text-sm font-bold text-accent hover:opacity-80 transition-opacity"
          >
            همه خدمات
            <span className="text-xs">←</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
