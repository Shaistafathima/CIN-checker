
export interface LLPINResult {
  llpin: string;
  isValid: boolean;
  message: string;
}

export function normalizeLLPIN(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, "");
}

export function validateLLPIN(input: string): LLPINResult {
  const llpin = normalizeLLPIN(input);

  if (!llpin) {
    return {
      llpin,
      isValid: false,
      message: "Please enter an LLPIN."
    };
  }

  const pattern = /^[A-Z0-9]{7}$/;

  if (!pattern.test(llpin)) {
    return {
      llpin,
      isValid: false,
      message: "Invalid LLPIN format. Expected 7 alphanumeric characters."
    };
  }

  return {
    llpin,
    isValid: true,
    message: "LLPIN format is valid. Official registration has not been verified."
  };
}
