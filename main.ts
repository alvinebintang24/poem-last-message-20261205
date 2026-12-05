// A Poem for the Last Message You Never Sent — make.fun entry.
// A small deterministic program: writes one poem about the last message
// the writer never sent to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// No network, no randomness, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `Your number is still in my phone.
I typed the message at 2 a.m. —
three lines, no greeting.
The screen is the only light in the room.

"I miss you" is the first line.
The second says I'm sorry for the call
I let ring out that winter, the one
I meant to answer on the drive home.

The third line is only your name.
I read it back and hear your laugh
in the kitchen, the kettle going cold,
the way you always said "no rush"
when you meant "stay."

Your photo is still the one from the lake,
sun in your eyes, mid-laugh.
I never changed it.

I can't send it. The number is dead —
it rings once in an empty house,
and nobody picks up.

So I leave it in drafts, unsent.
I keep it.`;

// Validation guard: the gate accepts 1–1000 UTF-8 characters, non-whitespace.
const chars = [...POEM].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`POEM must be 1–1000 chars, got ${chars} chars.`);
}
if (!/\S/.test(POEM)) {
  throw new Error("POEM must not be only white space.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POEM + "\n", "utf8");
