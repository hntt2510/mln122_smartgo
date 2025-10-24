import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Smooth scroll to a selector (uses native scrollIntoView with smooth behavior) */
export const smoothScroll = (target: string) => {
  try {
    const el = document.querySelector(target) as HTMLElement | null;
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (e) {
    // no-op in non-browser environments
  }
};
