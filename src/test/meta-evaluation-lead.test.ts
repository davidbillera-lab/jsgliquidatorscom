import { beforeEach, describe, expect, it, vi } from "vitest";

const permission = vi.hoisted(() => ({ allowed: true }));
vi.mock("@/lib/consent", () => ({
  canTrack: vi.fn(async () => permission.allowed),
  onConsentChange: vi.fn(() => () => {}),
}));

import { trackEvaluationLead } from "@/lib/metaPixel";

describe("completed evaluation Meta leads", () => {
  const pixel = vi.fn();
  beforeEach(() => {
    pixel.mockClear();
    permission.allowed = true;
    Object.assign(window, { fbq: pixel });
  });

  it("sends one standard Lead for a confirmed evaluation, with no customer details", async () => {
    await trackEvaluationLead({ success: true, leadEventId: "confirmed-evaluation" });
    expect(pixel).toHaveBeenCalledWith("track", "Lead", { content_name: "Evaluation request" }, { eventID: "confirmed-evaluation" });
  });

  it("does not report failed submissions", async () => {
    await trackEvaluationLead({ success: false, leadEventId: "failed-evaluation" });
    expect(pixel).not.toHaveBeenCalled();
  });

  it("does not report filtered pitches that receive the same success screen", async () => {
    await trackEvaluationLead({ success: true });
    expect(pixel).not.toHaveBeenCalled();
  });

  it("does not send the same confirmed submission twice", async () => {
    await trackEvaluationLead({ success: true, leadEventId: "duplicate-evaluation" });
    await trackEvaluationLead({ success: true, leadEventId: "duplicate-evaluation" });
    expect(pixel.mock.calls.filter((call) => call[1] === "Lead")).toHaveLength(1);
  });

  it("does not send a lead without advertising permission", async () => {
    permission.allowed = false;
    await trackEvaluationLead({ success: true, leadEventId: "denied-evaluation" });
    expect(pixel).not.toHaveBeenCalled();
  });
});