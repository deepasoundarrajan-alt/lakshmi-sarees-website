import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DesignerProductCatalog } from "@/components/products/DesignerProductCatalog";
import { buildMetadata, pages, site } from "@/lib/site";

export const metadata = buildMetadata(pages.designerSarees);
const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${site.origin}/designer-sarees/#collection`,
  name: "Dazzling Designer Sarees",
  description:
    "Discover beautiful designer sarees that blend traditional charm with contemporary elegance for every special occasion.",
  url: `${site.origin}/designer-sarees`,
  isPartOf: {
    "@id": `${site.origin}/#website`,
  },
  about: {
    "@id": `${site.origin}/#organization`,
  },
  inLanguage: "en-IN",
};

const designerProductsSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Designer Sarees Collection",
  numberOfItems: 5,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Product",
        name: "Mustard Embroidered Designer Saree",
        image: `${site.origin}/images/designer-saree-01.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Product",
        name: "Off White Wedding Designer Saree",
        image: `${site.origin}/images/designer-saree-02.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Product",
        name: "Bottle Green Contemporary Designer Saree",
        image: `${site.origin}/images/designer-saree-03.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "Product",
        name: "Peach Bridal Designer Saree",
        image: `${site.origin}/images/designer-saree-04.webp`,
      },
    },
    {
      "@type": "ListItem",
      position: 5,
      item: {
        "@type": "Product",
        name: "Black Party Wear Saree",
        image: `${site.origin}/images/designer-saree-05.webp`,
      },
    },
  ],
};
const faqs = [
  {
    q: "Can I buy designer sarees online at Lakshmi Sarees?",
    a: "You can browse our available designer saree collection online and review product images, descriptions and prices before selecting a design."
  },
  {
    q: "Which designer saree is suitable for a wedding?",
    a: "Explore our wedding and bridal-inspired designs. Check each product listing for fabric, colour and embellishment details."
  },
  {
    q: "Do you have party wear and fancy sarees?",
    a: "Explore our collection for party wear and fancy sarees. Available designs may vary."
  },
  {
    q: "Do you sell designer sarees wholesale?",
    a: "Wholesale buyers, resellers and boutique owners are welcome to contact Lakshmi Sarees for available collections and bulk pricing."
  }
];

export default function DesignerSarees() {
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
          __html: JSON.stringify(designerProductsSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main id="main">
        <Breadcrumbs
  items={[
    { name: "Designer Sarees", href: "/designer-sarees" },
  ]}
/>
      <section className="bg-[#fff8ef] px-5 py-12 text-center md:py-16">
        <div className="wrap">
          <p className="text-sm font-semibold tracking-[0.25em] text-[#a36a2b]">
            LAKSHMI SAREES COLLECTION
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#4b0713] md:text-5xl">
            Dazzling Designer Sarees
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[#625b5b]">
            Discover beautiful designer sarees that blend traditional charm with contemporary elegance for every special occasion.
          </p>
        </div>
      </section>

      <div className="zari" aria-hidden="true" />

      <DesignerProductCatalog />

      <div className="zari" aria-hidden="true" />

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
