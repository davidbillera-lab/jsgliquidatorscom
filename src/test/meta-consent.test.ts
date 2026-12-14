import { beforeEach, expect, it, vi } from "vitest";

beforeEach(() => {
  vi.resetModules();
  localStorage.clear();
  vi.stubGlobal("fetch", vi.fn(async () => new Response(`h=${location.hostname}\nloc=US\n`)));
  Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: false });
});

it("allows ordinary advertising events outside consent regions", async () => {
  const { canTrack } = await import("@/lib/consent");
  expect(await canTrack("advertising")).toBe(true);
});

it("blocks advertising in consent-required regions without acceptance", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => new Response(`h=${location.hostname}\nloc=GB\n`)));
  const { canTrack } = await import("@/lib/consent");
  expect(await canTrack("advertising")).toBe(false);
});

it("blocks advertising when region lookup fails", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("Offline"); }));
  const { canTrack } = await import("@/lib/consent");
  expect(await canTrack("advertising")).toBe(false);
});

it("honors Global Privacy Control over saved advertising acceptance", async () => {
  localStorage.setItem("cookie_consent_advertising", JSON.stringify({ choice: "granted", at: Date.now() }));
  Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true });
  const { canTrack } = await import("@/lib/consent");
  expect(await canTrack("advertising")).toBe(false);
});

it("honors an explicit advertising refusal in a non-consent region", async () => {
  localStorage.setItem("cookie_consent_advertising", JSON.stringify({ choice: "denied", at: Date.now() }));
  const { canTrack } = await import("@/lib/consent");
  expect(await canTrack("advertising")).toBe(false);
});