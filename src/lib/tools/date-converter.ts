import NepaliDate, { dateConfigMap } from "nepali-date-converter";

export type CalendarDate = { year: number; month: number; day: number };
export const BS_YEARS = Object.keys(dateConfigMap).map(Number).sort((a, b) => a - b);
export const BS_MONTH_NAMES = ["Baisakh", "Jestha", "Asar", "Shrawan", "Bhadra", "Ashwin", "Kartik", "Mangsir", "Poush", "Magh", "Falgun", "Chaitra"];

export function convertDate(input: CalendarDate, direction: "bs-ad" | "ad-bs"): CalendarDate {
  const { year, month, day } = input;
  if (![year, month, day].every(Number.isInteger) || month < 1 || month > 12 || day < 1 || day > 32) {
    throw new Error("invalid-date");
  }
  try {
    if (direction === "bs-ad") {
      if (!BS_YEARS.includes(year)) throw new Error("invalid-date");
      const date = new NepaliDate(year, month - 1, day);
      if (date.getYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) throw new Error("invalid-date");
      const result = date.getAD();
      return { year: result.year, month: result.month + 1, day: result.date };
    }
    const jsDate = new Date(year, month - 1, day, 12);
    if (jsDate.getFullYear() !== year || jsDate.getMonth() !== month - 1 || jsDate.getDate() !== day) throw new Error("invalid-date");
    const date = new NepaliDate(jsDate);
    return { year: date.getYear(), month: date.getMonth() + 1, day: date.getDate() };
  } catch {
    throw new Error("invalid-date");
  }
}

export function numericDate(date: CalendarDate): string {
  return `${date.year}-${String(date.month).padStart(2, "0")}-${String(date.day).padStart(2, "0")}`;
}