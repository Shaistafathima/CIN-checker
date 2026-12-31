
export type IdentifierType = "CIN" | "LLPIN" | "Unrecognised";

export function normalizeIdentifier(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, "");
}

export function detectIdentifierType(input: string): IdentifierType {
  const value = normalizeIdentifier(input);

  if (/^[A-Z]{3}-\d{4}$/.test(value)) {
    return "LLPIN";
  }

  // Route CIN-shaped entries to the CIN validator,
  // including malformed CINs that need a specific error.
  if (/^[UL]/.test(value) || value.length === 21) {
    return "CIN";
  }

  return "Unrecognised";
}

export function findDuplicateIndexes(numbers: string[]): number[] {
  const seen = new Set<string>();
  const duplicates: number[] = [];

  numbers.forEach((number, index) => {
    const normalized = normalizeIdentifier(number);

    if (seen.has(normalized)) {
      duplicates.push(index);
    } else {
      seen.add(normalized);
    }
  });

  return duplicates;
}

export function getCollapsedErrorReason(
  isValid: boolean,
  message: string
): string {
  return isValid ? "" : message;
}
