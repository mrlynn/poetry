export type Poem = {
  slug: string;
  title: string;
  /** Who wrote it. Omitted when the collection speaks for itself. */
  author?: string;
  date: string;
  tags: string[];
  /** Lines of the poem, grouped into stanzas. */
  stanzas: string[][];
  /** Context or story behind the poem; shown privately in the UI. */
  notes?: string;
  /** Set by the env loader for private poems. Never in git. */
  private?: boolean;
};

import helloWorld from "@/data/poems/hello-world.json";
import midnight from "@/data/poems/midnight.json";
import goldHour from "@/data/poems/gold-hour.json";
import fieldNotes from "@/data/poems/field-notes.json";

// --- Public poems (committed to git) ---

const publicPoems: Poem[] = [
  helloWorld as Poem,
  midnight as Poem,
  goldHour as Poem,
  fieldNotes as Poem,
];

// --- Private poems (loaded from environment variables at build time) ---
//
// Private poems are stored as JSON in Vercel environment variables.
// Each env var named POEM_<SLUG> contains the full poem JSON.
// Example: POEM_THE_UNPUBLISHED_ROOM='{"slug":"the-unpublished-room",...}'
//
// These are never committed to git. Locally, create a .env.local file.
//
// To add a new private poem:
// 1. Create the JSON following the Poem type
// 2. Add it as POEM_{{SLUG_IN_SNAKE_CASE}} in Vercel env vars (and .env.local)
// 3. The build will pick it up automatically

function loadEnvPoems(): Poem[] {
  const poems: Poem[] = [];
  for (const [key, value] of Object.entries(process.env)) {
    if (key.startsWith("POEM_") && value) {
      try {
        const poem = JSON.parse(value) as Poem;
        poem.private = true;
        poems.push(poem);
      } catch {
        // Silently skip malformed entries
      }
    }
  }
  return poems;
}

const allPoems: Poem[] = [...publicPoems, ...loadEnvPoems()];

/** Newest first. */
function byDateDesc(a: Poem, b: Poem): number {
  return b.date.localeCompare(a.date);
}

/** Every poem, including private ones loaded from env vars. */
export function getAllPoems(): Poem[] {
  return [...allPoems].sort(byDateDesc);
}

/** Poems that can be listed or read without a password. */
export function getPoems(): Poem[] {
  return getAllPoems().filter((poem) => !isProtected(poem));
}

export function getPoem(slug: string): Poem | undefined {
  return allPoems.find((poem) => poem.slug === slug);
}

export function isProtected(poem: Poem): boolean {
  return poem.private === true;
}

/** Check a password-protected poem's password. Public poems always pass. */
export function checkPassword(poem: Poem, _candidate: string): boolean {
  // Protected poems loaded from env are always "locked" in the UI.
  // The actual content is server-side only and never reaches the client.
  return !isProtected(poem);
}

/**
 * A short teaser for listing cards: the opening lines of the poem.
 * Joined with a newline so the card can preserve the line breaks and show
 * the excerpt as verse rather than a run-on paragraph.
 */
export function getExcerpt(poem: Poem, maxLines = 2): string {
  const firstStanza = poem.stanzas[0] ?? [];
  return firstStanza.slice(0, maxLines).join("\n");
}

/** The date as a human-readable line, e.g. "December 21, 2026". */
export function formatDate(iso: string): string {
  const parsed = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return iso;
  }
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}