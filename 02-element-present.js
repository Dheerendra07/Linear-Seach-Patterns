/*
Problem:
Check whether a target element is present in the array.

Time Complexity: O(n)
Space Complexity: O(1)
*/

const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function isElementPresent(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return true;
    }
  }
  return false;
}

console.log(isElementPresent(array, 5)); // Returns true
console.log(isElementPresent(array, 11)); // Returns false
