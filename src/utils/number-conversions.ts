/**
 * Detects if a string follows Indian number format
 * Indian format: First 3 digits from right, then groups of 2
 * Example: "1,00,000" or "1,00,00,000"
 */
const isIndianFormat = (str: string): boolean => {
  const parts = str.split(",");
  if (parts.length < 2) return false;

  // Last part (rightmost) should be 3 digits
  const lastPart = parts[parts.length - 1];
  if (lastPart.length !== 3) return false;

  // All other parts should be 2 digits
  for (let i = 0; i < parts.length - 1; i++) {
    if (parts[i].length !== 2) return false;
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
export const toIntl = <T extends number | string | bigint>(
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

    // Split into integer and decimal parts
    const [integerPart, decimalPart] = trimmed.split(".");
    const isNegative = integerPart.startsWith("-");
    const absIntegerPart = isNegative ? integerPart.slice(1) : integerPart;

    // Check if it's already in Indian format
    const hasCommas = absIntegerPart.includes(",");
    let numericValue: string;

    if (hasCommas && isIndianFormat(absIntegerPart)) {
      // Remove commas and get the actual number
      numericValue = absIntegerPart.replace(/,/g, "");
    } else if (hasCommas) {
      // Might be international format or invalid, try to parse
      numericValue = absIntegerPart.replace(/,/g, "");
    } else {
      // No commas, use as-is
      numericValue = absIntegerPart;
    }

    // Validate numeric value
    if (!/^\d+$/.test(numericValue)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return null as any;
    }

    // Check if it's a big number (needs BigInt handling)
    const isBigNumber = numericValue.length > 15;

    // Format in international style
    let formattedInteger: string;

    if (isBigNumber) {
      // Use string manipulation for big numbers
      const digits = numericValue.split("").reverse();
      const groups: string[] = [];

      for (let i = 0; i < digits.length; i += 3) {
        groups.push(
          digits
            .slice(i, i + 3)
            .reverse()
            .join(""),
        );
      }

      formattedInteger = groups.reverse().join(",");
    } else {
      // Use Number formatting for regular numbers
      const num = Number(numericValue);
      if (!Number.isFinite(num)) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return null as any;
      }
      formattedInteger = num.toLocaleString("en-US");
    }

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

    // Split into integer and decimal parts
    const numStr = input.toString();
    const [integerPart, decimalPart] = numStr.split(".");
    const isNegative = integerPart.startsWith("-");
    const absIntegerPart = isNegative ? integerPart.slice(1) : integerPart;

    // Check if it's a big number (needs BigInt handling)
    const isBigNumber = absIntegerPart.length > 15;

    // Format in international style
    let formattedInteger: string;

    if (isBigNumber) {
      // Use string manipulation for big numbers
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

      formattedInteger = groups.reverse().join(",");
    } else {
      // Use Number formatting for regular numbers
      const num = Number(absIntegerPart);
      formattedInteger = num.toLocaleString("en-US");
    }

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
