import type { MetadataRoute } from "next";

import { PRINTABLE_WORD_SEARCHES } from "@/lib/printable-word-search";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tootiewords.com";

  const routes = [
    {
      path: "",
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      path: "/games",
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      path: "/word-pounce",
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      path: "/word-search",
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      path: "/word-ladder",
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
    {
      path: "/unscramble-sprint",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      path: "/letter-guess",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      path: "/missing-letter",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      path: "/word-unscrambler",
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      path: "/anagram-solver",
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      path: "/words-from-letters",
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      path: "/4-letter-words",
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      path: "/5-letter-words",
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      path: "/5-letter-words-starting-with-a",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-starting-with-s",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-ending-in-e",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-ending-in-y",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-with-a",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-starting-with-b",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-starting-with-c",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-starting-with-f",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-starting-with-p",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-starting-with-t",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-ending-in-er",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-ending-in-h",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-ending-in-t",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-with-a-in-second-position",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-with-o-in-second-position",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/5-letter-words-with-r-in-third-position",
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      path: "/6-letter-words",
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      path: "/7-letter-words",
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      path: "/8-letter-words",
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      path: "/words-with-q",
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      path: "/words-with-q-without-u",
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      path: "/words-with-no-vowels",
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      path: "/guides",
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      path: "/guides/best-wordle-starting-words",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      path: "/guides/how-to-unscramble-letters",
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/guides/q-without-u-words",
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/guides/words-without-vowels",
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/guides/two-letter-words",
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/guides/words-without-repeating-letters",
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      path: "/about",
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      path: "/contact",
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      path: "/privacy",
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      path: "/terms",
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];

  const printableRoutes = [
    {
      path: "/printable-word-search",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    ...PRINTABLE_WORD_SEARCHES.map((item) => ({
      path: `/printable-word-search/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [...routes, ...printableRoutes].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
