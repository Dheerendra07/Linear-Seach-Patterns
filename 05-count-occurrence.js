/*
Problem:
Count how many times a target element occurs in the array.

Time Complexity: O(n)
Space Complexity: O(1)
*/

const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function countOccurrence(arr, target) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      count++;
    }
  }
  return count;
}

console.log(countOccurrence(array, 5)); // Returns 1
console.log(countOccurrence(array, 11)); // Returns 0
