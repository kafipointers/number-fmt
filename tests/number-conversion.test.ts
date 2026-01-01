import { expect, test, describe } from "vitest";
import { convertToInternationalFormat } from "../src/utils/number-conversions";

describe("convertToInternationalFormat", () => {
  describe("null, undefined, and empty inputs", () => {
    test("should return null for null input", () => {
      // @ts-expect-error - Testing null input which is not in the type signature
      expect(convertToInternationalFormat(null)).toBeNull();
    });

    test("should return null for undefined input", () => {
      // @ts-expect-error - Testing undefined input which is not in the type signature
      expect(convertToInternationalFormat(undefined)).toBeNull();
    });

    test("should return null for empty string", () => {
      expect(convertToInternationalFormat("")).toBeNull();
    });

    test("should return null for whitespace-only string", () => {
      expect(convertToInternationalFormat("   ")).toBeNull();
    });

    test("should return null for tab-only string", () => {
      expect(convertToInternationalFormat("\t")).toBeNull();
    });

    test("should return null for newline-only string", () => {
      expect(convertToInternationalFormat("\n")).toBeNull();
    });
  });

  describe("BigInt inputs", () => {
    test("should return BigInt as-is for positive BigInt", () => {
      const input = BigInt("12345678901234567890");
      const result = convertToInternationalFormat(input);
      expect(result).toBe(input);
      expect(typeof result).toBe("bigint");
    });

    test("should return BigInt as-is for negative BigInt", () => {
      const input = BigInt("-12345678901234567890");
      const result = convertToInternationalFormat(input);
      expect(result).toBe(input);
      expect(typeof result).toBe("bigint");
    });

    test("should return BigInt as-is for zero BigInt", () => {
      const input = BigInt("0");
      const result = convertToInternationalFormat(input);
      expect(result).toBe(input);
      expect(typeof result).toBe("bigint");
    });
  });

  describe("string inputs - Indian format", () => {
    test("should convert simple Indian format (1,00,000)", () => {
      expect(convertToInternationalFormat("1,00,000")).toBe("100,000");
    });

    test("should convert Indian format with more groups (1,00,00,000)", () => {
      expect(convertToInternationalFormat("1,00,00,000")).toBe("10,000,000");
    });

    test("should convert Indian format (10,00,000)", () => {
      expect(convertToInternationalFormat("10,00,000")).toBe("1,000,000");
    });

    test("should convert Indian format (12,34,567)", () => {
      expect(convertToInternationalFormat("12,34,567")).toBe("1,234,567");
    });

    test("should convert Indian format (9,99,99,999)", () => {
      expect(convertToInternationalFormat("9,99,99,999")).toBe("99,999,999");
    });

    test("should convert large Indian format (1,00,00,00,00,000)", () => {
      // 100 billion in Indian format: 1,00,00,00,00,000 (1 kharab)
      expect(convertToInternationalFormat("1,00,00,00,00,000")).toBe("100,000,000,000");
    });

    test("should convert Indian format with decimal (10,00,000.50)", () => {
      expect(convertToInternationalFormat("10,00,000.50")).toBe("1,000,000.50");
    });

    test("should convert Indian format with decimal (1,00,000.123)", () => {
      expect(convertToInternationalFormat("1,00,000.123")).toBe("100,000.123");
    });

    test("should convert negative Indian format (-1,00,000)", () => {
      expect(convertToInternationalFormat("-1,00,000")).toBe("-100,000");
    });

    test("should convert negative Indian format with decimal (-10,00,000.50)", () => {
      expect(convertToInternationalFormat("-10,00,000.50")).toBe("-1,000,000.50");
    });
  });

  describe("string inputs - international format", () => {
    test("should handle already international format (100,000)", () => {
      expect(convertToInternationalFormat("100,000")).toBe("100,000");
    });

    test("should handle international format (1,000,000)", () => {
      expect(convertToInternationalFormat("1,000,000")).toBe("1,000,000");
    });

    test("should handle international format with decimal (1,000,000.50)", () => {
      expect(convertToInternationalFormat("1,000,000.50")).toBe("1,000,000.50");
    });

    test("should handle negative international format (-100,000)", () => {
      expect(convertToInternationalFormat("-100,000")).toBe("-100,000");
    });
  });

  describe("string inputs - no commas", () => {
    test("should format number without commas (100000)", () => {
      expect(convertToInternationalFormat("100000")).toBe("100,000");
    });

    test("should format number without commas (1000000)", () => {
      expect(convertToInternationalFormat("1000000")).toBe("1,000,000");
    });

    test("should format number without commas (0)", () => {
      expect(convertToInternationalFormat("0")).toBe("0");
    });

    test("should format number without commas (20)", () => {
      expect(convertToInternationalFormat("20")).toBe("20");
    });

    test("should format number without commas (100)", () => {
      expect(convertToInternationalFormat("100")).toBe("100");
    });

    test("should format number with decimal (100000.50)", () => {
      expect(convertToInternationalFormat("100000.50")).toBe("100,000.50");
    });

    test("should format negative number (-100000)", () => {
      expect(convertToInternationalFormat("-100000")).toBe("-100,000");
    });

    test("should format negative number with decimal (-100000.50)", () => {
      expect(convertToInternationalFormat("-100000.50")).toBe("-100,000.50");
    });

    test("should handle single digit (1)", () => {
      expect(convertToInternationalFormat("1")).toBe("1");
    });

    test("should handle two digits (12)", () => {
      expect(convertToInternationalFormat("12")).toBe("12");
    });

    test("should handle three digits (123)", () => {
      expect(convertToInternationalFormat("123")).toBe("123");
    });

    test("should handle four digits (1234)", () => {
      expect(convertToInternationalFormat("1234")).toBe("1,234");
    });
  });

  describe("string inputs - very large numbers (>15 digits)", () => {
    test("should handle very large number (16 digits)", () => {
      const input = "1234567890123456";
      expect(convertToInternationalFormat(input)).toBe("1,234,567,890,123,456");
    });

    test("should handle very large number (20 digits)", () => {
      const input = "12345678901234567890";
      expect(convertToInternationalFormat(input)).toBe("12,345,678,901,234,567,890");
    });

    test("should handle very large number with decimal (16 digits)", () => {
      const input = "1234567890123456.789";
      expect(convertToInternationalFormat(input)).toBe("1,234,567,890,123,456.789");
    });

    test("should convert large Indian format (1,00,00,00,000)", () => {
      expect(convertToInternationalFormat("1,00,00,00,000")).toBe("1,000,000,000");
    });
  });

  describe("string inputs - edge cases with leading/trailing spaces", () => {
    test("should handle string with leading spaces", () => {
      expect(convertToInternationalFormat("  100000")).toBe("100,000");
    });

    test("should handle string with trailing spaces", () => {
      expect(convertToInternationalFormat("100000  ")).toBe("100,000");
    });

    test("should handle string with both leading and trailing spaces", () => {
      expect(convertToInternationalFormat("  100000  ")).toBe("100,000");
    });

    test("should handle Indian format with spaces", () => {
      expect(convertToInternationalFormat("  1,00,000  ")).toBe("100,000");
    });
  });

  describe("string inputs - invalid formats", () => {
    test("should return null for non-numeric string", () => {
      expect(convertToInternationalFormat("abc")).toBeNull();
    });

    test("should return null for string with letters and numbers", () => {
      expect(convertToInternationalFormat("123abc")).toBeNull();
    });

    test("should return null for string with special characters", () => {
      expect(convertToInternationalFormat("100$000")).toBeNull();
    });

    test("should return null for invalid comma placement", () => {
      expect(convertToInternationalFormat("1,000,00")).toBeNull();
    });

    test("should return null for multiple decimal points", () => {
      expect(convertToInternationalFormat("100.50.25")).toBeNull();
    });

    test("should return null for string starting with decimal", () => {
      expect(convertToInternationalFormat(".123")).toBeNull();
    });

    test("should return null for only decimal point", () => {
      expect(convertToInternationalFormat(".")).toBeNull();
    });

    test("should return null for string ending with decimal point", () => {
      expect(convertToInternationalFormat("100.")).toBeNull();
    });

    test("should return null for invalid Indian format (wrong group sizes)", () => {
      expect(convertToInternationalFormat("1,000,00")).toBeNull();
    });

    test("should return null for invalid Indian format (last part not 3 digits)", () => {
      expect(convertToInternationalFormat("1,00,00")).toBeNull();
    });
  });

  describe("number inputs - regular numbers", () => {
    test("should format zero", () => {
      expect(convertToInternationalFormat(0)).toBe("0");
    });

    test("should format positive integer (1)", () => {
      expect(convertToInternationalFormat(1)).toBe("1");
    });

    test("should format positive integer (100)", () => {
      expect(convertToInternationalFormat(100)).toBe("100");
    });

    test("should format positive integer (1000)", () => {
      expect(convertToInternationalFormat(1000)).toBe("1,000");
    });

    test("should format positive integer (100000)", () => {
      expect(convertToInternationalFormat(100000)).toBe("100,000");
    });

    test("should format positive integer (1234567)", () => {
      expect(convertToInternationalFormat(1234567)).toBe("1,234,567");
    });

    test("should format negative integer (-1)", () => {
      expect(convertToInternationalFormat(-1)).toBe("-1");
    });

    test("should format negative integer (-100000)", () => {
      expect(convertToInternationalFormat(-100000)).toBe("-100,000");
    });

    test("should format negative integer (-1234567)", () => {
      expect(convertToInternationalFormat(-1234567)).toBe("-1,234,567");
    });
  });

  describe("number inputs - decimal numbers", () => {
    test("should format decimal number (1.5)", () => {
      expect(convertToInternationalFormat(1.5)).toBe("1.5");
    });

    test("should format decimal number (100.5)", () => {
      expect(convertToInternationalFormat(100.5)).toBe("100.5");
    });

    test("should format decimal number (1000.5)", () => {
      expect(convertToInternationalFormat(1000.5)).toBe("1,000.5");
    });

    test("should format decimal number (100000.50)", () => {
      expect(convertToInternationalFormat(100000.5)).toBe("100,000.5");
    });

    test("should format negative decimal (-1.5)", () => {
      expect(convertToInternationalFormat(-1.5)).toBe("-1.5");
    });

    test("should format negative decimal (-100000.50)", () => {
      expect(convertToInternationalFormat(-100000.5)).toBe("-100,000.5");
    });

    test("should format number with many decimal places", () => {
      expect(convertToInternationalFormat(123456.789012)).toBe("123,456.789012");
    });
  });

  describe("number inputs - special values", () => {
    test("should return null for NaN", () => {
      expect(convertToInternationalFormat(NaN)).toBeNull();
    });

    test("should return null for Infinity", () => {
      expect(convertToInternationalFormat(Infinity)).toBeNull();
    });

    test("should return null for -Infinity", () => {
      expect(convertToInternationalFormat(-Infinity)).toBeNull();
    });
  });

  describe("number inputs - very large numbers (>15 digits)", () => {
    test("should handle very large number (16 digits)", () => {
      const input = 1234567890123456;
      expect(convertToInternationalFormat(input)).toBe("1,234,567,890,123,456");
    });

    test("should handle very large number (17 digits)", () => {
      // Note: JavaScript Number type has limited precision (~15-17 digits)
      // For precise handling of very large numbers, use string input instead
      // This test uses string input to avoid precision loss
      expect(convertToInternationalFormat("12345678901234567")).toBe("12,345,678,901,234,567");
    });

    test("should handle very large number with decimal", () => {
      // Note: JavaScript Number type has limited precision
      // For precise handling of very large numbers with decimals, use string input instead
      // This test uses string input to avoid precision loss
      expect(convertToInternationalFormat("1234567890123456.789")).toBe(
        "1,234,567,890,123,456.789",
      );
    });
  });

  describe("number inputs - edge cases", () => {
    test("should handle Number.MAX_SAFE_INTEGER", () => {
      const input = Number.MAX_SAFE_INTEGER;
      expect(convertToInternationalFormat(input)).toBe("9,007,199,254,740,991");
    });

    test("should handle Number.MIN_SAFE_INTEGER", () => {
      const input = Number.MIN_SAFE_INTEGER;
      expect(convertToInternationalFormat(input)).toBe("-9,007,199,254,740,991");
    });

    test("should handle very small decimal", () => {
      expect(convertToInternationalFormat(0.000001)).toBe("0.000001");
    });

    test("should handle very small negative decimal", () => {
      expect(convertToInternationalFormat(-0.000001)).toBe("-0.000001");
    });
  });

  describe("string inputs - leading zeros", () => {
    test("should handle number with leading zeros (00123)", () => {
      expect(convertToInternationalFormat("00123")).toBe("123");
    });

    test("should handle number with leading zeros (000100000)", () => {
      expect(convertToInternationalFormat("000100000")).toBe("100,000");
    });

    test("should handle Indian format with leading zeros (00,10,000)", () => {
      expect(convertToInternationalFormat("00,10,000")).toBe("10,000");
    });
  });

  describe("string inputs - decimal edge cases", () => {
    test("should handle decimal with no integer part (0.123)", () => {
      expect(convertToInternationalFormat("0.123")).toBe("0.123");
    });

    test("should handle negative decimal with no integer part (-0.123)", () => {
      expect(convertToInternationalFormat("-0.123")).toBe("-0.123");
    });

    test("should handle decimal with trailing zeros (100.00)", () => {
      expect(convertToInternationalFormat("100.00")).toBe("100.00");
    });

    test("should handle very long decimal part", () => {
      expect(convertToInternationalFormat("100.123456789012345")).toBe("100.123456789012345");
    });
  });
});
