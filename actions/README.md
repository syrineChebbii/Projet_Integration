# Actions

This folder contains **Next.js Server Actions** — server-side functions that handle data mutations and form submissions.

## Purpose

Server Actions are asynchronous functions executed on the server. They can be used in both Server and Client Components to handle form submissions, data mutations, and API calls.

## Conventions

- Every file must include the `"use server"` directive at the top
- Function names should be descriptive and action-oriented (e.g., `createUser`, `deletePost`)
- Group related actions in the same file (e.g., `auth.ts` for login/register/logout)

## Expected Files

| File | Description |
| --- | --- |
| `auth.ts` | Authentication actions (login, register, logout) |
| `user.ts` | User CRUD operations |
| `project.ts` | Project-related mutations |

## Example

```ts
"use server";

export async function createUser(formData: FormData) {
  const name = formData.get("name") as string;
  // ... database logic
}
```
