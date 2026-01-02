import type { Metadata } from "next";
import { STATIC_PAGES } from "@/lib/siteUrls";

export const metadata: Metadata = {
  title: "Site Map | Sell Charlotte Home Fast",
  description: "Browse all pages on Sell Charlotte Home Fast.",
};

function titleForPath(path: string) {
  if (path === "/") return "Home";
  return path
    .replace(/^\/+/, "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function SiteMapPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="px-6 py-20 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold">Site Map</h1>
        <p className="mt-4 text-gray-600">
          Use the links below to navigate the site.
        </p>

        <ul className="mt-10 space-y-3">
          {STATIC_PAGES.map((path) => (
            <li key={path}>
              <a href={path} className="text-green-600 font-semibold underline">
                {titleForPath(path)}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
