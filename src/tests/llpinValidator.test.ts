
import { describe, it, expect } from "vitest";
import { normalizeLLPIN, validateLLPIN } from "../utils/llpinValidator";

describe("LLPIN Validator", () => {
  it("should convert lowercase input to uppercase", () => {
    expect(normalizeLLPIN("aab1234")).toBe("AAB1234");
  });

  it("should accept a seven-character alphanumeric LLPIN", () => {
    expect(validateLLPIN("AAB1234").isValid).toBe(true);
  });

  it("should reject an invalid LLPIN format", () => {
    expect(validateLLPIN("ABC123").isValid).toBe(false);
  });

  it("should reject empty input", () => {
    expect(validateLLPIN("").isValid).toBe(false);
  });
});
