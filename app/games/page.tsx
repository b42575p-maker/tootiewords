import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { GAMES } from "@/components/GamePage";

const title = "Free Word Games – Daily Puzzles & Brain Games";
const description =
  "Play six free word games from TootieWords: Word Pounce, Word Search, Word Ladder, Unscramble Sprint, Letter Guess, and Missing Letter. No signup needed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://tootiewords.com/games",
  },
  openGraph: {
    type: "website",
    url: "https://tootiewords.com/games",
    siteName: "TootieWords",
    title,
    description,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "TootieWords games" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image.png"],
  },
};



export default function GamesPage() {
  return (
    <main className="min-h-screen bg-[#fffaf4] text-[#3d2923]">
      <Header />

      <section className="mx-auto max-w-6xl px-6 pb-10 pt-10 text-center sm:pt-12">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#efc9a8] bg-[#fff0df] px-4 py-2 text-sm font-black text-[#a75b24]">
          🐾 Free to play, no signup
        </div>
        <h1 className="whimsy-title text-4xl font-black text-[#4a2e25] sm:text-5xl">Tootie&apos;s Word Games</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#755d52]">
          Six free games for word lovers, from daily puzzles to quick
          unlimited rounds. Every game works on your phone or computer and saves
          your progress in your browser.
        </p>

        <div className="mt-10 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((game) => (
            <Link
              key={game.href}
              href={game.href}
              className="group flex flex-col rounded-[1.75rem] border-2 border-[#efd3ba] bg-white p-6 shadow-[0_12px_30px_rgba(91,59,43,0.08)] transition duration-200 hover:-translate-y-1 hover:border-[#ef9b4a]"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fff0df] text-3xl"
                  aria-hidden="true"
                >
                  {game.emoji}
                </span>
                <span className="rounded-full bg-[#ffe4c4] px-3 py-1 text-xs font-black uppercase tracking-wide text-[#9a5221]">
                  {game.tag}
                </span>
              </div>
              <h2 className="mt-4 text-2xl font-black text-[#4a2e25]">{game.name}</h2>
              <p className="mt-2 leading-7 text-[#755d52]">{game.blurb}</p>
              <div className="mt-auto pt-5">
                <span className="font-hand inline-flex rounded-full border-2 border-[#efc9a8] bg-[#fff0df] px-5 py-3 font-bold text-[#9a5221] transition group-hover:border-[#ef9b4a] group-hover:bg-[#ffe4c4]">
                  Play now &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href="/printable-word-search"
          className="group mt-8 flex flex-col items-center gap-4 rounded-[1.75rem] border-2 border-dashed border-[#efc9a8] bg-[#fffaf4] p-6 text-left transition duration-200 hover:border-[#ef9b4a] sm:flex-row"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#fff0df] text-3xl" aria-hidden="true">
            🖨️
          </span>
          <span className="flex-1">
            <span className="block text-xl font-black text-[#4a2e25]">Printable Word Searches</span>
            <span className="mt-1 block leading-7 text-[#755d52]">
              Prefer pencil and paper? Print a themed puzzle for class, a party, or a road trip, with an answer key.
            </span>
          </span>
          <span className="font-hand inline-flex shrink-0 rounded-full border-2 border-[#efc9a8] bg-[#fff0df] px-5 py-3 font-bold text-[#9a5221] transition group-hover:border-[#ef9b4a] group-hover:bg-[#ffe4c4]">
            Print one &rarr;
          </span>
        </Link>

        <p className="mt-8 text-[#9a8175]">More games are on the way. 🐱</p>
      </section>

      <article className="border-t border-[#ecd8c7] bg-white">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <h2 className="text-2xl font-black text-[#4a2e25] sm:text-3xl">Why Play Word Games?</h2>
          <p className="mt-4 leading-8 text-[#5f4a40]">
            A few minutes with a word puzzle is a fun way to wake up your brain.
            Word games build vocabulary and spelling, sharpen pattern spotting,
            and give you a small daily goal to look forward to. Daily puzzles are
            the same for everyone, so they are easy to share and compare with
            friends and family.
          </p>
          <h2 className="mt-10 text-2xl font-black text-[#4a2e25] sm:text-3xl">Which Game Should You Play?</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 text-[#5f4a40] marker:text-[#ef9b4a]">
            <li>
              <strong>Got one minute?</strong> Try 
              <Link href="/unscramble-sprint" className="font-bold text-[#d8741e] hover:underline">Unscramble Sprint</Link>. You have 60 seconds to
              unscramble as many words as you can, starting with short words and working up to six letters.
            </li>
            <li>
              <strong>Coffee break?</strong> 
              <Link href="/word-pounce" className="font-bold text-[#d8741e] hover:underline">Word Pounce</Link> gives you 7 letters and asks how many words
              you can make. Every puzzle hides at least one word that uses all seven, called the pounce word.
            </li>
            <li>
              <strong>Like logic puzzles?</strong> 
              <Link href="/word-ladder" className="font-bold text-[#d8741e] hover:underline">Word Ladder</Link> asks you to turn one word into another by
              changing a single letter at a time. Try to match par, the fewest steps it can be done in.
            </li>
            <li>
              <strong>Playing with kids?</strong> Start with 
              <Link href="/word-search" className="font-bold text-[#d8741e] hover:underline">Word Search</Link> on Easy, where words only run across and down,
              or the warm-up round of <Link href="/missing-letter" className="font-bold text-[#d8741e] hover:underline">Missing Letter</Link>, which uses
              everyday four-letter words.
            </li>
            <li>
              <strong>Miss Hangman?</strong> 
              <Link href="/letter-guess" className="font-bold text-[#d8741e] hover:underline">Letter Guess</Link> works the same way, but there&apos;s no
              gallows. Six wrong letters and Tootie knocks her ball of yarn off the table.
            </li>
          </ul>

          <h2 className="mt-10 text-2xl font-black text-[#4a2e25] sm:text-3xl">Daily Puzzles and Unlimited Games</h2>
          <p className="mt-4 leading-8 text-[#5f4a40]">
            Word Pounce, Word Ladder, and the daily Word Search change at midnight, and everyone gets the same
            puzzle on the same day. That makes them easy to talk about with friends: when you finish, tap Share
            to send a spoiler-free emoji summary of how you did, a lot like Wordle results.
          </p>
          <p className="mt-4 leading-8 text-[#5f4a40]">
            The other games never run out. Unscramble Sprint, Letter Guess, and Missing Letter deal a fresh
            round every time you play, and Word Search and Word Ladder both offer extra puzzles
            beyond the daily one. Your progress and best scores are saved in your browser, so you can close
            the page and pick up where you left off. There is nothing to download and no account to create.
          </p>

          <h2 className="mt-10 text-2xl font-black text-[#4a2e25] sm:text-3xl">Meet Tootie</h2>
          <p className="mt-4 leading-8 text-[#5f4a40]">
            The site is named after Tootie, a tortoiseshell cat, and she shows up throughout the games. In Word
            Pounce she cheers on good finds, swats at the letters when you shuffle, dozes off if you wander
            away, and earns a new accessory every time you reach a higher rank, from a ball of yarn all the way
            up to a crown. In Letter Guess, every wrong letter nudges her yarn closer to the edge of the table.
          </p>

          <h2 className="mt-10 text-2xl font-black text-[#4a2e25] sm:text-3xl">Need Help With Another Game?</h2>
          <p className="mt-4 leading-8 text-[#5f4a40]">
            Playing Scrabble, Words With Friends, Wordle, or a crossword? Tootie&apos;s
            tools can help. Use the{" "}
            <Link href="/word-unscrambler" className="font-bold text-[#d8741e] hover:underline">Word Unscrambler</Link>{" "}
            to sort out a jumble of letters, the{" "}
            <Link href="/5-letter-words" className="font-bold text-[#d8741e] hover:underline">5-letter word finder</Link>{" "}
            for Wordle-style clues, or browse the{" "}
            <Link href="/guides" className="font-bold text-[#d8741e] hover:underline">word game guides</Link>{" "}
            for tips and strategy.
          </p>
        </div>
      </article>

      <Footer />
    </main>
  );
}
