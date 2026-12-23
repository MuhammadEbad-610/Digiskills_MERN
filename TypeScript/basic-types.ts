export {};   // keeps this file separate from your other .ts files

const print = console.log;

// 1. NUMBER
let age: number = 20;
let price: number = 99.5;
let temperature: number = -5;

age = 21;               // OK
// age = "twenty";      // ERROR: a string cannot go into a number

print(age + 5);         // 26

// 2. STRING
let firstName: string = "Ebad";
let city: string = 'Karachi';
let message: string = `Hello, ${firstName}`;

print(message);
print(firstName.toUpperCase());
// firstName = 100;     // ERROR: a number cannot go into a string

// 3. BOOLEAN
let isStudent: boolean = true;
let isLoggedIn: boolean = false;

isLoggedIn = true;      // OK
// isLoggedIn = "yes";  // ERROR: only true or false

// 4. TYPE INFERENCE (TypeScript guesses the type)
let country = "Pakistan";     // TypeScript knows: string
let year = 2026;              // TypeScript knows: number
let isOpen = true;            // TypeScript knows: boolean

// country = 5;               // ERROR, even without writing ": string"
// year = "2026";             // ERROR

// hover over a variable in VS Code to see the type TypeScript guessed

// 5. INFERENCE WITH const (the type becomes the exact value)
const pi = 3.14;              // type is 3.14
const language = "TypeScript"; // type is "TypeScript"

// 6. WHEN YOU MUST WRITE THE TYPE
// a) a variable with no starting value
let score: number;
score = 90;

// b) function parameters
function add(a: number, b: number) {
  return a + b;             // the return type is inferred as number
}
print(add(5, 3));           // 8
// add("5", 3);             // ERROR

// 7. RETURN TYPES
function greet(name: string): string {
  return "Hello, " + name;
}
print(greet("Ali"));

function isAdult(age: number): boolean {
  return age >= 18;
}
print(isAdult(20));         // true

// 8. THE any TYPE (avoid)
let anything: any = 10;
anything = "text";          // no error, but no protection either
anything = true;

// 9. THE unknown TYPE (safer than any)
let value: unknown = "hello";
// value.toUpperCase();     // ERROR: you must check the type first
if (typeof value === "string") {
  print(value.toUpperCase());   // OK inside the check
}

// 10. null AND undefined
let nothing: null = null;
let notSet: undefined = undefined;

// a value that can be a string OR null (a union type)
let nickname: string | null = null;
nickname = "Ebi";           // OK
// nickname = 5;            // ERROR

// 11. TYPE ERROR IN PRACTICE
let total: number = 100;
// total = total + "50";    // ERROR: cannot mix number and string here