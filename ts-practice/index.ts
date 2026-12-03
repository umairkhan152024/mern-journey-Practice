// ============================================
// FILE: ts-practice/index.ts
// PURPOSE: Scratch file for trying TypeScript function typing.
// HOW TO RUN: npx tsx index.ts
// ============================================

// Parameters get types, and the part after the brackets is the return type
function add(a: number, b: number): number {
  return a + b;
}

// A function that returns a string
function greet(name: string): string {
  return "Hello, " + name;
}

// A function that returns nothing uses the void type
function logMessage(message: string): void {
  console.log(message);
}

console.log(add(5, 10));
console.log(greet("Umair"));
logMessage("TypeScript is working");

// Mini-test 1: wrong argument type (string given where number is expected)
add(5, "10");

// Mini-test 2: missing argument
greet();

// Mini-test 3: wrong return type (function promises number but returns string)
function broken(a: number): number {
  return "result";
}
