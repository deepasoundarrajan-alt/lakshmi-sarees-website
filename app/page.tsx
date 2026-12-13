import { SiteImage } from "@/components/ui/SiteImage";
import { buildMetadata, pages, site } from "@/lib/site";

export const metadata = buildMetadata(pages.home);

// Copy is verbatim from content/Pages/home-page.md
const collections = [
  {
    "title": "Traditional Sarees",
    "text": "Celebrate the beauty of Indian dressing with traditional sarees featuring classic-inspired colours, patterns and design details. Choose an elegant drape for family gatherings, festive occasions and cultural celebrations.",
    "cta": "Explore Traditional Sarees",
    "alt": "Folded sarees with zari borders arranged in a circle",
    "image": "/images/zari-border-sarees-in-circle.jpg"
  },
  {
    "title": "Silk and Soft Silk Sarees",
    "text": "Discover silk sarees online for celebrations and special moments. Explore soft silk sarees and other silk styles in the available collection, and check individual product descriptions for fabric and finish details.",
    "cta": "Shop Silk Sarees",
    "alt": "Green, purple, yellow and red sarees with woven borders",
    "image": "/images/folded-sarees-with-woven-borders.jpg"
  },
  {
    "title": "Cotton Sarees",
    "text": "Find cotton sarees for everyday dressing, work and casual occasions. Browse different colours, prints and traditional designs to discover a cotton saree that suits your style.",
    "cta": "Explore Cotton Sarees",
    "alt": "Stack of striped sarees in bright colours",
    "image": "/images/stacked-striped-sarees.jpg"
  },
  {
    "title": "Georgette Sarees",
    "text": "Explore georgette sarees for parties, gatherings and occasions when you want a flowing, elegant look. Browse available plain, printed and embellished designs and check each listing for its fabric details.",
    "cta": "Shop Georgette Sarees",
    "alt": "Orange and pink saree fabric with woven motifs",
    "image": "/images/orange-pink-saree-fabric.jpg"
  },
  {
    "title": "Designer Sarees",
    "text": "Discover designer sarees online, from elegant statement styles to fancy and occasion-focused designs. Explore the current collection for sarees that complement your personal style.",
    "cta": "View Designer Sarees",
    "alt": "Dark teal printed saree with a gold border on a mannequin",
    "image": "/images/dark-teal-printed-saree.jpg"
  },
  {
    "title": "Wedding and Occasion Sarees",
    "text": "Find a saree for a wedding, celebration or special family event. Explore the available occasion and wedding saree styles, and review each product page for colour, fabric, embellishment and other details.",
    "cta": "Explore Occasion Sarees",
    "alt": "Pink saree with a gold woven border on a mannequin",
    "image": "/images/pink-saree-gold-border.jpg"
  }
];

const reasons = [
  {
    "label": "Established in 2014:",
    "text": "Experience built through years of serving saree shoppers."
  },
  {
    "label": "Direct from manufacturers:",
    "text": "A sourcing approach focused on value."
  },
  {
    "label": "Quality-focused selection:",
    "text": "Sarees chosen with care and attention to quality."
  },
  {
    "label": "Wholesale enquiries welcome:",
    "text": "Resellers and boutique owners can contact us about available collections."
  }
];

const faqs = [
  {
    "q": "Can I shop for sarees online at Lakshmi Sarees?",
    "a": "Yes. Browse the saree collections on our website and explore the available designs. Review each product page for photographs, fabric details, price and other specifications before placing an order."
  },
  {
    "q": "What types of sarees can I explore?",
    "a": "You can explore the categories and products currently listed on the website, which may include traditional sarees, silk sarees, soft silk sarees, cotton sarees, georgette sarees, designer sarees and wedding or occasion styles. Availability varies by collection."
  },
  {
    "q": "Do you offer sarees at factory prices?",
    "a": "Lakshmi Sarees sources directly from manufacturers and follows a factory-price approach. Check the product listings for current prices and contact us for collection or bulk enquiries."
  },
  {
    "q": "Do you accept wholesale enquiries?",
    "a": "Yes. Wholesale buyers, resellers and boutique owners are welcome to contact Lakshmi Sarees to enquire about available collections and pricing."
  },
  {
    "q": "How do I choose the right saree online?",
    "a": "Consider the occasion, preferred fabric, colour, design and care requirements. Read the product description and review all available photographs. Contact the team if you need clarification about a product."
  }
];

