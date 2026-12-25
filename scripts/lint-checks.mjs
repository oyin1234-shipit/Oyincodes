import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const srcDir = path.join(root, "src");
const failures = [];
let scannedFiles = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
      scannedFiles += 1;
      const lines = fs.readFileSync(full, "utf8").split(/\r?\n/);
      lines.forEach((line, index) => {
        const trimmed = line.trim();
        if (trimmed.startsWith("//") || trimmed.startsWith("*")) return;
        const rel = path.relative(root, full).replaceAll("\\", "/");
        if (
          /NEXT_PUBLIC_(?:GEMINI|SUPABASE|PAYSTACK|STT|TTS|OCR)|NEXT_PUBLIC_[A-Z_]*(?:KEY|SECRET|TOKEN)/.test(
            line,
          )
        ) {
          failures.push(`${rel}:${index + 1} exposes a secret via NEXT_PUBLIC_`);
        }
        if (/\b(?:AIza[A-Za-z0-9_-]{20,}|AQ\.Ab8[A-Za-z0-9._-]{20,})\b/.test(line)) {
          failures.push(`${rel}:${index + 1} contains a possible API credential`);
        }
      });
    }
  }
}

walk(srcDir);

const gitignore = fs.readFileSync(path.join(root, ".gitignore"), "utf8");
if (!/^\.env\.local$/m.test(gitignore) || !/^\.env$/m.test(gitignore)) {
  failures.push(".gitignore must ignore .env and .env.local");
}

const exampleEnv = fs.readFileSync(path.join(root, ".env.example"), "utf8");
if (/AQ\.Ab8|AIza[A-Za-z0-9_-]{20,}/.test(exampleEnv)) {
  failures.push(".env.example contains a credential-looking value");
}

const navigation = fs.readFileSync(path.join(srcDir, "lib", "navigation.ts"), "utf8");
const hrefs = [...navigation.matchAll(/href:\s*"([^"]+)"/g)].map((m) => m[1]);
for (const href of new Set(hrefs)) {
  const pathname = href.split("#")[0] || "/";
  const pagePath =
    pathname === "/"
      ? path.join(srcDir, "app", "page.tsx")
      : path.join(srcDir, "app", pathname.slice(1), "page.tsx");
  if (!fs.existsSync(pagePath)) {
    failures.push(`Navigation link ${href} has no matching page`);
  }
}

if (failures.length > 0) {
  console.error("Static hygiene checks failed:");
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

console.log(`Static hygiene checks passed (${scannedFiles} source files, ${new Set(hrefs).size} routes).`);
