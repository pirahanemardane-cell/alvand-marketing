import type { Metadata } from "next";
import { resolveRenderedImageSrc } from "@/lib/media";
import { createAnonClient } from "@/lib/supabase/public";
import { publicRobots } from "@/lib/seo/site";

export type SeoPageRow = {
  page_key: string;
  title: string | null;
  body_preview: string | null;
  meta_title: string | null;
  meta_description: string | null;
  focus_keyphrases: string[] | null;
  og_title: string | null;
  og_description: string | null;
  og_image_url: string | null;
  robots_index: boolean | null;
  robots_follow: boolean | null;
  canonical_url: string | null;
};

/** Homepage title/description. Names the brand and the three lead services. */
export const HOME_PAGE_COPY = {
  title: "الوند مارکتینگ | طراحی سایت، سئو و هوش مصنوعی",
  description:
    "الوند مارکتینگ: طراحی سایت، سئو و هوش مصنوعی برای رشد فروش. کنار شما می‌مانیم تا بازدید به تماس و فروش برسد، نه فقط به گزارش.",
} as const;

/**
 * /services meta. Includes هوش مصنوعی alongside the other lead services
 * without listing the full catalog.
 */
export const SERVICES_META_DESCRIPTION =
  "خدمات دیجیتال مارکتینگ الوند مارکتینگ: طراحی سایت، سئو، هوش مصنوعی، محتوا و تبلیغات. خدمت مناسب را در مشاوره رایگان مشخص کنید.";

const STALE_HOME_TITLES = new Set([
  "الوند مارکتینگ | آژانس دیجیتال مارکتینگ",
  "الوند مارکتینگ",
]);

const STALE_HOME_DESCRIPTIONS = new Set([
  "الوند مارکتینگ — مثل کوه پشتتیم. آژانس دیجیتال مارکتینگ با استراتژی‌های پایدار و نتایج واقعی.",
]);

/**
 * Keep a custom CMS title, but replace the pre-rewrite homepage defaults
 * that named neither طراحی سایت، سئو nor هوش مصنوعی.
 */
export function resolveHomeMeta(title: string, description: string) {
  return {
    title: !title || STALE_HOME_TITLES.has(title) ? HOME_PAGE_COPY.title : title,
    description:
      !description || STALE_HOME_DESCRIPTIONS.has(description)
        ? HOME_PAGE_COPY.description
        : description,
  };
}

/** Replace the known /services description that lists services and omits AI. */
export function withLeadServicesDescription(description: string): string {
  if (!description) return SERVICES_META_DESCRIPTION;
  if (description.includes("هوش مصنوعی")) return description;
  if (description.includes("طراحی سایت، سئو، محتوا")) {
    return SERVICES_META_DESCRIPTION;
  }
  return description;
}

const FALLBACKS: Record<
  string,
  { title: string; description: string }
> = {
  home: {
    title: HOME_PAGE_COPY.title,
    description: HOME_PAGE_COPY.description,
  },
  services: {
    title:
      "خدمات دیجیتال مارکتینگ؛ انتخاب خدمت مناسب | الوند مارکتینگ",
    description: SERVICES_META_DESCRIPTION,
  },
  blog: {
    title: "بلاگ | الوند مارکتینگ",
    description:
      "مقالات کاربردی درباره سئو، تبلیغات، طراحی سایت و بازاریابی دیجیتال.",
  },
  contact: {
    title: "تماس با ما | الوند مارکتینگ",
    description:
      "برای مشاوره رایگان با الوند مارکتینگ تماس بگیرید. واتساپ، تلفن و فرم آنلاین.",
  },
  about: {
    title: "درباره ما | الوند مارکتینگ",
    description:
      "آشنایی با الوند مارکتینگ: تیم، رویکرد اندازه‌پذیر و هفت سال فعالیت در دیجیتال مارکتینگ ایران.",
  },
};

export async function getSeoPage(
  pageKey: string
): Promise<SeoPageRow | null> {
  const sb = createAnonClient();
  if (!sb) return null;
  const { data, error } = await sb
    .from("seo_pages")
    .select(
      "page_key, title, body_preview, meta_title, meta_description, focus_keyphrases, og_title, og_description, og_image_url, robots_index, robots_follow, canonical_url"
    )
    .eq("page_key", pageKey)
    .maybeSingle();
  if (error || !data) return null;
  return data as SeoPageRow;
}

export async function metadataForPageKey(
  pageKey: string,
  opts?: {
    path?: string;
    /** Used when no seo_pages row and pageKey is not in FALLBACKS (e.g. service:*). */
    fallbackTitle?: string;
    fallbackDescription?: string;
  }
): Promise<Metadata> {
  const row = await getSeoPage(pageKey);
  const fb = FALLBACKS[pageKey];
  const title =
    row?.meta_title ||
    row?.title ||
    opts?.fallbackTitle ||
    fb?.title ||
    FALLBACKS.home.title;
  const description =
    row?.meta_description ||
    opts?.fallbackDescription ||
    fb?.description ||
    FALLBACKS.home.description;
  // Public default: indexable. Per-page seo_pages.robots_* still override when false.
  const robotsIndex = row ? row.robots_index !== false : true;
  const robotsFollow = row ? row.robots_follow !== false : true;

  const meta: Metadata = {
    title,
    description,
    robots:
      robotsIndex && robotsFollow
        ? publicRobots
        : {
            index: robotsIndex,
            follow: robotsFollow,
            googleBot: { index: robotsIndex, follow: robotsFollow },
          },
  };

  const ogTitle = row?.og_title || title;
  const ogDesc = row?.og_description || description;
  meta.openGraph = {
    title: ogTitle,
    description: ogDesc,
    ...(row?.og_image_url
      ? { images: [{ url: resolveRenderedImageSrc(row.og_image_url) }] }
      : {}),
  };

  if (row?.canonical_url) {
    meta.alternates = { canonical: row.canonical_url };
  } else if (opts?.path) {
    meta.alternates = { canonical: opts.path };
  }

  return meta;
}
