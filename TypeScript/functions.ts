export {};

const print = console.log;

// 1. PARAMETER TYPES
function greet(name: string) {
  return "Hello, " + name;
}
print(greet("Ebad"));
// greet(5);                // ERROR: 5 is a number, not a string

// 2. RETURN TYPE (written after the brackets)
function add(a: number, b: number): number {
  return a + b;
}
print(add(5, 3));           // 8

function isAdult(age: number): boolean {
  return age >= 18;
}
print(isAdult(20));         // true

// 3. WRONG RETURN TYPE IS AN ERROR
// function getAge(): number {
//   return "twenty";       // ERROR: must return a number
// }

// 4. void (a function that returns nothing)
function sayHi(name: string): void {
  print("Hi, " + name);
}
sayHi("Ali");

// 5. WRONG NUMBER OF ARGUMENTS IS AN ERROR
// add(5);                  // ERROR: expected 2 arguments, got 1
// add(5, 3, 1);            // ERROR: expected 2 arguments, got 3

// 6. OPTIONAL PARAMETERS (add a ? after the name)
function welcome(name: string, title?: string): string {
  if (title) {
    return "Welcome, " + title + " " + name;
  }
  return "Welcome, " + name;
}
print(welcome("Ebad"));          // title is missing, that is OK
print(welcome("Ebad", "Mr."));

// optional parameters must come AFTER required ones
// function bad(title?: string, name: string) {}   // ERROR

// 7. DEFAULT PARAMETERS
function power(base: number, exponent: number = 2): number {
  return base ** exponent;
}
print(power(5));            // 25
print(power(2, 3));         // 8

// 8. ARROW FUNCTIONS
const multiply = (a: number, b: number): number => a * b;
print(multiply(4, 5));      // 20

const shout = (text: string): string => text.toUpperCase();
print(shout("hello"));

// 9. FUNCTION TYPES (describing what a function looks like)
// "takes two numbers, returns a number"
let calculate: (x: number, y: number) => number;

calculate = (x, y) => x + y;     // OK (types are filled in for you)
print(calculate(2, 3));          // 5

calculate = (x, y) => x * y;     // OK, another function with the same shape
print(calculate(2, 3));          // 6

// calculate = (x: string) => x; // ERROR: wrong shape

// 10. TYPE ALIAS FOR A FUNCTION TYPE (so you can reuse it)
type MathOperation = (a: number, b: number) => number;

const subtract: MathOperation = (a, b) => a - b;
const divide: MathOperation = (a, b) => a / b;

print(subtract(10, 4));     // 6
print(divide(10, 2));       // 5

// 11. FUNCTIONS AS PARAMETERS (callbacks)
function runTwice(action: () => void): void {
  action();
  action();
}
runTwice(() => print("Running"));

function applyOperation(a: number, b: number, operation: MathOperation): number {
  return operation(a, b);
}
print(applyOperation(6, 3, subtract));              // 3
print(applyOperation(6, 3, (x, y) => x * y));       // 18

// 12. ARRAYS AND FUNCTIONS TOGETHER
function getTotal(numbers: number[]): number {
  let total = 0;
  for (const n of numbers) {
    total += n;
  }
  return total;
}
print(getTotal([10, 20, 30]));   // 60