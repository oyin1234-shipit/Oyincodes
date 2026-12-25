import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PLAN_COMPARISON } from "@/lib/plans";
import { FOOTER_NAV, PRIMARY_NAV } from "@/lib/navigation";

describe("Phase 4 plan configuration", () => {
  it("uses qualitative capability descriptions without prices or numeric limits", () => {
    assert.ok(PLAN_COMPARISON.length > 0);
    for (const row of PLAN_COMPARISON) {
      assert.ok(row.capability.length > 0);
      assert.ok(row.free.length > 0);
      assert.ok(row.premium.length > 0);
      for (const value of [row.capability, row.free, row.premium]) {
        assert.doesNotMatch(
          value,
          /\d|\$|₦|NGN/i,
          "plan comparison must not hardcode prices or numeric allowances",
        );
      }
    }
  });

  it("keeps pricing and checkout out of primary navigation but reachable in the footer", () => {
    assert.ok(!PRIMARY_NAV.some((item) => item.href === "/pricing"));
    assert.ok(FOOTER_NAV.some((item) => item.href === "/pricing"));
    assert.ok(FOOTER_NAV.some((item) => item.href === "/checkout"));
    const hrefs = FOOTER_NAV.map((item) => item.href);
    assert.equal(new Set(hrefs).size, hrefs.length, "navigation links are unique");
  });
});
