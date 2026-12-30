import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * The server renders SlideIn and BlurIn in their hidden state, and JavaScript
 * reveals them. These show them at once when it cannot run, on paper, or when
 * the person asked for less motion.
 */
export const alwaysRevealed = cn(
  'noscript:opacity-100! noscript:transform-none! noscript:filter-none!',
  'print:opacity-100! print:transform-none! print:filter-none!',
  'motion-reduce:opacity-100! motion-reduce:transform-none! motion-reduce:filter-none!'
);
