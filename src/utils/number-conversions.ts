/**
 * Detects if a string follows Indian number format
 * Indian format: First 3 digits from right, then groups of 2
 * The first part (leftmost) can be 1-2 digits, all other parts must be 2 digits
 * Example: "1,00,000" or "1,00,00,000" or "10,00,000"
 */
const isIndianFormat = (str: string): boolean => {
  const parts = str.split(",");
  if (parts.length < 2) return false;

  // Last part (rightmost) should be 3 digits
  const lastPart = parts[parts.length - 1];
  if (lastPart.length !== 3) return false;

  // First part (leftmost) can be 1-2 digits
  const firstPart = parts[0];
  if (firstPart.length < 1 || firstPart.length > 3) return false;

  // All other parts (between first and last) should be 2 digits
  for (let i = 1; i < parts.length - 1; i++) {
    if (parts[i].length !== 2) return false;
  }

  return true;
};

/**
 * Detects if a string follows International number format
 * International format: Groups of 3 digits from right
 * Example: "100,000" or "1,000,000"
 */
const isInternationalFormat = (str: string): boolean => {
  const parts = str.split(",");
  if (parts.length < 2) return false;

  // All parts should be 3 digits, except possibly the first part
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (i === 0) {
      // First part can be 1-3 digits
      if (part.length < 1 || part.length > 3) return false;
    } else {
      // All other parts must be exactly 3 digits
      if (part.length !== 3) return false;
    }
  }

  return true;
};

/**
 * Converts Indian number system format to International number system format
 *
 * Indian system: Groups of 2 digits after the first 3 digits from right
 * Example: 1,00,000 (Indian) -> 100,000 (International)
 * Example: 1,00,00,000 (Indian) -> 10,000,000 (International)
 *
 * @param input - Number, string, or BigInt in Indian format
 * @returns String (for number/string input), BigInt (for BigInt input), or null if invalid
 */
export const convertToInternationalFormat = <T extends number | string | bigint>(
  input: T,
): T extends bigint ? bigint : string | null => {
  // Handle null, undefined, or empty string
  if (input === null || input === undefined || (typeof input === "string" && input.trim() === "")) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return null as any;
  }

  // Handle BigInt - return as-is since BigInt doesn't have comma formatting
  if (typeof input === "bigint") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return input as any;
  }

  // Process string input
  if (typeof input === "string") {
    const trimmed = input.trim();

    // Check for multiple decimal points
    const decimalCount = (trimmed.match(/\./g) || []).length;
    if (decimalCount > 1) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return null as any;
    }

    // Split into integer and decimal parts
    const [integerPart, decimalPart] = trimmed.split(".");
    const isNegative = integerPart.startsWith("-");
    const absIntegerPart = isNegative ? integerPart.slice(1) : integerPart;

    // Check if integer part is empty (string starting with decimal or only decimal point)
    if (absIntegerPart === "") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return null as any;
    }

    // Check if string ends with decimal point (empty decimal part)
    // If trimmed includes ".", then split will always return at least 2 elements
    // So decimalPart will be "" (empty string) if there's nothing after the decimal
    if (trimmed.includes(".") && decimalPart === "") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return null as any;
    }

    // Check if it's already in Indian format
    const hasCommas = absIntegerPart.includes(",");
    let numericValue: string;

    if (hasCommas && isIndianFormat(absIntegerPart)) {
      // Remove commas and get the actual number
      numericValue = absIntegerPart.replace(/,/g, "");
    } else if (hasCommas) {
      // Check if it's international format, otherwise invalid
      if (isInternationalFormat(absIntegerPart)) {
        numericValue = absIntegerPart.replace(/,/g, "");
      } else {
        // Invalid comma placement
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return null as any;
      }
    } else {
      // No commas, use as-is
      numericValue = absIntegerPart;
    }

    // Validate numeric value
    if (!/^\d+$/.test(numericValue)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return null as any;
    }

    // Strip leading zeros, but keep at least one digit (so "000" becomes "0")
    const normalizedValue = numericValue.replace(/^0+/, "") || "0";

    // Format in international style using string manipulation to avoid precision loss
    const digits = normalizedValue.split("").reverse();
    const groups: string[] = [];

    for (let i = 0; i < digits.length; i += 3) {
      groups.push(
        digits
          .slice(i, i + 3)
          .reverse()
          .join(""),
      );
    }

    const formattedInteger = groups.reverse().join(",");

    // Add negative sign if needed
    const finalInteger = isNegative ? `-${formattedInteger}` : formattedInteger;

    // Combine with decimal part if exists
    const result = decimalPart ? `${finalInteger}.${decimalPart}` : finalInteger;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return result as any;
  }

  // Process number input
  if (typeof input === "number") {
    // Check for NaN or Infinity
    if (!Number.isFinite(input)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return null as any;
    }

    // Convert number to string to preserve precision
    // For very large numbers or numbers with many decimal places, we need to be careful
    const numStr = input.toString();
    const [integerPart, decimalPart] = numStr.split(".");
    const isNegative = integerPart.startsWith("-");
    const absIntegerPart = isNegative ? integerPart.slice(1) : integerPart;

    // Format in international style using string manipulation to avoid precision loss
    const digits = absIntegerPart.split("").reverse();
    const groups: string[] = [];

    for (let i = 0; i < digits.length; i += 3) {
      groups.push(
        digits
          .slice(i, i + 3)
          .reverse()
          .join(""),
      );
    }

    const formattedInteger = groups.reverse().join(",");

    // Add negative sign if needed
    const finalInteger = isNegative ? `-${formattedInteger}` : formattedInteger;

    // Combine with decimal part if exists
    const result = decimalPart ? `${finalInteger}.${decimalPart}` : finalInteger;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return result as any;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return null as any;
};

