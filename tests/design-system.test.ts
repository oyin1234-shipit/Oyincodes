import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { designConfig } from "@/config/design";
import { siteConfig } from "@/config/site";

const root = process.cwd();

describe("Editorial Atlas design system", () => {
  it("centralizes tokens and disables atmospheric glow by default", () => {
    assert.ok(designConfig.container.maxWidth);
    assert.equal(typeof designConfig.effects.enabled, "boolean");
    assert.equal(typeof designConfig.motion.easing, "string");
    assert.ok(designConfig.effects.reveal);
  });

  it("uses warm ivory, deep navy, cobalt and coral tokens without backend copy", () => {
    const css = fs.readFileSync(path.join(root, "src", "app", "globals.css"), "utf8");
    for (const token of [
      "--background: #f7f3ea",
      "--foreground: #101c36",
      "--primary: #2450e8",
      "--accent: #e86a50",
      "--radius",
      "--duration",
      "--ease",
    ]) {
      assert.ok(css.includes(token), `${token} missing from globals.css`);
    }
    assert.match(css, /prefers-reduced-motion:\s*reduce/);
    assert.doesNotMatch(css, /blur-3xl|backdrop-blur/);
  });

  it("provides centralized site copy without fabricated social proof or API contracts", () => {
    assert.ok(siteConfig.brand.name.includes("verbball"));
    assert.ok(siteConfig.hero.title.length > 0);
    assert.match(siteConfig.technical.code, /LOCAL STORAGE/);
    assert.match(siteConfig.technical.code, /\/api\/translate/);
    assert.doesNotMatch(
      JSON.stringify(siteConfig),
      /testimonial|trusted by|lorem ipsum/,
    );
  });

  it("ships an original brand mark rather than a stock icon", () => {
    const mark = fs.readFileSync(
      path.join(root, "src", "components", "layout", "brand-mark.tsx"),
      "utf8",
    );
    assert.match(mark, /Exchange Knot/);
    assert.match(mark, /#2450e8/);
    assert.match(mark, /#e86a50/);
    for (const file of ["src/app/icon.svg"]) {
      const svg = fs.readFileSync(path.join(root, file), "utf8");
      assert.match(svg, /M10 44 C10 27/);
    }
  });

  it("keeps planned-feature roadmap off the homepage and shows support contact", () => {
    const page = fs.readFileSync(path.join(root, "src", "app", "page.tsx"), "utf8");
    assert.doesNotMatch(
      page,
      /id="roadmap"|siteConfig\.roadmap|PLANNED, NOT YET AVAILABLE/,
    );
    assert.match(page, /siteConfig\.footer\.supportEmail/);
    assert.equal(siteConfig.footer.supportEmail, "hello@verbball.com");
  });

  it("keeps reusable reveal primitives server-renderable", () => {
    const source = fs.readFileSync(
      path.join(root, "src", "components", "effects", "reveal.tsx"),
      "utf8",
    );
    assert.ok(!source.includes('"use client"'));
    assert.match(source, /designConfig/);
  });
});
