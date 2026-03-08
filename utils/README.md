# Utils

This folder contains **pure utility functions** — helper functions with no dependency on React or framework-specific APIs.

## Purpose

Utilities are small, reusable functions that perform common operations like formatting, parsing, or calculations. They should be pure functions (no side effects) whenever possible.

## Expected Files

| File | Description |
| --- | --- |
| `cn.ts` | Tailwind CSS class merging utility (`clsx` + `tailwind-merge`) |
| `formatDate.ts` | Date formatting helpers |
| `formatCurrency.ts` | Currency/number formatting |
| `slugify.ts` | String to URL slug conversion |
| `constants.ts` | Application-wide constants |

## Conventions

- Functions should be **pure** — no side effects, no React imports
- Use descriptive function names
- Export individual functions (named exports, not default)
- Include JSDoc comments for complex utilities
- Write unit-testable code

## Example

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind CSS classes without conflicts */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

```ts
/** Format a date to a human-readable string */
export function formatDate(date: Date | string, locale = "en-US"): string {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}
```
