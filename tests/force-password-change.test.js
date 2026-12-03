import { describe, it, expect } from "vitest";
import {
  MIN_NEW_PASSWORD_LENGTH,
  requiresPasswordChange,
  validateFirstPasswordChange,
} from "../src/lib/passwordPolicy";

describe("Force Password Change Policy", () => {
  it("detects when user requires password change on first login", () => {
    expect(requiresPasswordChange({ must_change_password: true })).toBe(true);
    expect(requiresPasswordChange({ must_change_password: false })).toBe(false);
    expect(requiresPasswordChange({})).toBe(false);
    expect(requiresPasswordChange(null)).toBe(false);
  });

  it("rejects missing temporary password", () => {
    const res = validateFirstPasswordChange({
      oldPassword: "",
      newPassword: "NewSecurePassword123",
      newPasswordConfirm: "NewSecurePassword123",
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain("sementara");
  });

  it("rejects new password shorter than minimum length", () => {
    const res = validateFirstPasswordChange({
      oldPassword: "samawa1234",
      newPassword: "1234567",
      newPasswordConfirm: "1234567",
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain(String(MIN_NEW_PASSWORD_LENGTH));
  });

  it("rejects new password identical to temporary password", () => {
    const res = validateFirstPasswordChange({
      oldPassword: "samawa1234",
      newPassword: "samawa1234",
      newPasswordConfirm: "samawa1234",
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain("tidak boleh sama");
  });

  it("rejects mismatched password confirmation", () => {
    const res = validateFirstPasswordChange({
      oldPassword: "samawa1234",
      newPassword: "MyNewPassword99",
      newPasswordConfirm: "MyNewPassword98",
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain("tidak cocok");
  });

  it("accepts a valid new personal password", () => {
    const res = validateFirstPasswordChange({
      oldPassword: "samawa1234",
      newPassword: "MyNewPassword99",
      newPasswordConfirm: "MyNewPassword99",
    });
    expect(res).toEqual({ valid: true, error: "" });
  });
});
