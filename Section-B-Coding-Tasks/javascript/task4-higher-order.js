// ✅ Task 4.1 – repeat(n, action)
// --------------------------------------------
// Task 4.1 - repeat(n, action)
// --------------------------------------------

function repeat(n, action) {

  if (typeof n !== "number" || n < 0) {
    return "Error: n must be a non-negative number.";
  }

  if (typeof action !== "function") {
    return "Error: action must be a function.";
  }

  for (let i = 0; i < n; i++) {
    action(i);
  }
}


// Example
repeat(3, (index) => {
  console.log("Iteration:", index);
});


// ✅ Task 4.2 – filterArray(arr, condition)
// --------------------------------------------
// Task 4.2 - Custom Filter
// --------------------------------------------

function filterArray(arr, condition) {

  if (!Array.isArray(arr)) {
    return "Error: First argument must be an array.";
  }

  if (typeof condition !== "function") {
    return "Error: Condition must be a function.";
  }

  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (condition(arr[i], i)) {
      result.push(arr[i]);
    }
  }

  return result;
}


// Example
const numbers = [1, 2, 3, 4, 5];

const evenNumbers = filterArray(numbers, (num) => num % 2 === 0);

console.log(evenNumbers); // [2, 4]


// ✅ Task 4.3 – multiplyBy(factor)
// --------------------------------------------
// Task 4.3 - Function Returning Function
// --------------------------------------------

function multiplyBy(factor) {

  if (typeof factor !== "number") {
    return "Error: Factor must be a number.";
  }

  return function (number) {
    if (typeof number !== "number") {
      return "Error: Input must be a number.";
    }
    return number * factor;
  };
}


// Example
const double = multiplyBy(2);
console.log(double(5)); // 10


// ✅ Task 4.4 – operate(a, b, operation)
// --------------------------------------------
// Task 4.4 - operate()
// --------------------------------------------

function operate(a, b, operation) {

  if (typeof operation !== "function") {
    return "Error: Operation must be a function.";
  }

  return operation(a, b);
}


// Example
const add = (x, y) => x + y;
const multiply = (x, y) => x * y;

console.log(operate(5, 3, add));       // 8
console.log(operate(5, 3, multiply));  // 15

// ✅ Task 4.5 – Custom forEach
// --------------------------------------------
// Task 4.5 - Custom forEach
// --------------------------------------------

function customForEach(arr, callback) {

  if (!Array.isArray(arr)) {
    return "Error: First argument must be an array.";
  }

  if (typeof callback !== "function") {
    return "Error: Callback must be a function.";
  }

  for (let i = 0; i < arr.length; i++) {
    callback(arr[i], i, arr);
  }
}


// Example
customForEach([10, 20, 30], (value, index) => {
  console.log(`Index: ${index}, Value: ${value}`);
});
