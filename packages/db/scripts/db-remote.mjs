import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(packageRoot, "../..");

/**
 * @param {readonly string[]} args Supabase CLI args after global flags.
 */
export function runSupabase(args) {
  const dbUrl = process.env.SUPABASE_TEST_DB_URL;
  const projectRef = process.env.SUPABASE_PROJECT_REF;

  if (!dbUrl && !projectRef) {
    console.error(
      [
        "Missing remote test database configuration.",
        "Set SUPABASE_TEST_DB_URL (direct Postgres URL) or SUPABASE_PROJECT_REF (linked project).",
        "For supabase link in CI/automation, also set SUPABASE_ACCESS_TOKEN.",
      ].join("\n"),
    );
    process.exit(1);
  }

  if (!dbUrl && projectRef) {
    execFileSync(
      "pnpm",
      ["exec", "supabase", "--workdir", repoRoot, "link", "--project-ref", projectRef],
      { cwd: packageRoot, stdio: "inherit" },
    );
  }

  const command = ["exec", "supabase", "--workdir", repoRoot, ...args];
  if (dbUrl) {
    command.push("--db-url", dbUrl);
  }

  execFileSync("pnpm", command, { cwd: packageRoot, stdio: "inherit" });
}

export { packageRoot, repoRoot };
