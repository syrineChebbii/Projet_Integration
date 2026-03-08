# Schema

This folder contains **validation schemas** — rules for validating form inputs, API request bodies, and data integrity.

## Purpose

Validation schemas ensure that data conforms to expected formats before being processed. They are used in both client-side form validation and server-side action validation.

## Expected Files

| File | Description |
| --- | --- |
| `auth.ts` | Login and registration validation schemas |
| `user.ts` | User profile update validation |
| `project.ts` | Project creation/edit validation |

## Recommended Library

**Zod** is the recommended validation library for this project (works seamlessly with TypeScript and Server Actions).

## Conventions

- Group related schemas by domain (e.g., all auth-related schemas in `auth.ts`)
- Export both the schema and its inferred TypeScript type
- Use descriptive error messages
- Reuse common field validators across schemas

## Example (Zod)

```ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = loginSchema.extend({
  name: z.string().min(2, "Name must be at least 2 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type RegisterInput = z.infer<typeof registerSchema>;
```
