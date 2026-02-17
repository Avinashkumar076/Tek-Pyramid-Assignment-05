// ✅ Task 3.1 – Calculator Function
// --------------------------------------------
// Task 3.1 - Calculator Function
// --------------------------------------------

/*
  Function: calculator
  Parameters:
    num1 (default = 0)
    num2 (default = 0)
    operation (default = "add")

  Supported operations:
    "add", "subtract", "multiply", "divide"

  Returns:
    Result of operation OR error message
*/

function calculator(num1 = 0, num2 = 0, operation = "add") {
  
  // # Input validation - Check if inputs are numbers
  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return "Error: Both inputs must be valid numbers.";
  }

  // # Perform operation
  switch (operation.toLowerCase()) {
    
    case "add":
      return num1 + num2;

    case "subtract":
      return num1 - num2;

    case "multiply":
      return num1 * num2;

    case "divide":
      if (num2 === 0) {
        return "Error: Cannot divide by zero.";
      }
      return num1 / num2;

    default:
      return "Error: Invalid operation. Use add, subtract, multiply, or divide.";
  }
}


// --------------------------------------------
// Example Test Cases
// --------------------------------------------

console.log(calculator(10, 5, "add"));       // 15
console.log(calculator(10, 5, "subtract"));  // 5
console.log(calculator(10, 5, "multiply"));  // 50
console.log(calculator(10, 5, "divide"));    // 2
console.log(calculator(10, 0, "divide"));    // Error: Cannot divide by zero
console.log(calculator(10, 5, "mod"));       // Error: Invalid operation
console.log(calculator());                   // 0 (default parameters)

// =====================================================================================
// ✅ Task 3.2 – Arrow Function with Rest Parameters
// --------------------------------------------
// Task 3.2 - Arrow Function with Rest Parameters
// --------------------------------------------

/*
  Function: sumNumbers
  Accepts unlimited arguments using rest parameter (...numbers)
  Returns sum of all valid numbers
*/

const sumNumbers = (...numbers) => {

  // # Edge Case 1: No arguments passed
  if (numbers.length === 0) {
    return "Error: Please provide at least one number.";
  }

  // # Validate all inputs are numbers
  const areAllNumbers = numbers.every(num => typeof num === "number");

  if (!areAllNumbers) {
    return "Error: All inputs must be valid numbers.";
  }

  // # Calculate sum using reduce()
  const total = numbers.reduce((acc, curr) => acc + curr, 0);

  return total;
};


// --------------------------------------------
// Example Test Cases
// --------------------------------------------

console.log(sumNumbers(1, 2, 3, 4));     // 10
console.log(sumNumbers(10, 20));         // 30
console.log(sumNumbers(5));              // 5
console.log(sumNumbers());               // Error: Please provide at least one number
console.log(sumNumbers(1, "2", 3));      // Error: All inputs must be valid numbers

// ======================================================================================
// ✅ Task 3.3 – IIFE with Private Variables (Closure Concept)
// --------------------------------------------
// Task 3.3 - IIFE with Private Variables
// --------------------------------------------

/*
  We are creating a counter module using IIFE.
  The variable 'count' is private and cannot be accessed directly.
*/

const counterModule = (function () {

  // 🔐 Private variable
  let count = 0;

  // Returning public methods
  return {

    increment: function () {
      count++;
      return count;
    },

    decrement: function () {
      count--;
      return count;
    },

    getCount: function () {
      return count;
    }

  };

})(); // Immediately Invoked Function Expression


// --------------------------------------------
// Usage
// --------------------------------------------

console.log(counterModule.getCount());  // 0
console.log(counterModule.increment()); // 1
console.log(counterModule.increment()); // 2
console.log(counterModule.decrement()); // 1


// Trying to access private variable directly
console.log(counterModule.count); 
// undefined (because count is private)


// ======================================================================================
// ✅ Task 3.4 – Function Declaration vs Function Expression Hoisting
// --------------------------------------------
// Task 3.4 - Function Hoisting Demo
// --------------------------------------------


// # 1. Function Declaration Hoisting

console.log("Calling function declaration before definition:");
greetDeclaration();  // ✅ Works

function greetDeclaration() {
  console.log("Hello from Function Declaration");
}

/*
Explanation:
Function declarations are fully hoisted.
Both the function name and body are moved to memory
during the creation phase.
So it can be called before its definition.
*/


// --------------------------------------------


// # 2. Function Expression Hoisting

console.log("Calling function expression before definition:");

try {
  greetExpression(); // ❌ Error
} catch (error) {
  console.log("Error:", error.message);
}

var greetExpression = function () {
  console.log("Hello from Function Expression");
};

/*
Explanation:
Only the variable declaration (var greetExpression)
is hoisted and initialized with undefined.

Internally JavaScript sees:

var greetExpression = undefined;

So when we call greetExpression() before assignment,
it tries to execute undefined as a function,
which throws:

TypeError: greetExpression is not a function
*/


// --------------------------------------------


// # 3. Arrow Function Hoisting

console.log("Calling arrow function before definition:");

try {
  greetArrow(); // ❌ Error
} catch (error) {
  console.log("Error:", error.message);
}

const greetArrow = () => {
  console.log("Hello from Arrow Function");
};

/*
Explanation:
Arrow functions are treated like function expressions.
They are NOT hoisted.

Since we used const:
It is hoisted but remains in Temporal Dead Zone (TDZ).

Accessing it before initialization throws:
ReferenceError
*/