/**
 * Converts International number system format to Indian number system format
 *
 * International system: Groups of 3 digits from right
 * Indian system: First 3 digits from right, then groups of 2 digits
 * Example: 100,000 (International) -> 1,00,000 (Indian)
 * Example: 10,000,000 (International) -> 1,00,00,000 (Indian)
 *
 * @param input - Number, string, or BigInt in International format (or plain number)
 * @returns String (for number/string input), BigInt (for BigInt input), or null if invalid
 */
export const convertToIndianFormat = <T extends number | string | bigint>(
  input: T,
): T extends bigint ? bigint : string | null => {
  // Handle null, undefined, or empty string
  if (input === null || input === undefined || (typeof input === "string" && input.trim() === "")) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return null as any;
  }

  // Handle BigInt - return as-is since BigInt doesn't have comma formatting
  if (typeof input === "bigint") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return input as any;
  }

  // Process string input
  if (typeof input === "string") {
    const trimmed = input.trim();

    // Check for multiple decimal points
    const decimalCount = (trimmed.match(/\./g) || []).length;
    if (decimalCount > 1) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return null as any;
    }

    // Split into integer and decimal parts
    const [integerPart, decimalPart] = trimmed.split(".");
    const isNegative = integerPart.startsWith("-");
    const absIntegerPart = isNegative ? integerPart.slice(1) : integerPart;

    // Check if integer part is empty (string starting with decimal or only decimal point)
    if (absIntegerPart === "") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return null as any;
    }

    // Check if string ends with decimal point (empty decimal part)
    if (trimmed.includes(".") && decimalPart === "") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return null as any;
    }

    // Check if it has commas
    const hasCommas = absIntegerPart.includes(",");
    let numericValue: string;

    if (hasCommas) {
      // Check if it's already in Indian format, return as-is
      if (isIndianFormat(absIntegerPart)) {
        // Already in Indian format, return as-is (with decimal if exists)
        const result = decimalPart ? `${integerPart}.${decimalPart}` : integerPart;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return result as any;
      }
      // Check if it's international format
      if (isInternationalFormat(absIntegerPart)) {
        numericValue = absIntegerPart.replace(/,/g, "");
      } else {
        // Invalid comma placement
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return null as any;
      }
    } else {
      // No commas, use as-is
      numericValue = absIntegerPart;
    }

    // Validate numeric value
    if (!/^\d+$/.test(numericValue)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return null as any;
    }

    // Strip leading zeros, but keep at least one digit (so "000" becomes "0")
    const normalizedValue = numericValue.replace(/^0+/, "") || "0";

    // Format in Indian style: last 3 digits, then groups of 2
    const digits = normalizedValue.split("").reverse();
    const groups: string[] = [];

    // First group: last 3 digits (if available)
    if (digits.length > 0) {
      const firstGroup = digits.slice(0, Math.min(3, digits.length)).reverse().join("");
      groups.push(firstGroup);
    }

    // Remaining groups: groups of 2 digits
    for (let i = 3; i < digits.length; i += 2) {
      const group = digits
        .slice(i, i + 2)
        .reverse()
        .join("");
      groups.push(group);
    }

    const formattedInteger = groups.reverse().join(",");

    // Add negative sign if needed
    const finalInteger = isNegative ? `-${formattedInteger}` : formattedInteger;

    // Combine with decimal part if exists
    const result = decimalPart ? `${finalInteger}.${decimalPart}` : finalInteger;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return result as any;
  }

  // Process number input
  if (typeof input === "number") {
    // Check for NaN or Infinity
    if (!Number.isFinite(input)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return null as any;
    }

    // Convert number to string to preserve precision
    const numStr = input.toString();
    const [integerPart, decimalPart] = numStr.split(".");
    const isNegative = integerPart.startsWith("-");
    const absIntegerPart = isNegative ? integerPart.slice(1) : integerPart;

    // Format in Indian style: last 3 digits, then groups of 2
    const digits = absIntegerPart.split("").reverse();
    const groups: string[] = [];

    // First group: last 3 digits (if available)
    if (digits.length > 0) {
      const firstGroup = digits.slice(0, Math.min(3, digits.length)).reverse().join("");
      groups.push(firstGroup);
    }

    // Remaining groups: groups of 2 digits
    for (let i = 3; i < digits.length; i += 2) {
      const group = digits
        .slice(i, i + 2)
        .reverse()
        .join("");
      groups.push(group);
    }

    const formattedInteger = groups.reverse().join(",");

    // Add negative sign if needed
    const finalInteger = isNegative ? `-${formattedInteger}` : formattedInteger;

    // Combine with decimal part if exists
    const result = decimalPart ? `${finalInteger}.${decimalPart}` : finalInteger;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return result as any;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return null as any;
};
