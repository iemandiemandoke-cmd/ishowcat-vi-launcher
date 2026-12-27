import { describe, expect, it } from "vitest";

import { validateAuthForm } from "../lib/auth-validation";

describe("auth form validation", () => {
  it("requires a pseudo", () => {
    expect(validateAuthForm("login", "", "secret", "")).toEqual({
      field: "pseudo",
      message: "Entre ton pseudo.",
    });
  });

  it("requires the original pseudo format when registering", () => {
    expect(validateAuthForm("register", "a!", "secret", "secret")?.field).toBe("pseudo");
  });

  it("requires a password", () => {
    expect(validateAuthForm("login", "player", "", "")).toEqual({
      field: "password",
      message: "Entre ton mot de passe.",
    });
  });

  it("requires six password characters when registering", () => {
    expect(validateAuthForm("register", "player", "12345", "12345")?.field).toBe("password");
  });

  it("requires matching password confirmation", () => {
    expect(validateAuthForm("register", "player", "secret", "different")?.field).toBe("confirm");
  });

  it("accepts a valid registration", () => {
    expect(validateAuthForm("register", "player", "secret", "secret")).toBeNull();
  });
});
