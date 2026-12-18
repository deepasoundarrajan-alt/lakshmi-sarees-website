
import { SiteImage } from "@/components/ui/SiteImage";
import { buildMetadata, pages, site } from "@/lib/site";
import Link from "next/link";
export const metadata = buildMetadata(pages.home);

// Copy is verbatim from content/Pages/home-page.md

const collections = [
  {
    title: "Cotton Sarees",
    text: "Find cotton sarees for everyday dressing, work and casual occasions. Browse different colours, prints and traditional designs to discover a cotton saree that suits your style.",
    cta: "Explore Cotton Sarees",
    href: "/cotton-sarees",
    alt: "Stack of striped sarees in bright colours",
    image: "/images/Home-cotton.webp"
  },
  {
    title: "Pattu Sarees",
    text: "Discover pattu, silk and soft silk sarees for celebrations and special moments. Explore elegant colours, traditional designs and beautiful woven borders.",
    cta: "Explore Pattu Sarees",
    href: "/pattu-sarees",
    alt: "Green, purple, yellow and red sarees with woven borders",
    image: "/images/Home-pattu.webp"
  },
  {
    title: "Georgette Sarees",
    text: "Explore georgette sarees for parties, gatherings and occasions when you want a flowing, elegant look. Browse available designs and check each listing for fabric details.",
    cta: "Explore Georgette Sarees",
    href: "/georgette-sarees",
    alt: "Orange and pink saree fabric with woven motifs",
    image: "/images/Home-Georgette.webp"
  },
  {
    title: "Designer Sarees",
    text: "Discover designer sarees online, from elegant statement styles to fancy and occasion-focused designs. Explore the collection for sarees that complement your personal style.",
    cta: "Explore Designer Sarees",
    href: "/designer-sarees",
    alt: "Dark teal printed saree with a gold border on a mannequin",
    image: "/images/Home-designer.webp"
  }
];

const reasons = [
  {
    label: "Established in 2014:",
    text: "Experience built through years of serving saree shoppers."
  },
  {
    label: "Direct from manufacturers:",
    text: "A sourcing approach focused on value."
  },
  {
    label: "Quality-focused selection:",
    text: "Sarees chosen with care and attention to quality."
  },
  {
    label: "Wholesale enquiries welcome:",
    text: "Resellers and boutique owners can contact us about available collections."
  }
];

const faqs = [
  {
    q: "Can I shop for sarees online at Lakshmi Sarees?",
    a: "Yes. Browse the saree collections on our website and explore the available designs. Review each product page for photographs, fabric details, price and other specifications before placing an order."
  },
  {
    q: "What types of sarees can I explore?",
    a: "You can explore the categories and products currently listed on the website, which may include traditional sarees, silk sarees, soft silk sarees, cotton sarees, georgette sarees, designer sarees and wedding or occasion styles. Availability varies by collection."
  },
  {
    q: "Do you offer sarees at factory prices?",
    a: "Lakshmi Sarees sources directly from manufacturers and follows a factory-price approach. Check the product listings for current prices and contact us for collection or bulk enquiries."
  },
  {
    q: "Do you accept wholesale enquiries?",
    a: "Yes. Wholesale buyers, resellers and boutique owners are welcome to contact Lakshmi Sarees to enquire about available collections and pricing."
  },
  {
    q: "How do I choose the right saree online?",
    a: "Consider the occasion, preferred fabric, colour, design and care requirements. Read the product description and review all available photographs. Contact the team if you need clarification about a product."
  }
];
const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${site.origin}/#webpage`,
  name: "Lakshmi Sarees – Online Saree Shopping",
  description: pages.home.description,
  url: site.origin,
  isPartOf: {
    "@id": `${site.origin}/#website`,
  },
  about: {
    "@id": `${site.origin}/#organization`,
  },
  inLanguage: "en-IN",
};

const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${site.origin}/#faq`,
  url: `${site.origin}/#faq`,
  name: "Frequently Asked Questions – Lakshmi Sarees",
  isPartOf: {
    "@id": `${site.origin}/#webpage`,
  },
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homePageSchema).replace(/</g, "\\u003c"),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main id="main">

      {/* HERO SECTION */}
      <section className="section bg-surface py-8 md:py-10">
        <div className="wrap grid items-center gap-6 md:grid-cols-2 md:gap-8">
          <div>
            <h1>Discover Beautiful Sarees for Every Occasion</h1>
            <p className="mt-4 text-muted">
              Find a saree that feels just right for every moment at Lakshmi Sarees. Explore a thoughtfully selected range of traditional sarees, elegant designer styles and everyday favourites. From graceful cotton sarees to beautiful silk, soft silk and georgette designs, discover saree collections that bring together timeless Indian style and contemporary appeal.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a className="btn-secondary" href="#collections">Explore Collections</a>
            </div>
          </div>

          <div className="w-full max-w-sm justify-self-center overflow-hidden rounded-xl">
            <SiteImage
              variant="hero"
              src="/images/woman-in-rust-orange-saree.jpg"
              alt="Woman wearing a rust-orange saree with a maroon blouse"
            />
          </div>
        </div>
      </section>

      <div className="zari" aria-hidden="true" />

      
      
