# Merge Arrays - TypeScript

A small TypeScript project that merges three sorted arrays into one array in ascending order, without using `sort()`.

The first two arrays must be sorted from smallest to largest. The third must be sorted from largest to smallest. The function keeps duplicate values and leaves the original arrays unchanged. Inputs are assumed to contain nonnegative safe integers in the required order.

## Setup

You will need Node.js 22 or newer and npm.

```sh
git clone https://github.com/atichatz/primo-merge-typescript.git
cd primo-merge-typescript
npm install
```

## Run the example

```sh
npm start
```

The example in `index.ts` calls:

```ts
merge([0, 3, 8], [1, 3, 9], [10, 5, 2]);
// Result: [0, 1, 2, 3, 3, 5, 8, 9, 10]
```

## Run the tests

```sh
npm test
```

There are 15 tests using Node's built-in test runner. They cover empty arrays, duplicate values, zero, different array lengths, single values, large integers, and a large input. There is also a test to check that the input arrays are not changed.

To compile the project separately:

```sh
npm run build
```

## How it works

The function uses one pointer for each array. It reads the first two arrays from the beginning and the third from the end, so each pointer starts at the smallest available value.

Each step adds the smallest of those three values to the result and moves that pointer to the next value. This continues until all three arrays have been read.

For `n` total elements, the time complexity is **O(n)**. The result takes **O(n)** space, while the pointers use **O(1)** extra space.

## Files

- `merge.ts` - the merge function
- `merge.test.ts` - unit tests
- `index.ts` - an example of calling the function
- `tsconfig.json` - TypeScript settings
- `package.json` - dependencies and run commands

## Test status

All 15 tests and the example passed on Node.js 24.14.0 using Node's TypeScript stripping API. The TypeScript compiler build has not been checked yet because this environment could not connect to the npm registry. To check both compilation and tests, run `npm install` and then `npm test`.
