import { convertToIndianFormat } from "./utils/number-conversions";
// ===============================
// International string inputs
// ===============================

// Basic conversions
console.log(convertToIndianFormat("0"), "=> expected: 0");
console.log(convertToIndianFormat("5"), "=> expected: 5");
console.log(convertToIndianFormat("10"), "=> expected: 10");
console.log(convertToIndianFormat("100"), "=> expected: 100");
console.log(convertToIndianFormat("1,000"), "=> expected: 1,000");
console.log(convertToIndianFormat("10,000"), "=> expected: 10,000");
console.log(convertToIndianFormat("100,000"), "=> expected: 1,00,000");
console.log(convertToIndianFormat("1,000,000"), "=> expected: 10,00,000");
console.log(convertToIndianFormat("10,000,000"), "=> expected: 1,00,00,000");

// Lakhs & Crores boundaries
console.log(convertToIndianFormat("100,000"), "=> expected: 1,00,000");
console.log(convertToIndianFormat("999,999"), "=> expected: 9,99,999");
console.log(convertToIndianFormat("1,000,000"), "=> expected: 10,00,000");
console.log(convertToIndianFormat("9,999,999"), "=> expected: 99,99,999");
console.log(convertToIndianFormat("10,000,000"), "=> expected: 1,00,00,000");
console.log(convertToIndianFormat("123,456,789"), "=> expected: 12,34,56,789");
// Large numbers
console.log(convertToIndianFormat("1,000,000,000"), "=> expected: 1,00,00,00,000");
console.log(convertToIndianFormat("10,000,000,000"), "=> expected: 10,00,00,00,000");
console.log(convertToIndianFormat("987,654,321,098"), "=> expected: 9,87,65,43,21,098");

// Decimal numbers
console.log(convertToIndianFormat("1,234.56"), "=> expected: 1,234.56");
console.log(convertToIndianFormat("100,000.75"), "=> expected: 1,00,000.75");
console.log(convertToIndianFormat("12,345,678.9"), "=> expected: 1,23,45,678.9");
console.log(convertToIndianFormat("12,345,678.901"), "=> expected: 1,23,45,678.901");

// Leading zeros
console.log(convertToIndianFormat("000"), "=> expected: 0");
console.log(convertToIndianFormat("001,000"), "=> expected: 1,000");
console.log(convertToIndianFormat("000,100,000"), "=> expected: 1,00,000");

// Negative numbers
console.log(convertToIndianFormat("-1,000"), "=> expected: -1,000");
console.log(convertToIndianFormat("-100,000"), "=> expected: -1,00,000");
console.log(convertToIndianFormat("-12,345,678.9"), "=> expected: -1,23,45,678.9");
// Basic conversions
console.log(convertToIndianFormat(0), "=> expected: 0");
console.log(convertToIndianFormat(5), "=> expected: 5");
console.log(convertToIndianFormat(10), "=> expected: 10");
console.log(convertToIndianFormat(100), "=> expected: 100");
console.log(convertToIndianFormat(1000), "=> expected: 1,000");
console.log(convertToIndianFormat(10000), "=> expected: 10,000");
console.log(convertToIndianFormat(100000), "=> expected: 1,00,000");
console.log(convertToIndianFormat(1000000), "=> expected: 10,00,000");
console.log(convertToIndianFormat(10000000), "=> expected: 1,00,00,000");

// Lakhs & Crores boundaries
console.log(convertToIndianFormat(100000), "=> expected: 1,00,000");
console.log(convertToIndianFormat(999999), "=> expected: 9,99,999");
console.log(convertToIndianFormat(1000000), "=> expected: 10,00,000");
console.log(convertToIndianFormat(9999999), "=> expected: 99,99,999");
console.log(convertToIndianFormat(10000000), "=> expected: 1,00,00,000");
console.log(convertToIndianFormat(123456789), "=> expected: 12,34,56,789");

// Large numbers
console.log(convertToIndianFormat(1000000000), "=> expected: 1,00,00,00,000");
console.log(convertToIndianFormat(10000000000), "=> expected: 10,00,00,00,000");
console.log(convertToIndianFormat(987654321098), "=> expected: 9,87,65,43,21,098");

// Decimal numbers
console.log(convertToIndianFormat(1234.56), "=> expected: 1,234.56");
console.log(convertToIndianFormat(100000.75), "=> expected: 1,00,000.75");
console.log(convertToIndianFormat(12345678.9), "=> expected: 1,23,45,678.9");
console.log(convertToIndianFormat(12345678.901), "=> expected: 1,23,45,678.901");

// String inputs (if supported)
console.log(convertToIndianFormat("100000"), "=> expected: 1,00,000");
console.log(convertToIndianFormat("1234567.89"), "=> expected: 12,34,567.89");
console.log(convertToIndianFormat("00100000"), "=> expected: 1,00,000");

// Negative numbers
console.log(convertToIndianFormat(-1000), "=> expected: -1,000");
console.log(convertToIndianFormat(-100000), "=> expected: -1,00,000");
console.log(convertToIndianFormat(-12345678.9), "=> expected: -1,23,45,678.9");
