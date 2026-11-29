# Merge Arrays in TypeScript

## Task

Implement `merge(collection_1, collection_2, collection_3)` to return one array sorted in ascending order, without using any sort function.

- `collection_1` and `collection_2` are sorted from min (0) to max.
- `collection_3` is sorted from max to min (0).
- Include unit tests.

## Approach

Read the first two collections from the beginning and the third from the end. Add the smallest current value to the result and move its pointer. Repeat until all values have been added.

## Project structure

TypeScript files and unit tests are kept in `src/` to keep the project organized, similar to how I would structure a project when working at a company. Configuration files stay at the project root, and compiled files go into `dist/`.

- `src/merge.ts` - merge function
- `src/index.ts` - example
- `src/merge.test.ts` - unit tests

## Setup and run

Use Node.js 22 or newer.

```sh
npm install
npm start
```

Run unit tests:

```sh
npm test
```
