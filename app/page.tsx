import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Results from "@/components/Results";
import Process from "@/components/Process";
import Cases from "@/components/Cases";
import Pricing from "@/components/Pricing";
import Why from "@/components/Why";
import Resources from "@/components/Resources";
import Customers from "@/components/Customers";
import FAQ, { homeFaqs } from "@/components/FAQ";
import HomeContact from "@/components/HomeContact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";
import JsonLd from "@/components/JsonLd";
import { mediaUrl } from "@/lib/media";
import { homeJsonLd } from "@/lib/seo/jsonld";
import { metadataForPageKey, resolveHomeMeta } from "@/lib/seo/pages";
import { absoluteUrl } from "@/lib/seo/site";

/** Keep home Resources/blog slice fresh after CMS edits (smoke cleanup, new posts). */
export const revalidate = 60;

const HOME_OG_IMAGE = {
  url: mediaUrl(
    "images/featured/featured-plp-01-khadamat-digital-marketing.webp"
  ),
  width: 1600,
  height: 840,
  alt: "الوند مارکتینگ",
};

export async function generateMetadata(): Promise<Metadata> {
  const meta = await metadataForPageKey("home", { path: "/" });
  const currentTitle = typeof meta.title === "string" ? meta.title : "";
  const currentDescription =
    typeof meta.description === "string" ? meta.description : "";
  const resolved = resolveHomeMeta(currentTitle, currentDescription);
  const og =
    meta.openGraph && typeof meta.openGraph === "object" ? meta.openGraph : {};
  const existingImages = "images" in og ? og.images : undefined;
  const hasImage = Array.isArray(existingImages)
    ? existingImages.length > 0
    : Boolean(existingImages);

  return {
    ...meta,
    title: { absolute: resolved.title },
    description: resolved.description,
    openGraph: {
      ...og,
      title: resolved.title,
      description: resolved.description,
      url: absoluteUrl("/"),
      locale: "fa_IR",
      type: "website",
      images: hasImage ? existingImages : [HOME_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: resolved.title,
      description: resolved.description,
      images: [HOME_OG_IMAGE.url],
    },
  };
}

export default function Home() {
  return (
    <main className="w-full">
      <JsonLd data={homeJsonLd(homeFaqs)} />
      <Navbar />
      <Hero />
      <Services />
      <Results />
      <Cases />
      <Process />
      <Why />
      <Pricing />
      <Customers />
      <Resources />
      <FAQ />
      <HomeContact />
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </main>
  );
}
