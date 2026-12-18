import type { Metadata } from "next";

/** Business facts come from PROJECT.md only. */
export const site = {
  name: "Lakshmi Sarees",
  origin: "https://lakshmi-sarees-website.vercel.app",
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
    title: "Shop Sarees Online | Lakshmi Sarees – All Styles",
    description:
      "Shop sarees online at Lakshmi Sarees. Explore cotton, pattu, georgette and designer sarees for everyday elegance, weddings and special occasions.",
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
    title: "Pattu Sarees Online | Silk Saree Styles – Lakshmi Sarees",
    description:
      "Discover pattu sarees at Lakshmi Sarees. Explore traditional silk sarees for weddings, festivals and special occasions, with wholesale enquiries welcome.",
  },
  cottonSarees: {
    path: "/cotton-sarees",
    title: "Cotton Sarees Online | Everyday Styles – Lakshmi Sarees",
    description:
      "Explore cotton sarees online at Lakshmi Sarees. Discover traditional, printed and everyday cotton sarees in beautiful colours and comfortable styles.",
  },
  designerSarees: {
    path: "/designer-sarees",
    title: "Designer Sarees Online | Wedding Styles – Lakshmi Sarees",
    description:
      "Explore designer sarees at Lakshmi Sarees. Discover elegant party-wear, embroidered and wedding saree styles for celebrations and special occasions.",
  },
  georgetteSarees: {
    path: "/georgette-sarees",
    title: "Georgette Sarees Online | Party Wear – Lakshmi Sarees",
    description:
      "Shop georgette sarees at Lakshmi Sarees. Explore lightweight, printed and embroidered styles for parties, celebrations and special occasions.",
  },
  contact: {
    path: "/contact",
    title: "Contact Lakshmi Sarees | Visit Our Saree Shop in Elampillai, Salem",
    description:
      "Contact Lakshmi Sarees in Elampillai, Salem for saree enquiries and wholesale orders. Call, WhatsApp, email or visit us near Canara Bank.",
  },
};


export function buildMetadata({ path, title, description }: (typeof pages)["home"]): Metadata {
  const image = `${site.origin}/images/about1.png`;

  return {
    title,
    description,
    alternates: { canonical: path },

    openGraph: {
      type: "website",
      url: `${site.origin}${path}`,
      title,
      description,
      siteName: site.name,
      locale: site.locale,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "Lakshmi Sarees – Traditional and Designer Sarees",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

