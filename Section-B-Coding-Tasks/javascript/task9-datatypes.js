// ✅ Task 9.1 – Spread with Arrays
// --------------------------------------------
// Task 9.1 - Spread with Arrays
// --------------------------------------------

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// >> Merge arrays
const merged = [...arr1, ...arr2];
console.log("Merged:", merged);

// >> Add elements
const updated = [...arr1, 100];
console.log("Add Element:", updated);

// >> Copy array (Shallow copy)
const copy = [...arr1];
console.log("Copy:", copy);

// ✅ Task 9.2 – Spread with Objects
// --------------------------------------------
// Task 9.2 - Spread with Objects
// --------------------------------------------

const user = {
  name: "Avinash",
  age: 24
};

// >> Copy object
const userCopy = { ...user };
console.log("Copy:", userCopy);

// >> Update property
const updatedUser = { ...user, age: 25 };
console.log("Updated:", updatedUser);

// >> Add property
const extendedUser = { ...user, role: "Developer" };
console.log("Extended:", extendedUser);

// ✅ Task 9.3 – Rest Parameters in Function
// --------------------------------------------
// Task 9.3 - Rest Parameters
// --------------------------------------------

function sum(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}

console.log(sum(1, 2, 3));
console.log(sum(10, 20, 30, 40));

// ✅ Task 9.4 – Difference Between Spread and Rest
// Spread → Expands
const numbers = [1, 2, 3];
console.log(...numbers); // 1 2 3

// Rest → Collects
function show(...args) {
  console.log(args);
}
show(1, 2, 3); // [1,2,3]

// ✅ Task 9.5 – Real Interview Scenario (React-style Update)
// --------------------------------------------
// Task 9.5 - Immutable Update
// --------------------------------------------

const state = {
  name: "Avinash",
  skills: ["HTML", "CSS"]
};

// Add skill without mutating original
const newState = {
  ...state,
  skills: [...state.skills, "React"]
};

console.log("Old State:", state);
console.log("New State:", newState);

// ✅ Task 9.6 – Combining Destructuring + Rest
// --------------------------------------------
// Task 9.6 - Destructuring + Rest
// --------------------------------------------

const student = {
  name: "Rahul",
  age: 22,
  marks: 80,
  city: "Delhi"
};

const { name, ...remaining } = student;

console.log("Name:", name);
console.log("Remaining:", remaining);
