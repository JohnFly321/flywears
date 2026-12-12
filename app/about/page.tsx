import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About FlyWears",
  description:
    "Learn about FlyWears, a marketplace for discovering fashion from independent sellers.",
};

const highlights = [
  {
    title: "Browse with focus",
    description:
      "Explore clothing, bags, shoes, and accessories through product categories and collections.",
  },
  {
    title: "See the details",
    description:
      "Review product images, prices, descriptions, and seller information before adding an item to your cart.",
  },
  {
    title: "Shop with an account",
    description:
      "Save favorites, manage your cart, and follow the order process from your account.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="grid gap-10 rounded-3xl bg-slate-950 px-6 py-12 text-white sm:px-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:px-14 lg:py-16">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-blue-300">
              About FlyWears
            </p>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
              Fashion discovery, in one place.
            </h1>
          </div>
          <p className="max-w-xl text-base leading-7 text-slate-300">
            FlyWears is an online marketplace for clothing, bags, shoes, and
            accessories from independent sellers. It brings browsing, product
            details, favorites, and cart management into a single storefront.
          </p>
        </section>

        <section
          aria-label="Marketplace features"
          className="mt-8 grid gap-4 md:grid-cols-3"
        >
          {highlights.map((highlight, index) => (
            <article
              key={highlight.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-bold tracking-widest text-blue-600">
                0{index + 1}
              </p>
              <h2 className="mt-5 text-xl font-semibold text-slate-900">
                {highlight.title}
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                {highlight.description}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-8 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Ready to explore?
            </h2>
            <p className="mt-2 text-slate-600">
              Browse the current collection or find out how to sell on FlyWears.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex min-h-11 items-center rounded-full bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              Browse products
            </Link>
            <Link
              href="/sellers"
              className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              Seller information
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
