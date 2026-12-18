
import type { Metadata } from "next";
import { Cormorant_Garamond, Lato, Pacifico } from "next/font/google";
import Link from "next/link";
import { SiteImage } from "@/components/ui/SiteImage";
import { site } from "@/lib/site";
import { CartProvider } from "@/components/cart/CartProvider";
import { WishlistProvider } from "@/components/wishlist/WishlistProvider";
import { WishlistIcon } from "@/components/wishlist/WishlistIcon";
import { CartIcon } from "@/components/cart/CartIcon";
import { SearchIcon } from "@/components/ui/SearchIcon";
import CustomerAccountLink from "@/components/CustomerAccountLink";
import "./globals.css";

const heading = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["600"],
  fallback: ["Georgia", "serif"],
});

const body = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
  fallback: ["Arial", "sans-serif"],
});
const decorative = Pacifico({
  subsets: ["latin"],
  weight: ["400"],
});
export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["OnlineStore", "Store"],
  "@id": `${site.origin}/#organization`,
  name: site.name,
  founder: {
  "@type": "Person",
  name: "Mr. G. Soundarrajan",
},
foundingDate: "2014",
  url: site.origin,
  hasMap: "https://maps.app.goo.gl/wDB3wm4fz3qFTrS67",
  logo: `${site.origin}/images/lakshmi-sarees-logo.jpg`,
  image: `${site.origin}/images/lakshmi-sarees-logo.jpg`,
  description:
    "Lakshmi Sarees is an online and physical saree store offering traditional, silk, cotton, georgette and designer sarees for women.",
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "15-1/68, New Road, Near Canara Bank",
    addressLocality: "Elampillai",
    addressRegion: "Tamil Nadu",
    postalCode: "637502",
    addressCountry: "IN",
  },
  geo: {
  "@type": "GeoCoordinates",
  latitude: 11.60801753872674,
  longitude: 78.00762932421407,
},
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "09:00",
    closes: "20:00",
  },
};


