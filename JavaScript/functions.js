const print = console.log;

// 1. FUNCTION DECLARATION
function sayHello() {
  print("Hello!");
}

sayHello();   // calling the function
sayHello();   // reuse it as many times as you want

// 2. PARAMETERS AND ARGUMENTS
function greet(name) {          // name is a parameter
  print("Hello, " + name);
}

greet("Ebad");                  // "Ebad" is an argument
greet("Ali");

// multiple parameters
function add(a, b) {
  print(a + b);
}
add(5, 3);   // 8

// 3. RETURN VALUES
function multiply(a, b) {
  return a * b;                 // sends a value back
}

let result = multiply(4, 5);
print(result);                  // 20
print(multiply(2, 10));         // 20 (use the result directly)

// code after return never runs
function test() {
  return "done";
  print("This never prints");
}
print(test());

// print vs return
function noReturn() {
  let x = 5 + 5;                // no return statement
}
print(noReturn());              // undefined

// 4. FUNCTION EXPRESSION
const square = function (n) {
  return n * n;
};
print(square(6));               // 36

// 5. HOISTING DIFFERENCE
print(sayBye());                // works: declarations are hoisted
function sayBye() {
  return "Bye!";
}

// print(sayGoodnight());       // ERROR: Cannot access before initialization
const sayGoodnight = function () {
  return "Goodnight!";
};

// 6. DEFAULT PARAMETERS
function welcome(name = "Guest") {
  return "Welcome, " + name;
}
print(welcome("Ebad"));         // Welcome, Ebad
print(welcome());               // Welcome, Guest

// 7. MISSING AND EXTRA ARGUMENTS
function showTwo(a, b) {
  print(a, b);
}
showTwo(1);                     // 1 undefined
showTwo(1, 2, 3);               // 1 2 (extra is ignored)

// 8. FUNCTIONS WITH IF/ELSE AND LOOPS
function isEven(num) {
  if (num % 2 === 0) {
    return true;
  }
  return false;
}
print(isEven(4));               // true
print(isEven(7));               // false

function sumTo(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  return total;
}
print(sumTo(10));               // 55

// 9. FUNCTION CALLING ANOTHER FUNCTION
function double(x) {
  return x * 2;
}
function doubleAndAdd(x, y) {
  return double(x) + y;
}
print(doubleAndAdd(5, 3));      // 13

// 10. SCOPE INSIDE A FUNCTION
function scopeTest() {
  let secret = "inside";
  print(secret);
}
scopeTest();
// print(secret);               // ERROR: secret is not defined