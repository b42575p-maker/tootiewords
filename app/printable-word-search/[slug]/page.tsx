import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PrintableWordSearch from "@/components/PrintableWordSearch";
import { PRINTABLE_WORD_SEARCHES, printableBySlug } from "@/lib/printable-word-search";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return PRINTABLE_WORD_SEARCHES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const item = printableBySlug(slug);
  if (!item) return {};

  const title = `${item.title} – Free Printable`;
  const url = `https://tootiewords.com/printable-word-search/${item.slug}`;

  return {
    title,
    description: item.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: "TootieWords",
      title,
      description: item.description,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: item.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: item.description,
      images: ["/opengraph-image.png"],
    },
  };
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 text-2xl font-black text-[#4a2e25] first:mt-0 sm:text-3xl">{children}</h2>;
}

const pillLink =
  "font-hand inline-flex rounded-full border-2 border-[#efc9a8] bg-[#fff0df] px-4 py-2 font-bold text-[#9a5221] transition hover:border-[#ef9b4a] hover:bg-[#ffe4c4]";

export default async function PrintableWordSearchPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const item = printableBySlug(slug);
  if (!item) notFound();

  const sameGroup = PRINTABLE_WORD_SEARCHES.filter((other) => other.group === item.group && other.slug !== item.slug);
  const otherGroups = PRINTABLE_WORD_SEARCHES.filter((other) => other.group !== item.group);

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Printable Word Searches", item: "https://tootiewords.com/printable-word-search" },
      { "@type": "ListItem", position: 2, name: item.title, item: `https://tootiewords.com/printable-word-search/${item.slug}` },
    ],
  };

  return (
    <main className="min-h-screen bg-[#fffaf4] text-[#3d2923]">
      <Header />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="mx-auto max-w-3xl px-4 pb-10 pt-8 sm:px-6 sm:pt-10">
        <div className="print-hide text-center">
          <nav className="text-sm font-bold text-[#9a8175]" aria-label="Breadcrumb">
            <Link href="/printable-word-search" className="hover:text-[#d8741e] hover:underline">
              Printable Word Searches
            </Link>{" "}
            › <span className="text-[#5f4a40]">{item.title}</span>
          </nav>
          <div className="mb-3 mt-4 inline-flex items-center gap-2 rounded-full border border-[#efc9a8] bg-[#fff0df] px-4 py-2 text-sm font-black text-[#a75b24]">
            🖨️ Free printable · {item.theme.emoji} Answer key included
          </div>
          <h1 className="whimsy-title text-4xl font-black text-[#4a2e25] sm:text-5xl">{item.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#755d52]">{item.intro[0]}</p>
        </div>

        <div className="mt-8">
          <PrintableWordSearch theme={item.theme} title={item.title} slug={item.slug} />
        </div>
      </section>

      <article className="print-hide border-t border-[#ecd8c7] bg-white">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <H2>About This Puzzle</H2>
          {item.intro.slice(1).map((paragraph) => (
            <p key={paragraph.slice(0, 30)} className="mt-4 leading-8 text-[#5f4a40]">
              {paragraph}
            </p>
          ))}

          <H2>{item.background.heading}</H2>
          {item.background.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 30)} className="mt-4 leading-8 text-[#5f4a40]">
              {paragraph}
            </p>
          ))}

          <H2>Ideas for Using It</H2>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 text-[#5f4a40] marker:text-[#ef9b4a]">
            {item.ideas.map((idea) => (
              <li key={idea}>{idea}</li>
            ))}
          </ul>

          <H2>Every Word in This Theme</H2>
          <p className="mt-4 leading-8 text-[#5f4a40]">
            This theme has {item.theme.words.length} words, from{" "}
            {Math.min(...item.theme.words.map((w) => w.length))} to{" "}
            {Math.max(...item.theme.words.map((w) => w.length))} letters long.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[...item.theme.words].sort().map((word) => (
              <span
                key={word}
                className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-3 py-1 text-sm font-bold text-[#6b4938]"
              >
                {word}
              </span>
            ))}
          </div>

          <p className="mt-8 leading-8 text-[#5f4a40]">
            Printing tips and level details are on the{" "}
            <Link href="/printable-word-search" className="font-bold text-[#d8741e] hover:underline">
              printable word searches page
            </Link>
            .
          </p>

          {sameGroup.length > 0 && (
            <>
              <H2>More {item.group} Word Searches</H2>
              <div className="mt-5 flex flex-wrap gap-3">
                {sameGroup.map((other) => (
                  <Link key={other.slug} href={`/printable-word-search/${other.slug}`} className={pillLink}>
                    {other.theme.emoji} {other.title}
                  </Link>
                ))}
              </div>
            </>
          )}

          <H2>Other Printable Word Searches</H2>
          <div className="mt-5 flex flex-wrap gap-3">
            {otherGroups.map((other) => (
              <Link key={other.slug} href={`/printable-word-search/${other.slug}`} className={pillLink}>
                {other.theme.emoji} {other.title}
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/word-search" className={pillLink}>
              Play today&apos;s word search online &rarr;
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
