/**
 * Preconditions: collections 1 and 2 are ascending; collection 3 is descending.
 * Inputs contain nonnegative integers. Inputs are never modified.
 * Time: O(n1 + n2 + n3). Extra space: O(n1 + n2 + n3) for the result.
 */
export function merge(
  collection_1: readonly number[],
  collection_2: readonly number[],
  collection_3: readonly number[],
): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  let k = collection_3.length - 1;

  while (i < collection_1.length || j < collection_2.length || k >= 0) {
    const first = i < collection_1.length ? collection_1[i]! : Infinity;
    const second = j < collection_2.length ? collection_2[j]! : Infinity;
    const third = k >= 0 ? collection_3[k]! : Infinity;

    if (first <= second && first <= third) {
      result.push(first);
      i++;
    } else if (second <= third) {
      result.push(second);
      j++;
    } else {
      result.push(third);
      k--;
    }
  }

  return result;
}
