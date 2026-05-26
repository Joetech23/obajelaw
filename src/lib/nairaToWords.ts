import { toWords } from "number-to-words";

function titleCase(str: string): string {
  return str
    .split(" ")
    .map((w) => {
      if (w === "and") return "and";
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(" ");
}

export function nairaToWords(amount: number | string): string {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;

  if (isNaN(num) || num < 0) return "";
  if (num === 0) return "Zero Naira Only";

  const naira = Math.floor(num);
  const kobo = Math.round((num - naira) * 100);

  let result = titleCase(toWords(naira)) + " Naira";

  if (kobo > 0) {
    result += ` and ${titleCase(toWords(kobo))} Kobo`;
  }

  result += " Only";
  return result;
}

export function formatNaira(amount: number | string): string {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  if (isNaN(num)) return "";
  return num.toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
