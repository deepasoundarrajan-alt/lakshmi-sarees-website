import Link from "next/link";
import { SiteImage } from "@/components/ui/SiteImage";
import { buildMetadata, pages, site } from "@/lib/site";

export const metadata = buildMetadata(pages.pattuSarees);

// TODO(PROJECT): no approved Pattu Sarees content yet. H1 is a draft;
// body copy is reused from content/Pages/home-page.md.
const styles = [
  { src: "/images/bright-sarees-fanned-out.jpg", alt: "Folded sarees in bright colours with woven borders, arranged in a fan" },
  { src: "/images/folded-sarees-small-motifs.jpg", alt: "Folded sarees with small woven motifs in assorted colours" },
  { src: "/images/sarees-laid-in-diagonal-row.jpg", alt: "Folded sarees in jewel colours laid in a diagonal row" },
];

export default function PattuSarees() {
  return (
    <main id="main">
      <section className="section bg-surface">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1>Pattu Sarees for Celebrations and Special Moments</h1>
            <p className="mt-5 text-muted">Discover silk sarees online for celebrations and special moments. Explore soft silk sarees and other silk styles in the available collection, and check individual product descriptions for fabric and finish details.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn-primary" href="#styles">View Styles</a>
              <a className="btn-secondary" href={site.phoneHref}>Call {site.phone}</a>
            </div>
          </div>
          <div className="w-full max-w-md justify-self-center rounded-t-full rounded-b-lg border border-accent p-2">
            <SiteImage variant="hero" src="/images/folded-sarees-with-woven-borders.jpg" alt="Green, purple, yellow and red sarees with woven borders" />
          </div>
        </div>
      </section>
      <div className="zari" aria-hidden="true" />

      <section id="styles" className="section">
        <div className="wrap">
          <h2>Silk and Soft Silk Sarees</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
            {styles.map((item) => (
              <li key={item.src}>
                <SiteImage variant="card" src={item.src} alt={item.alt} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="wrap max-w-3xl">
          <h2>Shop sarees online with confidence</h2>
          <p className="mt-4">When you buy sarees online, product information matters. We recommend checking the photographs, fabric composition, colour, measurements, blouse-piece details, care instructions and other specifications shown on each product page. If you need help choosing a saree or have a bulk enquiry, contact the Lakshmi Sarees team.</p>
        </div>
      </section>
      <div className="zari" aria-hidden="true" />

      <section className="section bg-primary text-center text-white">
        <div className="wrap max-w-3xl">
          <h2 className="text-white">Wholesale enquiries welcome</h2>
          <p className="mt-4">Wholesale buyers, resellers and boutique owners are welcome to contact Lakshmi Sarees to enquire about available collections and pricing.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a className="btn-secondary focus-visible:outline-white" href={`mailto:${site.email}`}>Email us</a>
            <Link className="btn-primary border-white focus-visible:outline-white" href="/#collections">Explore Collections</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
