// 1. Create a variable using var to store your name
var myName = "Daniel";

// 2. Create a variable using let to store your age (as string, not number)
let myAge = "23";

// 3. Create a constant PI with the value 3.1416
const PI = 3.1416;
console.log("PI before reassignment:", PI);

// ❌ Uncomment to observe the error
// PI = 3.15; // TypeError: Assignment to constant variable

// 4. Create a boolean isStudent (true if age < 25, otherwise false)
let isStudent = parseInt(myAge) < 25;

// 5. Create an object person with nested properties
let person = {
  firstName: "Daniel",
  lastName: "Fernandez",
  age: myAge,
  contact: {
    email: "daniel.fer@gmail.com",
    phone: "09358976109"
  },
  address: {
    city: "Davao City",
    country: "Philippines"
  }
};

// 6. Create an array colors containing at least 5 color names (with one repeated)
let colors = ["red", "blue", "green", "yellow", "red"];

// ================= OUTPUT =================
console.log("\n=== VARIABLES ===");
console.log("My Name:", myName);
console.log("My Age (string):", myAge);
console.log("PI:", PI);

console.log("\n=== BOOLEAN ===");
console.log("Is Student:", isStudent);

console.log("\n=== OBJECT ===");
console.log("Person Object:", person);

console.log("\n=== ARRAY ===");
console.log("Colors Array:", colors);
