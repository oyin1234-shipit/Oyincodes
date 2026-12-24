import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import path from "node:path";

const testDir = path.join(process.cwd(), "tests");
const files = readdirSync(testDir)
  .filter((name) => name.endsWith(".test.ts") || name.endsWith(".test.mts"))
  .sort()
  .map((name) => path.join("tests", name));

if (files.length === 0) {
  console.error("No test files found in tests/");
  process.exit(1);
}

const tsxCli = path.join(
  process.cwd(),
  "node_modules",
  "tsx",
  "dist",
  "cli.mjs",
);
const result = spawnSync(process.execPath, [tsxCli, "--test", ...files], {
  stdio: "inherit",
});
process.exit(result.status ?? 1);
