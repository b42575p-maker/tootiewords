// Content for the printable word search pages (/printable-word-search/...).
// Each page has its own intro and ideas so the pages are genuinely different.
// Themes added only for printables live here, NOT in word-search-themes.ts,
// because adding to that list would reshuffle the daily Word Search themes.

import { WORD_SEARCH_THEMES, type WordSearchTheme } from "@/lib/word-search-themes";

export type PrintableGroup = "Holidays & Seasons" | "Animals & Nature" | "School & Everyday";

export type PrintableWordSearch = {
  slug: string;
  title: string;
  group: PrintableGroup;
  description: string;
  intro: string[];
  ideas: string[];
  background: { heading: string; paragraphs: string[] };
  theme: WordSearchTheme;
};

const PRINTABLE_ONLY_THEMES: WordSearchTheme[] = [
  {
    slug: "new-year",
    name: "New Year's",
    emoji: "🎉",
    words: [
      "PARTY", "CONFETTI", "MIDNIGHT", "FIREWORKS", "COUNTDOWN", "RESOLUTION", "CALENDAR",
      "CHEERS", "CLOCK", "BALLOON", "TOAST", "JANUARY", "FRESH", "START", "GOALS", "HATS",
      "NOISEMAKER", "SPARKLER", "CELEBRATE", "DANCE",
    ],
  },
  {
    slug: "valentines",
    name: "Valentine's Day",
    emoji: "💝",
    words: [
      "HEART", "CUPID", "ROSES", "CANDY", "CARDS", "HUGS", "FRIEND", "VALENTINE", "CHOCOLATE",
      "ARROW", "PINK", "RED", "SWEET", "LACE", "GIFT", "FEBRUARY", "SMILE", "KIND", "POEM", "BOUQUET",
    ],
  },
  {
    slug: "mlk-day",
    name: "Martin Luther King Jr. Day",
    emoji: "🕊️",
    words: [
      "KING", "DREAM", "PEACE", "HOPE", "MARCH", "SPEECH", "LEADER", "JUSTICE", "FREEDOM", "EQUALITY",
      "UNITY", "COURAGE", "KINDNESS", "SERVICE", "VOTE", "FAIRNESS", "NONVIOLENCE", "FRIENDSHIP", "ATLANTA", "NOBEL",
    ],
  },
  {
    slug: "groundhog-day",
    name: "Groundhog Day",
    emoji: "🦫",
    words: [
      "GROUNDHOG", "SHADOW", "BURROW", "WINTER", "SPRING", "FEBRUARY", "PREDICT", "WEEKS", "SUNNY", "CLOUDY",
      "PHIL", "WEATHER", "HIBERNATE", "WOODCHUCK", "MARMOT", "TUNNEL", "FORECAST", "SNOW", "DIG", "WAKE",
    ],
  },
  {
    slug: "lunar-new-year",
    name: "Lunar New Year",
    emoji: "🏮",
    words: [
      "LANTERN", "DRAGON", "FIREWORKS", "DUMPLINGS", "FAMILY", "RED", "LUCK", "ENVELOPE", "PARADE", "DANCE",
      "ZODIAC", "MOON", "SPRING", "GOAT", "FEAST", "NOODLES", "ORANGES", "FORTUNE", "DRUMS", "LION",
    ],
  },
  {
    slug: "hundredth-day",
    name: "100th Day of School",
    emoji: "💯",
    words: [
      "HUNDRED", "COUNT", "ZERO", "NUMBERS", "TENS", "ONES", "DAYS", "SCHOOL", "CELEBRATE", "CLASS",
      "TEACHER", "SMARTER", "GROWING", "LEARN", "READ", "MATH", "CROWN", "PARTY", "CENTURY", "PENNIES",
    ],
  },
];

function theme(slug: string): WordSearchTheme {
  const found = [...WORD_SEARCH_THEMES, ...PRINTABLE_ONLY_THEMES].find((item) => item.slug === slug);
  if (!found) throw new Error(`Unknown word search theme: ${slug}`);
  return found;
}

