/*
Problem:
Find the indexes of all occurrences of a target element.

Time Complexity: O(n)
Space Complexity: O(k)
*/

const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function allOccurrences(arr, target) {
  const indexes = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      indexes.push(i);
    }
  }
  return indexes;
}
console.log(allOccurrences(array, 5)); // Returns [4]
console.log(allOccurrences(array, 11)); // Returns []
