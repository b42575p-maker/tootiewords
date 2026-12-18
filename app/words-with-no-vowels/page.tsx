import type { Metadata } from "next";
import Link from "next/link";

import words from "an-array-of-english-words";
import { commonWordFrequencies as wordFrequencyData } from "@/lib/word-frequencies";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SpecialtyWordFinder from "@/components/SpecialtyWordFinder";

type FrequencyEntry = [string, number];

const frequencyEntries =
  wordFrequencyData as FrequencyEntry[];

const frequencies = new Map<string, number>(
  frequencyEntries.map(([word, score]) => [
    word.toLowerCase(),
    score,
  ])
);

const vowels = /[aeiou]/;

function getAllWordsWithNoVowels() {
  return words
    .map((word) => word.toLowerCase())
    .filter(
      (word) =>
        /^[a-z]+$/.test(word) &&
        word.length >= 2 &&
        !vowels.test(word)
    )
    .filter(
      (word, index, array) =>
        array.indexOf(word) === index
    )
    .sort((a, b) => {
      if (a.length !== b.length) {
        return a.length - b.length;
      }

      return a.localeCompare(b);
    });
}

function getCommonWordsWithNoVowels() {
  return getAllWordsWithNoVowels()
    .filter((word) =>
      frequencies.has(word)
    )
    .sort((a, b) => {
      const frequencyDifference =
        (frequencies.get(b) ?? -Infinity) -
        (frequencies.get(a) ?? -Infinity);

      if (frequencyDifference !== 0) {
        return frequencyDifference;
      }

      return a.localeCompare(b);
    });
}

export const metadata: Metadata = {
  title: "Words Without Vowels – Full List of 181 Words",
  description:
    "Words with no A, E, I, O, or U, like RHYTHM, GYM, and CRYPT, plus the rare ones that skip Y too. Filter all 181 by length and letters. Free, no sign-up.",
  alternates: {
    canonical:
      "https://tootiewords.com/words-with-no-vowels",
  },
  openGraph: {
    type: "website",
    url:
      "https://tootiewords.com/words-with-no-vowels",
    siteName: "TootieWords",
    title: "Words Without Vowels – Full List of 181 Words",
    description:
      "Words with no A, E, I, O, or U, like RHYTHM, GYM, and CRYPT, plus the rare ones that skip Y too. Filter all 181 by length and letters. Free, no sign-up.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "TootieWords Words With No Vowels",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Words Without Vowels – Full List of 181 Words",
    description:
      "Words with no A, E, I, O, or U, like RHYTHM, GYM, and CRYPT, plus the rare ones that skip Y too. Filter all 181 by length and letters. Free, no sign-up.",
    images: ["/opengraph-image.png"],
  },
};

