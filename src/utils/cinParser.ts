
export interface CINResult {
  cin: string;
  isValid: boolean;
  message: string;
  listingStatus?: string;
  industryCode?: string;
  stateCode?: string;
  stateName?: string;
  incorporationYear?: string;
  companyType?: string;
  companyTypeName?: string;
  registrationNumber?: string;
}

const STATE_NAMES: Record<string, string> = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Daman and Diu (historical code)",
  DL: "Delhi",
  DN: "Dadra and Nagar Haveli (historical code)",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TR: "Tripura",
  TS: "Telangana",
  UK: "Uttarakhand",
  UP: "Uttar Pradesh",
  WB: "West Bengal",
};

const COMPANY_TYPES: Record<string, string> = {
  PLC: "Public Limited Company",
  PTC: "Private Limited Company",
};

export function normalizeCIN(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, "");
}

export function validateCIN(input: string): CINResult {
  const cin = normalizeCIN(input);

  if (!cin) {
    return { cin, isValid: false, message: "Empty input." };
  }

  if (cin.length !== 21) {
    return {
      cin,
      isValid: false,
      message: `Expected 21 characters; received ${cin.length}.`,
    };
  }

  const listingCode = cin[0];
  const industryCode = cin.slice(1, 6);
  const stateCode = cin.slice(6, 8);
  const incorporationYear = cin.slice(8, 12);
  const companyType = cin.slice(12, 15);
  const registrationNumber = cin.slice(15, 21);

  if (!["L", "U"].includes(listingCode)) {
    return {
      cin,
      isValid: false,
      message: "Invalid listing-status code. Expected L or U.",
    };
  }

  if (!/^\d{5}$/.test(industryCode)) {
    return {
      cin,
      isValid: false,
      message: "Industry code must contain exactly 5 digits.",
    };
  }

  if (!STATE_NAMES[stateCode]) {
    return {
      cin,
      isValid: false,
      message: `Unrecognised state/jurisdiction code: ${stateCode}.`,
    };
  }

  if (!/^\d{4}$/.test(incorporationYear)) {
    return {
      cin,
      isValid: false,
      message: "Incorporation year must contain exactly 4 digits.",
    };
  }

  if (Number(incorporationYear) > new Date().getFullYear()) {
    return {
      cin,
      isValid: false,
      message: "Incorporation year cannot be in the future.",
    };
  }

  if (!/^[A-Z]{3}$/.test(companyType)) {
    return {
      cin,
      isValid: false,
      message: "Company type code must contain 3 letters.",
    };
  }

  if (!/^\d{6}$/.test(registrationNumber)) {
    return {
      cin,
      isValid: false,
      message: "Registration number must contain exactly 6 digits.",
    };
  }

  return {
    cin,
    isValid: true,
    message: "CIN structure is valid. MCA registration has not been verified.",
    listingStatus: listingCode === "L" ? "Listed" : "Unlisted",
    industryCode,
    stateCode,
    stateName: STATE_NAMES[stateCode],
    incorporationYear,
    companyType,
    companyTypeName:
      COMPANY_TYPES[companyType] ?? "Full meaning not verified",
    registrationNumber,
  };
}
