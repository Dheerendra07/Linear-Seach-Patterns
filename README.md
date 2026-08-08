# Linear Search — DSA in JavaScript

Linear Search is one of the simplest searching techniques in Data Structures and Algorithms.

I am learning Linear Search by solving different problems and understanding the reusable patterns behind them.

---

## What is Linear Search?

Linear Search checks every element one by one from left to right until the required element or condition is found.

### Basic Pattern

```js
for (let i = 0; i < arr.length; i++) {
    if (condition) {
        // required operation
    }
}
```

The main idea is:

**Traverse → Check Condition → Perform Operation → Return/Update Result**

---

# Patterns Covered

| #  | Pattern                      | What I Learned                                |
| -- | ---------------------------- | --------------------------------------------- |
| 01 | Search Element               | Find the index of a target                    |
| 02 | Element Present              | Check whether target exists                   |
| 03 | First Occurrence             | Find the first index                          |
| 04 | Last Occurrence              | Find the last index                           |
| 05 | Count Occurrences            | Count how many times target appears           |
| 06 | All Occurrences              | Find all matching indexes                     |
| 07 | Find Minimum                 | Find the smallest element                     |
| 08 | Find Maximum                 | Find the largest element                      |
| 09 | First Even Number            | Search using a condition                      |
| 10 | First Number Greater Than 50 | Find the first element satisfying a condition |

---

# 01. Search Element

### Problem

Find the index of a target element in an array.

### Example

```text
Array  = [10, 20, 30, 40, 50]
Target = 30

Answer = 2
```

### Key Learning

* Traverse the array.
* Compare every element with the target.
* Return the index when found.
* Return `-1` if the target is not found.

### File

`01-search-element.js`

---

# 02. Check Element Present

### Problem

Check whether a target element exists in the array.

### Example

```text
Array  = [10, 20, 30, 40]
Target = 30

Answer = true
```

### Key Learning

Instead of returning an index, we can return a boolean.

```text
Found     → true
Not found → false
```

### File

`02-element-present.js`

---

# 03. First Occurrence

### Problem

Find the index of the first occurrence of a target element.

### Example

```text
Array  = [10, 20, 30, 20, 40]
Target = 20

Answer = 1
```

### Key Learning

When the first matching element is found, we can immediately return its index.

```js
if (arr[i] === target) {
    return i;
}
```

### File

`03-first-occurrence.js`

---

# 04. Last Occurrence

### Problem

Find the index of the last occurrence of a target element.

### Example

```text
Array  = [10, 20, 30, 20, 40]
Target = 20

Answer = 3
```

### Key Learning

We cannot stop at the first match.

We continue traversing the array and update the index whenever the target is found.

```js
let index = -1;

if (arr[i] === target) {
    index = i;
}
```

### File

`04-last-occurrence.js`

---

# 05. Count Occurrences

### Problem

Count how many times a target element occurs.

### Example

```text
Array  = [10, 20, 20, 30, 20, 40]
Target = 20

Answer = 3
```

### Key Learning

Use a counter and increment it whenever the target is found.

```js
let count = 0;

if (arr[i] === target) {
    count++;
}
```

### Pattern

**Condition + Counter**

### File

`05-count-occurrences.js`

---

# 06. All Occurrences

### Problem

Find the indexes of all occurrences of a target element.

### Example

```text
Array  = [10, 20, 30, 20, 40, 20]
Target = 20

Answer = [1, 3, 5]
```

### Key Learning

Instead of storing only one answer, we can store multiple answers in another array.

```js
let indexes = [];

if (arr[i] === target) {
    indexes.push(i);
}
```

### Pattern

**Condition + Result Array**

### File

`06-all-occurrences.js`

---

# 07. Find Minimum

### Problem

Find the smallest element in an array.

### Example

```text
Array = [50, 20, 80, 10, 40]

Answer = 10
```

### Key Learning

Start with the first element as the current minimum.

```js
let min = arr[0];
```

Then compare every remaining element.

```js
if (arr[i] < min) {
    min = arr[i];
}
```

### Pattern

**Initialize → Compare → Update**

### File

`07-find-minimum.js`

---

# 08. Find Maximum

