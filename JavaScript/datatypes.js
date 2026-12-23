// 1. STRING (text)
let firstName = "Ebad";
let city = 'Karachi';
let message = `Hello, ${firstName}`;   // template literal (backticks)

console.log(firstName, city, message);
console.log(firstName.length);          // 4
console.log(firstName.toUpperCase());   // EBAD
console.log("Hello " + firstName);      // joining strings

// 2. NUMBER (whole numbers and decimals)
let age = 20;
let price = 99.5;
let negative = -10;

console.log(age + 5);    // 25
console.log(age * 2);    // 40
console.log(10 / 3);     // 3.3333333333333335
console.log(10 % 3);     // 1 (remainder)

console.log("5" + 2);    // "52" (string joined)
console.log("5" - 2);    // 3 (converted to number)
console.log("abc" * 2);  // NaN (Not a Number)

// 3. BOOLEAN (true or false)
let isStudent = true;
let isLoggedIn = false;

console.log(isStudent, isLoggedIn);
console.log(10 > 5);     // true
console.log(10 === 5);   // false

// 4. UNDEFINED (declared but no value yet)
let score;
console.log(score);      // undefined

// 5. NULL (empty on purpose)
let selectedUser = null;
console.log(selectedUser);   // null

// 6. CHECKING TYPES with typeof
console.log(typeof "Ebad");      // string
console.log(typeof 20);          // number
console.log(typeof true);        // boolean
console.log(typeof undefined);   // undefined
console.log(typeof null);        // object (a known JavaScript quirk)

// 7. undefined vs null
let a;
let b = null;
console.log(a == b);     // true  (loosely equal)
console.log(a === b);    // false (different types)