// ✅ Task 8.1 – Object Destructuring (Basics + Nested)
// --------------------------------------------
// Task 8.1 - Object Destructuring
// --------------------------------------------

const user = {
  id: 101,
  name: "Avinash",
  age: 24,
  address: {
    city: "Hyderabad",
    state: "Telangana"
  }
};

// >> Basic destructuring
const { id, name, age } = user;
console.log(id, name, age);

// >> Rename variables
const { name: userName } = user;
console.log("Renamed:", userName);

// >> Nested destructuring
const { address: { city, state } } = user;
console.log(city, state);

// >> Default value
const { country = "India" } = user;
console.log("Country:", country);

// ✅ Task 8.2 – Array Destructuring
// --------------------------------------------
// Task 8.2 - Array Destructuring
// --------------------------------------------

const numbers = [10, 20, 30, 40, 50];

// >> Basic
const [first, second] = numbers;
console.log(first, second);

// >> Skip values
const [ , , third] = numbers;
console.log("Third:", third);

// >> Rest operator
const [head, ...rest] = numbers;
console.log("Head:", head);
console.log("Rest:", rest);

// ✅ Task 8.3 – Function Parameter Destructuring
// --------------------------------------------
// Task 8.3 - Function Parameter Destructuring
// --------------------------------------------

function printUser({ name, age }) {
  console.log(`Name: ${name}`);
  console.log(`Age: ${age}`);
}

printUser({ name: "John", age: 30 });


// ✅ Task 8.4 – Swapping Variables 
// --------------------------------------------
// Task 8.4 - Swap Variables
// --------------------------------------------

let a = 5;
let b = 10;

[a, b] = [b, a];

console.log("a:", a);
console.log("b:", b);

// ✅ Task 8.5 – Destructuring with REST in Objects
// --------------------------------------------
// Task 8.5 - Object Rest Operator
// --------------------------------------------

const student = {
  name: "Rahul",
  age: 22,
  marks: 80,
  grade: "A"
};

const { name: studentName, ...otherDetails } = student;

console.log("Name:", studentName);
console.log("Other Details:", otherDetails);
