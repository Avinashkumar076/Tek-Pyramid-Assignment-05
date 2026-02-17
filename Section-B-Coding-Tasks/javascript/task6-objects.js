// ✅ Task 6.1 – Create student Object with Method
// --------------------------------------------
// Task 6.1 - Student Object
// --------------------------------------------

const student = {
  name: "Avinash",
  age: 22,
  course: "BCA",

  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}, Course: ${this.course}`;
  }
};

console.log(student.getDetails());

// ✅ Task 6.2 – Deep Clone Function (Handles Nested Objects)
// --------------------------------------------
// Task 6.2 - Deep Clone Function
// --------------------------------------------

function deepClone(obj) {

  // If not object or is null, return directly
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  // Handle arrays
  if (Array.isArray(obj)) {
    return obj.map(item => deepClone(item));
  }

  // Handle objects
  const clonedObj = {};

  for (let key in obj) {
    clonedObj[key] = deepClone(obj[key]);
  }

  return clonedObj;
}


// Example
const original = {
  name: "John",
  address: {
    city: "Hyderabad"
  }
};

const copied = deepClone(original);

copied.address.city = "Bangalore";

console.log(original.address.city); // Hyderabad
console.log(copied.address.city);   // Bangalore

// ✅ Task 6.3 – Computed Property Names
// --------------------------------------------
// Task 6.3 - Computed Property Names
// --------------------------------------------

const dynamicKey = "email";

const user = {
  name: "Avinash",
  [dynamicKey]: "avinash@example.com"
};

console.log(user);

// ✅ Task 6.4 – Shallow Copy vs Deep Copy
// --------------------------------------------
// Task 6.4 - Shallow vs Deep Copy
// --------------------------------------------

const obj1 = {
  name: "Test",
  address: {
    city: "Delhi"
  }
};

// # Shallow Copy
const shallowCopy = { ...obj1 };

// # Deep Copy
const deepCopy = deepClone(obj1);

shallowCopy.address.city = "Mumbai";

console.log("Original:", obj1.address.city);   // Mumbai (affected)
console.log("Shallow:", shallowCopy.address.city); // Mumbai
console.log("Deep:", deepCopy.address.city);   // Delhi (not affected)

// ✅ Task 6.5 – Object.keys(), values(), entries()
// --------------------------------------------
// Task 6.5 - Object Iteration Methods
// --------------------------------------------

const product = {
  id: 1,
  name: "Laptop",
  price: 50000
};

// Keys
Object.keys(product).forEach(key => {
  console.log("Key:", key);
});

// Values
Object.values(product).forEach(value => {
  console.log("Value:", value);
});

// Entries
Object.entries(product).forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});
