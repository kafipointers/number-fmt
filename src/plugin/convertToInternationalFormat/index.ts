export default function convertToInternationalFormat(input: string | number): string | null {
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
  let cleanInt = int.replace(/^0+(?=\d)/, "");
  if (cleanInt === "") cleanInt = "0";

  const fmtInt = cleanInt.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return dec ? `${fmtInt}.${dec}` : fmtInt;
}
