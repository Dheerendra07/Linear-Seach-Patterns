# 🔎 Linear Search — DSA in JavaScript

Linear Search is one of the simplest searching techniques in Data Structures and Algorithms.

I am learning Linear Search from **basic searching to different problem-solving patterns** using JavaScript.

The main idea is simple:

> **Check elements one by one until the required condition is satisfied.**

---

## 📌 What is Linear Search?

Linear Search traverses an array sequentially from left to right and checks each element against a target or condition.

### Basic Pattern

```js
for (let i = 0; i < arr.length; i++) {
  if (condition) {
    // required operation
  }
}
```

The important thing I learned is that **Linear Search is not limited to finding one element**.

The same traversal pattern can solve many different problems.

---

# 🧠 Patterns Covered

This folder contains **10 important Linear Search patterns**.

| #   | Pattern                      | What I Learned                            |
| --- | ---------------------------- | ----------------------------------------- |
| 01  | Search Element               | Find the index of a target                |
| 02  | Element Present              | Check whether target exists               |
| 03  | First Occurrence             | Find the first index                      |
| 04  | Last Occurrence              | Find the last index                       |
| 05  | Count Occurrences            | Count how many times target appears       |
| 06  | All Occurrences              | Store all matching indexes                |
| 07  | Find Minimum                 | Find the smallest element                 |
| 08  | Find Maximum                 | Find the largest element                  |
| 09  | First Even Number            | Search using a condition                  |
| 10  | First Number Greater Than 50 | Find first element satisfying a condition |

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

- Traverse the array
- Compare every element with target
- Return index when found
- Return `-1` if not found

📁 File:

```text
01-search-element.js
```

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

Instead of returning an index, I can return a **boolean**.

```text
Found     → true
Not found → false
```

📁 File:

```text
02-element-present.js
```

---

# 03. First Occurrence

### Problem

Find the index of the first occurrence of a target.

### Example

```text
Array  = [10, 20, 30, 20, 40]
Target = 20

Answer = 1
```

### Key Learning

The moment I find the target, I can immediately return.

```js
if (arr[i] === target) {
  return i;
}
```

This naturally gives the **first occurrence**.

📁 File:

```text
03-first-occurrence.js
```

---

# 04. Last Occurrence

### Problem

Find the index of the last occurrence.

### Example

```text
Array  = [10, 20, 30, 20, 40]
Target = 20

Answer = 3
```

### Key Learning

Here I cannot stop at the first match.

I keep traversing and update the index whenever the target is found.

```js
let index = -1;

if (arr[i] === target) {
  index = i;
}
```

📁 File:

```text
04-last-occurrence.js
```

---

# 05. Count Occurrences

### Problem

Count how many times a target occurs.

### Example

```text
Array  = [10, 20, 20, 30, 20, 40]
Target = 20

Answer = 3
```

### Key Learning

Use a counter.

```js
let count = 0;

if (arr[i] === target) {
  count++;
}
```

Important pattern:

> **Condition + Counter**

📁 File:

```text
05-count-occurrences.js
```

---

# 06. All Occurrences

### Problem

Find the indexes of every occurrence of a target.

### Example

```text
Array  = [10, 20, 30, 20, 40, 20]
Target = 20

Answer = [1, 3, 5]
```

### Key Learning

Instead of storing only one answer, I can store multiple answers.

```js
let indexes = [];

if (arr[i] === target) {
  indexes.push(i);
}
```

Important pattern:

> **Condition + Result Array**

📁 File:

```text
06-all-occurrences.js
```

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

Then compare every next element.

```js
if (arr[i] < min) {
  min = arr[i];
}
```

Important pattern:

> **Initialize → Compare → Update**

📁 File:

```text
07-find-minimum.js
```

---

# 08. Find Maximum

### Problem

Find the largest element.

### Example

```text
Array = [50, 20, 80, 10, 40]

Answer = 80
```

### Key Learning

Same pattern as minimum, but comparison changes.

```js
let max = arr[0];

if (arr[i] > max) {
  max = arr[i];
}
```

Important pattern:

> **Initialize → Compare → Update**

📁 File:

```text
08-find-maximum.js
```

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

Linear Search does not always require a target.

I can search for an **element satisfying a condition**.

```js
if (arr[i] % 2 === 0) {
  return arr[i];
}
```

Important pattern:

> **Search based on condition**

📁 File:

```text
09-first-even-number.js
```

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

Again, there is no fixed target.

I simply search for the **first element satisfying a condition**.

```js
if (arr[i] > 50) {
  return arr[i];
}
```

Important pattern:

> **Find first element satisfying a condition**

📁 File:

```text
10-first-greater-than-50.js
```

---

# 🔥 Patterns I Learned

After solving these 10 problems, I can identify these reusable patterns:

### 1. Search + Return

```js
if (arr[i] === target) {
  return i;
}
```

### 2. Search + Boolean

```js
if (arr[i] === target) {
  return true;
}
```

### 3. Search + Counter

```js
if (arr[i] === target) {
  count++;
}
```

### 4. Search + Result Array

```js
if (arr[i] === target) {
  result.push(i);
}
```

### 5. Search + Minimum

```js
if (arr[i] < min) {
  min = arr[i];
}
```

### 6. Search + Maximum

```js
if (arr[i] > max) {
  max = arr[i];
}
```

### 7. Search + Condition

```js
if (condition) {
  return arr[i];
}
```

---

# ⏱️ Time & Space Complexity

For an array of `n` elements:

| Case             | Complexity |
| ---------------- | ---------- |
| Best Case        | `O(1)`     |
| Average Case     | `O(n)`     |
| Worst Case       | `O(n)`     |
| Space Complexity | `O(1)`     |

Some patterns that store results, such as **All Occurrences**, can require `O(k)` extra space where `k` is the number of matches.

---

# ⚠️ Important Point

Linear Search **does not require a sorted array**.

Example:

```text
[50, 10, 80, 20, 5]
```

We can still search normally.

This is different from **Binary Search**, which requires the data to be sorted.

---

# 🎯 My Learning Takeaway

From these 10 problems, I learned that Linear Search is not just:

> "Find an element."

It is actually a basic **array traversal pattern**.

The same loop can be modified to:

- Find
- Check
- Count
- Store
- Compare
- Track minimum
- Track maximum
- Find first matching element
- Find last matching element
- Search using conditions

The most important thing I want to remember is:

```text
Traverse → Check Condition → Perform Operation → Return/Update Result
```

This pattern will help me understand more advanced array problems later.

---

# 📂 Files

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

## 🚀 Next

After completing Linear Search, I will move towards:

```text
Linear Search
      ↓
Binary Search
      ↓
Two Pointers
      ↓
Sliding Window
      ↓
More Array Patterns
```

**Goal:** Understand the pattern behind the problem instead of just memorizing the solution.