export default function WordsWithNoVowelsPage() {
  const allWords =
    getAllWordsWithNoVowels();

  const commonWords =
    getCommonWordsWithNoVowels();

  return (
    <main className="min-h-screen bg-[#fffaf4] text-slate-900">
      <Header />

      <section className="mx-auto max-w-5xl px-6 pb-7 pt-10 text-center sm:pt-12">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#efc9a8] bg-[#fff0df] px-4 py-2 text-sm font-black text-[#a75b24]">
          🐾 Tootie&apos;s Specialty Word List
        </div>

        <h1 className="whimsy-title text-4xl font-black text-[#4a2e25] sm:text-5xl">
          Words With No Vowels
        </h1>

        <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-[#755d52]">
          Browse words that contain none of the five
          letters A, E, I, O, or U. For this list,
          Y is allowed, so words that rely on Y can
          still appear in the results.
        </p>
      </section>

      <SpecialtyWordFinder
        commonWords={commonWords}
        allWords={allWords}
        listLabel="words with no vowels"
      />

      <section className="border-t border-[#ecd8c7] bg-white">
        <div className="mx-auto max-w-4xl px-6 py-14">
          <div className="mb-12 rounded-[1.5rem] border-2 border-[#efd3ba] bg-[#fffaf4] p-6">
            <h2 className="text-xl font-black text-[#4a2e25]">
              Words Without Vowels by the Numbers
            </h2>
            <ul className="mt-3 list-disc space-y-1 pl-6 leading-7 text-[#6f5549] marker:text-[#ef9b4a]">
            <li>Our word list has 181 words of two or more letters with no A, E, I, O, or U.</li>
            <li>149 of them use <strong>Y</strong> as a vowel, as in <strong>RHYTHM</strong> and <strong>GYM</strong>.</li>
            <li>Only 32 skip Y too, mostly sounds like <strong>HMM</strong> and <strong>SHH</strong> or Welsh words like <strong>CWM</strong>.</li>
            <li>The longest have seven letters, such as <strong>RHYTHMS</strong> and <strong>TSKTSKS</strong>.</li>
            </ul>
            <Link
              href="/guides/words-without-vowels"
              className="mt-4 font-hand inline-flex rounded-full border-2 border-[#efc9a8] bg-[#fff0df] px-5 py-3 font-bold text-[#9a5221] transition hover:border-[#ef9b4a] hover:bg-[#ffe4c4]"
            >
              Read the Words Without Vowels guide &rarr;
            </Link>
          </div>

          <h2 className="whimsy-title text-3xl font-black text-[#4a2e25]">
            What Does &quot;No Vowels&quot; Mean Here?
          </h2>

          <p className="mt-5 leading-8 text-[#755d52]">
            On TootieWords, this page uses a precise
            letter-based definition: a result cannot
            contain <strong>A, E, I, O, or U</strong>.
            That makes the list predictable and easy
            to filter. It does not mean that every
            result is pronounced without a vowel
            sound; spelling and pronunciation are
            different questions.
          </p>

          <h2 className="mt-10 text-2xl font-black text-[#4a2e25]">
            Why Y Is Allowed
          </h2>

          <p className="mt-4 leading-8 text-[#755d52]">
            Y can behave differently depending on
            the word. In words such as{" "}
            <strong>myth</strong>,{" "}
            <strong>rhythm</strong>, and{" "}
            <strong>crypt</strong>, Y represents a
            vowel sound even though it is not one
            of the five vowel letters used by this
            filter. Because this page is based on
            letters rather than sounds, Y remains
            allowed.
          </p>

          <h2 className="mt-10 text-2xl font-black text-[#4a2e25]">
            How Many Words Have No Vowels?
          </h2>

          <p className="mt-4 leading-8 text-[#755d52]">
            Fewer than you might guess. Out of roughly 275,000 words in our list,
            only <strong>181</strong> have two or more letters and no A, E, I, O, or
            U. That is less than one word in a thousand. Most of them are short:
            100 have four letters or fewer, and only four reach seven letters.
          </p>

          <h2 className="mt-10 text-2xl font-black text-[#4a2e25]">
            Words With No Vowels, Not Even Y
          </h2>

          <p className="mt-4 leading-8 text-[#755d52]">
            If you also leave out Y, the list shrinks to just 32 entries. The
            ones you are most likely to see in a game or a book are below. They
            are mostly sounds people make, plus a few words borrowed from Welsh,
            where W can work as a vowel:
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">HM</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">MM</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">SH</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">BRR</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">CWM</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">HMM</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">NTH</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">PST</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">SHH</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">TSK</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">ZZZ</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">PSST</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">PFFT</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">CRWTH</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">CWTCH</span>
          </div>

          <p className="mt-4 leading-8 text-[#755d52]">
            To see every one, switch the finder above to All Words and type Y
            into Exclude Letters.
          </p>

          <h2 className="mt-10 text-2xl font-black text-[#4a2e25]">
            Long Words Without Vowels
          </h2>

          <p className="mt-4 leading-8 text-[#755d52]">
            Long vowel-free words are rare, and almost all of them lean on Y. The
            only everyday six-letter example is <strong>RHYTHM</strong>, and its
            plural <strong>RHYTHMS</strong> is the best-known seven-letter one.
            These are the longest words in the list:
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">RHYTHMS</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">TSKTSKS</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">NYMPHLY</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">RHYTHM</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">SYZYGY</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">SPRYLY</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">GLYPHS</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">NYMPHS</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">CRYPTS</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">TRYSTS</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">MYRRHS</span>
            <span className="rounded-full border border-[#efc89f] bg-[#fffaf4] px-4 py-2 font-bold text-[#6b4938]">SPHYNX</span>
          </div>

          <p className="mt-4 leading-8 text-[#755d52]">
            For five-letter words, try familiar ones like <strong>CRYPT</strong>, 
            <strong>GLYPH</strong>, <strong>NYMPH</strong>, <strong>PSYCH</strong>, 
            <strong>SYNTH</strong>, <strong>MYRRH</strong>, and 
            <strong>PYGMY</strong>. Set Word Length to 5 above to see all 54.
          </p>

          <h2 className="mt-10 text-2xl font-black text-[#4a2e25]">
            Are There Words Without Syllables?
          </h2>

          <p className="mt-4 leading-8 text-[#755d52]">
            Not quite. Every word has at least one syllable, but a few of the
            words on this page build that syllable around a consonant sound
            instead of a vowel sound. When you say <strong>SHH</strong> or 
            <strong>PSST</strong>, the syllable is a hiss, and in 
            <strong>HMM</strong> it is a hum. That is why these words can be
            spelled without any vowel letters at all.
          </p>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                  { "@type": "Question", name: "How many words have no vowels?", acceptedAnswer: { "@type": "Answer", text: "Our list of about 275,000 English words has 181 words of two or more letters with no A, E, I, O, or U. 149 of them use Y as a vowel, and only 32 have no Y either." } },
                  { "@type": "Question", name: "What words have no vowels and no Y?", acceptedAnswer: { "@type": "Answer", text: "Words with no A, E, I, O, U, or Y are mostly sounds and Welsh borrowings, such as HMM, SHH, PSST, BRR, PFFT, TSK, ZZZ, NTH, CWM, and CRWTH." } },
                  { "@type": "Question", name: "What is the longest word without vowels?", acceptedAnswer: { "@type": "Answer", text: "The longest words with no A, E, I, O, or U have seven letters, such as RHYTHMS and TSKTSKS. RHYTHM is the best-known six-letter example." } },
                  { "@type": "Question", name: "Are there words without syllables?", acceptedAnswer: { "@type": "Answer", text: "Every word has at least one syllable, but sound words like SHH, PSST, and HMM build their syllable around a hissing or humming consonant instead of a vowel sound." } }
                ]
              })
            }}
          />

          <h2 className="mt-10 text-2xl font-black text-[#4a2e25]">
            Narrow the List With Other Clues
          </h2>

          <p className="mt-4 leading-8 text-[#755d52]">
            Choose Word Length when you know how many letters you need. Starts
            With and Ends With pin down a known edge of the word, Contains
            requires another letter, and Exclude Letters removes anything you
            have ruled out, including Y.
          </p>

          <h2 className="mt-10 text-2xl font-black text-[#4a2e25]">
            Related Word Searches
          </h2>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/words-with-q"
              className="font-hand rounded-full border-2 border-[#efc9a8] bg-[#fff0df] px-5 py-3 font-bold text-[#9a5221] transition hover:border-[#ef9b4a] hover:bg-[#ffe4c4]"
            >
              Words With Q
            </Link>

            <Link
              href="/words-with-q-without-u"
              className="font-hand rounded-full border-2 border-[#efc9a8] bg-[#fff0df] px-5 py-3 font-bold text-[#9a5221] transition hover:border-[#ef9b4a] hover:bg-[#ffe4c4]"
            >
              Words With Q Without U
            </Link>

            <Link
              href="/words-from-letters"
              className="font-hand rounded-full border-2 border-[#efc9a8] bg-[#fff0df] px-5 py-3 font-bold text-[#9a5221] transition hover:border-[#ef9b4a] hover:bg-[#ffe4c4]"
            >
              Words From Letters
            </Link>

            <Link
              href="/word-unscrambler"
              className="font-hand rounded-full border-2 border-[#efc9a8] bg-[#fff0df] px-5 py-3 font-bold text-[#9a5221] transition hover:border-[#ef9b4a] hover:bg-[#ffe4c4]"
            >
              Word Unscrambler
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
