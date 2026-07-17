// Slide decks for the "Teach it" pages — one deck per lesson.
// Content follows LESSON.md (the source of truth for the course).
// Kid-facing text is on the slide; the `say` line is the teacher's script.

export type Card = string | { repeat: number; of: string[] };

export type Slide =
  | { kind: 'title'; title: string; sub?: string; say: string }
  | { kind: 'big'; emoji?: string; text: string; sub?: string; say: string }
  | { kind: 'ask'; question: string; sub?: string; say: string }
  | { kind: 'vocab'; word: string; emoji: string; means: string; say: string }
  | { kind: 'cards'; cards: Card[]; caption: string; say: string }
  | {
    kind: 'demo';
    rows: number;
    cols: number;
    start: { r: number; c: number; dir: number };
    treasure?: { r: number; c: number } | null;
    walls?: [number, number][];
    /** ops: 'F' step forward, 'L' turn left, 'R' turn right — or a repeat block */
    program: (string | { repeat: number; of: string[] })[];
    caption: string;
    /** optional spot-the-bug: card at `index` is wrong; tapping it swaps in `fix` */
    bug?: { index: number; fix: string };
    /** message when the program finishes with no treasure set */
    doneMsg?: string;
    say: string;
  }
  | { kind: 'words'; words: { word: string; emoji: string }[]; say: string }
  | { kind: 'end'; emoji?: string; text: string; sub?: string; say: string };

export interface Deck {
  n: number;
  title: string;
  accent: 'pear' | 'cyan' | 'coral' | 'mint' | 'lavender';
  tagline: string;
  slides: Slide[];
}

