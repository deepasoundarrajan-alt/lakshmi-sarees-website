import { SiteImage } from "@/components/ui/SiteImage";
import { buildMetadata, pages, site } from "@/lib/site";

export const metadata = buildMetadata(pages.georgetteSarees);

// Copy is verbatim from content/Pages/georgette-sarees-seo-content.md
const intro = "Discover the graceful appeal of georgette sarees at Lakshmi Sarees. With their flowing look and versatile styling, georgette sarees are a popular choice for celebrations, parties, family functions and special outings. Explore a selection of designs and find a saree that complements your personal style.";

const blocks = [
  {
    "title": "Buy Georgette Sarees Online",
    "text": [
      "Looking to buy georgette sarees online? Browse the available collection at Lakshmi Sarees and explore different colours, patterns and design details. From simple styles for understated elegance to statement designs for special occasions, georgette sarees offer plenty of ways to create a distinctive look.",
      "When shopping for georgette sarees online, review the product photographs and descriptions carefully. Check the fabric details, embellishments, colour and care instructions listed for each saree before placing an order."
    ]
  },
  {
    "title": "Explore Designer, Printed and Embroidered Georgette Sarees",
    "text": [
      "Choose designer georgette sarees when you want a distinctive look for a celebration or event. Printed georgette sarees are a versatile option for adding colour and pattern to your wardrobe, while plain georgette sarees offer a clean base for styling with statement blouses and accessories.",
      "For occasions that call for extra detail, explore embroidered georgette sarees and fancy georgette sarees, where available. Lightweight georgette sarees and soft georgette saree styles may also appeal to shoppers looking for an easy-flowing drape. Refer to the product listing for exact fabric composition and construction; do not assume all products described as georgette have identical properties."
    ]
  },
  {
    "title": "Party Wear Georgette Sarees",
    "text": [
      "A party wear georgette saree can be styled for evening gatherings, festive celebrations, receptions and special events. Pair your chosen saree with complementary jewellery and a blouse that suits the occasion. For a more subtle appearance, consider a plain or lightly printed design; for a statement look, explore styles with embroidery or decorative details.",
      "If you are searching for pure georgette sarees, check the fabric composition on the individual product page to confirm the material."
    ]
  },
  {
    "title": "Shop Georgette Sarees at Lakshmi Sarees",
    "text": [
      "Lakshmi Sarees was established in 2014 with a focus on quality and value. By sourcing directly from manufacturers, we aim to offer sarees at factory-price levels. We welcome individual shoppers, wholesale customers, resellers and boutique owners.",
      "Explore the available georgette sarees, compare designs and choose a style for your next occasion. Contact our team for enquiries about bulk orders or available collections."
    ]
  }
];

const faqs = [
  {
    "q": "Are georgette sarees suitable for parties?",
    "a": "Georgette sarees are available in a variety of styles, including printed, embroidered and occasion-focused designs. Choose according to the event and check the product details before buying."
  },
  {
    "q": "Can I buy georgette sarees online?",
    "a": "Yes. Browse the available designs online and review the photographs, fabric information, price and care details on each product page."
  },
  {
    "q": "What is the difference between plain and embroidered georgette sarees?",
    "a": "Plain georgette sarees have a simpler appearance, while embroidered styles include decorative stitching or embellishment. The exact design details vary by product."
  },
  {
    "q": "Do you offer wholesale georgette sarees?",
    "a": "Wholesale buyers, resellers and boutique owners are welcome to contact Lakshmi Sarees to ask about current availability and bulk pricing."
  }
];

const photos = [
  { src: "/images/georgette1.webp", alt: "Colourful Georgette sarees" },
  { src: "/images/georgette2.webp", alt: "Designer Georgette sarees" },
  { src: "/images/georgette3.webp", alt: "Traditional Georgette sarees" },
];

export default function GeorgetteSarees() {
  return (
    <main id="main">
      <section className="section bg-surface">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1>Elegant Georgette Sarees for Every Occasion</h1>
            <p className="mt-5 text-muted">{intro}</p>
            <a className="btn-primary mt-7" href="#collection">Explore Georgette Sarees</a>
          </div>
          <div className="w-full max-w-md justify-self-center rounded-t-full rounded-b-lg border border-accent p-2">
            <SiteImage variant="hero" src="/images/georgette0.webp" alt="Orange and pink saree fabric with woven motifs" />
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
