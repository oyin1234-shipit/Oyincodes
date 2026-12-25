import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { FOOTER_GROUPS, FOOTER_NAV, PRIMARY_NAV } from "@/lib/navigation";

const root = process.cwd();

function walk(dir: string, files: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

const srcFiles = walk(path.join(root, "src")).filter((file) =>
  /\.(ts|tsx|css|svg)$/.test(file),
);
const clientFiles = srcFiles.filter(
  (file) =>
    !file.replaceAll("\\", "/").includes("/src/app/api/") &&
    !file.replaceAll("\\", "/").includes("/src/server/"),
);

describe("server-backed frontend safety boundaries", () => {
  it("keeps the API key only in gitignored server environment files", () => {
    assert.ok(fs.existsSync(path.join(root, ".env.example")));
    assert.ok(fs.existsSync(path.join(root, ".env.local")));
    const gitignore = fs.readFileSync(path.join(root, ".gitignore"), "utf8");
    assert.match(gitignore, /^\.env\.local$/m);
    assert.match(gitignore, /^\.env$/m);
    assert.doesNotMatch(
      fs.readFileSync(path.join(root, ".env.example"), "utf8"),
      /AQ\.|AIza/,
    );
  });

  it("embeds no credentials or NEXT_PUBLIC secrets in src", () => {
    for (const file of srcFiles) {
      const source = fs.readFileSync(file, "utf8");
      const rel = path.relative(root, file).replaceAll("\\", "/");
      assert.doesNotMatch(
        source,
        /NEXT_PUBLIC_[A-Z_]*(?:KEY|SECRET|TOKEN)|AQ\.Ab8[A-Za-z0-9._-]{20,}|AIza[A-Za-z0-9_-]{20,}/,
        `${rel} must not contain a credential`,
      );
    }
  });

  it("never imports server modules or read server env vars from client code", () => {
    for (const file of clientFiles) {
      const source = fs.readFileSync(file, "utf8");
      const rel = path.relative(root, file).replaceAll("\\", "/");
      assert.doesNotMatch(source, /@\/server\//, `${rel} must not import server code`);
      assert.doesNotMatch(
        source,
        /process\.env\.GEMINI/,
        `${rel} must not reference server secrets`,
      );
      for (const match of source.matchAll(/fetch\(\s*["'`]([^"'`]+)["'`]/g)) {
        assert.ok(
          ["/api/translate", "/api/status"].includes(match[1]),
          `${rel} unexpected client fetch target: ${match[1]}`,
        );
      }
    }
  });

  it("reads GEMINI_API_KEY only in server-side modules", () => {
    const serverFiles = walk(path.join(root, "src", "server")).concat(
      walk(path.join(root, "src", "app", "api")),
    );
    const withKey = serverFiles.filter((file) =>
      fs.readFileSync(file, "utf8").includes("process.env.GEMINI_API_KEY"),
    );
    assert.ok(withKey.length >= 2, "server routes must read the env key");
  });

  it("keeps all 16 UI routes reachable from navigation", () => {
    const pages = walk(path.join(root, "src", "app")).filter((file) =>
      file.endsWith("page.tsx"),
    );
    assert.equal(pages.length, 16);
    const nav = new Set([
      "/",
      ...[...PRIMARY_NAV, ...FOOTER_NAV].map((item) => item.href.split("#")[0]),
      ...FOOTER_GROUPS.flatMap((group) =>
        group.items.map((item) => item.href.split("#")[0]),
      ),
    ]);
    for (const page of pages) {
      const route = path.relative(path.join(root, "src", "app"), page)
        .replace(/\\/g, "/")
        .replace(/page\.tsx$/, "")
        .replace(/\/$/, "");
      const rel = route ? `/${route}` : "/";
      assert.ok(nav.has(rel), `${rel || "/"} should be present in navigation`);
    }
  });

  it("labels non-translation AI capabilities honestly without fabricated output", () => {
    for (const file of [
      "interpretation-view.tsx",
      "voice-view.tsx",
      "image-view.tsx",
      "conversation-view.tsx",
      "pronunciation-view.tsx",
    ]) {
      const source = fs.readFileSync(
        path.join(root, "src", "components", "features", file),
        "utf8",
      );
      assert.match(source, /UnavailablePanel/, `${file} must explain the external dependency`);
    }
    const admin = fs.readFileSync(
      path.join(root, "src", "components", "features", "admin-view.tsx"),
      "utf8",
    );
    assert.match(admin, /no metrics or costs are shown/i);
  });
});
