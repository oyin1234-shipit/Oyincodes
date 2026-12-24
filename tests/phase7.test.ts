import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { FOOTER_NAV } from "@/lib/navigation";

describe("Admin surface", () => {
  it("exposes admin dashboard navigation", () => {
    assert.ok(FOOTER_NAV.some((item) => item.href === "/admin"));
  });

  it("never invents admin metrics or connects to a backend", () => {
    const source = fs.readFileSync(
      path.join(process.cwd(), "src", "components", "features", "admin-view.tsx"),
      "utf8",
    );
    assert.match(source, /no metrics or costs are shown/i);
    assert.doesNotMatch(source, /fetch\(|\/api\//);
  });
});
