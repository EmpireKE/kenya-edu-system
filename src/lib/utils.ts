import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const CBC_LABELS: Record<string, string> = {
  EE: "Exceeding Expectation",
  ME: "Meeting Expectation",
  AE: "Approaching Expectation",
  BE: "Below Expectation",
};

export const CBC_COLORS: Record<string, string> = {
  EE: "bg-green-100 text-green-800 border-green-200",
  ME: "bg-blue-100 text-blue-800 border-blue-200",
  AE: "bg-yellow-100 text-yellow-800 border-yellow-200",
  BE: "bg-red-100 text-red-800 border-red-200",
};