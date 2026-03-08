# Context

This folder contains **React Context providers** for global state management.

## Purpose

React Context allows you to share state across the component tree without prop drilling. Each context file typically exports a Provider component and a custom hook for consuming the context.

## Expected Files

| File | Description |
| --- | --- |
| `AuthContext.tsx` | Authentication state (user session, login status) |
| `ThemeContext.tsx` | Theme preferences (dark/light mode) |
| `SidebarContext.tsx` | Sidebar open/close state |

## Conventions

- File names should end with `Context.tsx`
- Always include `"use client"` directive (contexts require client-side rendering)
- Export both the `Provider` component and a custom `useXxx` hook
- Wrap providers in `app/layout.tsx` or a dedicated `Providers.tsx` component

## Example

```tsx
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface AuthContextType {
  user: User | null;
  login: (credentials: Credentials) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // ... logic
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
```
