// 1. DECLARING VARIABLES
var city = "Karachi";
let age = 20;
const name = "Ebad";

console.log(city, age, name);

// 2. REASSIGNING
age = 21;            // OK with let
city = "Lahore";     // OK with var
// name = "Ali";     // ERROR: const cannot be reassigned

// 3. REDECLARING
var color = "red";
var color = "blue";  // OK with var (can cause bugs)
// let age = 30;     // ERROR: let cannot be redeclared in the same scope

// 4. const with objects and arrays (the content can change)
const student = { name: "Ebad" };
student.name = "Ahmed";      // OK
console.log(student);

const numbers = [1, 2, 3];
numbers.push(4);             // OK
console.log(numbers);
// numbers = [5, 6];         // ERROR: cannot replace the whole array

// 5. SCOPE: block scope
if (true) {
  var a = "var inside block";
  let b = "let inside block";
  const c = "const inside block";
}
console.log(a);     // works: var ignores block scope
// console.log(b);  // ERROR: b is not defined
// console.log(c);  // ERROR: c is not defined

// 6. SCOPE: function scope
function test() {
  var x = 10;
  let y = 20;
}
test();
// console.log(x);  // ERROR: x is not defined
// console.log(y);  // ERROR: y is not defined

// 7. SCOPE: global vs local
let globalValue = "I am global";

function show() {
  let localValue = "I am local";
  console.log(globalValue);  // can access global
  console.log(localValue);
}
show();
// console.log(localValue);  // ERROR

// 8. LOOP EXAMPLE (why var is risky)
for (var i = 0; i < 3; i++) {}
console.log(i);   // 3 (leaks outside the loop)

for (let j = 0; j < 3; j++) {}
// console.log(j); // ERROR: j only exists inside the loop

// 9. HOISTING
console.log(hoistedVar);   // undefined (declaration is hoisted, not the value)
var hoistedVar = "Hello";

// console.log(hoistedLet); // ERROR: Cannot access before initialization
let hoistedLet = "Hello";

// console.log(hoistedConst); // ERROR: same as let
const hoistedConst = "Hello";

// Function declarations are fully hoisted
sayHi();
function sayHi() {
  console.log("Hi!");
}