
import { describe, it, expect } from "vitest";
import { normalizeCIN, validateCIN } from "../utils/cinParser";

describe("CIN Checker", () => {
  it("should convert lowercase CIN to uppercase", () => {
    expect(normalizeCIN("l17110mh1973plc019786"))
      .toBe("L17110MH1973PLC019786");
  });

  it("should reject an empty CIN", () => {
    expect(validateCIN("").isValid).toBe(false);
  });

  it("should reject an incorrect length", () => {
    expect(validateCIN("L17110MH1973PLC").isValid)
      .toBe(false);
  });

  it("should recognize a structurally valid CIN", () => {
    expect(validateCIN("L17110MH1973PLC019786").isValid)
      .toBe(true);
  });

  it("should reject a CIN with a future incorporation year", () => {
    const futureYear = new Date().getFullYear() + 1;
    const cin = `L17110MH${futureYear}PLC019786`;

    expect(validateCIN(cin).isValid).toBe(false);
    expect(validateCIN(cin).message)
      .toBe("Incorporation year cannot be in the future.");
  });
});