const PRINTABLES: Omit<PrintableWordSearch, "background">[] = [
  {
    slug: "christmas",
    title: "Christmas Word Search",
    group: "Holidays & Seasons",
    description:
      "Free printable Christmas word search with Santa, reindeer, stockings, and more. Easy, Medium, and Hard versions with an answer key.",
    intro: [
      "Santa, reindeer, tinsel, and cookies: this Christmas word search is packed with the words of the season. It's an easy, screen-free activity for the days when everyone is home and waiting for the big day.",
      "Print the Easy version for young readers who are just learning to spot words, or the Hard version for older kids and grown-ups who like a challenge. Every word runs in a straight line, and the answer key prints on its own page.",
    ],
    ideas: [
      "Slip a copy into each stocking or Christmas card for a little bonus gift.",
      "Keep a stack on the kids' table during holiday dinner so the wait for dessert goes faster.",
      "Use it as a calm-down activity on the last school day before winter break.",
    ],
    theme: theme("holidays"),
  },
  {
    slug: "winter",
    title: "Winter Word Search",
    group: "Holidays & Seasons",
    description:
      "Free printable winter word search with snowmen, mittens, sleds, and hot cocoa. Easy, Medium, and Hard levels plus an answer key.",
    intro: [
      "Snowmen, mittens, sleds, and a mug of cocoa: this winter word search celebrates everything cozy about the cold months, without mentioning any one holiday. That makes it a good fit for classrooms and groups from every background.",
      "It works all the way from December to the end of February, so it's a handy one to keep in a folder for snow days and indoor recess.",
    ],
    ideas: [
      "Save a few copies for snow days and indoor recess.",
      "Pair it with a winter story at reading time, and see who can find the words from the book.",
      "Bring it to a nursing home or senior center visit. The large Easy grid is easy on the eyes.",
    ],
    theme: theme("winter"),
  },
  {
    slug: "new-year",
    title: "New Year's Word Search",
    group: "Holidays & Seasons",
    description:
      "Free printable New Year's word search with confetti, countdown, fireworks, and resolutions. Three difficulty levels and an answer key.",
    intro: [
      "Countdown, confetti, fireworks, and resolutions: this New Year's word search is a fun way to ring in January, whether you're at a family party or back in the classroom after winter break.",
      "Longer words like RESOLUTION and NOISEMAKER only appear in the Medium and Hard puzzles, so older kids and adults still get a challenge.",
    ],
    ideas: [
      "Keep kids busy while the grown-ups wait for midnight.",
      "Use it on the first school day of January, then have students write one resolution of their own.",
      "Race a friend: print two copies and see who finds every word first.",
    ],
    theme: theme("new-year"),
  },
  {
    slug: "valentines-day",
    title: "Valentine's Day Word Search",
    group: "Holidays & Seasons",
    description:
      "Free printable Valentine's Day word search with hearts, Cupid, cards, and candy. Kid-friendly, with Easy to Hard versions and an answer key.",
    intro: [
      "Hearts, Cupid, roses, and candy: this Valentine's Day word search is sweet without being mushy, which makes it just right for classroom parties.",
      "Words like FRIEND, KIND, and SMILE keep the focus on friendship, so every student can enjoy it. Print the answer key on the second page for quick checking.",
    ],
    ideas: [
      "Add it to classroom Valentine's party stations alongside cards and crafts.",
      "Tuck a copy into a lunchbox with a valentine note.",
      "Use the word list as a jumping-off point for writing a short friendship poem.",
    ],
    theme: theme("valentines"),
  },
  {
    slug: "martin-luther-king-jr-day",
    title: "Martin Luther King Jr. Day Word Search",
    group: "Holidays & Seasons",
    description:
      "Free printable Martin Luther King Jr. Day word search with DREAM, PEACE, JUSTICE, and FREEDOM. Easy, Medium, and Hard levels with an answer key.",
    intro: [
      "Dream, peace, justice, and freedom: this Martin Luther King Jr. Day word search pairs well with a classroom lesson about Dr. King's life and the civil rights movement.",
      "The word list sticks to the ideas he spoke about, like UNITY, COURAGE, and NONVIOLENCE, so it works as a calm starting point for a bigger conversation. NONVIOLENCE is the longest word, so it only shows up in the Medium and Hard puzzles.",
    ],
    ideas: [
      "Read part of the \"I Have a Dream\" speech aloud, then ask students to find the words they heard.",
      "After the puzzle, have each student write one sentence about their own dream for the world.",
      "Use it on the day before the holiday as a quiet activity that opens a class discussion.",
    ],
    theme: theme("mlk-day"),
  },
  {
    slug: "groundhog-day",
    title: "Groundhog Day Word Search",
    group: "Holidays & Seasons",
    description:
      "Free printable Groundhog Day word search with SHADOW, BURROW, SPRING, and WOODCHUCK. Three difficulty levels and an answer key.",
    intro: [
      "Will he see his shadow? This Groundhog Day word search is a fun way to celebrate February 2, the day a groundhog is said to predict whether spring comes early.",
      "It mixes groundhog words like BURROW and HIBERNATE with weather words like FORECAST and CLOUDY, so it fits right in with a science lesson too.",
    ],
    ideas: [
      "Before the big day, have kids vote on whether the groundhog will see his shadow, then check the news on February 2.",
      "Pair it with a lesson on shadows: go outside and trace each other's shadows at different times of day.",
      "Keep a few copies for a cozy indoor recess in the middle of winter.",
    ],
    theme: theme("groundhog-day"),
  },
  {
    slug: "lunar-new-year",
    title: "Lunar New Year Word Search",
    group: "Holidays & Seasons",
    description:
      "Free printable Lunar New Year word search with lanterns, dragons, dumplings, and red envelopes. Easy, Medium, and Hard with an answer key.",
    intro: [
      "Lanterns, dragons, dumplings, and red envelopes: this Lunar New Year word search celebrates one of the biggest holidays in the world, marked by families across China, Korea, Vietnam, and beyond.",
      "Words like ZODIAC, FORTUNE, and GOAT connect to the animal of the year, and longer words like FIREWORKS and DUMPLINGS give older kids a good challenge on the Hard level.",
    ],
    ideas: [
      "Make paper lanterns as a class after finishing the puzzle.",
      "Have students look up their own zodiac animal by birth year.",
      "Share dumplings or oranges as a treat while everyone works on the puzzle.",
    ],
    theme: theme("lunar-new-year"),
  },
  {
    slug: "zoo-animals",
    title: "Zoo Animals Word Search",
    group: "Animals & Nature",
    description:
      "Free printable zoo animals word search with lions, giraffes, pandas, and sloths. Easy, Medium, and Hard grids with an answer key.",
    intro: [
      "Lions, giraffes, pandas, and sloths: this zoo animals word search is a favorite with young animal fans, and the mix of short and long names makes it good spelling practice too.",
      "It's a great warm-up before a zoo field trip, or a way to keep the fun going on the drive home.",
    ],
    ideas: [
      "Before a zoo trip, have kids circle the animals they hope to see.",
      "After finding each word, ask students to sort the animals by continent or by what they eat.",
      "Make it a car game: print a few and hand them out for the ride.",
    ],
    theme: theme("zoo"),
  },
  {
    slug: "ocean",
    title: "Ocean Word Search",
    group: "Animals & Nature",
    description:
      "Free printable ocean word search with whales, sharks, coral, and starfish. Under-the-sea fun in Easy, Medium, and Hard, plus an answer key.",
    intro: [
      "Dive in to find whales, sharks, coral, and starfish in this under-the-sea word search. It mixes sea creatures with ocean words like TIDE, REEF, and ANCHOR.",
      "Long words like JELLYFISH and STARFISH make the Hard puzzle a real hunt, while the Easy grid keeps things simple for beginning readers.",
    ],
    ideas: [
      "Use it alongside an ocean or marine life science unit.",
      "Bring a few copies on a beach trip for downtime under the umbrella.",
      "Challenge kids to draw three of the creatures after they find them.",
    ],
    theme: theme("ocean"),
  },
  {
    slug: "farm-animals",
    title: "Farm Word Search",
    group: "Animals & Nature",
    description:
      "Free printable farm word search with cows, pigs, tractors, and barns. A kid-friendly puzzle in three difficulty levels with an answer key.",
    intro: [
      "Cows, pigs, hens, and tractors: this farm word search mixes barnyard animals with the things you'd find around a working farm, from the silo to the pasture.",
      "The short animal names make the Easy version a great first word search for preschool and kindergarten readers.",
    ],
    ideas: [
      "Pair it with a farm storybook, and have kids make the animal sounds as they find each one.",
      "Use it before a visit to a petting zoo, farm stand, or county fair.",
      "Sort the found words into two lists: animals, and everything else on the farm.",
    ],
    theme: theme("farm"),
  },
  {
    slug: "pets",
    title: "Pets Word Search",
    group: "Animals & Nature",
    description:
      "Free printable pets word search with puppies, kittens, hamsters, and goldfish. Easy, Medium, and Hard puzzles with an answer key.",
    intro: [
      "Puppies, kittens, hamsters, and goldfish: this pets word search is made for kids who love animals (and Tootie the cat approves). It also includes pet-care words like LEASH, FETCH, and VET.",
      "It's a nice way to start a conversation about how to care for a pet, or which pet your family would choose.",
    ],
    ideas: [
      "Have kids put a star next to the pet they'd most like to have.",
      "Use it with a lesson about responsible pet care.",
      "Bring it along to the vet's waiting room.",
    ],
    theme: theme("pets"),
  },
  {
    slug: "space",
    title: "Space Word Search",
    group: "Animals & Nature",
    description:
      "Free printable space word search with planets, comets, rockets, and astronauts. Easy, Medium, and Hard versions plus an answer key.",
    intro: [
      "Planets, comets, rockets, and astronauts: this outer space word search covers the solar system and beyond, with words like GALAXY, NEBULA, and ECLIPSE.",
      "ASTRONAUT is the longest word, and it only fits in the Medium and Hard grids, so save it for your space experts.",
    ],
    ideas: [
      "Use it with a solar system lesson, and have students put the planets they find in order from the sun.",
      "Hand it out on a night when you're planning to go stargazing.",
      "Pair it with a library book about astronauts or the Moon landing.",
    ],
    theme: theme("space"),
  },
  {
    slug: "weather",
    title: "Weather Word Search",
    group: "Animals & Nature",
    description:
      "Free printable weather word search with rain, snow, thunder, and rainbows. Three difficulty levels with an answer key.",
    intro: [
      "Rain, snow, thunder, and rainbows: this weather word search fits any season and pairs perfectly with a science lesson or a daily weather chart.",
      "Words like DRIZZLE, FORECAST, and LIGHTNING give older students something to hunt for in the Hard version.",
    ],
    ideas: [
      "Use it during a weather unit, and have kids circle the weather they saw this week.",
      "Save it for a rainy indoor recess.",
      "After the puzzle, ask kids to write tomorrow's forecast using three of the words.",
    ],
    theme: theme("weather"),
  },
  {
    slug: "back-to-school",
    title: "School Word Search",
    group: "School & Everyday",
    description:
      "Free printable school word search with pencils, crayons, recess, and the library. Great for the first week of school. Answer key included.",
    intro: [
      "Pencils, crayons, recess, and the library: this school word search is a gentle first-week activity that gets students settled and reading.",
      "It works for early finishers all year long, and the three levels let one sheet stretch from first grade to middle school.",
    ],
    ideas: [
      "Hand it out on the first day while you take attendance.",
      "Keep copies in an early-finisher folder.",
      "Leave it in sub plans as an easy, quiet activity.",
    ],
    theme: theme("school"),
  },
  {
    slug: "100th-day-of-school",
    title: "100th Day of School Word Search",
    group: "School & Everyday",
    description:
      "Free printable 100th Day of School word search with HUNDRED, COUNT, CENTURY, and PENNIES. A fun classroom activity with an answer key.",
    intro: [
      "One hundred days smarter! This 100th Day of School word search is made for the classroom party, with words about counting, numbers, and how much everyone has grown since the first day.",
      "Short words like ZERO, TENS, and ONES make the Easy version a good fit for kindergarten and first grade, while CELEBRATE and CENTURY keep older students busy.",
    ],
    ideas: [
      "Add it to a 100th Day station alongside counting 100 snacks or stacking 100 cups.",
      "Challenge students to find 100 things in the room after they finish the puzzle.",
      "Send it home as a fun take-home page for families to try together.",
    ],
    theme: theme("hundredth-day"),
  },
  {
    slug: "birthday",
    title: "Birthday Word Search",
    group: "School & Everyday",
    description:
      "Free printable birthday party word search with cake, candles, balloons, and presents. A fun party activity with an answer key.",
    intro: [
      "Cake, candles, balloons, and presents: this birthday word search is an easy party activity that keeps guests busy while the pizza is on its way.",
      "Print the Easy version for younger guests and the Hard version for older siblings, so everyone can play at the same time.",
    ],
    ideas: [
      "Set copies out on the party table as an icebreaker.",
      "Turn it into a race, with a small prize for the first person to find every word.",
      "Celebrate a classmate's birthday with a quick puzzle break.",
    ],
    theme: theme("birthday"),
  },
];

