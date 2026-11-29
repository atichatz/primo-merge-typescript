import assert from 'node:assert/strict';
import { test } from 'node:test';
import { merge } from './merge.js';

const cases: {
  name: string;
  inputs: [number[], number[], number[]];
  expected: number[];
}[] = [
  { name: 'merges interleaved values', inputs: [[0, 3, 8], [1, 3, 9], [10, 5, 2]], expected: [0, 1, 2, 3, 3, 5, 8, 9, 10] },
  { name: 'handles all empty arrays', inputs: [[], [], []], expected: [] },
  { name: 'handles only the first array', inputs: [[0, 2, 4], [], []], expected: [0, 2, 4] },
  { name: 'handles only the second array', inputs: [[], [0, 2, 4], []], expected: [0, 2, 4] },
  { name: 'handles only the descending array', inputs: [[], [], [4, 2, 0]], expected: [0, 2, 4] },
  { name: 'handles an empty first array', inputs: [[], [1, 4], [5, 2]], expected: [1, 2, 4, 5] },
  { name: 'handles an empty second array', inputs: [[1, 4], [], [5, 2]], expected: [1, 2, 4, 5] },
  { name: 'handles an empty third array', inputs: [[1, 4], [2, 5], []], expected: [1, 2, 4, 5] },
  { name: 'preserves duplicates and zero', inputs: [[0, 0, 2], [0, 2], [2, 0, 0]], expected: [0, 0, 0, 0, 0, 2, 2, 2] },
  { name: 'handles single element arrays', inputs: [[3], [1], [2]], expected: [1, 2, 3] },
  { name: 'handles equal values', inputs: [[7, 7], [7], [7, 7]], expected: [7, 7, 7, 7, 7] },
  { name: 'handles unequal lengths and exhausted streams', inputs: [[0, 1, 2, 3, 4], [8], [10, 9, 7]], expected: [0, 1, 2, 3, 4, 7, 8, 9, 10] },
  { name: 'handles maximum safe integers', inputs: [[0, Number.MAX_SAFE_INTEGER], [1], [Number.MAX_SAFE_INTEGER, 2]], expected: [0, 1, 2, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER] },
];

for (const { name, inputs, expected } of cases) {
  test(name, () => assert.deepEqual(merge(...inputs), expected));
}

test('does not modify input arrays and returns a new array', () => {
  const first = Object.freeze([0, 3, 8]);
  const second = Object.freeze([1, 4]);
  const third = Object.freeze([9, 5, 2]);
  const result = merge(first, second, third);
  assert.deepEqual(result, [0, 1, 2, 3, 4, 5, 8, 9]);
  assert.deepEqual(first, [0, 3, 8]);
  assert.deepEqual(second, [1, 4]);
  assert.deepEqual(third, [9, 5, 2]);
  assert.notStrictEqual(result, first);
  assert.notStrictEqual(result, second);
  assert.notStrictEqual(result, third);
});

test('merges a large input with exact expected output', () => {
  const size = 10_000;
  const first = Array.from({ length: size }, (_, i) => i * 3);
  const second = Array.from({ length: size }, (_, i) => i * 3 + 1);
  const third = Array.from({ length: size }, (_, i) => (size - 1 - i) * 3 + 2);
  const expected = Array.from({ length: size * 3 }, (_, i) => i);
  assert.deepEqual(merge(first, second, third), expected);
});

