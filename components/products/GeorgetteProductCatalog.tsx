
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { useWishlist } from "@/components/wishlist/WishlistProvider";

const products = [
  {
    id: 21,
    name: "Pink Georgette Saree",
    price: 2499,
    image: "/images/georgette-saree-01.webp",
    colour: "Wine",
    occasion: "Party Wear",
    design: "Embroidered",
  },
  {
    id: 22,
    name: "Purple Floral Georgette Saree",
    price: 2199,
    image: "/images/georgette-saree-02.webp",
    colour: "Blue",
    occasion: "Festive",
    design: "Floral",
  },
  {
    id: 23,
    name: "Light Green Party Wear Georgette Saree",
    price: 2799,
    image: "/images/georgette-saree-03.webp",
    colour: "Pink",
    occasion: "Party Wear",
    design: "Designer",
  },
  {
    id: 24,
    name: "Orange Embroidered Georgette Saree",
    price: 2999,
    image: "/images/georgette-saree-04.webp",
    colour: "Green",
    occasion: "Wedding",
    design: "Embroidered",
  },
  {
    id: 25,
    name: "Peacock Blue Printed Georgette Saree",
    price: 1899,
    image: "/images/georgette-saree-05.webp",
    colour: "Yellow",
    occasion: "Daily Wear",
    design: "Printed",
  },
];

const colours = ["Pink", "Purple", "Green", "Orange", "Blue"];
const occasions = ["Daily Wear", "Festive", "Party Wear", "Wedding"];
const designs = ["Plain", "Printed", "Floral", "Designer", "Embroidered"];

