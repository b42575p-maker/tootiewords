import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PRINTABLE_GROUPS, PRINTABLE_WORD_SEARCHES } from "@/lib/printable-word-search";

const title = "Free Printable Word Searches – Holidays, Animals & More";
const description =
  "Free printable word search puzzles for kids, classrooms, and grown-ups: Christmas, winter, Valentine's Day, animals, space, and more. Three levels, answer keys included.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://tootiewords.com/printable-word-search" },
  openGraph: {
    type: "website",
    url: "https://tootiewords.com/printable-word-search",
    siteName: "TootieWords",
    title,
    description,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Printable word searches" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image.png"],
  },
};

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 text-2xl font-black text-[#4a2e25] first:mt-0 sm:text-3xl">{children}</h2>;
}

export default function PrintableWordSearchesPage() {
  return (
    <main className="min-h-screen bg-[#fffaf4] text-[#3d2923]">
      <Header />

      <section className="mx-auto max-w-6xl px-6 pb-10 pt-10 text-center sm:pt-12">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#efc9a8] bg-[#fff0df] px-4 py-2 text-sm font-black text-[#a75b24]">
          🖨️ Free to print, no sign-up
        </div>
        <h1 className="whimsy-title text-4xl font-black text-[#4a2e25] sm:text-5xl">Printable Word Searches</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#755d52]">
          Pick a theme, choose Easy, Medium, or Hard, and print a clean black-and-white puzzle with an
          answer key on the second page. Need more than one? Every theme can make a fresh puzzle with a tap.
        </p>

        {PRINTABLE_GROUPS.map((group) => {
          const items = PRINTABLE_WORD_SEARCHES.filter((item) => item.group === group);
          if (items.length === 0) return null;
          return (
            <div key={group} className="mt-12 text-left">
              <h2 className="text-2xl font-black text-[#4a2e25] sm:text-3xl">{group}</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/printable-word-search/${item.slug}`}
                    className="group flex flex-col rounded-[1.75rem] border-2 border-[#efd3ba] bg-white p-6 shadow-[0_12px_30px_rgba(91,59,43,0.08)] transition duration-200 hover:-translate-y-1 hover:border-[#ef9b4a]"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fff0df] text-3xl" aria-hidden="true">
                      {item.theme.emoji}
                    </span>
                    <span className="mt-4 text-xl font-black text-[#4a2e25]">{item.title}</span>
                    <span className="mt-2 leading-7 text-[#755d52]">
                      {item.theme.words.slice(0, 4).map((word) => word.charAt(0) + word.slice(1).toLowerCase()).join(", ")}, and more
                    </span>
                    <span className="mt-auto pt-4 font-black text-[#d8741e] transition group-hover:translate-x-1">
                      Print it &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <article className="border-t border-[#ecd8c7] bg-white">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <H2>Made for Classrooms, Parties, and Quiet Afternoons</H2>
          <p className="mt-4 leading-8 text-[#5f4a40]">
            Word searches are a simple way to practice spelling and pattern spotting without anyone feeling
            tested. Teachers use them for early finishers and sub plans, parents bring them on road trips,
            and activity directors hand them out at senior centers. Every puzzle here is free, and you don&apos;t
            need an account.
          </p>

          <H2>Three Levels on Every Theme</H2>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 text-[#5f4a40] marker:text-[#ef9b4a]">
            <li><strong>Easy:</strong> a 10×10 grid with 8 words that read left to right or top to bottom. Great for young readers.</li>
            <li><strong>Medium:</strong> a 12×12 grid with 10 words, adding diagonals.</li>
            <li><strong>Hard:</strong> a 14×14 grid with 12 words that can run in any direction, even backward.</li>
          </ul>

          <H2>Printing Tips</H2>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 text-[#5f4a40] marker:text-[#ef9b4a]">
            <li>Only the puzzle prints. The website around it is left out, and the grid is sized to fill a letter-size page.</li>
            <li>The answer key prints on page two. Uncheck the box to skip it, or print just page one.</li>
            <li>Tap <strong>New puzzle</strong> to make a different version, so neighbors can&apos;t copy each other.</li>
          </ul>

          <div className="mt-10 rounded-[1.5rem] border-2 border-[#efd3ba] bg-[#fffaf4] p-6">
            <p className="leading-7 text-[#6f5549]">
              Rather solve on a screen? Tootie posts a new themed word search every day, plus unlimited bonus
              puzzles.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/word-search"
                className="font-hand inline-flex rounded-full border-2 border-[#efc9a8] bg-[#fff0df] px-5 py-3 font-bold text-[#9a5221] transition hover:border-[#ef9b4a] hover:bg-[#ffe4c4]"
              >
                Play today&apos;s word search &rarr;
              </Link>
              <Link
                href="/games"
                className="font-hand inline-flex rounded-full border-2 border-[#efc9a8] bg-[#fff0df] px-5 py-3 font-bold text-[#9a5221] transition hover:border-[#ef9b4a] hover:bg-[#ffe4c4]"
              >
                All games &rarr;
              </Link>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
