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

  if (!/^[A-Z0-9]{7}$/.test(llpin)) {
    return {
      llpin,
      isValid: false,
      message: `Invalid LLPIN format. Expected 7 alphanumeric characters; received ${llpin.length} characters.`,
      unavailableDetails,
    };
  }

  return {
    llpin,
    isValid: true,
    message:
      "LLPIN format matches the assumed 7-character pattern. Official MCA registration has not been verified.",
    unavailableDetails,
  };
}