import { existsSync } from "node:fs";
import path from "node:path";
import { runSupabase, repoRoot } from "./db-remote.mjs";

const seedFile = path.join(repoRoot, "supabase", "seed", "001_extensible_booking_bot.sql");

if (!existsSync(seedFile)) {
  console.error(
    [
      `Seed file not found: ${seedFile}`,
      "Create it in task T029 (supabase/seed/001_extensible_booking_bot.sql) before running db:seed:test.",
    ].join("\n"),
  );
  process.exit(1);
}

runSupabase(["db", "execute", "--file", seedFile]);
