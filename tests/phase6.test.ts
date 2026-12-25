import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { FOOTER_NAV, PRIMARY_NAV } from "@/lib/navigation";

describe("Voice, image and conversation surfaces", () => {
  it("keeps planned voice, image and conversation surfaces out of primary navigation but reachable in the footer", () => {
    for (const href of ["/voice", "/image", "/conversation"]) {
      assert.ok(!PRIMARY_NAV.some((item) => item.href === href));
      assert.ok(
        FOOTER_NAV.some((item) => item.href === href),
        `${href} should be reachable from the footer`,
      );
    }
  });

  it("shows static unavailable notices without requesting microphone or uploads", () => {
    for (const file of ["voice-view.tsx", "image-view.tsx", "conversation-view.tsx"]) {
      const source = fs.readFileSync(
        path.join(process.cwd(), "src", "components", "features", file),
        "utf8",
      );
      assert.match(source, /UnavailablePanel/, `${file} should explain the external dependency`);
      assert.doesNotMatch(source, /getUserMedia|fetch\(|\/api\//, `${file} must not call an API`);
    }
  });
});
