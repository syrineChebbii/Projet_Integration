# Models

This folder contains **data models and type definitions** — the shape of your application's data entities.

## Purpose

Models define the structure of your data. Depending on the database/ORM used, this can include Mongoose schemas, Prisma models, or plain TypeScript interfaces.

## Expected Files

| File | Description |
| --- | --- |
| `User.ts` | User entity (name, email, role, etc.) |
| `Project.ts` | Project entity |
| `Task.ts` | Task/issue entity |
| `types.ts` | Shared TypeScript types and interfaces |

## Conventions

- Use **PascalCase** for model file names matching the entity name
- Export both the model/schema and its TypeScript interface
- Keep models focused on data structure — no business logic
- Use `types.ts` for shared types that don't map to a database collection

## Example (Mongoose)

```ts
import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "admin" | "user";
  createdAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "user"], default: "user" },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
```
