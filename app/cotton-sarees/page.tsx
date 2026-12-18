import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buildMetadata, pages, site } from "@/lib/site";
import { CottonProductCatalog } from "@/components/products/CottonProductCatalog";

export const metadata = buildMetadata(pages.cottonSarees);
const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${site.origin}/cotton-sarees/#collection`,
  name: "Everyday Cotton Sarees",
  description:
    "Explore cotton sarees in beautiful colours, prints and traditional styles at Lakshmi Sarees.",
  url: `${site.origin}/cotton-sarees`,
  isPartOf: {
    "@id": `${site.origin}/#website`,
  },
  about: {
    "@id": `${site.origin}/#organization`,
  },
  inLanguage: "en-IN",
};
const cottonProductsSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Cotton Sarees Collection",
  numberOfItems: 5,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Product",
        name: "Maroon Classic Cotton Saree",
        image: `${site.origin}/images/cotton-saree-01.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Product",
        name: "Peacock Blue Handloom Cotton Saree",
        image: `${site.origin}/images/cotton-saree-02.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Product",
        name: "Olive Green Printed Cotton Saree",
        image: `${site.origin}/images/cotton-saree-03.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "Product",
        name: "Mustard Floral Cotton Saree",
        image: `${site.origin}/images/cotton-saree-04.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 5,
      item: {
        "@type": "Product",
        name: "Navy Blue Traditional Cotton Saree",
        image: `${site.origin}/images/cotton-saree-05.webp`,
      },
    },
  ],
};
export default function CottonSarees() {
  return (
    <>
    <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(cottonProductsSchema).replace(/</g, "\\u003c"),
  }}
/>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main id="main">
  <Breadcrumbs
    items={[
      { name: "Cotton Sarees", href: "/cotton-sarees" },
    ]}
  />

  {/* Cotton Sarees Hero */}
      {/* Cotton Sarees Hero */}
      <section className="bg-[#fff8ef] px-5 py-12 text-center md:py-16">
        <div className="wrap">
          <p className="text-sm font-semibold tracking-[0.25em] text-[#a36a2b]">
            LAKSHMI SAREES COLLECTION
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#4b0713] md:text-5xl">
            Everyday Cotton Sarees
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[#625b5b]">
            Discover elegant cotton sarees that bring together everyday comfort,
            timeless tradition and effortless style.
          </p>
        </div>
      </section>

      <div className="zari" aria-hidden="true" />

      {/* Product Catalogue */}
      <CottonProductCatalog />

      {/* Short SEO Introduction */}
      <section className="bg-[#fff8ef] px-5 py-12">
        <div className="wrap max-w-3xl">
          <h2 className="font-serif text-2xl font-semibold text-[#4b0713]">
            Shop Cotton Sarees Online at Lakshmi Sarees
          </h2>

          <p className="mt-4 text-[#625b5b]">
            Explore cotton sarees in beautiful colours, prints and traditional
            styles at Lakshmi Sarees. Whether you are looking for everyday
            comfort, office wear or a graceful festive look, discover a
            collection designed for different occasions and preferences.
          </p>

          <p className="mt-4 text-[#625b5b]">
            We welcome individual customers, wholesale buyers, resellers and
            boutique owners. Contact our team for collection and bulk enquiries.
          </p>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="section">
        <div className="wrap max-w-3xl">
          <h2 className="mb-4 font-serif text-2xl font-semibold text-[#4b0713]">
            Frequently Asked Questions
          </h2>

          <details className="border-b border-border">
            <summary className="cursor-pointer py-4 font-bold">
              Are cotton sarees suitable for daily wear?
            </summary>
            <p className="pb-4 text-muted">
              Yes. Cotton sarees are a popular choice for everyday dressing.
              Check individual product details for fabric and care information.
            </p>
          </details>

          <details className="border-b border-border">
            <summary className="cursor-pointer py-4 font-bold">
              Can I buy cotton sarees online?
            </summary>
            <p className="pb-4 text-muted">
              Yes. Browse our collection and review the product images,
              descriptions and prices.
            </p>
          </details>

          <details className="border-b border-border">
            <summary className="cursor-pointer py-4 font-bold">
              Do you offer wholesale cotton sarees?
            </summary>
            <p className="pb-4 text-muted">
              Yes. Wholesale buyers, resellers and boutique owners can contact
              Lakshmi Sarees for bulk enquiries.
            </p>
          </details>
        </div>
      </section>
      </main>
    </>
  );
}
