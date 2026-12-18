import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buildMetadata, pages, site } from "@/lib/site";
import { PattuProductCatalog } from "@/components/products/PattuProductCatalog";

export const metadata = buildMetadata(pages.pattuSarees);
const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${site.origin}/pattu-sarees/#collection`,
  name: "Softdrape Pattu Sarees",
  description:
    "Discover exquisite pattu sarees that celebrate traditional craftsmanship, rich colours and timeless elegance.",
  url: `${site.origin}/pattu-sarees`,
  isPartOf: {
    "@id": `${site.origin}/#website`,
  },
  about: {
    "@id": `${site.origin}/#organization`,
  },
  inLanguage: "en-IN",
};

const pattuProductsSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Pattu Sarees Collection",
  numberOfItems: 5,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Product",
        name: "Royal Pink Bridal Silk Saree",
        image: `${site.origin}/images/pattu-saree-01.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Product",
        name: "Dark Blue Kanchipuram Pattu Saree",
        image: `${site.origin}/images/pattu-saree-02.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Product",
        name: "Emerald Green Traditional Pattu Saree",
        image: `${site.origin}/images/pattu-saree-03.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "Product",
        name: "Mustard Gold Bridal Pattu Saree",
        image: `${site.origin}/images/pattu-saree-04.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 5,
      item: {
        "@type": "Product",
        name: "Royal Red Festive Silk Saree",
        image: `${site.origin}/images/pattu-saree-05.webp`,
      },
    },
  ],
};
export default function PattuSarees() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c"),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pattuProductsSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main id="main">
        <Breadcrumbs
  items={[
    { name: "Pattu Sarees", href: "/pattu-sarees" },
  ]}
/>
      <section className="bg-[#fff8ef] px-5 py-12 text-center md:py-16">
        <div className="wrap">
          <p className="text-sm font-semibold tracking-[0.25em] text-[#a36a2b]">
            LAKSHMI SAREES COLLECTION
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#4b0713] md:text-5xl">
            Softdrape Pattu Sarees
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[#625b5b]">
            Discover exquisite pattu sarees that celebrate traditional craftsmanship, rich colours and timeless elegance.
          </p>
        </div>
      </section>

      <div className="zari" aria-hidden="true" />

      <PattuProductCatalog />

      <section className="section bg-surface">
        <div className="wrap max-w-3xl">
          <h2>Pattu Sarees at Lakshmi Sarees</h2>
          <p className="mt-4">
            Explore our pattu saree collection, featuring beautiful traditional designs for weddings, celebrations and special occasions. Lakshmi Sarees welcomes retail shoppers, wholesale buyers, resellers and boutique owners.
          </p>
        </div>
      </section>
          </main>
    </>
  );
}