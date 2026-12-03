import { describe, it, expect } from "vitest";
import { blockedDomainReason, parseVerdict } from "@/lib/leadScreening.server";

describe("lead screening", () => {
  it("hard-blocks heylending.com and melottogroup.com", () => {
    expect(blockedDomainReason("a@heylending.com")).toMatch(/heylending/);
    expect(blockedDomainReason("b@MelottoGroup.com")).toMatch(/melottogroup/);
    expect(blockedDomainReason("c@gmail.com")).toBeNull();
  });
  it("treats unclear model output as a lead", () => {
    expect(parseVerdict("garbage").verdict).toBe("lead");
    expect(parseVerdict('{"label":"SOLICITATION","reason":"web design pitch"}').verdict).toBe("solicitation");
    expect(parseVerdict('{"label":"GENUINE_LEAD","reason":"x"}').verdict).toBe("lead");
  });
});
