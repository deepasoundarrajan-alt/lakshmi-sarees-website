
"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, use, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { useWishlist } from "@/components/wishlist/WishlistProvider";
import {
  getProductById,
  getRelatedProducts,
} from "@/lib/products";

function ProductDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = getProductById(Number(id));

  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <section className="section">
        <div className="wrap py-16 text-center">
          <h1 className="text-3xl font-semibold text-[#4b0713]">
            Saree Not Found
          </h1>
          <p className="mt-3 text-muted">
            The product you are looking for is unavailable.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded bg-[#800020] px-6 py-3 font-semibold text-white"
          >
            Back to Home
          </Link>
        </div>
      </section>
    );
  }

  const relatedProducts = getRelatedProducts(product);

  const specifications = [
    { label: "Fabric", value: product.fabric },
    { label: "Colour", value: product.colour },
    { label: "Saree Length", value: product.length },
    { label: "Blouse", value: product.blouse },
    { label: "Occasion", value: product.occasion },
    { label: "Design", value: product.design },
  ];

  function handleAddToCart() {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      });
    }

    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  }

  return (
    <>
      <section className="section">
        <div className="wrap">
          <nav className="mb-8 text-sm text-muted">
            <Link href="/" className="hover:text-[#800020]">
              Home
            </Link>
            {" / "}
            <Link
              href={`/${product.category
                .toLowerCase()
                .replaceAll(" ", "-")}`}
              className="hover:text-[#800020]"
            >
              {product.category}
            </Link>
            {" / "}
            <span className="text-[#4b0713]">{product.name}</span>
          </nav>

          <div className="grid items-start gap-10 md:grid-cols-2">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#f8f1e9]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="py-2">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#a36a2b]">
                {product.category}
              </p>

              <h1 className="mt-3 text-3xl font-semibold leading-tight text-[#4b0713] md:text-4xl">
                {product.name}
              </h1>

              <p className="mt-5 text-3xl font-bold text-[#800020]">
                ₹{product.price.toLocaleString("en-IN")}
              </p>

              <p className="mt-5 leading-7 text-muted">
                {product.description}
              </p>

              <div className="mt-8">
                <h2 className="mb-4 text-xl font-semibold text-[#4b0713]">
                  Product Specifications
                </h2>

                <div className="divide-y divide-border border-y border-border">
                  {specifications.map((specification) => (
                    <div
                      key={specification.label}
                      className="flex justify-between gap-4 py-3"
                    >
                      <span className="font-semibold text-[#4b0713]">
                        {specification.label}
                      </span>
                      <span className="text-right text-muted">
                        {specification.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-lg bg-[#f8f1e9] p-4">
                <h3 className="font-semibold text-[#4b0713]">
                  Care Instructions
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {product.careInstructions}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <div className="flex items-center rounded border border-border">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-4 py-3 text-lg"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span className="min-w-10 text-center font-semibold">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-4 py-3 text-lg"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 rounded bg-[#800020] px-6 py-3 font-semibold text-white transition hover:bg-[#5e0018]"
                >
                  Add to Cart
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className="mt-4 w-full rounded border border-[#800020] px-6 py-3 font-semibold text-[#800020] transition hover:bg-[#800020] hover:text-white"
              >
                {isWishlisted(product.id)
                  ? "♥ Remove from Wishlist"
                  : "♡ Add to Wishlist"}
              </button>

              {added && (
                <p
                  role="status"
                  className="mt-4 text-sm font-semibold text-green-700"
                >
                  Added to cart successfully!
                </p>
              )}

              <p className="mt-6 text-sm text-muted">
                Wholesale enquiries welcome. Contact us for bulk orders and
                assistance.
              </p>

              <Link
                href="/contact"
                className="mt-2 inline-block text-sm font-semibold text-[#800020] underline"
              >
                Contact Lakshmi Sarees
              </Link>
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="section bg-surface">
          <div className="wrap">
            <div className="mb-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#a36a2b]">
                You May Also Like
              </p>

              <h2 className="mt-2 text-3xl font-semibold text-[#4b0713]">
                Explore More Sarees
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.id}`}
                  className="group"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-[#f8f1e9]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="mt-3 text-sm font-semibold text-[#4b0713] transition group-hover:text-[#a36a2b]">
                    {item.name}
                  </h3>

                  <p className="mt-2 font-semibold text-[#800020]">
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
export default function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <section className="section">
          <div className="wrap py-20 text-center">
            Loading saree details...
          </div>
        </section>
      }
    >
      <ProductDetailsContent params={params} />
    </Suspense>
  );
}