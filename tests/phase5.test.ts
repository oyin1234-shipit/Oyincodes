import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { FOOTER_NAV, PRIMARY_NAV } from "@/lib/navigation";

describe("Interpretation and pronunciation surfaces", () => {
  it("exposes slang, proverbs and pronunciation navigation", () => {
    for (const href of ["/slang", "/proverbs"]) {
      assert.ok(
        PRIMARY_NAV.some((item) => item.href === href),
        `${href} should be reachable from primary navigation`,
      );
    }
    assert.ok(FOOTER_NAV.some((item) => item.href === "/pronunciation"));
  });

  it("labels interpretation features as unavailable without exposing implementation details", () => {
    const source = fs.readFileSync(
      path.join(process.cwd(), "src", "components", "features", "interpretation-view.tsx"),
      "utf8",
    );
    assert.match(source, /Not available yet/);
    assert.match(source, /not connected yet/);
    assert.doesNotMatch(source, /External API|external service|\/api\//);
  });
});
