import SectionLabel from "./SectionLabel";
import ContactForm from "./ContactForm";

const channels = [
  {
    label: "تلفن ثابت",
    href: "tel:+982186095954",
    value: "۰۲۱-۸۶۰۹۵۹۵۴",
    ltr: true,
  },
  {
    label: "واتساپ",
    href: "https://wa.me/989921863063",
    value: "۰۹۹۲ ۱۸۶ ۳۰۶۳",
    ltr: true,
    external: true,
  },
  {
    label: "تلگرام",
    href: "https://t.me/alvandmarketing",
    value: "@alvandmarketing",
    external: true,
  },
  {
    label: "ایمیل",
    href: "mailto:info@alvandmarketing.ir",
    value: "info@alvandmarketing.ir",
    ltr: true,
  },
];

export default function HomeContact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border bg-background px-5 py-24 sm:px-8 md:px-12 lg:px-16 xl:px-24 w-full"
    >
      <div className="w-full">
        <SectionLabel number="۱۰" title="تماس" />
        <h2 className="text-3xl md:text-4xl font-bold leading-persian-tight mb-4">
          از کجا شروع کنیم؟
        </h2>
        <p className="text-muted-foreground leading-persian mb-10 max-w-2xl">
          جلسه اول رایگان است. معمولاً تا ۲۴ ساعت پاسخ می‌دهیم.
        </p>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <ContactForm />
          <ul className="space-y-4">
            {channels.map((channel) => (
              <li key={channel.label}>
                <span className="block text-caption text-muted-foreground mb-1">
                  {channel.label}
                </span>
                <a
                  href={channel.href}
                  className="text-lg font-bold hover:text-accent transition-colors"
                  dir={channel.ltr ? "ltr" : undefined}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                >
                  {channel.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
