# Components

This folder contains **reusable React components** used across the application.

## Purpose

Components are the building blocks of the UI. They should be modular, reusable, and follow a clear naming convention.

## Suggested Structure

```
components/
├── ui/              → Base UI elements (Button, Input, Card, Modal, Badge)
├── layout/          → Layout components (Navbar, Sidebar, Footer, Header)
├── forms/           → Form components (LoginForm, RegisterForm, SearchBar)
└── shared/          → Shared/common components (Logo, Avatar, ThemeToggle)
```

## Conventions

- Use **PascalCase** for component file names (e.g., `Button.tsx`, `UserCard.tsx`)
- One component per file
- Client Components must include `"use client"` at the top
- Keep components focused — extract complex logic into custom hooks (`hooks/`)
- Use props interfaces for type safety

## Example

```tsx
"use client";

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
}

export function Button({ label, onClick, variant = "primary" }: ButtonProps) {
  return (
    <button onClick={onClick} className={`btn btn-${variant}`}>
      {label}
    </button>
  );
}
```
