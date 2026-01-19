import { describe, it, expect } from "vitest";
import convertToIndianFormat from "../../src/plugins/convertToIndianFormat";

describe("convertToIndian (International → Indian number formatting)", () => {
  describe("1) Basic valid numbers", () => {
    it.each([
      ["1", "1"],
      ["12", "12"],
      ["123", "123"],
      ["1,234", "1,234"],
      ["12,345", "12,345"],
      ["123,456", "1,23,456"],
      ["1,234,567", "12,34,567"],
      ["12,345,678", "1,23,45,678"],
      ["123,456,789", "12,34,56,789"],
      ["1,234,567,890", "1,23,45,67,890"],
    ])("formats %s -> %s", (input, expected) => {
      expect(convertToIndianFormat(input)).toBe(expected);
    });
  });

  describe("2) Without commas (raw numbers)", () => {
    it.each([
      ["1234", "1,234"],
      ["12345", "12,345"],
      ["123456", "1,23,456"],
      ["1234567", "12,34,567"],
      ["12345678", "1,23,45,678"],
      ["123456789", "12,34,56,789"],
    ])("formats %s -> %s", (input, expected) => {
      expect(convertToIndianFormat(input)).toBe(expected);
    });
  });

  describe("3) Decimal numbers", () => {
    it.each([
      ["1234.56", "1,234.56"],
      ["123456.78", "1,23,456.78"],
      ["1234567.89", "12,34,567.89"],
      ["123456789.123", "12,34,56,789.123"],
      // keep decimal as-is, even if trailing zeros exist in string form
      ["1234567.8900", "12,34,567.8900"],
      ["0.00", "0.00"],
      ["000123.4500", "123.4500"],
    ])("formats %s -> %s", (input, expected) => {
      expect(convertToIndianFormat(input)).toBe(expected);
    });
  });

  describe("4) Negative numbers", () => {
    it.each([
      ["-1234", "-1,234"],
      ["-123456", "-1,23,456"],
      ["-1234567.89", "-12,34,567.89"],
    ])("formats %s -> %s", (input, expected) => {
      expect(convertToIndianFormat(input)).toBe(expected);
    });
  });

  describe("5) Zero & leading-zero normalization", () => {
    it.each([
      ["0", "0"],
      ["00", "0"],
      ["000", "0"],
      ["000123456", "1,23,456"],
      ["000001", "1"],
      ["1000", "1,000"],
      ["100000", "1,00,000"],
      ["10000000", "1,00,00,000"],
    ])("formats %s -> %s", (input, expected) => {
      expect(convertToIndianFormat(input)).toBe(expected);
    });
  });

  describe("6) Very large numbers", () => {
    it.each([
      ["1000000000", "1,00,00,00,000"],
      ["999999999999", "9,99,99,99,99,999"],
    ])("formats %s -> %s", (input, expected) => {
      expect(convertToIndianFormat(input)).toBe(expected);
    });
  });

  describe("7) Accept number inputs too", () => {
    it.each([
      [1, "1"],
      [12, "12"],
      [123, "123"],
      [1234, "1,234"],
      [123456, "1,23,456"],
      [1234567, "12,34,567"],
      [-123456, "-1,23,456"],
      [0, "0"],
    ])("formats %s -> %s", (input, expected) => {
      expect(convertToIndianFormat(input)).toBe(expected);
    });

    it("handles numbers with decimals (note: JS may drop trailing zeros)", () => {
      expect(convertToIndianFormat(1234567.89)).toBe("12,34,567.89");
    });
  });
});