export const decks: Deck[] = [
  {
    n: 1,
    title: 'Computers are very silly',
    accent: 'pear',
    tagline: 'Instructions must be exact and in the right order.',
    slides: [
      {
        kind: 'title',
        title: 'Computers are very silly',
        sub: 'Today you become a programmer.',
        say: 'Warm-up, about 5 minutes. Gather the kids where everyone can see the screen.',
      },
      {
        kind: 'ask',
        question: 'Have you ever told someone how to do something?',
        sub: 'Like a dance move, or how to make a sandwich.',
        say: 'Let two or three kids share their stories.',
      },
      {
        kind: 'big',
        emoji: '🕹️',
        text: 'A programmer tells computers what to do.',
        sub: 'Today, that is you!',
        say: 'Say the word together, slowly: pro-gram-mer!',
      },
      {
        kind: 'big',
        emoji: '🤖',
        text: 'Robots are not clever. They are very, very silly.',
        sub: 'They do exactly what you say — nothing more, nothing less.',
        say: 'Make a stiff robot voice and robot arms here. The sillier, the better.',
      },
      {
        kind: 'demo',
        rows: 3,
        cols: 3,
        start: { r: 2, c: 0, dir: 0 },
        treasure: { r: 0, c: 2 },
        walls: [[0, 0]],
        program: ['F', 'F', 'F'],
        caption: 'We told it: step, step, step. It did EXACTLY that… bonk!',
        say: 'Press ▶ and let them watch the robot obey the silly program perfectly — right into the wall.',
      },
      {
        kind: 'vocab',
        word: 'instruction',
        emoji: '🗣️',
        means: 'One little command. Like: step forward!',
        say: 'Practice: every kid says one instruction to a partner.',
      },
      {
        kind: 'big',
        emoji: '🧥',
        text: 'Let’s program the teacher!',
        sub: 'I am the robot. You tell me what to do.',
        say: 'Main game, about 15 minutes. Kids instruct you to put on a jacket, stack blocks, or make a pretend sandwich. Be absurdly literal — “put arm in sleeve” means without holding the jacket, so it falls. Let them fix their words until it works.',
      },
      {
        kind: 'vocab',
        word: 'bug',
        emoji: '🐛',
        means: 'A mistake in the instructions. Everyone makes bugs — even grown-up programmers!',
        say: 'Introduce the word after a funny failure: “that was a BUG — a mistake in the instructions.”',
      },
      {
        kind: 'demo',
        rows: 3,
        cols: 3,
        start: { r: 2, c: 0, dir: 0 },
        treasure: { r: 0, c: 2 },
        walls: [[0, 0]],
        program: ['F', 'R', 'F', 'F', 'L', 'F'],
        caption: 'We debugged the program — now watch it go!',
        say: 'Press ▶ again. Exact instructions, happy robot. Cheer together when it reaches the star.',
      },
      {
        kind: 'ask',
        question: 'Why did the robot get confused?',
        sub: 'Instructions must be exact — and in the right order.',
        say: 'Wrap-up, 5 minutes. Let the kids explain it in their own words.',
      },
      {
        kind: 'end',
        emoji: '🤖',
        text: 'Time to play!',
        sub: 'In pairs: one robot, one programmer. Then drive the silly robot on the lesson page.',
        say: 'Pairs, 10 minutes: guide the robot to the door and back. Only four commands allowed: step forward, turn left, turn right, stop.',
      },
    ],
  },
  {
    n: 2,
    title: 'Writing a program',
    accent: 'cyan',
    tagline: 'A program is written before it runs — and it can be checked and fixed.',
    slides: [
      {
        kind: 'title',
        title: 'Writing a program',
        sub: 'Real programmers write their instructions down first.',
        say: 'Warm-up, 5 minutes. Recap the robot game from last week before this slide.',
      },
      {
        kind: 'ask',
        question: 'Who remembers playing robot?',
        sub: 'What happened when the instructions were not exact?',
        say: 'Let a few kids retell the funniest failures from Lesson 1.',
      },
      {
        kind: 'big',
        emoji: '✍️',
        text: 'Today we write the instructions first — then we run them.',
        sub: 'Just like real programmers.',
        say: 'Big idea of the day. Say it twice.',
      },
      {
        kind: 'vocab',
        word: 'program',
        emoji: '📜',
        means: 'A list of instructions, written down in order.',
        say: 'Connect it: one command is an instruction — a whole list is a program.',
      },
      {
        kind: 'cards',
        cards: ['↑', '←', '→'],
        caption: '↑ step forward · ← turn left · → turn right',
        say: 'Meet the arrow cards, about 10 minutes. Show each card and let the kids act it out standing at their seats.',
      },
      {
        kind: 'demo',
        rows: 4,
        cols: 4,
        start: { r: 3, c: 0, dir: 0 },
        treasure: { r: 1, c: 1 },
        program: ['F', 'F', 'R', 'F'],
        caption: 'This is a program. Watch the robot follow it, card by card!',
        say: 'Press ▶ and point at each card as it lights up — the robot reads the list in order, just like we will on the floor.',
      },
      {
        kind: 'big',
        emoji: '🗺️',
        text: 'Floor maze time!',
        sub: 'Write your card program first. Then the robot walks it — exactly.',
        say: 'Main game, 15 minutes. Tape a 4×4 grid, put a toy treasure on one square. In pairs: lay out a card program, then the robot-child executes it exactly.',
      },
      {
        kind: 'big',
        emoji: '🔧',
        text: 'If it goes wrong: fix the cards.',
        sub: 'Don’t push the robot — debug the program!',
        say: 'Success today looks like kids fixing the cards instead of grabbing their partner and pushing them.',
      },
      {
        kind: 'demo',
        rows: 4,
        cols: 4,
        start: { r: 3, c: 0, dir: 0 },
        treasure: { r: 0, c: 0 },
        program: ['F', 'F', 'R'],
        bug: { index: 2, fix: 'F' },
        caption: 'This program has one bug. Watch… then tap the wrong card to fix it!',
        say: 'Wrap-up, 5 minutes. Run it — the robot turns instead of stepping. Let the kids shout which card is wrong, tap it to fix, then run it again.',
      },
      {
        kind: 'end',
        emoji: '⭐',
        text: 'Your turn on the screen!',
        sub: 'Write an arrow program for the website robot and press run.',
        say: 'Open the Lesson 2 page and let pairs take turns writing a program for the robot.',
      },
    ],
  },
  {
    n: 3,
    title: 'Debugging day',
    accent: 'coral',
    tagline: 'Finding and fixing bugs is a skill, not a failure.',
    slides: [
      {
        kind: 'title',
        title: 'Debugging day',
        sub: 'Finding bugs is a superpower.',
        say: 'Warm-up, 5 minutes. Today is all about mistakes — the fun kind.',
      },
      {
        kind: 'big',
        emoji: '🧑‍💻',
        text: 'Grown-up programmers make bugs every single day.',
        sub: 'The best programmers are the best bug-finders.',
        say: 'Tell it like a secret story. This takes the fear out of being wrong.',
      },
      {
        kind: 'vocab',
        word: 'debug',
        emoji: '🔍',
        means: 'Find the bug, fix it, and prove it works!',
        say: 'Three steps — count them on your fingers: find, fix, prove.',
      },
      {
        kind: 'demo',
        rows: 3,
        cols: 3,
        start: { r: 2, c: 0, dir: 0 },
        treasure: { r: 1, c: 1 },
        program: ['F', 'L', 'F'],
        bug: { index: 1, fix: 'R' },
        caption: 'The star is to the RIGHT… watch the robot. Spot the bug!',
        say: 'Press ▶ — the robot turns the WRONG way and bonks the edge. Then do the three steps together: find it (kids point), fix it (tap the card), prove it (run again).',
      },
      {
        kind: 'big',
        emoji: '🏁',
        text: 'Bug hunt!',
        sub: 'Teams race: find the bug, fix it, and prove it by walking the program.',
        say: 'Main game, 15 minutes. Prepare 3–4 floor programs that are almost right — one wrong or missing card each.',
      },
      {
        kind: 'big',
        emoji: '🕵️',
        text: 'Sabotage!',
        sub: 'Write a perfect program… then secretly hide ONE bug and swap with another team.',
        say: '10 minutes. Pairs write a correct program for a simple maze, sneak in one bug, swap with another pair, and hunt.',
      },
      {
        kind: 'ask',
        question: 'What is the sneakiest bug you found?',
        sub: 'Every bug you find deserves a cheer!',
        say: 'Wrap-up, 5 minutes. Go around the room and celebrate every answer loudly.',
      },
      {
        kind: 'big',
        emoji: '🎉',
        text: 'Say it loud: I FOUND THE BUG!',
        sub: 'Finding a bug is winning — never losing.',
        say: 'Have the whole class shout it together, with pride.',
      },
      {
        kind: 'end',
        emoji: '🐛',
        text: 'Go hunt bugs on the screen!',
        sub: 'The website robot has buggy programs waiting for you.',
        say: 'Open the Lesson 3 page and let teams take turns fixing the broken programs.',
      },
    ],
  },
  {
    n: 4,
    title: 'Loops — repeat, repeat, repeat',
    accent: 'mint',
    tagline: 'Repeated instructions can be written once with a repeat.',
    slides: [
      {
        kind: 'title',
        title: 'Loops — repeat, repeat, repeat',
        sub: 'Write it once. Do it many times.',
        say: 'Stand everyone up before this lesson — it starts with a dance.',
      },
      {
        kind: 'big',
        emoji: '👏',
        text: 'Dance time! Clap — stomp — jump.',
        sub: 'Now do it 4 times!',
        say: 'Warm-up dance, 10 minutes. Teach the three moves, then ask for four rounds in a row.',
      },
      {
        kind: 'big',
        emoji: '🔁',
        text: 'repeat 4: clap · stomp · jump',
        sub: 'One line — four dances. That’s a loop!',
        say: 'Write it on the board exactly like this while they catch their breath.',
      },
      {
        kind: 'cards',
        cards: ['↑', '↑', '↑', '↑', '↑', '↑'],
        caption: 'Six cards just to walk straight?! Is there a shortcut?',
        say: 'Let the kids groan about the long program first — then reveal the repeat card on the next slide.',
      },
      {
        kind: 'vocab',
        word: 'loop',
        emoji: '🔁',
        means: 'A shortcut that repeats instructions — write them once, run them many times.',
        say: 'Show the physical REPEAT card as you introduce the word.',
      },
      {
        kind: 'demo',
        rows: 7,
        cols: 3,
        start: { r: 6, c: 1, dir: 0 },
        treasure: { r: 0, c: 1 },
        program: [{ repeat: 6, of: ['F'] }],
        caption: 'repeat 6: ↑ — one little card walks the whole hallway!',
        say: 'Press ▶ and count the repeats out loud together: one! two! three!…',
      },
      {
        kind: 'demo',
        rows: 3,
        cols: 3,
        start: { r: 2, c: 0, dir: 0 },
        treasure: null,
        program: [{ repeat: 4, of: ['F', 'F', 'R'] }],
        doneMsg: 'Back home — a perfect square!',
        caption: 'Bonus: repeat 4: ↑ ↑ → walks a whole square, back to the start!',
        say: 'Loop mazes, 15 minutes. Watch the counter — the same three cards run four times. Then try it on the floor grid.',
      },
      {
        kind: 'big',
        emoji: '🥁',
        text: 'Rhythm loops!',
        sub: 'clap clap stomp… now say it as a loop: repeat forever: clap clap stomp',
        say: 'Wrap-up, 5 minutes. You clap a pattern, kids continue it and say it as a loop.',
      },
      {
        kind: 'end',
        emoji: '🔁',
        text: 'Use the repeat card on the screen robot!',
        sub: 'Long hallways need loops.',
        say: 'Open the Lesson 4 page — the maze there has paths made for the repeat card.',
      },
    ],
  },
  {
    n: 5,
    title: 'Patterns and planning',
    accent: 'lavender',
    tagline: 'Spot patterns and plan the whole program before running it.',
    slides: [
      {
        kind: 'title',
        title: 'Patterns and planning',
        sub: 'Spot it. Say it. Plan it.',
        say: 'Have beads or colored blocks ready for the warm-up.',
      },
      {
        kind: 'big',
        text: '🔴 🔵 🔴 🔵 ❓',
        sub: 'What comes next? Say it out loud!',
        say: 'Pattern warm-up, 10 minutes. Use beads or blocks: red-blue-red-blue…',
      },
      {
        kind: 'big',
        text: '🔴 🔴 🔵 🔴 🔴 🔵 ❓',
        sub: 'Harder! What comes next now?',
        say: 'Then say it as a loop together: repeat forever — red, red, blue.',
      },
      {
        kind: 'vocab',
        word: 'pattern',
        emoji: '🧩',
        means: 'Something that repeats again and again. Every pattern can be said as a loop!',
        say: 'Ask the kids to find one pattern in the room — on clothes, walls, the floor.',
      },
      {
        kind: 'big',
        emoji: '🗺️',
        text: 'Treasure map challenge!',
        sub: 'Plan the WHOLE program before anyone steps on the grid.',
        say: 'Main game, 15 minutes. A bigger 5×5 grid with obstacles — chairs or paper walls. Teams plan a complete card program on the table first.',
      },
      {
        kind: 'big',
        emoji: '1️⃣',
        text: 'One test run only!',
        sub: 'If it fails: debug together, then try again.',
        say: 'The one-run rule is what makes teams really plan. Hold the line, kindly.',
      },
      {
        kind: 'demo',
        rows: 5,
        cols: 5,
        start: { r: 4, c: 0, dir: 0 },
        treasure: { r: 0, c: 4 },
        walls: [
          [3, 1],
          [1, 1],
          [2, 3],
          [1, 3],
        ],
        program: [{ repeat: 4, of: ['F'] }, 'R', { repeat: 4, of: ['F'] }],
        caption: 'The whole plan, written before the run. Watch it work — first try!',
        say: 'This is what good planning looks like: loops, one turn, zero bugs. Trace the path with a finger first, then press ▶.',
      },
      {
        kind: 'big',
        emoji: '🙋',
        text: 'Human loop machine!',
        sub: 'repeat 3: hands up, turn around!',
        say: '10 minutes. Whole class stands in a circle; you call a loop and everyone executes it together.',
      },
      {
        kind: 'ask',
        question: 'Why is it good to plan before running?',
        sub: 'Fewer bugs — and everyone can check the plan first.',
        say: 'Wrap-up, 5 minutes. Let the kids give reasons before showing the answer line.',
      },
      {
        kind: 'end',
        emoji: '🗺️',
        text: 'Plan a path on the screen!',
        sub: 'The website maze has obstacles — plan first, then run.',
        say: 'Open the Lesson 5 page. Teams plan the whole arrow program before pressing run.',
      },
    ],
  },
  {
    n: 6,
    title: 'Programmer showcase',
    accent: 'pear',
    tagline: 'Combine everything and show it off.',
    slides: [
      {
        kind: 'title',
        title: 'Programmer showcase',
        sub: 'You know everything you need — time to show it off!',
        say: 'Warm-up, 5 minutes. Big energy today: it’s a show, not a test.',
      },
      {
        kind: 'words',
        words: [
          { word: 'instruction', emoji: '🗣️' },
          { word: 'program', emoji: '📜' },
          { word: 'bug', emoji: '🐛' },
          { word: 'debug', emoji: '🔍' },
          { word: 'loop', emoji: '🔁' },
          { word: 'pattern', emoji: '🧩' },
        ],
        say: 'Recap every word together — point at each card and let the class shout what it means.',
      },
      {
        kind: 'demo',
        rows: 4,
        cols: 4,
        start: { r: 3, c: 0, dir: 0 },
        treasure: { r: 0, c: 3 },
        walls: [
          [1, 1],
          [2, 2],
        ],
        program: [{ repeat: 3, of: ['F'] }, 'R', { repeat: 3, of: ['F'] }],
        caption: 'A program. A loop. Zero bugs. This is everything you learned!',
        say: 'One last demo before the showcase — narrate it with the six words: a program made of instructions, a loop, and nothing to debug!',
      },
      {
        kind: 'big',
        emoji: '🏗️',
        text: 'Build your OWN maze!',
        sub: 'Place the walls, hide the treasure, write a program that works.',
        say: 'Design time, 15 minutes. Each pair builds a maze on the grid and tests their own program before showing it.',
      },
      {
        kind: 'big',
        emoji: '🔄',
        text: 'Swap mazes!',
        sub: 'Program a path through your friend’s maze — while they watch.',
        say: 'Showcase, 15 minutes. Pairs swap mazes and program a path while the makers watch.',
      },
      {
        kind: 'big',
        emoji: '👏',
        text: 'Applaud every run — and every bug fixed!',
        sub: 'Explaining your program is part of the show.',
        say: 'Lead the applause yourself. Every successful run and every fixed bug gets a cheer.',
      },
      {
        kind: 'big',
        emoji: '🏅',
        text: 'You are now a Junior Programmer!',
        sub: 'Certificate time!',
        say: 'Hand out the certificates — even hand-drawn ones feel official to a six-year-old.',
      },
      {
        kind: 'big',
        emoji: '💻',
        text: 'You already know what real programming is.',
        sub: 'Computers just do it faster.',
        say: 'End on this line. It is true, and they will remember it.',
      },
      {
        kind: 'end',
        emoji: '🎓',
        text: 'One last mission: the playground!',
        sub: 'Build any maze you like on the website — everything is unlocked.',
        say: 'Open the Playground page and let pairs build mazes for each other on screen.',
      },
    ],
  },
];
