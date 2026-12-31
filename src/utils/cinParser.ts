
export interface CINResult {
  cin: string;
  isValid: boolean;
  listingStatus?: string;
  industryCode?: string;
  stateCode?: string;
  incorporationYear?: string;
  companyType?: string;
  registrationNumber?: string;
  message: string;
}

export function normalizeCIN(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, "");
}

const VALID_STATE_CODES = [
  "AN", "AP", "AR", "AS", "BR", "CH", "CG", "DD",
  "DL", "DN", "GA", "GJ", "HP", "HR", "JH", "JK",
  "KA", "KL", "LA", "LD", "MH", "ML", "MN", "MP",
  "MZ", "NL", "OD", "PB", "PY", "RJ", "SK", "TN",
  "TR", "TS", "UK", "UP", "WB"
];

const VALID_LISTING_STATUS = ["L", "U"];

const VALID_COMPANY_TYPES = [
  "PLC", "PTC", "GOI", "NPL"
];

export function validateCIN(input: string): CINResult {
  const cin = normalizeCIN(input);

  if (!cin) {
    return {
      cin,
      isValid: false,
      message: "Please enter a CIN."
    };
  }

  if (cin.length !== 21) {
    return {
      cin,
      isValid: false,
      message: "CIN must contain exactly 21 characters."
    };
  }

  const listingStatus = cin[0];
  const industryCode = cin.slice(1, 6);
  const stateCode = cin.slice(6, 8);
  const incorporationYear = cin.slice(8, 12);
  const companyType = cin.slice(12, 15);
  const registrationNumber = cin.slice(15, 21);

  if (!VALID_LISTING_STATUS.includes(listingStatus)) {
    return { cin, isValid: false, message: "Invalid listing status." };
  }

  if (!/^\d{5}$/.test(industryCode)) {
    return { cin, isValid: false, message: "Invalid industry code format." };
  }

  if (!VALID_STATE_CODES.includes(stateCode)) {
    return { cin, isValid: false, message: "Invalid state code." };
  }

  if (!/^\d{4}$/.test(incorporationYear)) {
    return { cin, isValid: false, message: "Invalid incorporation year." };
  }

  if (!VALID_COMPANY_TYPES.includes(companyType)) {
    return { cin, isValid: false, message: "Invalid company type." };
  }

  if (!/^\d{6}$/.test(registrationNumber)) {
    return { cin, isValid: false, message: "Invalid registration number format." };
  }

  return {
    cin,
    isValid: true,
    listingStatus: listingStatus === "L" ? "Listed" : "Unlisted",
    industryCode,
    stateCode,
    incorporationYear,
    companyType,
    registrationNumber,
    message: "CIN structure is valid. Official registration has not been verified."
  };
}
