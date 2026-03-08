# Hooks

This folder contains **custom React hooks** — reusable logic extracted from components.

## Purpose

Custom hooks encapsulate stateful logic that can be shared across multiple components. They follow React's hook rules and start with the `use` prefix.

## Expected Files

| File | Description |
| --- | --- |
| `useAuth.ts` | Authentication state and actions |
| `useFetch.ts` | Generic data fetching with loading/error states |
| `useDebounce.ts` | Debounced value for search inputs |
| `useLocalStorage.ts` | Persist state in localStorage |
| `useMediaQuery.ts` | Responsive breakpoint detection |

## Conventions

- File names must start with `use` (e.g., `useAuth.ts`)
- Hooks must follow [React's Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
- Keep hooks focused on a single responsibility
- Return typed values (use TypeScript generics when appropriate)

## Example

```ts
import { useState, useEffect } from "react";

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
```
