
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { useWishlist } from "@/components/wishlist/WishlistProvider";

const products = [
  {
    id: 31,
    name: "Mustard Embroidered Designer Saree",
    price: 3999,
    image: "/images/designer-saree-01.webp",
    colour: "Pink",
    occasion: "Party Wear",
    design: "Embroidered",
  },
  {
    id: 32,
    name: "Off White Wedding Designer Saree",
    price: 5499,
    image: "/images/designer-saree-02.webp",
    colour: "Maroon",
    occasion: "Wedding",
    design: "Zari",
  },
  {
    id: 33,
    name: "Bottle Green Contemporary Designer Saree",
    price: 4499,
    image: "/images/designer-saree-03.webp",
    colour: "Blue",
    occasion: "Festive",
    design: "Designer",
  },
  {
    id: 34,
    name: "Peach Bridal Designer Saree",
    price: 6999,
    image: "/images/designer-saree-04.webp",
    colour: "Green",
    occasion: "Wedding",
    design: "Embroidered",
  },
  {
    id: 35,
    name: "Black Party Wear Saree",
    price: 3299,
    image: "/images/designer-saree-05.webp",
    colour: "Gold",
    occasion: "Party Wear",
    design: "Floral",
  },
];

const colours = ["Mustard", "Off White", "Green", "Peach", "Black"];
const occasions = ["Party Wear", "Wedding", "Festive"];
const designs = ["Embroidered", "Zari", "Designer", "Floral"];

export function DesignerProductCatalog() {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [selectedColours, setSelectedColours] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [selectedDesigns, setSelectedDesigns] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [addedProduct, setAddedProduct] = useState("");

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

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const colourMatch =
        selectedColours.length === 0 ||
        selectedColours.includes(product.colour);

      const occasionMatch =
        selectedOccasions.length === 0 ||
        selectedOccasions.includes(product.occasion);

      const designMatch =
        selectedDesigns.length === 0 ||
        selectedDesigns.includes(product.design);

      const priceMatch =
        priceRange === "all" ||
        (priceRange === "under1000" && product.price < 1000) ||
        (priceRange === "1000to2000" &&
          product.price >= 1000 &&
          product.price <= 2000) ||
        (priceRange === "2000to3000" &&
          product.price > 2000 &&
          product.price <= 3000) ||
        (priceRange === "above3000" && product.price > 3000);

      return colourMatch && occasionMatch && designMatch && priceMatch;
    });

    if (sortBy === "low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "high") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [
    selectedColours,
    selectedOccasions,
    selectedDesigns,
    priceRange,
    sortBy,
  ]);

  function clearFilters() {
    setSelectedColours([]);
    setSelectedOccasions([]);
    setSelectedDesigns([]);
    setPriceRange("all");
    setSortBy("featured");
  }

  function handleAddToCart(product: (typeof products)[number]) {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });

    setAddedProduct(product.name);

    window.setTimeout(() => {
      setAddedProduct("");
    }, 2000);
  }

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
      <div className="mb-6">
        <h3 className="mb-3 font-semibold text-[#4b0713]">{title}</h3>

        <div className="space-y-2">
          {options.map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-2 text-sm text-muted"
            >
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() =>
                  toggleFilter(option, selected, setSelected)
                }
                className="accent-[#800020]"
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
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[#4b0713]">
            Filters
          </h2>

          <button
            type="button"
            onClick={clearFilters}
            className="text-sm text-[#800020] underline"
          >
            Clear All
          </button>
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

        <div>
          <h3 className="mb-3 font-semibold text-[#4b0713]">
            Price Range
          </h3>

          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full rounded border border-border bg-white p-2 text-sm"
          >
            <option value="all">All Prices</option>
            <option value="under1000">Under ₹1,000</option>
            <option value="1000to2000">₹1,000 – ₹2,000</option>
            <option value="2000to3000">₹2,000 – ₹3,000</option>
            <option value="above3000">Above ₹3,000</option>
          </select>
        </div>
      </div>
    );
  }

  return (
    <section className="section">
      <div className="wrap">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted">
            Showing {filteredProducts.length} of {products.length} sarees
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="rounded border border-border px-4 py-2 text-sm font-semibold text-[#800020] lg:hidden"
            >
              Filters
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded border border-border bg-white px-3 py-2 text-sm"
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[230px_1fr]">
          <aside className="hidden rounded-lg border border-border p-5 lg:block">
            <FilterPanel />
          </aside>

          <div>
            {filteredProducts.length === 0 ? (
              <div className="rounded-lg border border-border py-16 text-center">
                <h3 className="text-xl font-semibold text-[#4b0713]">
                  No sarees found
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Try changing your filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 text-sm font-semibold text-[#800020] underline"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
                {filteredProducts.map((product) => (
                  <article key={product.id} className="group">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-[#f8f1e9]">
                      <Link
  href={`/products/${product.id}`}
  aria-label={`View ${product.name}`}
  className="block h-full w-full"
>
  <Image
    src={product.image}
    alt={product.name}
    fill
    sizes="(max-width: 768px) 50vw, 33vw"
    className="object-cover transition-transform duration-500 group-hover:scale-105"
  />
</Link>

                      <button
                        type="button"
                        onClick={() => toggleWishlist(product)}
                        aria-label={
                          isWishlisted(product.id)
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                        }
                        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl shadow"
                      >
                        <span
                          className={
                            isWishlisted(product.id)
                              ? "text-red-600"
                              : "text-gray-500"
                          }
                        >
                          {isWishlisted(product.id) ? "♥" : "♡"}
                        </span>
                      </button>
                    </div>

                    <div className="pt-3">
                      <h3 className="text-sm font-semibold text-[#4b0713] md:text-base">
  <Link
    href={`/products/${product.id}`}
    className="transition hover:text-[#a36a2b]"
  >
    {product.name}
  </Link>
</h3>

                      <p className="mt-2 font-semibold text-[#800020]">
                        ₹{product.price.toLocaleString("en-IN")}
                      </p>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className="mt-3 w-full rounded bg-[#800020] px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5e0018]"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>

        {addedProduct && (
          <div
            role="status"
            className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-[#4b0713] px-5 py-3 text-sm text-white shadow-lg"
          >
            Added to cart: {addedProduct}
          </div>
        )}

        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 lg:hidden">
            <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white p-5">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-[#4b0713]">
                  Shop Filters
                </h2>

                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="text-2xl text-[#4b0713]"
                >
                  ×
                </button>
              </div>

              <FilterPanel />

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="mt-6 w-full rounded bg-[#800020] py-3 font-semibold text-white"
              >
                Show {filteredProducts.length} Sarees
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
