# TypeScript-Scrimba

Exercises from a Scrimba TypeScript course, covering basic type annotations, custom and nested types, literal unions, utility types (`Partial`, `Omit`) and generics. The main exercise is a small pizza-ordering app.

## Contents

All files are in `7-August-2026/`.

| File | What it covers |
| --- | --- |
| `variableTypes.ts` | `string`, `number` and `boolean` annotations; a literal union type for user roles. |
| `typingArrays.ts` | Typing an array (`number[]`). |
| `customTypes.ts` | `type` aliases for `Person` with a nested `Address`, and an array of `Person`. |
| `pizzaapp.ts` | Pizza shop: typed menu and orders, a `"ordered" \| "completed"` status union, `Omit<Pizza, "id">` for new pizzas, explicit return types, and lookup by name or id (`string \| number` narrowing). |
| `users.ts` | Updating users with `Partial<User>` and `Object.assign`. |
| `generics.ts` | Generic `getLastItem<Type>` function used with numbers, strings and objects. |

## How to run

There is no `package.json` or `tsconfig.json`; compile a single file with the TypeScript compiler and run the output with Node:

```bash
npx tsc --target es2020 7-August-2026/pizzaapp.ts
node 7-August-2026/pizzaapp.js
```

Only `pizzaapp.ts` and `users.ts` print output; the other files exist to be type-checked.

## Tech

- TypeScript
- Node.js (to run compiled output)
