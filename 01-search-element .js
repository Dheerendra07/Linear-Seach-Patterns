/*
Problem:
Search for a target element in an array.

Approach:
Use Linear Search and check each element one by one.

Time Complexity: O(n)
Space Complexity: O(1)
*/

const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}

console.log(linearSearch(array, 5)); // Returns 4
console.log(linearSearch(array, 11)); // Returns -1
