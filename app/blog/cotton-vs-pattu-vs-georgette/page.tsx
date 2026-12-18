
import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import Image from "next/image";
export const metadata: Metadata = {
  title: "Cotton vs Pattu vs Georgette vs Designer Sarees | Lakshmi Sarees",
  description:
    "Discover the differences between cotton, pattu, georgette and designer sarees. Compare comfort, occasions, styling and care before choosing your perfect saree.",
  alternates: {
    canonical: "/blog/cotton-vs-pattu-vs-georgette",
  },
};

const blogPostingSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": `${site.origin}/blog/cotton-vs-pattu-vs-georgette/#article`,
  headline:
    "Cotton vs Pattu vs Georgette vs Designer Sarees",
  description:
    "Discover the differences between cotton, pattu, georgette and designer sarees. Compare comfort, occasions, styling and care before choosing your perfect saree.",
  url: `${site.origin}/blog/cotton-vs-pattu-vs-georgette`,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${site.origin}/blog/cotton-vs-pattu-vs-georgette`,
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


const sarees = [
  {
    name: "Cotton Sarees",
    feel: "Lightweight, breathable and comfortable",
    occasion: "Daily wear, office and casual gatherings",
    styling: "Pair with simple jewellery and comfortable footwear.",
    care: "Wash gently and dry in the shade.",
    image: "/images/cotton-saree-editorial.webp",
  },
  {
    name: "Pattu Sarees",
    feel: "Rich, traditional and luxurious",
    occasion: "Weddings, festivals and special ceremonies",
    styling: "Pair with traditional jewellery and an elegant blouse.",
    care: "Professional dry cleaning is recommended.",
    image: "/images/pattu-saree-editorial.webp",
  },
  {
    name: "Georgette Sarees",
    feel: "Soft, flowy and lightweight",
    occasion: "Parties, celebrations and evening events",
    styling: "Style with statement earrings and a fitted blouse.",
    care: "Follow the fabric care label and handle gently.",
    image: "/images/georgette-saree-editorial.webp",
  },
  {
    name: "Designer Sarees",
    feel: "Varies by fabric, embellishment and design",
    occasion: "Parties, receptions and special occasions",
    styling: "Let the saree's design guide your jewellery and accessories.",
    care: "Follow the specific fabric and embellishment care label.",
    image: "/images/designer-saree-editorial.webp",
  },
];


export default function SareeComparisonArticle() {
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
            Saree Guide • Fabric & Style
          </p>

          <h1 className="mt-4 text-4xl font-semibold leading-tight text-[#810c1b] sm:text-5xl">
            Cotton vs Pattu vs Georgette vs Designer Sarees
          </h1>

          <p className="mt-6 text-lg leading-8 text-[#625b5b]">
            Every saree has its own charm. From the everyday comfort of cotton
            to the timeless richness of pattu, discover which saree suits your
            style, occasion and personality.
          </p>

          <div className="mt-8 border-y border-[#bb7625]/40 py-4 text-sm text-[#625b5b]">
            A Lakshmi Sarees Style Guide
          </div>
          
        </header>

        <section className="mt-12 rounded-2xl bg-[#810c1b] p-7 text-center text-[#fff8ef] sm:p-10">
          <p className="text-sm uppercase tracking-[0.2em] text-[#e8c58e]">
            The beauty of every weave
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-[#e8c58e] sm:text-3xl">
  One garment. Many stories.
</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7">
            The right saree is not just about appearance. It is about how you
            feel when you wear it, where you wear it and the memories you create.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-semibold text-[#810c1b]">
            Understanding the Four Saree Styles
          </h2>
          <p className="mt-4 leading-8">
            Each saree style offers a different experience. Understanding its
            fabric, feel and ideal occasion can help you make a confident choice.
          </p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {sarees.map((saree, index) => (
              <div
                key={saree.name}
                className="rounded-xl border border-[#bb7625]/40 bg-white p-6 shadow-sm"
              >
                <Image
  src={saree.image}
  alt={`${saree.name} displayed in a traditional Indian saree collection`}
  width={800}
  height={600}
  className="mb-4 h-52 w-full rounded-lg object-cover"
/>
<p className="text-sm font-bold text-[#bb7625]">
  STYLE 0{index + 1}
</p>
                <h3 className="mt-2 text-2xl font-semibold text-[#810c1b]">
                  {saree.name}
                </h3>
                <p className="mt-3 leading-7">{saree.feel}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-semibold text-[#810c1b]">
            Saree Comparison at a Glance
          </h2>
          <p className="mt-4 leading-8">
            Use this quick comparison to find a style that matches your needs.
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-[#bb7625]/40">
            <table className="w-full min-w-[650px] border-collapse text-left text-sm">
              <thead className="bg-[#810c1b] text-[#fff8ef]">
                <tr>
                  <th className="p-4">Saree Type</th>
                  <th className="p-4">Feel</th>
                  <th className="p-4">Best Occasion</th>
                  <th className="p-4">Care</th>
                </tr>
              </thead>
              <tbody>
                {sarees.map((saree) => (
                  <tr
                    key={saree.name}
                    className="border-t border-[#bb7625]/30 even:bg-white"
                  >
                    <td className="p-4 font-bold text-[#810c1b]">
                      {saree.name}
                    </td>
                    <td className="p-4">{saree.feel}</td>
                    <td className="p-4">{saree.occasion}</td>
                    <td className="p-4">{saree.care}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#625b5b]">
            Note: Fabric composition and care requirements can vary between
            individual sarees. Always check the care instructions.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-semibold text-[#810c1b]">
            How to Choose the Right Saree
          </h2>

          <div className="mt-6 space-y-5">
            <div className="border-l-4 border-[#bb7625] bg-white p-5">
              <h3 className="text-xl font-semibold text-[#810c1b]">
                For everyday comfort
              </h3>
              <p className="mt-2 leading-7">
                Cotton sarees are a lovely choice for daily wear and long days
                when comfort matters.
              </p>
            </div>

            <div className="border-l-4 border-[#bb7625] bg-white p-5">
              <h3 className="text-xl font-semibold text-[#810c1b]">
                For weddings and traditions
              </h3>
              <p className="mt-2 leading-7">
                Pattu sarees bring a classic festive look to weddings,
                celebrations and traditional occasions.
              </p>
            </div>

            <div className="border-l-4 border-[#bb7625] bg-white p-5">
              <h3 className="text-xl font-semibold text-[#810c1b]">
                For parties and celebrations
              </h3>
              <p className="mt-2 leading-7">
                Georgette and designer sarees offer a range of graceful,
                contemporary looks for special events.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-14 rounded-2xl bg-[#f4e7d5] p-7 sm:p-10">
          <h2 className="text-3xl font-semibold text-[#810c1b]">
            Find a Saree That Tells Your Story
          </h2>
          <p className="mt-4 leading-8">
            Whether you love the simplicity of cotton, the richness of pattu,
            the flow of georgette or the creativity of designer styles, there
            is a saree for every moment.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/cotton-sarees"
              className="rounded-full bg-[#810c1b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5a0713]"
            >
              Cotton Sarees
            </Link>
            <Link
              href="/pattu-sarees"
              className="rounded-full bg-[#810c1b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5a0713]"
            >
              Pattu Sarees
            </Link>
            <Link
              href="/georgette-sarees"
              className="rounded-full bg-[#810c1b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5a0713]"
            >
              Georgette Sarees
            </Link>
            <Link
              href="/designer-sarees"
              className="rounded-full bg-[#810c1b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5a0713]"
            >
              Designer Sarees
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
