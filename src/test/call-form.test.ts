import { describe, expect, it } from "vitest";
import { parseModes, validateField } from "@/lib/call-form";

describe("call form validation", () => {
  it("requires empty fields only when the service marks them required", () => {
    expect(validateField("email", "", "required")).not.toBeNull();
    expect(validateField("email", "", "optional")).toBeNull();
    expect(validateField("email", "bad", "off")).toBeNull();
  });
  it("checks email format", () => {
    expect(validateField("email", "jo@example", "required")).not.toBeNull();
    expect(validateField("email", "jo@example.com", "required")).toBeNull();
  });
  it("needs a phone with country code and 7-15 digits", () => {
    expect(validateField("phone", "050 123 4567", "required")).not.toBeNull();
    expect(validateField("phone", "+971 50", "required")).not.toBeNull();
    expect(validateField("phone", "+971 50 123 4567", "required")).toBeNull();
    expect(validateField("phone", "00971501234567", "optional")).toBeNull();
  });
  it("reads field settings from the service config", () => {
    expect(parseModes({ available: false })).toBeNull();
    expect(parseModes({ available: true, button: { form: { name: "required", phone: "optional" } } })).toEqual({ name: "required", email: "off", phone: "optional" });
  });
});