{/* COLLECTIONS */}
<section id="collections" className="pt-10 pb-14 md:pt-14 md:pb-20">
  <div className="wrap">
    <h2>Explore Our Saree Collections</h2>
    <p className="mt-3 max-w-4xl text-muted">
      Every occasion calls for a different look. Explore the Lakshmi Sarees collections to find a style that suits your preference.
    </p>

    <ul className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-10">
      {collections.map((item) => (
        <li key={item.title} className="text-center">
          <Link
            href={item.href}
            className="group block overflow-hidden rounded-lg"
          >
            <div className="w-full overflow-hidden">
              <SiteImage
                variant="card"
                src={item.image}
                alt={item.alt}
                className="aspect-[5/3] w-full object-contain"
              />
            </div>

            <h3 className="mt-4 transition-colors group-hover:text-primary">
              {item.title}
            </h3>

            <p className="mt-2 text-sm text-muted md:text-base">
              {item.text}
            </p>

            <span className="inline-block py-3 text-sm font-bold text-primary group-hover:underline md:text-base">
              {item.cta}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </div>
</section>


      {/* ONLINE SAREE SHOPPING SECTION */}
      <section className="section bg-[#F8F2E9] py-12 md:py-16">
        <div className="wrap max-w-3xl rounded-2xl bg-[#F3E9DC] px-6 py-10 text-center shadow-sm md:px-12 md:py-12">

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#A17A50]">
            The Lakshmi Sarees Experience
          </p>

          <h2 className="text-[#573B32]">
            Your Destination for Online Saree Shopping
          </h2>

          <div className="mx-auto my-5 h-[2px] w-16 bg-[#B18A60]" />

          <p className="mt-4 leading-8 text-[#69534A]">
            Welcome to Lakshmi Sarees, a place to explore sarees for women across a variety of styles, fabrics and occasions. Whether you are refreshing your everyday wardrobe, preparing for a family celebration or searching for a special wedding saree, browse our collections and find designs that match your taste.
          </p>

          <p className="mt-4 leading-8 text-[#69534A]">
            With online saree shopping, you can explore different looks at your convenience. Discover traditional sarees, designer sarees and versatile everyday styles, and review each product's photographs and details before making your choice.
          </p>

        </div>
      </section>


      {/* WHY LAKSHMI SAREES */}
      <section id="why" className="section bg-surface">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2>Quality and Value, with a Personal Touch</h2>
            <p className="mt-4">
              Lakshmi Sarees was established in 2014 with a focus on bringing customers quality sarees at value-focused prices. We source directly from manufacturers, helping us offer a factory-price approach across our available collections. We believe in maintaining quality and do not compromise on the standards of the sarees we offer.
            </p>
            <p className="mt-3">
              Whether you are shopping for yourself or sourcing sarees for your business, we welcome individual customers, wholesale buyers, resellers and boutique owners.
            </p>
            <ul className="mt-6">
              {reasons.map((r) => (
                <li key={r.label} className="border-t border-border py-3">
                  <strong>{r.label}</strong> {r.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full">
            <img
              src="/images/Home-shop.webp"
              alt="Interior view of Lakshmi Sarees shop displaying saree collections"
              className="block h-auto w-full object-contain"
            />
          </div>
        </div>
      </section>

      <div className="zari" aria-hidden="true" />

{/* TESTIMONIALS */}
<section id="testimonials" className="section bg-[#F8F2E9] py-16">
  <div className="wrap">
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#A17A50]">
        Stories Woven with Love
      </p>
      <h2 className="text-[#573B32]">What Our Customers Say</h2>
      <p className="mt-4 text-[#80695B]">
        Every Saree Tells a Story.
      </p>
      <p className="mt-3 text-xs text-[#927B69]">
        Sample customer stories for this website showcase.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-3">
      {[
        {
          name: "Priya R.",
          title: "A Beautiful Shopping Experience",
          review: "I love the variety of sarees here. The traditional designs and lovely colour combinations make it so easy to find something special for every occasion.",
        },
        {
          name: "Ananya M.",
          title: "Perfect for Celebrations",
          review: "There is something so timeless about a beautiful saree. I especially love the festive collection and the elegant designs. So much to explore!",
        },
        {
          name: "Kavitha S.",
          title: "Traditional Yet Elegant",
          review: "A lovely collection that brings together classic tradition and modern style. The cotton and designer saree collections are especially beautiful.",
        },
      ].map((item) => (
        <article
          key={item.name}
          className="rounded-2xl border border-[#E7D8C6] bg-[#FFFCF8] p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <p className="mb-5 text-2xl tracking-[0.2em] text-[#B18A60]">
            ✦ ✦ ✦
          </p>
          <h3 className="text-xl text-[#573B32]">{item.title}</h3>
          <p className="mt-4 leading-7 text-[#69534A]">
            “{item.review}”
          </p>
          <div className="mt-7 border-t border-[#EADFD2] pt-5">
            <p className="font-semibold text-[#573B32]">{item.name}</p>
            <p className="mt-1 text-xs text-[#A17A50]">
              Sample customer story
            </p>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>
```      {/* FAQ */}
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

      {/* CONTACT */}
      <section id="contact" className="section bg-primary text-center text-white">
        <div className="wrap max-w-3xl">
          <h2 className="text-white">Shop sarees online with confidence</h2>
          <p className="mt-4">
            When you buy sarees online, product information matters. We recommend checking the photographs, fabric composition, colour, measurements, blouse-piece details, care instructions and other specifications shown on each product page. If you need help choosing a saree or have a bulk enquiry, contact the Lakshmi Sarees team.
          </p>
          <p className="mt-4">
            Browse the saree collections, compare available designs and find a saree for women that suits your occasion and personal style.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a className="btn-secondary focus-visible:outline-white" href="#collections">Browse All Sarees</a>
            <a className="btn-primary border-white focus-visible:outline-white" href={site.phoneHref}>Call {site.phone}</a>
          </div>
        </div>
      </section>

          </main>
    </>
  );
}
