/*
Problem:
Find the minimum element in an array.

Time Complexity: O(n)
Space Complexity: O(1)
*/

const array = [5, 2, 9, 1, 5, 6];
function findMinimum(arr) {
  if (arr.length === 0) {
    return undefined; // Return undefined for empty array
  }

  let min = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

console.log(findMinimum(array)); // Returns 1
console.log(findMinimum([])); // Returns undefined