export default function Home() {
  return (
    <main id="main">
      <section className="section bg-surface">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1>Discover Beautiful Sarees for Every Occasion</h1>
            <p className="mt-5 text-muted">{"Find a saree that feels just right for every moment at Lakshmi Sarees. Explore a thoughtfully selected range of traditional sarees, elegant designer styles and everyday favourites. From graceful cotton sarees to beautiful silk, soft silk and georgette designs, discover saree collections that bring together timeless Indian style and contemporary appeal."}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn-primary" href="#collections">Shop Sarees</a>
              <a className="btn-secondary" href="#collections">Explore Collections</a>
            </div>
          </div>
          <div className="w-full max-w-md justify-self-center rounded-t-full rounded-b-lg border border-accent p-2">
            <SiteImage variant="hero" src="/images/woman-in-rust-orange-saree.jpg" alt="Woman wearing a rust-orange saree with a maroon blouse" />
          </div>
        </div>
      </section>
      <div className="zari" aria-hidden="true" />

      <section className="section">
        <div className="wrap max-w-3xl text-center">
          <h2>Your Destination for Online Saree Shopping</h2>
          <p className="mt-4 text-muted">{"Welcome to Lakshmi Sarees, a place to explore sarees for women across a variety of styles, fabrics and occasions. Whether you are refreshing your everyday wardrobe, preparing for a family celebration or searching for a special wedding saree, browse our collections and find designs that match your taste."}</p>
          <p className="mt-4 text-muted">{"With online saree shopping, you can explore different looks at your convenience. Discover traditional sarees, designer sarees and versatile everyday styles, and review each product's photographs and details before making your choice."}</p>
        </div>
      </section>

      <section id="collections" className="pb-14 md:pb-20">
        <div className="wrap">
          <h2>Explore Our Saree Collections</h2>
          <p className="mt-3 max-w-2xl text-muted">{"Every occasion calls for a different look. Explore the Lakshmi Sarees collections to find a style that suits your preference."}</p>
          <ul className="mt-9 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6">
            {collections.map((item) => (
              <li key={item.title}>
                <SiteImage variant="card" src={item.image} alt={item.alt} />
                <h3 className="mt-3">{item.title}</h3>
                <p className="mt-1 text-sm text-muted md:text-base">{item.text}</p>
                {/* TODO(PROJECT): link to the category page once it exists */}
                <a className="inline-block py-3 text-sm font-bold text-primary hover:underline md:text-base" href="#contact">{item.cta}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="why" className="section bg-surface">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2>Quality and Value, with a Personal Touch</h2>
            <p className="mt-4">{"Lakshmi Sarees was established in 2014 with a focus on bringing customers quality sarees at value-focused prices. We source directly from manufacturers, helping us offer a factory-price approach across our available collections. We believe in maintaining quality and do not compromise on the standards of the sarees we offer."}</p>
            <p className="mt-3">{"Whether you are shopping for yourself or sourcing sarees for your business, we welcome individual customers, wholesale buyers, resellers and boutique owners."}</p>
            <ul className="mt-6">
              {reasons.map((r) => (
                <li key={r.label} className="border-t border-border py-3"><strong>{r.label}</strong> {r.text}</li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <SiteImage variant="split" src="/images/folded-sarees-contrast-borders.jpg" alt="Stack of folded sarees with contrast borders" />
            <SiteImage variant="split" className="mt-10" src="/images/dotted-print-sarees-row.jpg" alt="Row of dotted-print sarees in many colours" />
          </div>
        </div>
      </section>
      <div className="zari" aria-hidden="true" />

      <section id="faq" className="section">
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

      <section id="contact" className="section bg-primary text-center text-white">
        <div className="wrap max-w-3xl">
          <h2 className="text-white">Shop sarees online with confidence</h2>
          <p className="mt-4">{"When you buy sarees online, product information matters. We recommend checking the photographs, fabric composition, colour, measurements, blouse-piece details, care instructions and other specifications shown on each product page. If you need help choosing a saree or have a bulk enquiry, contact the Lakshmi Sarees team."}</p>
          <p className="mt-4">{"Browse the saree collections, compare available designs and find a saree for women that suits your occasion and personal style."}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a className="btn-secondary focus-visible:outline-white" href="#collections">Browse All Sarees</a>
            <a className="btn-primary border-white focus-visible:outline-white" href={site.phoneHref}>Call {site.phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
