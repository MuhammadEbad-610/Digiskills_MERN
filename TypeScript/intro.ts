const print = console.log;

// 1. TYPES ON VARIABLES
let userName: string = "Ebad";
let age: number = 20;
let isStudent: boolean = true;

print(userName, age, isStudent);

// 2. TYPESCRIPT CATCHES MISTAKES BEFORE YOU RUN
// age = "twenty";        // ERROR: Type 'string' is not assignable to type 'number'
// userName = 50;         // ERROR: Type 'number' is not assignable to type 'string'

// 3. TYPES ON FUNCTIONS
function add(a: number, b: number): number {
  return a + b;
}

print(add(5, 3));         // 8
// add("5", 3);           // ERROR: "5" is a string, not a number

function greet(person: string): string {
  return "Hello, " + person;
}
print(greet("Ali"));

// 4. ARRAYS
let scores: number[] = [90, 80, 70];
let fruits: string[] = ["apple", "banana"];

scores.push(100);         // OK
// scores.push("A");      // ERROR: only numbers are allowed

// 5. OBJECTS
let student: { name: string; age: number } = {
  name: "Ebad",
  age: 20,
};

print(student.name);
// print(student.city);   // ERROR: 'city' does not exist on this object

// 6. TYPE INFERENCE (TypeScript guesses the type for you)
let city = "Karachi";     // TypeScript knows this is a string
// city = 5;              // ERROR

// 7. OPTIONAL VALUES
function welcome(userName: string, title?: string): string {
  if (title) {
    return "Welcome, " + title + " " + userName;
  }
  return "Welcome, " + userName;
}
print(welcome("Ebad"));
print(welcome("Ebad", "Mr."));

// 8. THE any TYPE (avoid it, it turns off the checking)
let anything: any = 10;
anything = "now text";    // allowed, but you lose the protection