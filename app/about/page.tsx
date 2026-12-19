import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import Link from "next/link";
import { SiteImage } from "@/components/ui/SiteImage";
import { buildMetadata, pages, site } from "@/lib/site";

export const metadata = buildMetadata(pages.about);
const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${site.origin}/about/#aboutpage`,
  name: "About Lakshmi Sarees",
  description:
    "Discover the story of Lakshmi Sarees, founded by Mr. G. Soundarrajan in 2014, built on generations of saree business experience, genuine quality and affordable pricing.",
  url: `${site.origin}/about`,
  isPartOf: {
    "@id": `${site.origin}/#website`,
  },
  about: {
    "@id": `${site.origin}/#organization`,
  },
  mainEntity: {
    "@id": `${site.origin}/#organization`,
  },
  inLanguage: "en-IN",
};
// Copy is verbatim from content/Pages/about-us.md
const reasons = [
  ["Generations of Experience", "A family tradition in the saree business built over generations."],
  ["Established in 2014", "Founded by Mr. G. Soundarrajan with a commitment to quality and customer satisfaction."],
  ["Direct from Manufacturers", "Direct sourcing helps us offer better value."],
  ["Genuine Products", "We believe in honest business practices and genuine saree collections."],
  ["Affordable Pricing", "Quality sarees without unnecessary high margins."],
  ["Customer Trust", "Building lasting relationships through quality, transparency and service."],
];

export default function About() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutPageSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main id="main">
        <Breadcrumbs
  items={[
    { name: "About Us", href: "/about" },
  ]}
/>
      <section className="section bg-surface">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1>About Lakshmi Sarees – Generations of Trust, Tradition and Quality</h1>
            <p className="mt-5 text-muted">
              Welcome to <strong>Lakshmi Sarees</strong>, where tradition, quality and affordability come together.
            </p>
          </div>

          <div className="w-full justify-self-center">
            <img
              src="/images/about1.png"
              alt="Saree collection displayed at Lakshmi Sarees"
              className="block w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>

      <div className="zari" aria-hidden="true" />

      <section className="section">
        <div className="wrap max-w-3xl">
          <h2>Our Story</h2>
          <p className="mt-4">
            Founded in 2014 by <strong>Mr. G. Soundarrajan</strong>, Lakshmi Sarees carries forward a family tradition of saree business passed down through generations. With a deep understanding of sarees, fabrics and customer preferences, we believe in offering genuine products at prices that customers can appreciate.
          </p>
          <p className="mt-4">
            Our journey is built on a simple philosophy: provide high-quality sarees, maintain genuine business values and make traditional elegance affordable.
          </p>

          <h2 className="mt-12">Generations of Experience, A Promise of Trust</h2>
          <p className="mt-4">
            For us, sarees are more than clothing; they represent Indian culture, tradition and timeless elegance. Our family has been associated with the saree business for generations, giving us valuable experience and an understanding of what customers look for.
          </p>
          <p className="mt-4">
            At Lakshmi Sarees, we believe in the values that help traditional businesses earn customer trust: honesty, quality, fair pricing and personal attention.
          </p>
        </div>
      </section>

      
<section className="section bg-surface">
  <div className="wrap grid items-center gap-10 md:grid-cols-2">
    <div>
      <h2>Genuine Quality at Affordable Prices</h2>
      <p className="mt-4">
        We understand that customers deserve quality without having to pay unnecessarily high prices.
      </p>
      <p className="mt-4">
        That is why we source our sarees directly from manufacturers, helping us reduce unnecessary margins and offer attractive, affordable prices. We focus on providing genuine sarees with good quality, beautiful designs and excellent value.
      </p>
      <p className="mt-4">
        <strong>Our promise is simple: high quality, genuine products and affordable prices without unnecessary high margins.</strong>
      </p>
    </div>

    <div className="w-full">
      <img
        src="/images/About-mid.png"
        alt="Beautiful sarees showcasing Lakshmi Sarees quality"
        className="block w-full h-auto object-contain"
      />
    </div>
  </div>
</section>


      <section className="section">
        <div className="wrap">
          <h2>Why Choose Lakshmi Sarees?</h2>
          <ul className="mt-8 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map(([label, text]) => (
              <li key={label} className="border-t border-border py-5">
                <strong className="block text-primary-dark">{label}</strong> {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="zari" aria-hidden="true" />

      <section className="section">
        <div className="wrap max-w-3xl text-center">
          <h2>A Saree Collection Worth Visiting and Ordering</h2>
          <p className="mt-4">
            Whether you are looking for traditional sarees, cotton sarees, silk sarees, designer sarees or beautiful sarees for special occasions, Lakshmi Sarees welcomes you to explore our collections.
          </p>
          <p className="mt-4">
            We also welcome wholesale buyers, resellers and boutique owners who are looking for genuine saree collections at affordable prices.
          </p>
          <p className="mt-4">
            Our goal is to make every shopping experience worthwhile, whether you visit us in person or order from the comfort of your home.
          </p>

          <h2 className="mt-12">Our Commitment</h2>
          <p className="mt-4">
            At Lakshmi Sarees, we do not believe in compromising on quality to offer affordable prices. We believe that genuine products, fair pricing and customer trust are the foundation of a successful business.
          </p>
          <p className="mt-4">
            <strong>Lakshmi Sarees – Tradition, Quality and Trust Across Generations.</strong>
          </p>
          <p className="mt-4">
            We look forward to being a part of your saree-shopping journey!
          </p>
        </div>
      </section>

      
<section className="section bg-surface">
  <div className="wrap grid items-center gap-10 md:grid-cols-2">
    <div>
      <h2>Visit our shop</h2>
      <address className="mt-4 not-italic">{site.address}</address>
      <a className="btn-primary mt-6" href={site.phoneHref}>
        Call {site.phone}
      </a>
    </div>

    <div className="w-full">
      <img
        src="/images/About.png"
        alt="Lakshmi Sarees shop interior"
        className="block w-full h-auto object-contain"
      />
    </div>
  </div>
</section>


      <section className="section bg-primary text-center text-white">
        <div className="wrap max-w-3xl">
          <h2 className="text-white">Explore Our Saree Collections</h2>
          <p className="mt-4">
            Discover traditional, cotton, silk and designer sarees at Lakshmi Sarees.
          </p>
          <Link className="btn-secondary mt-7 focus-visible:outline-white" href="/#collections">
            Explore Our Saree Collections
          </Link>
        </div>
      </section>
          </main>
    </>
  );
}