/*
Problem:
Find the first number greater than 50.

Time Complexity: O(n)
Space Complexity: O(1)
*/

const array = [10, 20, 30, 40, 50, 60, 70];
function firstGreaterThan50(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 50) {
      return arr[i];
    }
  }

  return null;
}

console.log(firstGreaterThan50(array)); // Returns 60
console.log(firstGreaterThan50([10, 20, 30, 40, 50])); //  Returns null
