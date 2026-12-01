import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// tailwind-merge needs to know the custom shadow tokens, or it treats shadow-1 and shadow-3 as unrelated classes.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      shadow: [{ shadow: ['1', '2', '3', '4', 'sun'] }],
      'font-size': [{ text: ['display-xl', 'h1', 'h2', 'h3', 'body-lg'] }],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
