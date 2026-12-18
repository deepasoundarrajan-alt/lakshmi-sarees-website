
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Saree Style Journal | Fabric Guides & Styling Tips – Lakshmi Sarees",
  description:
    "Explore saree fabric comparisons, styling inspiration, buying guides and traditional saree care tips from Lakshmi Sarees.",

  alternates: {
    canonical: "/blog",
  },
};

const articles = [
  {
    number: "01",
    category: "FABRIC GUIDE",
    title: "Cotton vs Pattu vs Georgette Sarees",
    description:
      "Explore the differences between four popular saree styles, from everyday cotton comfort to the timeless beauty of traditional pattu.",
    href: "/blog/cotton-vs-pattu-vs-georgette",
    time: "6 min read",
    image: "/images/blog-fabric-guide-featured.webp",
  },
  {
    number: "02",
    category: "STYLE GUIDE",
    title: "How to Style a Pattu Saree for Weddings",
    description:
      "Discover beautiful blouse combinations, jewellery ideas and styling details to complete your wedding saree look.",
    href: "/blog/how-to-style-pattu-saree",
    time: "5 min read",
    image: "/images/blog-pattu-wedding-featured.webp",
  },
];

const fabrics = [
  {
    number: "01",
    name: "Cotton",
    subtitle: "Everyday Elegance",
    feel: "Light, breathable and comfortable.",
    best: "Daily wear and daytime events",
    care: "Follow the fabric care label.",
  },
  {
    number: "02",
    name: "Pattu",
    subtitle: "Traditional Grandeur",
    feel: "Rich, traditional and timeless.",
    best: "Weddings and celebrations",
    care: "Gentle handling and suitable storage.",
  },
  {
    number: "03",
    name: "Georgette",
    subtitle: "Graceful Drapes",
    feel: "Flowing, lightweight and elegant.",
    best: "Parties and special occasions",
    care: "Gentle washing as per label.",
  },
  {
    number: "04",
    name: "Designer",
    subtitle: "Statement Style",
    feel: "Distinctive fabrics, details and embellishments.",
    best: "Parties, receptions and special occasions",
    care: "Follow the specific fabric and embellishment care label.",
  },
];

