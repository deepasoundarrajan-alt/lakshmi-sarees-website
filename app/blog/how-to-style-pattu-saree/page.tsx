
import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";
export const metadata: Metadata = {
  title: "How to Style a Pattu Saree for Weddings | Lakshmi Sarees",
  description:
    "Discover elegant ways to style a pattu saree for weddings, including blouse designs, jewellery combinations, draping tips and traditional accessories.",
  alternates: {
    canonical: "/blog/how-to-style-pattu-saree",
  },
};

const blogPostingSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": `${site.origin}/blog/how-to-style-pattu-saree/#article`,
  headline: "How to Style a Pattu Saree for Weddings",
  description:
    "Discover elegant ways to style a pattu saree for weddings, including blouse designs, jewellery combinations, draping tips and traditional accessories.",
  url: `${site.origin}/blog/how-to-style-pattu-saree`,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${site.origin}/blog/how-to-style-pattu-saree`,
  },
  author: {
    "@type": "Organization",
    name: site.name,
    "@id": `${site.origin}/#organization`,
  },
  publisher: {
    "@id": `${site.origin}/#organization`,
  },
  inLanguage: "en-IN",
};


const stylingIdeas = [
  {
    number: "01",
    title: "Choose the Right Blouse",
    description:
      "A beautifully tailored blouse can transform your entire look. Try traditional elbow-length sleeves, a classic round neck, or elegant embroidered details.",
    tip: "Match the blouse colour with the saree border or choose a complementary shade.",
    image: "/images/blouse-inspiration-editorial.webp",
    alt: "Traditional embroidered blouse inspiration for a pattu saree",
  },
  {
    number: "02",
    title: "Add Traditional Jewellery",
    description:
      "Temple jewellery, antique gold necklaces, jhumkas and bangles complement the richness of a pattu saree beautifully.",
    tip: "Choose jewellery that complements the saree without overpowering its design.",
    image: "/images/traditional-jewellery-editorial.webp",
    alt: "Traditional South Indian gold temple jewellery",
  },
  {
    number: "03",
    title: "Perfect Your Draping",
    description:
      "Neatly arranged pleats and a well-pinned pallu create a graceful silhouette and help your saree stay in place throughout the celebration.",
    tip: "Practise your draping before the wedding day for a comfortable fit.",
    image: "/images/saree-draping-editorial.webp",
    alt: "Elegant traditional silk saree draping detail",
  },
  {
    number: "04",
    title: "Complete the Look",
    description:
      "A traditional hairstyle, flowers, a bindi and comfortable footwear bring the entire wedding look together.",
    tip: "Choose accessories that suit your personal style and the occasion.",
    image: "/images/wedding-bride-editorial.webp",
    alt: "South Indian bride in a traditional silk saree",
  },
];


const combinations = [
  {
    look: "Classic Traditional",
    blouse: "Matching silk blouse",
    jewellery: "Temple jewellery",
    occasion: "Wedding ceremony",
  },
  {
    look: "Royal Festive",
    blouse: "Contrast blouse with embroidery",
    jewellery: "Antique gold jewellery",
    occasion: "Reception and celebrations",
  },
  {
    look: "Elegant Minimal",
    blouse: "Simple matching blouse",
    jewellery: "Statement earrings and bangles",
    occasion: "Family functions",
  },
];

