const print = console.log;

// 1. ARROW FUNCTIONS
// Normal function expression
const addOld = function (a, b) {
  return a + b;
};

// Arrow function (same thing, shorter)
const add = (a, b) => {
  return a + b;
};

// Short version: one expression, no braces, no "return"
const addShort = (a, b) => a + b;

print(addOld(2, 3));     // 5
print(add(2, 3));        // 5
print(addShort(2, 3));   // 5

// One parameter: brackets are optional
const double = n => n * 2;
print(double(5));        // 10

// No parameters: empty brackets are required
const sayHi = () => "Hi!";
print(sayHi());          // Hi!

// Multiple lines: use braces and return
const grade = (marks) => {
  if (marks >= 50) {
    return "Pass";
  }
  return "Fail";
};
print(grade(70));        // Pass

// Arrow functions with arrays (you will use this a lot)
const numbers = [1, 2, 3, 4];
const doubled = numbers.map(n => n * 2);
print(doubled);          // [ 2, 4, 6, 8 ]

// 2. DEFAULT PARAMETERS
const welcome = (name = "Guest") => `Welcome, ${name}`;
print(welcome("Ebad"));  // Welcome, Ebad
print(welcome());        // Welcome, Guest

const power = (base, exponent = 2) => base ** exponent;
print(power(5));         // 25  (uses the default 2)
print(power(2, 3));      // 8

// 3. REST PARAMETERS (...)
// collects any number of arguments into an array
const sumAll = (...numbers) => {
  let total = 0;
  for (const num of numbers) {
    total += num;
  }
  return total;
};
print(sumAll(1, 2));           // 3
print(sumAll(1, 2, 3, 4, 5));  // 15

// rest must be the LAST parameter
const introduce = (greeting, ...names) => {
  print(greeting, names);
};
introduce("Hello", "Ali", "Sara", "Ebad");   // Hello [ 'Ali', 'Sara', 'Ebad' ]

// 4. SCOPE INSIDE FUNCTIONS
const globalMessage = "I am global";

const showScope = () => {
  const localMessage = "I am local";
  print(globalMessage);     // can read global
  print(localMessage);      // can read local
};
showScope();
// print(localMessage);     // ERROR: not defined outside

// Inner function can read outer function variables
const outer = () => {
  const outerVar = "outer";

  const inner = () => {
    const innerVar = "inner";
    print(outerVar);        // works: inner can see outer
    print(innerVar);
  };

  inner();
  // print(innerVar);       // ERROR: outer cannot see inner
};
outer();

// Same name, different scope: the closest one wins
const x = "global x";
const shadow = () => {
  const x = "local x";
  print(x);                 // local x
};
shadow();
print(x);                   // global x

// Parameters are local too
const changeValue = (value) => {
  value = 100;
  return value;
};
let original = 5;
print(changeValue(original));  // 100
print(original);               // 5 (unchanged)

// 5. PUTTING IT TOGETHER
const calculateTotal = (price, quantity = 1, ...discounts) => {
  let total = price * quantity;
  for (const d of discounts) {
    total -= d;
  }
  return total;
};
print(calculateTotal(100));              // 100
print(calculateTotal(100, 2));           // 200
print(calculateTotal(100, 2, 10, 5));    // 185