### Problem

Find the largest element in an array.

### Example

```text
Array = [50, 20, 80, 10, 40]

Answer = 80
```

### Key Learning

Start with the first element as the current maximum.

```js
let max = arr[0];
```

Then update it whenever a larger element is found.

```js
if (arr[i] > max) {
    max = arr[i];
}
```

### Pattern

**Initialize → Compare → Update**

### File

`08-find-maximum.js`

---

# 09. First Even Number

### Problem

Find the first even number in an array.

### Example

```text
Array = [3, 7, 9, 12, 15, 20]

Answer = 12
```

### Key Learning

Linear Search does not always require a fixed target.

We can search for an element that satisfies a condition.

```js
if (arr[i] % 2 === 0) {
    return arr[i];
}
```

### Pattern

**Search using a condition**

### File

`09-first-even-number.js`

---

# 10. First Number Greater Than 50

### Problem

Find the first number greater than 50.

### Example

```text
Array = [10, 25, 45, 60, 70]

Answer = 60
```

### Key Learning

Again, we search for the first element that satisfies a condition.

```js
if (arr[i] > 50) {
    return arr[i];
}
```

### Pattern

**Find first element satisfying a condition**

### File

`10-first-greater-than-50.js`

---

# Important Patterns I Learned

After solving these problems, I learned that the same Linear Search loop can be used in many different ways.

## 1. Search + Return

```js
if (arr[i] === target) {
    return i;
}
```

Used for:

* Searching an element
* First occurrence

---

## 2. Search + Boolean

```js
if (arr[i] === target) {
    return true;
}
```

Used for:

* Checking whether an element exists

---

## 3. Search + Counter

```js
if (arr[i] === target) {
    count++;
}
```

Used for:

* Counting occurrences

---

## 4. Search + Result Array

```js
if (arr[i] === target) {
    result.push(i);
}
```

Used for:

* Finding all occurrences

---

## 5. Search + Minimum

```js
if (arr[i] < min) {
    min = arr[i];
}
```

Used for:

* Finding minimum

---

## 6. Search + Maximum

```js
if (arr[i] > max) {
    max = arr[i];
}
```

Used for:

* Finding maximum

---

## 7. Search + Condition

```js
if (condition) {
    return arr[i];
}
```

Used for:

* First even number
* First number greater than 50
* Similar condition-based problems

---

# Time Complexity

For an array containing `n` elements:

| Case         | Time Complexity |
| ------------ | --------------- |
| Best Case    | O(1)            |
| Average Case | O(n)            |
| Worst Case   | O(n)            |

### Space Complexity

Usually:

```text
O(1)
```

However, problems like **All Occurrences** may require additional space to store the result indexes.

---

# Important Point

Linear Search does **not** require a sorted array.

For example:

```text
[50, 10, 80, 20, 5]
```

We can still perform Linear Search normally.

This is different from Binary Search, where the array generally needs to be sorted.

---

# My Learning Takeaway

The most important thing I learned from Linear Search is that it is not just an algorithm for finding an element.

It is also a basic **array traversal pattern**.

The same loop can be used to:

* Find an element
* Check an element
* Count elements
* Find first occurrence
* Find last occurrence
* Find all occurrences
* Find minimum
* Find maximum
* Search using conditions

The core pattern is:

```text
Traverse
   ↓
Check Condition
   ↓
Perform Operation
   ↓
Return / Update Result
```

Understanding this pattern will help me solve more advanced array problems.

---

# Folder Structure

```text
01-Linear-Search/
│
├── 01-search-element.js
├── 02-element-present.js
├── 03-first-occurrence.js
├── 04-last-occurrence.js
├── 05-count-occurrences.js
├── 06-all-occurrences.js
├── 07-find-minimum.js
├── 08-find-maximum.js
├── 09-first-even-number.js
├── 10-first-greater-than-50.js
│
└── README.md
```

---

# Next Step

After completing Linear Search, the next topic is:

```text
Linear Search
      ↓
Binary Search
      ↓
Two Pointers
      ↓
Sliding Window
      ↓
Advanced Array Patterns
```

**Goal: Understand the pattern, not just memorize the solution.**