export default function BlogPage() {
  return (
    <main className="bg-[#fff9f2] font-serif italic text-[#292526]">
      {/* Hero */}
      <section
        className="bg-[#4b0713] bg-cover bg-center px-5 py-20 text-center text-[#fff8ef]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(75, 7, 19, 0.45), rgba(75, 7, 19, 0.45)), url('/images/blog-hero.png')",
        }}
      >
        <p className="text-xs font-semibold tracking-[0.35em] text-[#e8c58e]">
          THE LAKSHMI SAREES JOURNAL
        </p>

        <h1 className="mx-auto mt-5 max-w-3xl font-serif text-4xl font-semibold leading-tight text-[#fff8ef] sm:text-5xl">
          The Art of Sarees, Style & Tradition
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#f0dfd3]">
          Discover fabric stories, timeless styling inspiration and helpful
          guides to celebrate the beauty of Indian sarees.
        </p>

        <div className="mx-auto mt-8 h-px w-20 bg-[#bb7625]" />

        <p className="mt-5 text-sm tracking-widest text-[#e8c58e]">
          FABRIC • FASHION • HERITAGE
        </p>
      </section>

      {/* Article cards */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#a36a2b]">
            READ & DISCOVER
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#4b0713]">
            Stories from the Saree Journal
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#625b5b]">
            Inspiration, styling ideas and stories celebrating the beauty of
            Indian sarees.
          </p>
        </div>
<div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        
          {articles.map((article) => (
            <Link
              key={article.number}
              href={article.href}
              className="group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#810c1b] focus-visible:ring-offset-4"
              aria-label={`Read article: ${article.title}`}
            >
              <article className="h-full overflow-hidden rounded-2xl border border-[#eadbc9] bg-white shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                <div className="relative overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={1600}
                    height={600}
                    className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-[#fff8ef] px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-[#810c1b]">
                    {article.category}
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-widest text-[#a36a2b]">
                      THE JOURNAL
                    </span>
                    <span className="font-serif text-3xl text-[#eadbc9]">
                      {article.number}
                    </span>
                  </div>
                  <h3
                    className="mt-3 font-serif text-xl font-semibold text-[#4b0713] transition group-hover:text-[#a36a2b]"
                  >
                    {article.title}
                  </h3>
          <p className="mt-4 text-sm leading-7 text-[#625b5b]">
                    {article.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#eee3d7] pt-5">
                    <span className="text-xs text-[#817777]">
                      {article.time}
                    </span>
                    <span className="text-sm font-semibold text-[#810c1b] transition group-hover:translate-x-1">
                      Read Article →
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      
      
      {/* Fabric guide – Image-led editorial layout */}
      <section className="bg-[#f1e6d9] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">

            {/* Editorial introduction */}
            <div className="md:sticky md:top-24 md:self-start">
              <p className="text-xs font-semibold tracking-[0.3em] text-[#a36a2b]">
                THE FABRIC EDIT
              </p>

              <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#4b0713] sm:text-5xl">
                Four Fabrics.
                <span className="block italic">Four Expressions.</span>
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-8 text-[#625b5b]">
                Every weave has its own personality. From the comfort of
                cotton to the grandeur of pattu, discover the beauty
                behind every saree.
              </p>

              <div className="mt-8 h-px w-20 bg-[#bb7625]" />

              <p className="mt-6 font-serif text-xl italic text-[#810c1b]">
                Every Saree Tells a Story.
              </p>
            </div>

            {/* Fabric stories with images */}
            <div>
              {[
                {
                  number: "01",
                  name: "Cotton",
                  subtitle: "THE EVERYDAY CLASSIC",
                  feel: "Light, breathable and comfortable.",
                  best: "Daily wear and daytime occasions.",
                  care: "Follow the fabric care label.",
                  image: "/images/cotton-saree-01.webp",
                },
                {
                  number: "02",
                  name: "Pattu",
                  subtitle: "THE TIMELESS TREASURE",
                  feel: "Rich, traditional and elegant.",
                  best: "Weddings and celebrations.",
                  care: "Gentle handling and suitable storage.",
                  image: "/images/pattu-saree-01.webp",
                },
                {
                  number: "03",
                  name: "Georgette",
                  subtitle: "THE GRACEFUL DRAPE",
                  feel: "Flowing, lightweight and graceful.",
                  best: "Parties and special occasions.",
                  care: "Gentle washing as per label.",
                  image: "/images/georgette-saree-01.webp",
                },
                {
                  number: "04",
                  name: "Designer",
                  subtitle: "THE STATEMENT MAKER",
                  feel: "Distinctive fabrics, details and embellishments.",
                  best: "Receptions and special occasions.",
                  care: "Follow the specific fabric and embellishment care label.",
                  image: "/images/designer-saree-01.webp",
                },
              ].map((fabric) => (
                <div
                  key={fabric.number}
                  className="grid grid-cols-[104px_1fr] gap-4 border-b border-[#d9c3aa] py-7 first:pt-0 sm:grid-cols-[150px_1fr] sm:gap-7"
                >
                  <div className="relative overflow-hidden rounded-lg">
                    <Image
                      src={fabric.image}
                      alt={`${fabric.name} saree collection at Lakshmi Sarees`}
                      width={300}
                      height={400}
                      className="h-full min-h-[170px] w-full object-cover transition duration-500 hover:scale-105 sm:min-h-[210px]"
                    />
                  </div>

                  <div className="self-center">
                    <p className="text-[9px] font-bold tracking-[0.16em] text-[#a36a2b] sm:text-[10px] sm:tracking-[0.2em]">
                      {fabric.subtitle}
                    </p>

                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#4b0713] sm:text-4xl">
                      {fabric.name}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-[#625b5b] sm:text-sm sm:leading-7">
                      {fabric.feel}
                    </p>

                    <div className="mt-3 space-y-2 text-[11px] leading-5 sm:mt-4 sm:text-xs sm:leading-6">
                      <p className="text-[#4b0713]">
                        <span className="font-bold text-[#a36a2b]">IDEAL FOR </span>
                        {fabric.best}
                      </p>

                      <p className="text-[#625b5b]">
                        <span className="font-bold text-[#a36a2b]">CARE </span>
                        {fabric.care}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>


      {/* Quick tips */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-xs font-semibold tracking-[0.25em] text-[#a36a2b]">
          LITTLE DETAILS, BIG DIFFERENCE
        </p>

        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#4b0713]">
          Three Tips for Choosing a Saree
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {[
            {
              number: "01",
              title: "Choose the Occasion",
              text: "Think about where you plan to wear the saree before choosing its fabric and design.",
            },
            {
              number: "02",
              title: "Consider Comfort",
              text: "Think about the weather, duration of wear and how comfortable the fabric feels.",
            },
            {
              number: "03",
              title: "Check the Details",
              text: "Look at the weave, border, blouse piece and care instructions before purchasing.",
            },
          ].map((tip) => (
            <div
              key={tip.number}
              className="rounded-xl border border-[#eadbc9] bg-white p-6 transition hover:shadow-md"
            >
              <span className="font-serif text-3xl text-[#bb7625]">
                {tip.number}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#4b0713]">
                {tip.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#625b5b]">
                {tip.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Collection links */}
      <section className="bg-[#4b0713] px-5 py-14 text-center text-white">
        <h2 className="font-serif text-3xl font-semibold text-[#e8c58e]">
          Find Your Saree Style
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#f0dfd3]">
          Explore the Lakshmi Sarees collections and discover styles for
          everyday elegance and special occasions.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {[
            ["Cotton", "/cotton-sarees"],
            ["Pattu", "/pattu-sarees"],
            ["Georgette", "/georgette-sarees"],
            ["Designer", "/designer-sarees"],
          ].map(([name, href]) => (
            <Link
              key={href}
              href={href}
              className="rounded-full border border-[#e8c58e] px-5 py-2 text-sm text-[#e8c58e] transition hover:bg-[#e8c58e] hover:text-[#4b0713]"
            >
              {name} Sarees
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
