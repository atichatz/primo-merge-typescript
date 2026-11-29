# Merge three sorted arrays (TypeScript)

Merge two ascending arrays and one descending array into a new ascending array,
without any sorting function. Duplicate values are retained and inputs are unchanged.

## Requirements and setup

Install Node.js 22 or newer, which includes npm. From the project directory:

```sh
npm install
```

There are no runtime dependencies; TypeScript and Node type declarations are
development dependencies pinned to exact versions. `npm install` generates a
lockfile; commit it, then use `npm ci` for subsequent reproducible installs.

## Execute the example

```sh
npm start
```

This compiles the TypeScript and runs `index.ts`.
The example merges `[0, 3, 8]`, `[1, 3, 9]`, and `[10, 5, 2]`:

```text
[0, 1, 2, 3, 3, 5, 8, 9, 10]
```

## Run unit tests

```sh
npm test
```

Tests use Node's built-in test runner and strict assertions. They cover
interleaved values, empty inputs (all combinations), duplicates, zero,
singletons, equal values, unequal lengths, maximum safe integers, input
immutability, and a 30,000-element result. No test uses a sorting function.

Compile without running:

```sh
npm run build
```

## Function

```ts
merge(
  collection_1: readonly number[],
  collection_2: readonly number[],
  collection_3: readonly number[],
): number[]
```

TypeScript uses `number` rather than a separate `int` type. Preconditions:
all values are nonnegative safe integers; collections 1 and 2 are sorted
ascending and collection 3 is sorted descending. These preconditions are
assumed, not validated at runtime. `readonly` also accepts ordinary `number[]`.

Read collections 1 and 2 from the start and collection 3 from the end.
At each step append the smallest current value and move only its pointer.
An exhausted input contributes an `Infinity` sentinel, which cannot collide
with the allowed finite integer inputs. Each remaining input exposes its
smallest unconsumed value, so the chosen value is the smallest remaining
across all three inputs. This maintains ascending order until all values
have been consumed.

For N total input elements, time is O(N), output space is O(N), and working
space excluding the returned array is O(1). There is no sorting, reversal,
or mutation of the inputs.

## Publish to GitHub

Create an empty public GitHub repository (without a generated README).
After extracting this project and opening its directory:

```sh
git init -b main
git add .
git commit -m "Implement linear merge with unit tests"
git remote add origin https://github.com/atichatz/primo-merge-typescript.git
git push -u origin main
```

Replace `YOUR_USERNAME` and the repository name with your actual destination.
Submit that repository URL; ensure the evaluator can access it.

## Verification in the authoring environment

All 15 tests and the example passed on Node.js 24.14.0 after removing TypeScript
annotations with Node's `stripTypeScriptTypes` API. The environment could not
resolve registry.npmjs.org (ENOTFOUND), so dependency installation and the
`tsc` build could not be verified here. Run `npm install` followed by `npm test`
on a machine with registry access to verify static type checking as well.

