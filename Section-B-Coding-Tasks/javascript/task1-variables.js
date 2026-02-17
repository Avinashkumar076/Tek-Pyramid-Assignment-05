// Task 2.1
//  =============================================
// # Example 1: var Hoisting
//  =============================================

console.log(a); 
// Output: undefined
// Explanation:
// During the creation phase, 'var a' is hoisted and initialized with undefined.
// So JavaScript sees it internally like:
// var a = undefined;

var a = 10;

console.log(a);
// Output: 10
// Explanation:
// Now 'a' is assigned the value 10 during execution phase.

// Final Output:
// undefined
// 10


//  =============================================
// # Example 2: let and Temporal Dead Zone (TDZ)
//  =============================================

console.log(b);
// Output: ReferenceError: Cannot access 'b' before initialization
// Explanation:
// 'let b' is hoisted BUT not initialized.
// It stays inside the Temporal Dead Zone (TDZ)
// from the start of the block until its declaration line.
// Accessing it before initialization throws a ReferenceError.

let b = 20;

console.log(b);
// This line will NOT execute
// because execution stops after the error above.

// Final Output:
// ReferenceError: Cannot access 'b' before initialization


// ===========================================================================================


// Task 2.2
// --------------------------------------------
// # Demonstrating var vs let vs const in loops
// --------------------------------------------

function loopDemo() {
  console.log("Using var:");

  for (var i = 0; i < 3; i++) {
    setTimeout(() => {
      console.log("var i:", i);
    }, 1000);
  }

  // ------------------------------------------

  console.log("Using let:");

  for (let j = 0; j < 3; j++) {
    setTimeout(() => {
      console.log("let j:", j);
    }, 1000);
  }

  // ------------------------------------------

  console.log("Using const:");

  // const cannot be used directly in a traditional for loop like this:
  // for (const k = 0; k < 3; k++)
  // Because const variables cannot be reassigned.

  for (let x = 0; x < 3; x++) {
    const k = x; // const inside block scope
    setTimeout(() => {
      console.log("const k:", k);
    }, 1000);
  }
}

loopDemo();

/* Expected Output (after 1 second)
    Using var:
    Using let:
    Using const:
    var i: 3
    var i: 3
    var i: 3
    let j: 0
    let j: 1
    let j: 2
    const k: 0
    const k: 1
    const k: 2 
 */

// =======================================================================================

// Task 2.3
// ======================================
// Demonstrating Temporal Dead Zone (TDZ)
// ======================================

function demonstrateTDZ() {

  // TDZ with let
  try {
    console.log(a);
    // ReferenceError
    // 'a' is hoisted but NOT initialized.
    // It exists in memory but is inside the Temporal Dead Zone.
  } catch (error) {
    console.log("Error with let:", error.message);
  }

  let a = 10;

  console.log("Value of a after declaration:", a);
  // Works fine because now it is initialized


  // --------------------------------------------

  // TDZ with const
  try {
    console.log(b);
    // ReferenceError
    // 'b' is also hoisted but not initialized.
    // Accessing before declaration throws error.
  } catch (error) {
    console.log("Error with const:", error.message);
  }

  const b = 20;

  console.log("Value of b after declaration:", b);
  // Works fine after initialization
}

demonstrateTDZ();

/* Expected Output
    Error with let: Cannot access 'a' before initialization
    Value of a after declaration: 10
    Error with const: Cannot access 'b' before initialization
    Value of b after declaration: 20
*/