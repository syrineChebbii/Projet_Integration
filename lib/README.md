# Lib

This folder contains **library configurations and service integrations** — external service clients, database connections, and shared instances.

## Purpose

The `lib/` directory centralizes configuration for third-party services and infrastructure. These modules are typically imported by Server Actions, API routes, or server components.

## Expected Files

| File | Description |
| --- | --- |
| `db.ts` | Database connection (Prisma, MongoDB, etc.) |
| `auth.ts` | Authentication configuration (NextAuth, JWT helpers) |
| `mail.ts` | Email service setup (Nodemailer, Resend) |
| `cloudinary.ts` | Image upload service configuration |
| `api.ts` | External API client instances (Axios, fetch wrappers) |

## Conventions

- Keep files focused on a single integration
- Export singleton instances to avoid multiple connections (e.g., Prisma client)
- Use environment variables for secrets and configuration
- Do not include business logic — keep that in `actions/` or `utils/`

## Example

```ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
```
