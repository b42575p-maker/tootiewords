import Link from "next/link";

import GuideLayout, { H2, H3, P, List, Words, Table, TryTool } from "@/components/GuideLayout";
import { guideMetadata } from "@/lib/guides";

const slug = "words-without-repeating-letters";

export const metadata = guideMetadata(slug);

const faq = [
  {
    q: "What is the longest word without repeating letters?",
    a: "In our word list of about 275,000 words, the longest are DERMATOGLYPHICS (the study of fingerprints and skin patterns) and UNCOPYRIGHTABLE. Each has 15 letters and uses no letter twice. SUBDERMATOGLYPHIC, at 17 letters, is sometimes quoted too, but it is not in most dictionaries.",
  },
  {
    q: "What is a word with no repeating letters called?",
    a: "A word that uses each letter only once is called an isogram. Examples include PLAYGROUND, BACKGROUND, and AMBIDEXTROUS.",
  },
  {
    q: "What are some 10-letter words with no repeating letters?",
    a: "Common ones include BACKGROUND, PREVIOUSLY, IMPORTANCE, JOURNALIST, REGULATION, PRODUCTIVE, BOUNDARIES, COMPLEXITY, and PURCHASING.",
  },
  {
    q: "Should a Wordle starting word have repeated letters?",
    a: "Usually not. A first guess with five different letters, like SLATE, CRANE, or RAISE, tests five letters at once. But remember that about one in three common five-letter words does repeat a letter, so don't rule out doubles later in the game.",
  },
];

export default function WordsWithoutRepeatingLettersGuide() {
  return (
    <GuideLayout
      slug={slug}
      title="Longest Words Without Repeating Letters"
      intro="Some words never use the same letter twice. They're called isograms, and the longest ones in English are surprisingly long. We searched about 275,000 words to find them, see how rare they get as words grow, and explain why they matter in games like Wordle."
      updated="2026-12-17"
    >
      <H2>What Is an Isogram?</H2>
      <P>
        An isogram is a word in which every letter appears only once. CAT, PLANET, and
        PLAYGROUND are isograms. LETTER, BANANA, and COFFEE are not, because they repeat
        a letter. Isograms are easy to spot once you know to look: run your eye along the
        word and check that no letter shows up a second time.
      </P>

      <H2>The Longest Words With No Repeated Letters</H2>
      <P>
        Two words tie for the record in our list, each with 15 different letters:
      </P>
      <List>
        <li>
          <strong>DERMATOGLYPHICS</strong>, the study of the ridges and patterns on the
          skin of your fingers, palms, and feet.
        </li>
        <li>
          <strong>UNCOPYRIGHTABLE</strong>, describing something that can&apos;t be
          protected by copyright.
        </li>
      </List>
      <P>
        You may also see <strong>SUBDERMATOGLYPHIC</strong> (17 letters) mentioned as the
        record holder. It does appear in a few specialist sources, but most dictionaries,
        including the word list behind TootieWords, don&apos;t include it.
      </P>

      <H3>14-letter isograms</H3>
      <P>Only six words in our list reach 14 letters without a repeat:</P>
      <Words
        words={["ambidextrously", "dermatoglyphic", "hydromagnetics", "hydropneumatic", "troublemakings", "undiscoverably"]}
      />

      <H3>Long isograms you might actually use</H3>
      <P>
        These are easier to work into a conversation. All of them use every letter only
        once:
      </P>
      <Words
        words={["copyrightable", "unpredictably", "troublemaking", "unproblematic", "ambidextrous", "considerably", "demographics", "housewarming", "malnourished", "unforgivable", "lexicography", "questionably", "thunderclaps", "bankruptcies"]}
      />

      <H2>How Rare Are They?</H2>
      <P>
        Short words are usually isograms. Long ones almost never are. With only 26 letters
        to choose from, and a handful of vowels doing most of the work, every extra letter
        raises the chance of a repeat. Here is how the share changes by word length in our
        list:
      </P>
      <Table
        caption="Share of words with no repeated letters, by length"
        headers={["Length", "Isograms", "Share of all words that long"]}
        rows={[
          ["4 letters", "4,310", "78%"],
          ["5 letters", "8,119", "64%"],
          ["6 letters", "10,477", "47%"],
          ["7 letters", "10,914", "33%"],
          ["8 letters", "8,268", "20%"],
          ["9 letters", "4,710", "11%"],
          ["10 letters", "2,005", "6%"],
          ["11 letters", "640", "2%"],
          ["12 letters", "146", "under 1%"],
          ["13 letters", "23", "under 1%"],
          ["14 letters", "6", "under 1%"],
          ["15 letters", "2", "under 1%"],
        ]}
      />
      <P>
        Past 15 letters, there are none at all. Every one of the 1,944 sixteen-letter
        words in our list repeats at least one letter.
      </P>

      <H3>Everyday 10- and 11-letter isograms</H3>
      <P>
        Among words people use every day, isograms thin out quickly after ten letters. Here
        are some of the most common:
      </P>
      <Words
        words={["background", "previously", "importance", "journalist", "regulation", "productive", "boundaries", "complexity", "purchasing", "personality", "documentary", "countryside", "atmospheric", "problematic", "dangerously"]}
      />

      <H2>Why Isograms Matter in Word Games</H2>
      <P>
        In Wordle and similar games, your first guess is a chance to test as many letters
        as possible. A word with a repeated letter wastes a slot, so almost every popular
        opener is an isogram: <strong>SLATE</strong>, <strong>CRANE</strong>,{" "}
        <strong>RAISE</strong>, <strong>STARE</strong>, <strong>TRACE</strong>, and{" "}
        <strong>ADIEU</strong> each test five different letters. Our{" "}
        <Link href="/guides/best-wordle-starting-words" className="font-bold text-[#d8741e] hover:underline">
          guide to the best Wordle starting words
        </Link>{" "}
        compares them.
      </P>
      <P>
        The catch: about one in three common five-letter words does repeat a letter, as in
        APPLE, SPEED, and FLOOR. Once your first guesses have narrowed things down, keep
        doubles in mind instead of assuming every letter is different.
      </P>
      <H2>Common Questions</H2>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }),
        }}
      />
      {faq.map(({ q, a }) => (
        <div key={q}>
          <H3>{q}</H3>
          <P>{a}</P>
        </div>
      ))}

      <TryTool
        href="/words-from-letters"
        label="Open Words From Letters"
        text="Want to find isograms of your own? Enter a set of letters in Words From Letters and it will show every word you can make from them."
      />
    </GuideLayout>
  );
}
