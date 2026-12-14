"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { printableBySlug } from "@/lib/printable-word-search";

// Which printable themes to feature, by month (0 = January). The homepage is
// built ahead of time, so the visitor's own date picks the themes after load.
const FEATURED_BY_MONTH: string[][] = [
  ["new-year", "martin-luther-king-jr-day", "winter", "groundhog-day"], // Jan
  ["valentines-day", "100th-day-of-school", "groundhog-day", "lunar-new-year"], // Feb
  ["weather", "farm-animals", "zoo-animals", "space"], // Mar
  ["weather", "farm-animals", "pets", "ocean"], // Apr
  ["farm-animals", "ocean", "zoo-animals", "birthday"], // May
  ["ocean", "zoo-animals", "space", "birthday"], // Jun
  ["ocean", "space", "zoo-animals", "pets"], // Jul
  ["back-to-school", "ocean", "space", "pets"], // Aug
  ["back-to-school", "weather", "farm-animals", "space"], // Sep
  ["weather", "farm-animals", "pets", "space"], // Oct
  ["weather", "farm-animals", "winter", "christmas"], // Nov
  ["christmas", "winter", "new-year", "valentines-day"], // Dec
];

export default function PrintablesPromo() {
  const [month, setMonth] = useState(11);

  useEffect(() => {
    setMonth(new Date().getMonth());
  }, []);

  const featured = FEATURED_BY_MONTH[month]
    .map((slug) => printableBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <section
      aria-labelledby="printables-promo"
      className="mx-auto mb-10 max-w-6xl rounded-[2rem] border-2 border-[#efd3ba] bg-white p-6 text-center shadow-[0_12px_30px_rgba(91,59,43,0.08)] sm:p-8"
    >
      <p className="text-4xl" aria-hidden="true">
        🖨️
      </p>
      <h2 id="printables-promo" className="mt-2 text-2xl font-black text-[#4a2e25] sm:text-3xl">
        Free Printable Word Searches
      </h2>
      <p className="mx-auto mt-2 max-w-2xl leading-7 text-[#755d52]">
        Print a themed puzzle for class, a party, or a rainy afternoon. Three levels, with an answer key on page two.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {featured.map((item) => (
          <Link
            key={item.slug}
            href={`/printable-word-search/${item.slug}`}
            className="font-hand inline-flex rounded-full border-2 border-[#efc9a8] bg-[#fff0df] px-4 py-2 font-bold text-[#9a5221] transition hover:border-[#ef9b4a] hover:bg-[#ffe4c4]"
          >
            {item.theme.emoji} {item.title.replace(" Word Search", "")}
          </Link>
        ))}
        <Link
          href="/printable-word-search"
          className="font-hand inline-flex rounded-full border-2 border-[#d8741e] bg-gradient-to-r from-[#f4b56b] to-[#ef9b4a] px-4 py-2 font-bold text-[#4a2618] transition hover:-translate-y-0.5"
        >
          See all printables &rarr;
        </Link>
      </div>
    </section>
  );
}
