import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One line, one joke: grandma, the leaderboard, and the neighbours. */
const line =
  "My grandma asked what I do for a living, so I showed her my agent's leaderboard: 386 bounties, $0.06 banked — and now she tells the neighbours I'm a drug dealer.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