const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.origin}/#website`,
  name: site.name,
  url: site.origin,
  publisher: {
    "@id": `${site.origin}/#organization`,
  },
  inLanguage: "en-IN",
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${heading.variable} ${body.variable} antialiased`}>
      <body className="font-serif italic">
        <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
  }}
/>

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
  }}
/>
  <CartProvider>
    <WishlistProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:block focus:p-3">
        Skip to main content
      </a>
<header className="wrap flex flex-wrap items-center justify-between gap-2">
          <div className="inline-block rounded-lg bg-[#fff8ef] p-3">
  <Link href="/">
    <SiteImage
      variant="thumb"
      src="/images/lakshmi-sarees-logo.jpg"
      alt="Lakshmi Sarees"
    />
  </Link>
</div>

          <nav aria-label="Main" className="flex flex-wrap items-center gap-x-6">
            <Link href="/" className="py-3 text-sm font-bold hover:text-primary">
              Home
            </Link>

            <Link href="/about" className="py-3 text-sm font-bold hover:text-primary">
              About Us
            </Link>

            <div className="group relative">
              <button type="button" className="py-3 text-sm font-bold hover:text-primary">
                Collections ▾
              </button>

              <div className="absolute left-0 top-full z-50 hidden min-w-52 rounded-md border border-border bg-white py-2 shadow-lg group-hover:block group-focus-within:block">
                <Link href="/cotton-sarees" className="block px-4 py-2 text-sm hover:bg-surface">
                  Cotton Sarees
                </Link>
                <Link href="/pattu-sarees" className="block px-4 py-2 text-sm hover:bg-surface">
                  Pattu Sarees
                </Link>
                <Link href="/georgette-sarees" className="block px-4 py-2 text-sm hover:bg-surface">
                  Georgette Sarees
                </Link>
                <Link href="/designer-sarees" className="block px-4 py-2 text-sm hover:bg-surface">
                  Designer Sarees
                </Link>
              </div>
            </div>

            <Link href="/blog" className="py-3 text-sm font-bold hover:text-primary">
  Blog
</Link>
            <Link href="/#faq" className="py-3 text-sm font-bold hover:text-primary">
              FAQ
            </Link>

                        <Link href="/contact" className="py-3 text-sm font-bold hover:text-primary">
              Contact Us
            </Link>
          </nav>

          {/* Header Icons */}
<div className="flex items-center gap-2">
  <SearchIcon />
  <WishlistIcon />
  <CartIcon />
  <CustomerAccountLink />
</div>
        </header>

        {children}

                {/* Premium Footer */}
        <footer className="bg-[#4b0713] py-10 text-[#f5e8d5]">
          <div className="wrap">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">

              {/* Brand */}
              <div>
                <Link href="/">
                  <img
  src="/images/lakshmi-sarees-logo.jpg"
  alt="Lakshmi Sarees"
  className="h-auto w-44 rounded-lg bg-[#fff8ef] p-2"/>
                </Link>

                <p className="mt-4 font-serif text-sm italic text-[#e8c58e]">
  Elegance • Tradition • Heritage
</p>

                {/* Social Media */}
                <div className="mt-5 flex items-center gap-3">
                  <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e8c58e] text-[#e8c58e] hover:bg-[#e8c58e] hover:text-[#4b0713]">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                  <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e8c58e] text-[#e8c58e] hover:bg-[#e8c58e] hover:text-[#4b0713]">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8z" />
                    </svg>
                  </a>
                  <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e8c58e] text-[#e8c58e] hover:bg-[#e8c58e] hover:text-[#4b0713]">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                      <path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7a31 31 0 0 0-.5 5 31 31 0 0 0 .5 5 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0 .5-5 31 31 0 0 0-.5-5ZM9.5 15.5v-7l6 3.5z" />
                    </svg>
                  </a>
                  <a href="https://www.whatsapp.com/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e8c58e] text-[#e8c58e] hover:bg-[#e8c58e] hover:text-[#4b0713]">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 11.5a8.1 8.1 0 0 1-12 7.1L3 20l1.4-4.7A8.1 8.1 0 1 1 20 11.5Z" />
                      <path d="M9 8.5c.5 2 2.5 4 4.5 4.5l1-1 2 1c-.3 1.5-1.5 2-2.5 1.8-3-.7-5.5-3.2-6.2-6.2C7.6 7.6 8.1 6.8 9.5 7z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Shop */}
              <div>
                <h3 className="mb-4 font-bold tracking-wider text-[#e8c58e]">SHOP</h3>
                <ul className="space-y-3 text-sm text-[#f5e8d5]">
                  <li><Link href="/cotton-sarees" className="hover:text-[#e8c58e]">Cotton Sarees</Link></li>
                  <li><Link href="/pattu-sarees" className="hover:text-[#e8c58e]">Pattu Sarees</Link></li>
                  <li><Link href="/georgette-sarees" className="hover:text-[#e8c58e]">Georgette Sarees</Link></li>
                  <li><Link href="/designer-sarees" className="hover:text-[#e8c58e]">Designer Sarees</Link></li>
                </ul>
              </div>

              {/* Help */}
              <div>
                <h3 className="mb-4 font-bold tracking-wider text-[#e8c58e]">HELP</h3>
                <ul className="space-y-3 text-sm text-[#f5e8d5]">
                  <li><Link href="/contact" className="hover:text-[#e8c58e]">Contact Us</Link></li>
                  <li><Link href="/#faq" className="hover:text-[#e8c58e]">FAQs</Link></li>
                  <li><Link href="/about" className="hover:text-[#e8c58e]">About Us</Link></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h3 className="mb-4 font-bold tracking-wider text-[#e8c58e]">CONTACT US</h3>
                <address className="space-y-3 text-sm text-[#f5e8d5]">
                  <p>
                    <span className="font-bold text-[#e8c58e]">Phone:</span><br />
                    <a href={site.phoneHref} className="hover:text-[#e8c58e]">{site.phone}</a>
                  </p>
                  <p>
                    <span className="font-bold text-[#e8c58e]">Email:</span><br />
                    <a href={`mailto:${site.email}`} className="whitespace-nowrap hover:text-[#e8c58e]">{site.email}</a>
                  </p>
                  <p>
                    <span className="font-bold text-[#e8c58e]">Address:</span><br />
15-1/68, New Road,<br />
Near Canara Bank,<br />
Elampillai, Salem - 637502
                  </p>
                </address>
              </div>

              {/* Map */}
              <div>
                <h3 className="mb-4 font-bold tracking-wider text-[#e8c58e]">FIND US</h3>
                <div className="overflow-hidden rounded-lg border border-[#8c5960]">
                  <iframe
                    title="Lakshmi Sarees Location"
                    src="https://www.google.com/maps?q=15-1%2F68%2C+New+Road%2C+Near+Canara+Bank%2C+Elampillai%2C+Salem+637502&output=embed"
                    width="100%"
                    height="150"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="mt-10 border-t border-[#8c5960] pt-6 text-center">
              <p className="text-xs tracking-wide text-[#e5cfc2]">
                © 2026 {site.name}. All Rights Reserved.
              </p>
            </div>
          </div>
                        </footer>
      </WishlistProvider>
    </CartProvider>
  </body>
    </html>
  );
}