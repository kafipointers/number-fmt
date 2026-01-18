import convertToIndianFormat from "./plugins/convertToIndianFormat";

export { default as convertToInternationalFormat } from "./plugins/convertToInternationalFormat";
export { default as convertToIndianFormat } from "./plugins/convertToIndianFormat";
console.log(convertToIndianFormat("123,456"));
console.log(convertToIndianFormat("1"));
console.log(convertToIndianFormat("12"));
console.log(convertToIndianFormat("123"));
console.log(convertToIndianFormat("12,345"));
console.log(convertToIndianFormat("1,234,567"));
console.log(convertToIndianFormat("12,345,678"));
console.log(convertToIndianFormat("123,456,789"));
console.log(convertToIndianFormat("1,234,567,890"));

console.log("--------------------------------");
console.log(convertToIndianFormat("1234"));
console.log(convertToIndianFormat("12345"));
console.log(convertToIndianFormat("123456"));
console.log(convertToIndianFormat("1234567"));
console.log(convertToIndianFormat("12345678"));
console.log(convertToIndianFormat("123456789"));

console.log("--------------------------------");
console.log(convertToIndianFormat(1234));
console.log(convertToIndianFormat(12345));
console.log(convertToIndianFormat(123456));
console.log(convertToIndianFormat(1234567));
console.log(convertToIndianFormat(12345678));
console.log(convertToIndianFormat(123456789));

console.log("--------------------------------");
console.log(convertToIndianFormat("1234.56"));
console.log(convertToIndianFormat("123456.78"));
console.log(convertToIndianFormat("1234567.89"));
console.log(convertToIndianFormat("12345678.90"));
console.log(convertToIndianFormat("123456789.01"));

console.log("--------------------------------");
console.log(convertToIndianFormat(-1234567.89));
console.log(convertToIndianFormat(-123456));
console.log(convertToIndianFormat(-1234));

console.log("--------------------------------");
console.log(convertToIndianFormat(123456789012345));
console.log(convertToIndianFormat(999999999999));
