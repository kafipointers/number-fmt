export default function convertToIndianFormat(input: string | number): string | null {
  if (typeof input === "number") {
    if (!Number.isFinite(input)) return null;
    input = input.toString();
  }

  if (typeof input !== "string") return null;

  const trimmedInput = input.trim();
  const NUMBER_WITH_COMMAS_REGEX = /^-?[\d,]+(?:\.\d+)?$/;
  if (!NUMBER_WITH_COMMAS_REGEX.test(trimmedInput)) return null;

  const inputNumber = trimmedInput.replace(/,/g, "");

  const [int, dec] = inputNumber.split(".");

  // Handle negative sign separately
  const isNegative = int.startsWith("-");
  const intWithoutSign = isNegative ? int.slice(1) : int;

  let cleanInt = intWithoutSign.replace(/^0+(?=\d)/, "");
  if (cleanInt === "") cleanInt = "0";

  // Indian format: last 3 digits, then groups of 2 digits
  const reversed = cleanInt.split("").reverse().join("");
  let fmtInt = reversed.slice(0, 3);

  for (let i = 3; i < reversed.length; i += 2) {
    fmtInt += "," + reversed.slice(i, i + 2);
  }

  fmtInt = fmtInt.split("").reverse().join("");

  const result = dec ? `${fmtInt}.${dec}` : fmtInt;
  return isNegative ? `-${result}` : result;
}