export default function StylePattuSareeArticle() {
  return (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(blogPostingSchema).replace(/</g, "\\u003c"),
      }}
    />

    <main className="min-h-screen bg-[#fff9f2] px-4 py-12 text-[#292526] sm:px-8">
      <article className="mx-auto max-w-5xl">
        <Link
          href="/blog"
          className="text-sm font-semibold text-[#810c1b] hover:underline"
        >
          ← Back to Blog
        </Link>

        <header className="mx-auto mt-8 max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#bb7625]">
            Wedding Style • Traditional Elegance
          </p>

          <h1 className="mt-4 text-4xl font-semibold leading-tight text-[#810c1b] sm:text-5xl">
            How to Style a Pattu Saree for Weddings
          </h1>

          <p className="mt-6 text-lg leading-8 text-[#625b5b]">
            A pattu saree is more than a wedding outfit. It is a celebration of
            tradition, craftsmanship and timeless beauty. With the right
            styling, you can create a look that feels both graceful and
            unforgettable.
          </p>

          <div className="mt-8 border-y border-[#bb7625]/40 py-4 text-sm text-[#625b5b]">
            A Lakshmi Sarees Wedding Style Guide
          </div>
        </header>

        <section className="mt-12 overflow-hidden rounded-2xl bg-[#810c1b] text-center text-[#fff8ef]">
          <div className="p-8 sm:p-12">
            <p className="text-sm uppercase tracking-[0.2em] text-[#e8c58e]">
              The wedding edit
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-[#e8c58e] sm:text-4xl">
              Tradition Draped in Elegance
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8">
              From the richness of silk to the beauty of traditional jewellery,
              every detail adds a little more magic to your wedding look.
            </p>
          </div>
          <div className="grid grid-cols-3 border-t border-[#e8c58e]/40 text-center">
            <div className="p-4">
              <p className="text-lg font-semibold text-[#e8c58e]">Silk</p>
              <p className="mt-1 text-xs">Timeless beauty</p>
            </div>
            <div className="border-x border-[#e8c58e]/40 p-4">
              <p className="text-lg font-semibold text-[#e8c58e]">Style</p>
              <p className="mt-1 text-xs">Personal elegance</p>
            </div>
            <div className="p-4">
              <p className="text-lg font-semibold text-[#e8c58e]">Tradition</p>
              <p className="mt-1 text-xs">Cultural charm</p>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-semibold text-[#810c1b]">
            4 Ways to Style Your Pattu Saree
          </h2>
          <p className="mt-4 leading-8">
            A beautiful wedding look comes together through thoughtful details.
            Here are four styling elements that can make your pattu saree stand
            out.
          </p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {stylingIdeas.map((idea) => (
              <div
                key={idea.number}
                className="rounded-xl border border-[#bb7625]/40 bg-white p-6 shadow-sm"
              >
                <Image
  src={idea.image}
  alt={idea.alt}
  width={800}
  height={600}
  className="mb-4 h-52 w-full rounded-lg object-cover"
/>
<p className="text-3xl font-semibold text-[#bb7625]">
  {idea.number}
</p>
                <h3 className="mt-3 text-2xl font-semibold text-[#810c1b]">
                  {idea.title}
                </h3>
                <p className="mt-3 leading-7">{idea.description}</p>
                <div className="mt-5 rounded-lg bg-[#f4e7d5] p-4">
                  <p className="text-sm font-bold text-[#810c1b]">
                    STYLE TIP
                  </p>
                  <p className="mt-1 text-sm leading-6">{idea.tip}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-semibold text-[#810c1b]">
            Jewellery and Blouse Combinations
          </h2>
          <p className="mt-4 leading-8">
            Not sure which accessories to pair with your saree? Use these
            combinations as inspiration and adapt them to your saree's colours
            and design.
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-[#bb7625]/40">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead className="bg-[#810c1b] text-[#fff8ef]">
                <tr>
                  <th className="p-4">Style</th>
                  <th className="p-4">Blouse</th>
                  <th className="p-4">Jewellery</th>
                  <th className="p-4">Occasion</th>
                </tr>
              </thead>
              <tbody>
                {combinations.map((item) => (
                  <tr
                    key={item.look}
                    className="border-t border-[#bb7625]/30 even:bg-white"
                  >
                    <td className="p-4 font-bold text-[#810c1b]">
                      {item.look}
                    </td>
                    <td className="p-4">{item.blouse}</td>
                    <td className="p-4">{item.jewellery}</td>
                    <td className="p-4">{item.occasion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-semibold text-[#810c1b]">
            Wedding Saree Styling Checklist
          </h2>
          <p className="mt-4 leading-8">
            A little preparation helps you enjoy the celebration without
            worrying about your outfit.
          </p>

          <div className="mt-6 rounded-2xl border border-[#bb7625]/40 bg-white p-6 sm:p-8">
            <ul className="space-y-4">
              {[
                "Choose and tailor your blouse in advance.",
                "Keep your jewellery and accessories ready.",
                "Try your saree draping before the event.",
                "Check your pleats and pallu pins.",
                "Choose comfortable footwear.",
                "Carry a few safety pins for quick adjustments.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 leading-7">
                  <span className="font-bold text-[#bb7625]">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-14 rounded-2xl bg-[#f4e7d5] p-7 sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#bb7625]">
            Find your wedding look
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#810c1b]">
            Every Saree Tells a Story.
          </h2>
          <p className="mt-4 leading-8">
            Discover a saree that celebrates your special moments. Explore the
            Lakshmi Sarees collection and find a style that feels like you.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/pattu-sarees"
              className="rounded-full bg-[#810c1b] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5a0713]"
            >
              Explore Pattu Sarees
            </Link>
            <Link
              href="/designer-sarees"
              className="rounded-full border border-[#810c1b] px-6 py-3 text-sm font-semibold text-[#810c1b] hover:bg-[#810c1b] hover:text-white"
            >
              Explore Designer Sarees
            </Link>
          </div>
        </section>

        <div className="mt-12 border-t border-[#bb7625]/40 pt-6 text-center">
          <Link
            href="/blog"
            className="font-semibold text-[#810c1b] hover:underline"
          >
            ← Explore More from Lakshmi Sarees Blog
          </Link>
        </div>
      </article>
        </main>
  </>
  );
}