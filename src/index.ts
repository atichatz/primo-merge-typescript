import { merge } from './merge.js';

const result = merge([0, 3, 8], [1, 3, 9], [10, 5, 2]);
console.log(result);
// [0, 1, 2, 3, 3, 5, 8, 9, 10]

