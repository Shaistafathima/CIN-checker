
import { describe, it, expect } from "vitest";
import { normalizeLLPIN, validateLLPIN } from "../utils/llpinValidator";

describe("LLPIN Validator", () => {
  it("should convert lowercase input to uppercase", () => {
    expect(normalizeLLPIN("aab-1234")).toBe("AAB-1234");
  });

  it("should accept the AAA-1234 format", () => {
    expect(validateLLPIN("AAA-1234").isValid).toBe(true);
  });

  it("should reject LLPIN input without a hyphen", () => {
    expect(validateLLPIN("AAB1234").isValid).toBe(false);
  });

  it("should reject an invalid LLPIN format", () => {
    expect(validateLLPIN("ABC-123").isValid).toBe(false);
  });

  it("should reject empty input", () => {
    expect(validateLLPIN("").isValid).toBe(false);
  });
});
