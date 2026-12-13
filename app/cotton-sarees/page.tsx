import { SiteImage } from "@/components/ui/SiteImage";
import { buildMetadata, pages, site } from "@/lib/site";

export const metadata = buildMetadata(pages.cottonSarees);

// Copy is verbatim from content/Pages/cotton-sarees-seo-content.md
const intro = "Explore the charm of cotton sarees at Lakshmi Sarees. Loved for their versatile appeal and easy-to-style look, cotton sarees are a wonderful addition to a woman's wardrobe. Whether you need a saree for daily wear, the workplace, a casual outing or a traditional occasion, discover designs in a range of colours, prints and styles.";

const blocks = [
  {
    "title": "Shop Cotton Sarees Online",
    "text": [
      "Find cotton sarees online with styles to suit different preferences and occasions. From simple, understated designs to colourful printed cotton sarees and traditional patterns, browse the collection and choose a look that feels right for you. Shopping for cotton sarees online makes it convenient to explore available designs and review product details before making your choice."
    ]
  },
  {
    "title": "Explore Different Cotton Saree Styles",
    "text": [
      "Choose soft cotton sarees for a relaxed, graceful look, or explore traditional cotton sarees for cultural gatherings and family occasions. Printed cotton sarees bring colour and character to everyday styling, while designer cotton sarees offer a more distinctive look when you want something different.",
      "You can also explore handloom cotton sarees, cotton silk sarees and regional styles such as Chettinad cotton sarees, where available. Other fabric and style searches may include linen cotton sarees, Pochampally cotton sarees and Maheshwari silk cotton sarees. Always refer to the individual product description for the exact fabric composition and weave."
    ]
  },
  {
    "title": "Cotton Sarees for Daily Wear and Special Moments",
    "text": [
      "Daily wear cotton sarees are a practical choice for women who enjoy traditional dressing as part of their everyday routine. For a more dressed-up appearance, choose a design with distinctive prints, borders or detailing. A cotton saree for women can be styled with simple jewellery for a minimal look or statement accessories for a festive touch.",
      "If you are looking for pure cotton sarees online, soft pure cotton sarees or a plain cotton saree, review the product specifications to confirm the material, finish and design. For shoppers working within a budget, check the current product listings for available prices and offers rather than assuming a fixed price range."
    ]
  },
  {
    "title": "Shop Cotton Sarees at Lakshmi Sarees",
    "text": [
      "At Lakshmi Sarees, our aim is to bring you quality sarees at value-focused prices. Established in 2014, we source directly from manufacturers and follow a factory-price approach. We welcome individual customers as well as wholesale buyers, resellers and boutique owners.",
      "Browse our cotton saree collection, compare the available styles and choose a saree that suits your needs. For bulk requirements or collection enquiries, contact our team."
    ]
  }
];

const faqs = [
  {
    "q": "Are cotton sarees suitable for daily wear?",
    "a": "Many cotton saree styles are chosen for everyday dressing. Check the product description for fabric, care and finish details to find an option that suits your routine."
  },
  {
    "q": "Can I buy cotton sarees online?",
    "a": "Yes. Browse the cotton saree collection online and review each product's images, description, available options and price before ordering."
  },
  {
    "q": "Do you have pure cotton and handloom cotton sarees?",
    "a": "The available range may include different cotton styles. Check each product listing to confirm whether it is pure cotton, handloom cotton or a cotton blend."
  },
  {
    "q": "Do you offer cotton sarees at wholesale prices?",
    "a": "Wholesale buyers, resellers and boutique owners are welcome to contact Lakshmi Sarees to enquire about available products and bulk pricing."
  }
];
  const photos = [
  { src: "/images/cotton1.webp", alt: "Cotton sarees collection" },
  { src: "/images/cotton2.webp", alt: "Colourful cotton sarees" },
  { src: "/images/cotton3.webp", alt: "Traditional cotton sarees" },
];
export default function CottonSarees() {
  return (
    <main id="main">
      <section className="section bg-surface">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1>Beautiful Cotton Sarees for Everyday Comfort and Style</h1>
            <p className="mt-5 text-muted">{intro}</p>
            <a className="btn-primary mt-7" href="#collection">Shop Cotton Sarees</a>
          </div>
          <div className="w-full max-w-md justify-self-center rounded-t-full rounded-b-lg border border-accent p-2">
            <SiteImage variant="hero" src="/images/cotton0.webp" alt="Folded printed sarees in red, yellow, pink and blue" />
          </div>
        </div>
      </section>
      <div className="zari" aria-hidden="true" />

      <section id="collection" className="section">
        <div className="wrap">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
            {photos.map((item) => (
              <li key={item.src}>
                <SiteImage variant="card" src={item.src} alt={item.alt} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="wrap max-w-3xl">
          {blocks.map((block) => (
            <div key={block.title} className="mb-12 last:mb-0">
              <h2>{block.title}</h2>
              {block.text.map((p) => (
                <p key={p} className="mt-4">{p}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
      <div className="zari" aria-hidden="true" />

      <section className="section">
        <div className="wrap max-w-3xl">
          <h2 className="mb-4">Frequently asked questions</h2>
          {faqs.map((f) => (
            <details key={f.q} className="border-b border-border">
              <summary className="cursor-pointer py-4 font-bold">{f.q}</summary>
              <p className="pb-4 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section bg-primary text-center text-white">
        <div className="wrap">
          <h2 className="text-white">Contact us</h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a className="btn-secondary focus-visible:outline-white" href={site.phoneHref}>Call {site.phone}</a>
            <a className="btn-primary border-white focus-visible:outline-white" href={`mailto:${site.email}`}>Email us</a>
          </div>
        </div>
      </section>
    </main>
  );
}
