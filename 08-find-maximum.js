/*
Problem:
Find the maximum element in an array.

Time Complexity: O(n)
Space Complexity: O(1)
*/

const array = [5, 2, 9, 1, 5, 6];
function findMaximum(arr) {
  if (arr.length === 0) {
    return undefined; // Return undefined for empty array
  }

  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}

console.log(findMaximum(array)); // Returns 9
console.log(findMaximum([])); // Returns undefined
