"use client";

import { useMemo, useState } from "react";

import { DIFFICULTIES, DIFFICULTY_ORDER, generatePuzzle, type Difficulty } from "@/lib/word-search";
import type { WordSearchTheme } from "@/lib/word-search-themes";

const pill =
  "font-hand rounded-full border-2 px-4 py-2 text-sm font-bold transition sm:text-base";
const pillIdle = "border-[#efc9a8] bg-[#fff0df] text-[#9a5221] hover:border-[#ef9b4a] hover:bg-[#ffe4c4]";
const pillActive = "border-[#d8741e] bg-[#f4b56b] text-[#4a2618]";

// A puzzle sheet that prints cleanly: when printing, only `.print-sheet`
// elements are shown (see the print styles in globals.css).
export default function PrintableWordSearch({
  theme,
  title,
  slug,
}: {
  theme: WordSearchTheme;
  title: string;
  slug: string;
}) {
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [version, setVersion] = useState(1);
  const [answerKey, setAnswerKey] = useState(true);
  const [showAnswers, setShowAnswers] = useState(false);

  // Version 1 is the same for everyone (and what search engines see);
  // "New puzzle" makes fresh versions for teachers who need several.
  const puzzle = useMemo(
    () => generatePuzzle(theme, difficulty, `printable-${slug}-v${version}`),
    [theme, difficulty, slug, version]
  );

  const answerCells = useMemo(() => {
    const cells = new Set<string>();
    for (const placement of puzzle.placements) {
      for (const [row, col] of placement.cells) cells.add(`${row}-${col}`);
    }
    return cells;
  }, [puzzle]);

  const settings = DIFFICULTIES[difficulty];
  const cellClass =
    puzzle.size >= 14
      ? "h-[1.45rem] w-[1.45rem] text-[0.8rem] sm:h-8 sm:w-8 sm:text-base"
      : puzzle.size >= 12
        ? "h-[1.65rem] w-[1.65rem] text-[0.9rem] sm:h-9 sm:w-9 sm:text-lg"
        : "h-8 w-8 text-base sm:h-10 sm:w-10 sm:text-xl";

  // Printed grids fill the width of a letter-size page.
  const printCell = `${(6.4 / puzzle.size).toFixed(2)}in`;

  function grid(highlight: boolean) {
    return (
      <table
        className="print-grid mx-auto border-collapse"
        style={{ ["--print-cell" as string]: printCell }}
        aria-label={highlight ? "Answer key" : "Word search grid"}
      >
        <tbody>
          {puzzle.grid.map((row, r) => (
            <tr key={r}>
              {row.map((letter, c) => {
                const isAnswer = highlight && answerCells.has(`${r}-${c}`);
                return (
                  <td
                    key={c}
                    className={`print-cell border border-[#e6d2c2] text-center font-black text-[#3d2923] ${cellClass} ${
                      isAnswer ? "print-answer bg-[#ffd9a8]" : ""
                    }`}
                  >
                    {letter}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  return (
    <div className="print-plain rounded-[2rem] border-2 border-[#efd3ba] bg-white p-5 shadow-[0_18px_40px_rgba(86,51,36,0.08)] sm:p-8">
      {/* Controls (hidden when printing) */}
      <div className="no-print">
        <div className="flex flex-wrap justify-center gap-2">
          {DIFFICULTY_ORDER.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setDifficulty(level)}
              className={`${pill} ${level === difficulty ? pillActive : pillIdle}`}
              aria-pressed={level === difficulty}
            >
              {DIFFICULTIES[level].label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-center text-sm text-[#755d52]">{settings.blurb}</p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="font-hand rounded-full border-2 border-[#d8741e] bg-gradient-to-r from-[#f4b56b] to-[#ef9b4a] px-6 py-3 font-bold text-[#4a2618] shadow-md transition hover:-translate-y-0.5"
          >
            🖨️ Print this puzzle
          </button>
          <button type="button" onClick={() => setVersion((v) => v + 1)} className={`${pill} ${pillIdle}`}>
            🔀 New puzzle
          </button>
          <button type="button" onClick={() => setShowAnswers((v) => !v)} className={`${pill} ${pillIdle}`}>
            {showAnswers ? "🙈 Hide answers" : "👀 Show answers"}
          </button>
          <label className="flex items-center gap-2 text-sm font-bold text-[#5f4a40]">
            <input
              type="checkbox"
              checked={answerKey}
              onChange={(event) => setAnswerKey(event.target.checked)}
              className="h-4 w-4 accent-[#d8741e]"
            />
            Print answer key
          </label>
        </div>
      </div>

      {/* The puzzle sheet */}
      <div className="print-sheet mt-6">
        <h2 className="text-center text-2xl font-black text-[#4a2e25]">{title}</h2>
        <p className="mt-1 text-center text-sm text-[#755d52]">
          {settings.label} · Find all {puzzle.placements.length} words
          {version > 1 ? ` · Version ${version}` : ""}
        </p>

        <div className="mt-4 overflow-x-auto">
          {grid(false)}
        </div>

        <ul className="print-words mx-auto mt-5 grid max-w-xl grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
          {puzzle.placements.map((placement) => (
            <li key={placement.word} className="flex items-center gap-2 font-bold text-[#4a2e25]">
              <span className="inline-block h-4 w-4 shrink-0 rounded border-2 border-[#9a8175]" aria-hidden="true" />
              {placement.word}
            </li>
          ))}
        </ul>

        <p className="print-footer mt-5 text-center text-xs text-[#9a8175]">
          Free printable from TootieWords · More puzzles at tootiewords.com/printable-word-search
        </p>
      </div>

      {/* Answer key: hidden on screen until "Show answers"; printed on its
          own page when "Print answer key" is ticked. */}
      <div
        className={`print-sheet print-answer-page mt-8 border-t-2 border-dashed border-[#efd3ba] pt-6 ${
          showAnswers ? "" : "screen-hidden"
        } ${answerKey ? "" : "no-print"}`}
      >
        <h2 className="text-center text-xl font-black text-[#4a2e25]">Answer Key: {title}</h2>
        <div className="mt-4 overflow-x-auto">{grid(true)}</div>
      </div>
    </div>
  );
}