// A short, theme-specific background section for each page, so every page
// teaches something of its own instead of repeating the same printing tips.
const BACKGROUND: Record<string, PrintableWordSearch["background"]> = {
  christmas: {
    heading: "The Stories Behind the Christmas Words",
    paragraphs: [
      "Many of the words in this puzzle are older than they look. TINSEL was first made in Germany in the 1600s from thin strips of real silver, which is why it sparkled so brightly by candlelight. A CAROL was originally a circle dance with singing, long before it meant a song alone.",
      "Hanging a STOCKING comes from a story about Saint Nicholas, who was said to drop coins down a chimney that landed in socks drying by the fire. And Santa's REINDEER got their famous names in the 1823 poem \"A Visit from St. Nicholas,\" better known as \"'Twas the Night Before Christmas.\"",
    ],
  },
  winter: {
    heading: "Cold-Weather Facts to Share",
    paragraphs: [
      "Every snowflake grows with six sides or six points, because of the way water molecules lock together when they freeze. MITTENS really are warmer than gloves, since your fingers share their heat instead of each one warming up alone.",
      "IGLOO comes from the Inuit word for a house of any kind, not just one made of snow. And if you picture a PENGUIN sliding past a polar bear, think again: almost all penguins live south of the equator, while polar bears live in the far north.",
    ],
  },
  "new-year": {
    heading: "Why We Celebrate the Way We Do",
    paragraphs: [
      "JANUARY is named after Janus, the Roman god of doorways and new beginnings, who was shown with two faces: one looking back at the old year and one looking ahead. That idea is still behind every New Year's RESOLUTION.",
      "People have made New Year's promises for thousands of years. The ancient Babylonians promised their gods they would return borrowed tools and pay off debts. The word CONFETTI comes from Italian, where it first meant small sugared sweets that were tossed at parades and parties.",
    ],
  },
  "valentines-day": {
    heading: "A Little Valentine's Day History",
    paragraphs: [
      "CUPID comes from Roman stories, where he was the son of Venus and carried a bow with magic arrows. In Greek myths the same character was called Eros.",
      "Handmade valentines have been around for centuries, but in the 1840s a young woman in Massachusetts named Esther Howland started selling lacy paper CARDS decorated with ribbon. They were so popular that she is often called the Mother of the American Valentine. In many classrooms today, everyone makes a card for every classmate, which is why this puzzle includes words like FRIEND and KIND.",
    ],
  },
  "zoo-animals": {
    heading: "Fun Facts About the Animals in This Puzzle",
    paragraphs: [
      "The GIRAFFE is the tallest land animal, and the CHEETAH is the fastest, able to sprint about 70 miles per hour in short bursts. A SLOTH moves so slowly that tiny green algae can grow in its fur, which helps it hide in the trees.",
      "In the wild, the LEMUR lives only on the island of Madagascar. Every ZEBRA has its own stripe pattern, a little like a fingerprint. And even though people call them koala bears, a KOALA is not a BEAR at all. It is a marsupial that carries its baby in a pouch, like a kangaroo.",
    ],
  },
  ocean: {
    heading: "Ocean Facts for Curious Kids",
    paragraphs: [
      "The ocean covers about 71 percent of Earth's surface, and scientists have explored only a small part of it. An OCTOPUS has three hearts and blue blood, and it can squeeze through any gap bigger than its beak.",
      "Many scientists now call starfish \"sea stars,\" because they aren't fish at all. A JELLYFISH has no brain, no heart, and no bones. And a DOLPHIN may live in the sea, but it is a mammal that has to swim up to the surface to breathe air, just like a WHALE.",
    ],
  },
  "farm-animals": {
    heading: "What's Happening Around the Farm",
    paragraphs: [
      "A COW has one stomach with four compartments, which helps it break down tough grass. It even brings food back up to chew again, which is called chewing its cud. A GOAT has rectangle-shaped pupils that let it see almost all the way around without turning its head.",
      "Pigs roll in mud because they can't sweat much, and the cool mud keeps them from overheating. A SILO stores feed, like chopped corn, so the animals have plenty to eat through the winter. And a HEN can lay an egg almost every day, no ROOSTER required.",
    ],
  },
  pets: {
    heading: "Pet Facts Kids Love",
    paragraphs: [
      "A HAMSTER carries extra food in stretchy cheek pouches and saves it for later. A RABBIT's front teeth never stop growing, so it needs hay and chew toys to keep them worn down.",
      "A GOLDFISH can remember things for months, not just a few seconds like the old saying claims. A FERRET may sleep 14 hours a day or more. And a GERBIL comes from the deserts of Asia and Africa, which is why it needs very little water and loves to dig.",
    ],
  },
  space: {
    heading: "Space Facts to Go With the Puzzle",
    paragraphs: [
      "Mercury is the closest planet to the Sun, but VENUS is the hottest, because its thick clouds trap heat like a blanket. MARS looks red because its dust is full of iron oxide, the same thing as rust.",
      "JUPITER is so big that all the other planets could fit inside it. SATURN is made mostly of gas and is lighter for its size than water. A COMET is a ball of ice, rock, and dust, and its glowing tail always points away from the Sun. When a METEOR survives its trip through the air and lands on the ground, it becomes a meteorite.",
    ],
  },
  weather: {
    heading: "How the Weather Words Work",
    paragraphs: [
      "LIGHTNING heats the air around it to about five times hotter than the surface of the Sun, and that sudden heat makes the boom we call THUNDER. To guess how far away a storm is, count the seconds between the flash and the thunder, then divide by five to get the distance in miles.",
      "HAIL forms when strong winds inside a storm cloud carry raindrops up into freezing air again and again, adding a new layer of ice each time. To see a RAINBOW, the Sun has to be behind you and the rain in front of you.",
    ],
  },
  "back-to-school": {
    heading: "Where School Supplies Came From",
    paragraphs: [
      "A PENCIL has never had any lead in it. The gray part is graphite mixed with clay, and the more clay, the lighter the line. Before rubber erasers were common, people rubbed out pencil marks with balls of soft bread.",
      "Crayola sold its first box of crayons in 1903, with eight colors for a nickel. And LIBRARY comes from the Latin word liber, which means book, so a library is simply a place for books.",
    ],
  },
  "martin-luther-king-jr-day": {
    heading: "About Dr. King and the Holiday",
    paragraphs: [
      "Martin Luther King Jr. was born on January 15, 1929, in ATLANTA, Georgia, and became a minister like his father. He led peaceful protests for equal rights, including the Montgomery bus boycott in 1955 and 1956, and he believed in NONVIOLENCE even when he was treated unfairly.",
      "In 1963 he gave his famous \"I Have a Dream\" SPEECH at the Lincoln Memorial during the March on Washington. A year later he won the NOBEL Peace Prize. The holiday was signed into law in 1983 and is held on the third Monday in January. Since 1994 it has also been a national day of SERVICE, when many people volunteer in their communities.",
    ],
  },
  "groundhog-day": {
    heading: "How Groundhog Day Started",
    paragraphs: [
      "The best-known GROUNDHOG is Punxsutawney PHIL, who has been \"predicting\" the weather in Punxsutawney, Pennsylvania, since 1887. The story goes that if he sees his SHADOW, there will be six more WEEKS of WINTER. If he doesn't, SPRING will come early.",
      "The idea comes from an older European tradition, when German farmers watched badgers and hedgehogs for weather signs. A groundhog is also called a WOODCHUCK, and it is a kind of MARMOT in the squirrel family. Groundhogs really do HIBERNATE, and their hearts slow way down while they sleep through the cold months. As for Phil's FORECAST? He has been right less than half the time.",
    ],
  },
  "lunar-new-year": {
    heading: "Lunar New Year Traditions",
    paragraphs: [
      "Lunar New Year follows the MOON, so its date changes every year and always lands between late January and late February. In 2027 it begins on February 6. It is called the SPRING Festival in China, Seollal in Korea, and Tết in Vietnam.",
      "Each year is named after one of 12 ZODIAC animals, and 2027 is the Year of the GOAT. Families clean their homes to sweep out bad LUCK, share a big FEAST, and give children RED envelopes with money inside for good FORTUNE. Long NOODLES stand for a long life, and the celebrations end about two weeks later with the Lantern Festival.",
    ],
  },
  "100th-day-of-school": {
    heading: "Fun Facts About the Number 100",
    paragraphs: [
      "Most schools reach their 100th day in late January or February, depending on when the school year started. It's a great time to look back at how much everyone has learned.",
      "One hundred shows up in lots of places. One hundred PENNIES make a dollar, and a CENTURY is 100 years. Both words come from the Latin word centum, which means hundred. And here's a surprise: even though centipede means \"hundred feet,\" no centipede has exactly 100 legs, because they always have an odd number of leg pairs.",
    ],
  },
  birthday: {
    heading: "Birthday Traditions From Around the World",
    paragraphs: [
      "Putting CANDLES on a birthday CAKE is often traced to children's birthday parties in Germany in the 1700s. The tune of \"Happy Birthday to You\" started as \"Good Morning to All,\" a classroom song written by two sisters, Mildred and Patty Hill, in 1893.",
      "The rubber BALLOON was first made by the scientist Michael Faraday in 1824 for his experiments, long before it became a party decoration. A PINATA filled with candy is a big part of birthday parties in Mexico, and the tradition has spread to parties all over the world.",
    ],
  },
};

export const PRINTABLE_WORD_SEARCHES: PrintableWordSearch[] = PRINTABLES.map((item) => ({
  ...item,
  background: BACKGROUND[item.slug],
}));

export const PRINTABLE_GROUPS: PrintableGroup[] = ["Holidays & Seasons", "Animals & Nature", "School & Everyday"];

export function printableBySlug(slug: string) {
  return PRINTABLE_WORD_SEARCHES.find((item) => item.slug === slug) ?? null;
}
