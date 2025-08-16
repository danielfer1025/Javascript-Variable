// 1. Reverse and Transform
let words = ["apple", "banana", "mango", "grape"];
let transformedWords = [];

for (let word of words) {
  let reversed = "";
  // manually reverse each word
  for (let i = word.length - 1; i >= 0; i--) {
    reversed += word[i];
  }
  // push uppercase reversed word
  transformedWords.push(reversed.toUpperCase());
}

console.log("=== REVERSE & TRANSFORM ===");
console.log("Original Words:", words);
console.log("Transformed Words:", transformedWords);

// 2. Filtering and Counting
let numbers = [12, 45, 67, 23, 90, 32, 11, 9, 28];
let filtered = [];
let count = 0;

for (let num of numbers) {
  if (num % 2 === 0 && num > 20) {
    filtered.push(num);
    count++;
  }
}

console.log("\n=== FILTERING & COUNTING ===");
console.log(`Found ${count} numbers:`, filtered);