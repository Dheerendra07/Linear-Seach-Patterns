/*
Problem:
Find the first even number in the array.

Time Complexity: O(n)
Space Complexity: O(1)
*/

const array = [1, 3, 5, 7, 8, 9, 10];
function firstEvenNumber(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      return arr[i];
    }
  }

  return null;
}

console.log(firstEvenNumber(array)); // Returns 8
console.log(firstEvenNumber([1, 3, 5, 7, 9])); // Returns null