export function GeorgetteProductCatalog() {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [addedProduct, setAddedProduct] = useState("");
  const [selectedColours, setSelectedColours] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [selectedDesigns, setSelectedDesigns] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  function handleAddToCart(product: (typeof products)[number]) {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });

    setAddedProduct(product.name);
  }

  function toggleFilter(
    value: string,
    selected: string[],
    setSelected: (values: string[]) => void
  ) {
    setSelected(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    );
  }

  function clearFilters() {
    setSelectedColours([]);
    setSelectedOccasions([]);
    setSelectedDesigns([]);
    setPriceRange("all");
  }

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesColour =
        selectedColours.length === 0 ||
        selectedColours.includes(product.colour);

      const matchesOccasion =
        selectedOccasions.length === 0 ||
        selectedOccasions.includes(product.occasion);

      const matchesDesign =
        selectedDesigns.length === 0 ||
        selectedDesigns.includes(product.design);

      const matchesPrice =
        priceRange === "all" ||
        (priceRange === "under1000" && product.price < 1000) ||
        (priceRange === "1000to2000" &&
          product.price >= 1000 &&
          product.price <= 2000) ||
        (priceRange === "2000to3000" &&
          product.price > 2000 &&
          product.price <= 3000) ||
        (priceRange === "above3000" && product.price > 3000);

      return (
        matchesColour &&
        matchesOccasion &&
        matchesDesign &&
        matchesPrice
      );
    });

    if (sortBy === "low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [
    selectedColours,
    selectedOccasions,
    selectedDesigns,
    priceRange,
    sortBy,
  ]);

  function FilterOptions({
    title,
    options,
    selected,
    setSelected,
  }: {
    title: string;
    options: string[];
    selected: string[];
    setSelected: (values: string[]) => void;
  }) {
    return (
      <div className="border-b border-[#eadbc9] py-5">
        <h3 className="mb-3 font-semibold text-[#4b0713]">{title}</h3>
        <div className="space-y-3">
          {options.map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-3 text-sm text-[#514747]"
            >
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => toggleFilter(option, selected, setSelected)}
                className="h-4 w-4 accent-[#810c1b]"
              />
              {option}
            </label>
          ))}
        </div>
      </div>
    );
  }

  function FilterPanel() {
    return (
      <div>
        <div className="flex items-center justify-between border-b border-[#eadbc9] pb-4">
          <h2 className="font-serif text-xl font-semibold text-[#4b0713]">
            Filter Products
          </h2>
          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-semibold text-[#810c1b] underline"
          >
            Clear all
          </button>
        </div>

        <div className="border-b border-[#eadbc9] py-5">
          <label
            htmlFor="georgette-price-filter"
            className="mb-3 block font-semibold text-[#4b0713]"
          >
            Price Range
          </label>
          <select
            id="georgette-price-filter"
            value={priceRange}
            onChange={(event) => setPriceRange(event.target.value)}
            className="w-full rounded-md border border-[#ddcbb8] bg-white p-3 text-sm"
          >
            <option value="all">All Prices</option>
            <option value="under1000">Under ₹1,000</option>
            <option value="1000to2000">₹1,000 – ₹2,000</option>
            <option value="2000to3000">₹2,000 – ₹3,000</option>
            <option value="above3000">Above ₹3,000</option>
          </select>
        </div>

        <FilterOptions
          title="Colour"
          options={colours}
          selected={selectedColours}
          setSelected={setSelectedColours}
        />

        <FilterOptions
          title="Occasion"
          options={occasions}
          selected={selectedOccasions}
          setSelected={setSelectedOccasions}
        />

        <FilterOptions
          title="Design"
          options={designs}
          selected={selectedDesigns}
          setSelected={setSelectedDesigns}
        />
      </div>
    );
  }

  return (
    <section className="section bg-[#fffaf4]">
      <div className="wrap">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm tracking-widest text-[#a36a2b]">
              LAKSHMI SAREES COLLECTION
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#4b0713]">
              Shop Georgette Sarees
            </h2>
            <p className="mt-2 text-sm text-[#716565]">
              Discover graceful georgette sarees for every special occasion.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="rounded-md border border-[#810c1b] px-4 py-2 text-sm font-semibold text-[#810c1b] lg:hidden"
            >
              Filters
            </button>

            <label className="flex items-center gap-2 text-sm">
              <span className="hidden sm:inline">Sort by:</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="rounded-md border border-[#ddcbb8] bg-white p-2"
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="hidden rounded-lg border border-[#eadbc9] bg-white p-5 lg:block">
            <FilterPanel />
          </aside>

          <div>
            <p className="mb-5 text-sm text-[#716565]" aria-live="polite">
              Showing {filteredProducts.length} of {products.length} products
            </p>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="overflow-hidden rounded-lg border border-[#eadbc9] bg-white shadow-sm transition hover:shadow-md"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#f5eadc]">
  <Link href={`/products/${product.id}`} aria-label={`View ${product.name}`}>
    <Image
      src={product.image}
      alt={product.name}
      fill
      sizes="(max-width: 768px) 50vw, 33vw"
      className="object-cover transition duration-500 hover:scale-105"
    />
  </Link>

                      <button
                        type="button"
                        onClick={() =>
                          toggleWishlist({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.image,
                          })
                        }
                        aria-label={
                          isWishlisted(product.id)
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                        }
                        className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-6 w-6"
                          fill={isWishlisted(product.id) ? "#810c1b" : "none"}
                          stroke="#810c1b"
                          strokeWidth="1.8"
                        >
                          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                        </svg>
                      </button>
                    </div>

                    <div className="p-3 sm:p-4">
                      <p className="text-xs text-[#a36a2b]">
                        {product.colour} · {product.design}
                      </p>

                      <h3 className="mt-2 font-serif text-base font-semibold text-[#4b0713] sm:text-lg">
  <Link
    href={`/products/${product.id}`}
    className="transition hover:text-[#a36a2b]"
  >
    {product.name}
  </Link>
</h3>

                      <p className="mt-2 font-semibold text-[#810c1b]">
                        ₹{product.price.toLocaleString("en-IN")}
                      </p>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className="mt-4 w-full rounded-md bg-[#810c1b] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#5d0712]"
                      >
                        <span className="mr-2">🛍️</span>
                        Add to Cart
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-[#eadbc9] bg-white p-10 text-center">
                <h3 className="font-serif text-xl text-[#4b0713]">
                  No sarees found
                </h3>
                <p className="mt-2 text-sm text-[#716565]">
                  Try changing or clearing your filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-md bg-[#810c1b] px-5 py-2 text-sm font-semibold text-white"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {addedProduct && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[120] max-w-sm rounded-lg border border-[#d8bd8d] bg-[#4b0713] px-5 py-4 text-sm font-semibold text-white shadow-xl"
        >
          ✓ {addedProduct} added to your cart!
          <button
            type="button"
            onClick={() => setAddedProduct("")}
            className="ml-3 underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end bg-black/40 lg:hidden">
          <div className="h-full w-full max-w-sm overflow-y-auto bg-[#fffaf4] p-5 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-[#4b0713]">
                Filters
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-semibold text-[#810c1b]"
                aria-label="Close filters"
              >
                Close ✕
              </button>
            </div>

            <FilterPanel />

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full rounded-md bg-[#810c1b] px-5 py-3 font-semibold text-white"
            >
              Show {filteredProducts.length} Products
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
