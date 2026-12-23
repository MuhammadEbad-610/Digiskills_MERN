"use strict";
const print = console.log;
// 1. TYPES ON VARIABLES
let userName = "Ebad";
let age = 20;
let isStudent = true;
print(userName, age, isStudent);
// 2. TYPESCRIPT CATCHES MISTAKES BEFORE YOU RUN
// age = "twenty";        // ERROR: Type 'string' is not assignable to type 'number'
// userName = 50;         // ERROR: Type 'number' is not assignable to type 'string'
// 3. TYPES ON FUNCTIONS
function add(a, b) {
    return a + b;
}
print(add(5, 3)); // 8
// add("5", 3);           // ERROR: "5" is a string, not a number
function greet(person) {
    return "Hello, " + person;
}
print(greet("Ali"));
// 4. ARRAYS
let scores = [90, 80, 70];
let fruits = ["apple", "banana"];
scores.push(100); // OK
// scores.push("A");      // ERROR: only numbers are allowed
// 5. OBJECTS
let student = {
    name: "Ebad",
    age: 20,
};
print(student.name);
// print(student.city);   // ERROR: 'city' does not exist on this object
// 6. TYPE INFERENCE (TypeScript guesses the type for you)
let city = "Karachi"; // TypeScript knows this is a string
// city = 5;              // ERROR
// 7. OPTIONAL VALUES
function welcome(userName, title) {
    if (title) {
        return "Welcome, " + title + " " + userName;
    }
    return "Welcome, " + userName;
}
print(welcome("Ebad"));
print(welcome("Ebad", "Mr."));
// 8. THE any TYPE (avoid it, it turns off the checking)
let anything = 10;
anything = "now text"; // allowed, but you lose the protection
