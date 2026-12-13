import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import Link from "next/link";
import { SiteImage } from "@/components/ui/SiteImage";
import { site } from "@/lib/site";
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

export const metadata: Metadata = { metadataBase: new URL(site.origin) };

const nav = [
  ["/#collections", "Collections"],
  ["/#why", "Why us"],
  ["/#faq", "FAQ"],
  ["/#contact", "Contact"],
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${heading.variable} ${body.variable} antialiased`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:block focus:p-3">
          Skip to main content
        </a>
        <header className="wrap flex flex-wrap items-center justify-between gap-2">
          <Link href="/">
            <SiteImage variant="thumb" src="/images/lakshmi-sarees-logo.jpg" alt="Lakshmi Sarees, Tradition Meets Elegance" />
          </Link>
          <nav aria-label="Main" className="flex flex-wrap gap-x-6">
            {nav.map(([href, label]) => (
              <Link key={href} href={href} className="py-3 text-sm font-bold hover:text-primary">
                {label}
              </Link>
            ))}
          </nav>
        </header>
        {children}
        <footer className="bg-surface py-12">
          <div className="wrap grid gap-8 md:grid-cols-2">
            <div>
              <p className="font-heading text-2xl font-semibold text-primary-dark">{site.name}</p>
              <p>{site.tagline}</p>
            </div>
            <address className="not-italic">
              <a className="block py-2" href={site.phoneHref}>{site.phone}</a>
              <a className="block break-all py-2" href={`mailto:${site.email}`}>{site.email}</a>
            </address>
          </div>
        </footer>
      </body>
    </html>
  );
}
