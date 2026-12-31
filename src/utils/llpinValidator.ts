
export interface LLPINResult {
  llpin: string;
  isValid: boolean;
  message: string;
  unavailableDetails: string[];
}

export function normalizeLLPIN(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, "");
}

export function validateLLPIN(input: string): LLPINResult {
  const llpin = normalizeLLPIN(input);

  const unavailableDetails = [
    "Company/LLP name",
    "Listed or unlisted status",
    "State or jurisdiction",
    "Incorporation year",
    "Full company type",
  ];

  if (!llpin) {
    return {
      llpin,
      isValid: false,
      message: "Empty input.",
      unavailableDetails,
    };
  }

  if (!/^[A-Z]{3}-\d{4}$/.test(llpin)) {
    return {
      llpin,
      isValid: false,
      message: "Invalid LLPIN format. Expected 3 letters, a hyphen, and 4 digits (AAA-1234).",
      unavailableDetails,
    };
  }

  return {
    llpin,
    isValid: true,
    message: "LLPIN matches the requested format. Official MCA registration has not been verified.",
    unavailableDetails,
  };
}
