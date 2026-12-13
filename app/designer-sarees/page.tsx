import { SiteImage } from "@/components/ui/SiteImage";
import { buildMetadata, pages, site } from "@/lib/site";

export const metadata = buildMetadata(pages.designerSarees);

// Copy is verbatim from content/Pages/designer-sarees-seo-content.md
const intro = "Make every occasion memorable with the designer saree collection at Lakshmi Sarees. From elegant styles for family gatherings to eye-catching looks for parties and celebrations, explore sarees that bring together traditional charm and contemporary design. Find colours, patterns and detailing to suit your personal style.";

const blocks = [
  {
    "title": "Explore Designer Sarees Online",
    "text": [
      "Shopping for designer sarees online gives you the convenience of browsing different styles in one place. Whether you are looking for a graceful everyday statement, a fancy saree for a celebration or a special design for a wedding, explore the available collection and choose a look that feels right for the occasion.",
      "If you are planning to buy designer sarees, review the product images and descriptions to understand the fabric, colour, embellishments and included components. Product details can vary from one design to another."
    ]
  },
  {
    "title": "Fancy and Party Wear Sarees",
    "text": [
      "A fancy saree can add a distinctive touch to festive gatherings, parties and special events. Explore party wear sarees in a range of styles, from elegant designs with subtle detailing to more elaborate looks. Choose a design that complements the occasion and pair it with suitable jewellery and a blouse.",
      "For shoppers who prefer detailed craftsmanship, an embroidery saree may be an appealing choice. Review the product photographs to see the embroidery and finishing, and check the description for specific details."
    ]
  },
  {
    "title": "Wedding and Bridal Designer Sarees",
    "text": [
      "Wedding designer sarees are chosen for their special-occasion appeal and distinctive styling. Whether you are attending a wedding, celebrating a family occasion or looking for a bridal saree, consider the colour, fabric, border, embellishment and overall design when making your selection.",
      "Explore bridal sarees and designer sarees for women in the available collection. Product availability and design details may change, so check the individual listing for current information."
    ]
  },
  {
    "title": "Find the Latest Designer Sarees",
    "text": [
      "Discover the latest designer sarees and trendy sarees in our changing selection. From classic-inspired designs to contemporary looks, browse the collection for options that match your taste. If you prefer to buy saree online, compare the available designs, prices and product details before choosing."
    ]
  },
  {
    "title": "Shop Designer Sarees at Lakshmi Sarees",
    "text": [
      "Lakshmi Sarees has been serving saree shoppers since 2014. We source directly from manufacturers and focus on offering quality sarees at factory-price levels. Individual customers, wholesale buyers, resellers and boutique owners are welcome.",
      "Explore designer sarees online at Lakshmi Sarees and find a design for your next celebration. For bulk requirements or help with collection enquiries, get in touch with our team."
    ]
  }
];

const faqs = [
  {
    "q": "Can I buy designer sarees online at Lakshmi Sarees?",
    "a": "You can browse the available designer saree collection online and review the product images, descriptions and prices before selecting a design."
  },
  {
    "q": "Which designer saree is suitable for a wedding?",
    "a": "The right choice depends on the event, your preferred style and the product details. Explore wedding designer sarees and bridal sarees, and check each listing for fabric, colour and embellishment information."
  },
  {
    "q": "Do you have party wear and fancy sarees?",
    "a": "Explore the current collection for party wear sarees and fancy sarees. Availability and design options may vary."
  },
  {
    "q": "Do you sell designer sarees wholesale?",
    "a": "Wholesale buyers, resellers and boutique owners are welcome to contact Lakshmi Sarees for information about available collections and bulk pricing."
  }
];
  const photos = [
  { src: "/images/designer0.webp", alt: "Designer saree collection" },
  { src: "/images/designer1.webp", alt: "Elegant designer saree" },
  { src: "/images/designer2.webp", alt: "Traditional designer saree" },
];
export default function DesignerSarees() {
  return (
    <main id="main">
      <section className="section bg-surface">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1>Designer Sarees to Make Every Occasion Special</h1>
            <p className="mt-5 text-muted">{intro}</p>
            <a className="btn-primary mt-7" href="#collection">Shop Designer Sarees</a>
          </div>
          <div className="w-full max-w-md justify-self-center rounded-t-full rounded-b-lg border border-accent p-2">
            <SiteImage variant="hero" src="/images/designer5.webp" alt="Pink saree with a gold woven border on a mannequin" />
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
