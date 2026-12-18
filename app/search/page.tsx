
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const collections = [
  {
    name: "Cotton Sarees",
    description: "Comfortable and elegant everyday sarees.",
    href: "/cotton-sarees",
  },
  {
    name: "Pattu Sarees",
    description: "Traditional silk sarees for special occasions.",
    href: "/pattu-sarees",
  },
  {
    name: "Georgette Sarees",
    description: "Graceful and lightweight drapes.",
    href: "/georgette-sarees",
  },
  {
    name: "Designer Sarees",
    description: "Beautiful styles for memorable moments.",
    href: "/designer-sarees",
  },
];

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) return [];

    return collections.filter(
      (item) =>
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
    );
  }, [query]);

  return (
    <main className="min-h-screen bg-[#fffaf3] px-5 py-16 text-[#4b0713]">
      <div className="mx-auto max-w-3xl">
        <p className="text-center text-sm uppercase tracking-[0.3em] text-[#a47b43]">
          Lakshmi Sarees
        </p>

        <h1 className="mt-4 text-center text-4xl font-semibold">
          Find Your Perfect Saree
        </h1>

        <p className="mt-4 text-center text-base text-[#765d50]">
          Explore our beautiful saree collections.
        </p>

        <div className="mt-10 flex items-center gap-3 rounded-xl border border-[#d8bd8d] bg-white px-4 py-3 shadow-sm">
          <span className="text-xl">🔍</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search cotton, pattu, georgette..."
            className="w-full bg-transparent py-2 text-base outline-none placeholder:text-[#a99b8d]"
            aria-label="Search saree collections"
          />
        </div>

        <div className="mt-10">
          {!query.trim() ? (
            <>
              <h2 className="mb-5 text-xl font-semibold">
                Explore Our Collections
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {collections.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl border border-[#eadcc8] bg-white p-6 transition hover:border-[#a47b43] hover:shadow-md"
                  >
                    <h3 className="text-lg font-semibold">{item.name}</h3>
                    <p className="mt-2 text-sm text-[#765d50]">
                      {item.description}
                    </p>
                    <p className="mt-4 text-sm font-semibold text-[#a47b43]">
                      Explore Collection →
                    </p>
                  </Link>
                ))}
              </div>
            </>
          ) : results.length > 0 ? (
            <>
              <h2 className="mb-5 text-xl font-semibold">
                Search Results ({results.length})
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {results.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl border border-[#eadcc8] bg-white p-6 transition hover:border-[#a47b43] hover:shadow-md"
                  >
                    <h3 className="text-lg font-semibold">{item.name}</h3>
                    <p className="mt-2 text-sm text-[#765d50]">
                      {item.description}
                    </p>
                    <p className="mt-4 text-sm font-semibold text-[#a47b43]">
                      View Collection →
                    </p>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-[#eadcc8] bg-white p-8 text-center">
              <p className="text-lg font-semibold">No collections found</p>
              <p className="mt-2 text-sm text-[#765d50]">
                Try searching for cotton, pattu, georgette or designer.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
