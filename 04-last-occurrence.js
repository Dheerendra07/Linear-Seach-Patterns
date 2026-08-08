/*
Problem:
Find the index of the last occurrence of a target element.

Time Complexity: O(n)
Space Complexity: O(1)
*/

const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function lastOccurrence(arr, target) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}

console.log(lastOccurrence(array, 5)); // Returns 4
console.log(lastOccurrence(array, 11)); // Returns -1
