import { describe, it, expect, vi, afterEach } from "vitest";
import {
  SUPPORT_DEVELOPER_INFO,
  shouldShowSupportDeveloper,
  copySupportAccountNumber,
} from "../src/lib/supportDeveloper";

describe("Support Developer Module", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("exposes exact Bank BCA details and approved support copy", () => {
    expect(SUPPORT_DEVELOPER_INFO.title).toBe("Support Developer ❤️");
    expect(SUPPORT_DEVELOPER_INFO.bankName).toBe("Bank BCA");
    expect(SUPPORT_DEVELOPER_INFO.accountNumber).toBe("3030603728");
    expect(SUPPORT_DEVELOPER_INFO.paragraphs).toHaveLength(2);
    expect(SUPPORT_DEVELOPER_INFO.tagline).toContain("Built with passion, maintained with your support.");
  });

  it("shows support developer for owners and demo accounts, hides for panitia/WO and kiosk", () => {
    expect(shouldShowSupportDeveloper()).toBe(true);
    expect(shouldShowSupportDeveloper({ isPanitia: false, isKiosk: false })).toBe(true);
    expect(shouldShowSupportDeveloper({ isPanitia: true, isKiosk: false })).toBe(false);
    expect(shouldShowSupportDeveloper({ isPanitia: false, isKiosk: true })).toBe(false);
    expect(shouldShowSupportDeveloper({ isPanitia: true, isKiosk: true })).toBe(false);
  });

  it("copies account number via navigator.clipboard when available", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });

    const ok = await copySupportAccountNumber();
    expect(ok).toBe(true);
    expect(writeText).toHaveBeenCalledWith("3030603728");
  });

  it("returns false safely when clipboard API fails and no document fallback exists", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("Denied"));
    vi.stubGlobal("navigator", { clipboard: { writeText } });

    const ok = await copySupportAccountNumber("3030603728");
    expect(ok).toBe(false);
  });
});
