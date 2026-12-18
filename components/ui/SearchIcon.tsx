
import Link from "next/link";

export function SearchIcon() {
  return (
    <Link
      href="/search"
      aria-label="Search products"
      className="inline-flex items-center justify-center rounded-full p-2 text-[#4b0713] transition hover:bg-[#f5eadc]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>
    </Link>
  );
}
