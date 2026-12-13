import type { Metadata } from "next";

/** Business facts come from PROJECT.md only. */
export const site = {
  name: "Lakshmi Sarees",
  origin: "https://www.lakshmisarees.com",
  locale: "en_IN",
  tagline: "Tradition Meets Elegance",
  phone: "+91-8095274571",
  phoneHref: "tel:+918095274571",
  email: "deepasoundarrajan@gmail.com",
  address: "15-1/68, New road, Near canara bank, Elampillai, Salem - 637502",
};

export const pages = {
  home: {
    path: "/",
    title: "Online Saree Shopping | Traditional & Designer Sarees – Lakshmi Sarees",
    description:
      "Enjoy online saree shopping at Lakshmi Sarees. Explore traditional, silk, cotton, georgette and designer sarees for women, with quality and factory-price value.",
  },
  about: {
    path: "/about",
    title: "About Lakshmi Sarees | Generations of Trust Since 2014",
    description:
      "Discover Lakshmi Sarees, founded by Mr. G. Soundarrajan in 2014. Generations of saree business experience, genuine quality, direct manufacturer sourcing and affordable prices.",
  },
  // Draft wording: no approved Pattu Sarees content file yet
  pattuSarees: {
    path: "/pattu-sarees",
    title: "Pattu Sarees | Silk and Soft Silk Styles – Lakshmi Sarees",
    description:
      "Explore pattu, silk and soft silk saree styles at Lakshmi Sarees for celebrations and special moments. Wholesale, reseller and boutique enquiries welcome.",
  },
  cottonSarees: {
    path: "/cotton-sarees",
    title: "Cotton Sarees Online | Shop Traditional Cotton Sarees",
    description:
      "Shop cotton sarees online at Lakshmi Sarees. Explore traditional, printed, soft and daily-wear cotton saree styles, with product details to help you choose.",
  },
  designerSarees: {
    path: "/designer-sarees",
    title: "Designer Sarees Online | Party Wear & Wedding Sarees",
    description:
      "Explore designer sarees online at Lakshmi Sarees. Find fancy, party-wear, embroidered and wedding styles for women, with details for every design.",
  },
  georgetteSarees: {
    path: "/georgette-sarees",
    title: "Georgette Sarees Online | Designer & Party Wear Sarees",
    description:
      "Discover georgette sarees at Lakshmi Sarees. Explore printed, plain, embroidered and party-wear styles, with product details to help you find your look.",
  },
  contact: {
    path: "/contact",
    title: "Contact Lakshmi Sarees | Visit Our Saree Shop in Elampillai, Salem",
    description:
      "Contact Lakshmi Sarees in Elampillai, Salem for saree enquiries and wholesale orders. Call, WhatsApp, email or visit us near Canara Bank.",
  },
};

export function buildMetadata({ path, title, description }: (typeof pages)["home"]): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title, description, siteName: site.name, locale: site.locale },
    twitter: { card: "summary_large_image" },
  };
}
