# App

This folder is the **Next.js App Router** directory — the core of the application's routing and page structure.

## Purpose

The `app/` directory uses file-system based routing. Each folder represents a route segment, and special files define the UI for that route.

## Current Files

| File | Description |
| --- | --- |
| `layout.tsx` | Root layout — wraps all pages, loads Geist fonts, applies global styles |
| `page.tsx` | Home page (`/`) |
| `globals.css` | Global stylesheet — Tailwind CSS imports and CSS variables |
| `favicon.ico` | Site icon |

## Special Files (to be added)

| File | Description |
| --- | --- |
| `loading.tsx` | Loading UI shown while a route segment loads |
| `error.tsx` | Error UI for handling runtime errors |
| `not-found.tsx` | UI for 404 pages |

## Route Structure

Each sub-folder represents a route. Example:

```
app/
├── page.tsx          → /
├── dashboard/
│   ├── page.tsx      → /dashboard
│   └── layout.tsx    → Dashboard layout
├── auth/
│   ├── login/
│   │   └── page.tsx  → /auth/login
│   └── register/
│       └── page.tsx  → /auth/register
```

## Conventions

- Use `layout.tsx` for shared UI between routes
- Use `loading.tsx` for suspense fallbacks
- Use `error.tsx` with `"use client"` for error boundaries
- Route groups `(groupName)` can organize routes without affecting the URL
