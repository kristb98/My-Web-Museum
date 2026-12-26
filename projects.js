/* ==========================================================================
   PROJECTS — the permanent collection
   Edit this file to swap in Krist's real work. No other file needs changing.

   Each project:
     title   string   — project name
     year    string   — e.g. "2025" (optional, shown next to the title)
     blurb   string   — one or two short sentences (optional)
     tags    string[] — any of: "product", "web", "type", "play"
     href    string   — link to case study / live site (use "#" if not ready)
     medium  string   — museum label: what kind of piece it is
     role    string   — museum label: what Krist did on it
     stack   string   — museum label: what it's made of
     status  string   — "live" | "wip" | "stored" — shown as the plaque badge
     art     number   — 1–6, picks a CSS-generated cover (used when no image)
     colors  string[] — [background, accent] for the generated cover
     image   string   — OPTIONAL path or URL; overrides the generated cover
   ========================================================================== */

window.KRIST_PROJECTS = [
  {
    title: "Neon Dodgers",
    year: "2026",
    blurb: "A neon browser arcade about dodging everything. Twelve modes — from Endless and Ninja to Boss Rush — built to be picked up in seconds.",
    tags: ["play", "web"],
    href: "https://neon-dodgers.vercel.app",
    medium: "Browser arcade · interactive",
    role: "Design, code & game feel",
    stack: "HTML · CSS · vanilla JavaScript",
    status: "live",
    art: 1,
    colors: ["#12121c", "#ff4fd8"],
    image: "images/neon-dodgers.jpg"
  },
  {
    title: "Geometric Rhythm",
    year: "2026",
    blurb: "A neon rhythm game you can play in the browser. Pick a track, hit the beat, and spend the coins you earn on new looks.",
    tags: ["play", "web"],
    href: "https://geometric-rhythm.vercel.app",
    medium: "Rhythm platformer · interactive",
    role: "Design, code, levels & music picks",
    stack: "Canvas · Web Audio · vanilla JavaScript",
    status: "live",
    art: 4,
    colors: ["#ffb7d5", "#2b3bff"],
    image: "images/geometric-rhythm.jpg"
  },
  {
    title: "Iq-Math",
    year: "2026",
    blurb: "An interactive math playground: factorials, tetration, E=mc² and tesseracts, with daily challenges, boss battles, a mistake journal and nine badges to collect.",
    tags: ["web", "play"],
    href: "https://iq-math-krist.vercel.app/",
    medium: "Interactive learning site · web app",
    role: "Design & code",
    stack: "HTML · CSS · vanilla JavaScript",
    status: "live",
    art: 5,
    colors: ["#d9ff43", "#131110"],
    image: "images/iq-math.jpg"
  },
  {
    title: "Novalang",
    year: "2026",
    blurb: "A browser-based coding playground for NovaLang — a small language with a script editor, live typer, math from arithmetic to calculus, autocorrect, and clickable link functions.",
    tags: ["web", "play"],
    href: "https://novalang-krist.vercel.app/",
    medium: "Coding playground · language tool",
    role: "Design & code",
    stack: "HTML · CSS · JavaScript",
    status: "live",
    art: 2,
    colors: ["#2b3bff", "#d9ff43"],
    image: "images/novalang.jpg"
  },
  {
    title: "song-creator",
    year: "2026",
    blurb: "A browser beat and song editor: arrange samples on a timeline, play keys and drums, record takes, tweak sounds in Sample Lab, and export your track as a WAV.",
    tags: ["web", "play"],
    href: "https://song-creator-krist.vercel.app/",
    medium: "Music maker · web app",
    role: "Design & code",
    stack: "HTML · CSS · Web Audio · JavaScript",
    status: "live",
    art: 3,
    colors: ["#131110", "#ff5b37"],
    image: "images/song-creator.jpg"
  },
  {
    title: "4D-BOY Studio",
    year: "2026",
    blurb: "A Game Boy-style 2D–4D game engine and editor: triggers, AI bots, a chiptune tracker and a headless play tester, with real 4D W-slice collision and rotation.",
    tags: ["play", "product"],
    href: "https://4d-game-engine.vercel.app",
    medium: "Game engine · interactive editor",
    role: "Engine design & code",
    stack: "Canvas · Web Audio · vanilla JavaScript",
    status: "live",
    art: 5,
    colors: ["#9ACD32", "#131110"],
    image: "images/4d-game-engine.jpg"
  }
];
