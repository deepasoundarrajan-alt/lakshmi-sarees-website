import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buildMetadata, pages, site } from "@/lib/site";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata = buildMetadata(pages.contact);
const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${site.origin}/contact/#contactpage`,
  name: "Contact Lakshmi Sarees",
  description:
    "Contact Lakshmi Sarees in Elampillai, Salem for saree enquiries, wholesale orders and customer support.",
  url: `${site.origin}/contact`,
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
// Copy is from content/Pages/contact-us.md
const whatsapp = "https://wa.me/918925762243";

export default function Contact() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main id="main">
        <Breadcrumbs
  items={[
    { name: "Contact Us", href: "/contact" },
  ]}
/>
      <section className="section bg-surface">
        <div className="wrap max-w-3xl text-center">
          <h1>Contact Lakshmi Sarees – We’re Happy to Help!</h1>
          <h2 className="mt-8">We&apos;d Love to Hear From You</h2>
          <p className="mt-4">
            Looking for beautiful sarees at genuine and affordable prices? Have
            questions about our collections or interested in wholesale purchases?
          </p>
          <p className="mt-3">We&apos;re here to help!</p>
          <p className="mt-3">
            At <strong>Lakshmi Sarees</strong>, customer trust and satisfaction
            are important to us. Whether you are searching for traditional
            sarees, cotton sarees, silk sarees, designer sarees or sarees for
            special occasions, get in touch with us. Our team will be happy to
            assist with your enquiries.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a className="btn-primary" href={site.phoneHref}>
              Call {site.phone}
            </a>
            <a className="btn-secondary" href={`mailto:${site.email}`}>
              Email Us
            </a>
            <a className="btn-secondary" href={whatsapp}>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <div className="zari" aria-hidden="true" />

      <section className="section">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <div>
            <h2>Get in Touch With Us</h2>
            <dl className="mt-5">
              {[
                ["Business Name", <span key="b">Lakshmi Sarees</span>],
                ["Founder", <span key="f">Mr. G. Soundarrajan</span>],
                [
                  "Phone",
                  <a
                    key="p"
                    className="text-primary underline"
                    href={site.phoneHref}
                  >
                    +91 8095274571
                  </a>,
                ],
                [
                  "WhatsApp",
                  <a
                    key="w"
                    className="text-primary underline"
                    href={whatsapp}
                  >
                    +91 8925762243
                  </a>,
                ],
                [
                  "Email",
                  <a
                    key="e"
                    className="break-all text-primary underline"
                    href={`mailto:${site.email}`}
                  >
                    {site.email}
                  </a>,
                ],
              ].map(([term, value]) => (
                <div key={term as string} className="border-t border-border py-3">
                  <dt className="font-bold">{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-10">Visit Our Store</h2>
            <p className="mt-4">
              We welcome you to visit Lakshmi Sarees and explore our collections
              in person.
            </p>
            <address className="mt-4 not-italic">
              <strong className="block">Store Address:</strong>
              15-1/68, New Road,<br />
              Near Canara Bank,<br />
              Elampillai, Salem – 637502,<br />
              Tamil Nadu, India.
            </address>
            <p className="mt-4">
              Discover genuine sarees, beautiful designs and affordable price
              ranges. With generations of experience in the saree business, we
              aim to make every visit worthwhile.
            </p>
            <p className="mt-4">
  <strong>Business Hours:</strong> Monday to Sunday, 9:00 AM – 8:00 PM.
</p>
            <p className="mt-4">We look forward to welcoming you!</p>
          </div>

          <div className="self-start rounded-lg border border-border bg-surface p-5 md:p-8">
            <h2>Send Us an Enquiry</h2>
            <p
              id="form-note"
              className="mt-3 border-l-4 border-accent bg-background p-3 text-base"
            >
              Have a question? Fill in the form below and our team will get back
              to you.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="wrap max-w-3xl">
          <h2>Wholesale &amp; Business Enquiries</h2>
          <p className="mt-4">
            Are you a wholesale buyer, saree reseller or boutique owner?
          </p>
          <p className="mt-3">
            Lakshmi Sarees welcomes business enquiries from individuals and
            businesses looking for genuine saree collections at competitive
            prices.
          </p>
          <p className="mt-3">
            With direct manufacturer sourcing and a focus on affordable pricing
            without unnecessary high margins, we aim to offer excellent value
            to bulk buyers.
          </p>
          <p className="mt-3">
            Call or WhatsApp us to enquire about available collections, product
            details and wholesale pricing.
          </p>
          <h2 className="mt-12">Shop With Confidence</h2>
          <p className="mt-4">
            Whether you visit our store or place an order online, we want you to
            enjoy a smooth and trustworthy shopping experience.
          </p>
          <p className="mt-3">
            At Lakshmi Sarees, we believe in genuine products, high quality,
            affordable pricing and long-term customer relationships.
          </p>
          <p className="mt-3">
            <strong>
              Lakshmi Sarees – Your Trusted Destination for Beautiful Sarees.
            </strong>
          </p>
        </div>
      </section>
          </main>
    </>
  );
}
