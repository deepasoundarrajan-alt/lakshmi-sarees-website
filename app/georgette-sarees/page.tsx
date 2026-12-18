import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buildMetadata, pages, site } from "@/lib/site";
import { GeorgetteProductCatalog } from "@/components/products/GeorgetteProductCatalog";

export const metadata = buildMetadata(pages.georgetteSarees);
const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${site.origin}/georgette-sarees/#collection`,
  name: "Elegant Georgette Sarees",
  description:
    "Discover beautiful georgette sarees with graceful drapes, lovely colours and designs for every special occasion.",
  url: `${site.origin}/georgette-sarees`,
  isPartOf: {
    "@id": `${site.origin}/#website`,
  },
  about: {
    "@id": `${site.origin}/#organization`,
  },
  inLanguage: "en-IN",
};

const georgetteProductsSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Georgette Sarees Collection",
  numberOfItems: 5,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Product",
        name: "Pink Georgette Saree",
        image: `${site.origin}/images/georgette-saree-01.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Product",
        name: "Purple Floral Georgette Saree",
        image: `${site.origin}/images/georgette-saree-02.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Product",
        name: "Light Green Party Wear Georgette Saree",
        image: `${site.origin}/images/georgette-saree-03.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "Product",
        name: "Orange Embroidered Georgette Saree",
        image: `${site.origin}/images/georgette-saree-04.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 5,
      item: {
        "@type": "Product",
        name: "Peacock Blue Printed Georgette Saree",
        image: `${site.origin}/images/georgette-saree-05.webp`,
      },
    },
  ],
};
const faqs = [
  {
    q: "Are georgette sarees suitable for parties?",
    a: "Yes. Georgette sarees are available in beautiful printed, embroidered and designer styles suitable for parties and special occasions."
  },
  {
    q: "Can I buy georgette sarees online?",
    a: "Yes. Explore our collection, compare designs and check the product details before placing your order."
  },
  {
    q: "What is the difference between plain and embroidered georgette sarees?",
    a: "Plain georgette sarees have a simple appearance, while embroidered styles feature decorative stitching and embellishments."
  },
  {
    q: "Do you offer wholesale georgette sarees?",
    a: "Yes. Wholesale buyers, resellers and boutique owners can contact Lakshmi Sarees for bulk enquiries."
  }
];

export default function GeorgetteSarees() {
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
          __html: JSON.stringify(georgetteProductsSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main id="main">
        <Breadcrumbs
  items={[
    { name: "Georgette Sarees", href: "/georgette-sarees" },
  ]}
/>
      <section className="bg-[#fff8ef] px-5 py-12 text-center md:py-16">
        <div className="wrap">
          <p className="text-sm font-semibold tracking-[0.25em] text-[#a36a2b]">
            LAKSHMI SAREES COLLECTION
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#4b0713] md:text-5xl">
            Elegant Georgette Sarees
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[#625b5b]">
            Discover beautiful georgette sarees with graceful drapes, lovely colours and designs for every special occasion.
          </p>
        </div>
      </section>

      <div className="zari" aria-hidden="true" />

      <GeorgetteProductCatalog />

      <section className="section bg-surface">
        <div className="wrap max-w-3xl">
          <h2>Georgette Sarees at Lakshmi Sarees</h2>
          <p className="mt-4">
            Explore our georgette saree collection, featuring beautiful colours and designs for parties, celebrations and everyday elegance. Lakshmi Sarees welcomes retail shoppers, wholesale buyers, resellers and boutique owners.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap max-w-3xl">
          <h2 className="mb-4">Frequently Asked Questions</h2>

          {faqs.map((f) => (
            <details key={f.q} className="border-b border-border">
              <summary className="cursor-pointer py-4 font-bold">
                {f.q}
              </summary>
              <p className="pb-4 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
    </>
  );
}
