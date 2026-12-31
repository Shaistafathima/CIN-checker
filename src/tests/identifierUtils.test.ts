
import { describe, it, expect } from "vitest";
import {
  normalizeIdentifier,
  detectIdentifierType,
  findDuplicateIndexes,
  getCollapsedErrorReason,
} from "../utils/identifierUtils";

describe("Identifier Utilities", () => {
  it("should automatically recognise an LLPIN", () => {
    expect(detectIdentifierType("AAA-1234")).toBe("LLPIN");
  });

  it("should automatically recognise a CIN", () => {
    expect(detectIdentifierType("L17110MH1973PLC019786")).toBe("CIN");
  });

  it("should label unrecognised input", () => {
    expect(detectIdentifierType("INVALID123")).toBe("Unrecognised");
  });

  it("should convert input to uppercase", () => {
    expect(normalizeIdentifier("aaa-1234")).toBe("AAA-1234");
  });

  it("should flag duplicate identifiers regardless of case", () => {
    const entries = [
      "AAA-1234",
      "L17110MH1973PLC019786",
      "aaa-1234",
    ];

    expect(findDuplicateIndexes(entries)).toEqual([2]);
  });

  it("should show the error reason for collapsed invalid cards", () => {
    expect(
      getCollapsedErrorReason(false, "Invalid CIN length.")
    ).toBe("Invalid CIN length.");
  });
});
