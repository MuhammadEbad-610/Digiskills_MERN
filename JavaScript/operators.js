const print = console.log;

// 1. ARITHMETIC OPERATORS
let a = 10;
let b = 3;

print(a + b);    // 13  addition
print(a - b);    // 7   subtraction
print(a * b);    // 30  multiplication
print(a / b);    // 3.33...  division
print(a % b);    // 1   remainder
print(a ** b);   // 1000  power (10 x 10 x 10)

let count = 5;
count++;         // 6  (add 1)
count--;         // 5  (subtract 1)
count += 10;     // 15 (same as count = count + 10)
count -= 5;      // 10
count *= 2;      // 20
print(count);

// 2. COMPARISON OPERATORS (result is always true or false)
print(5 > 3);      // true
print(5 < 3);      // false
print(5 >= 5);     // true
print(5 <= 4);     // false
print(5 === 5);    // true  (equal, strict)
print(5 === "5");  // false (different types)
print(5 == "5");   // true  (loose, avoid)
print(5 !== 3);    // true  (not equal)

// 3. LOGICAL OPERATORS
let age = 20;
let hasId = true;

print(age >= 18 && hasId);   // true   AND: both must be true
print(age < 18 || hasId);    // true   OR: at least one is true
print(!hasId);               // false  NOT: flips the value

// 4. IF / ELSE IF / ELSE
let marks = 75;

if (marks >= 90) {
  print("Grade A");
} else if (marks >= 70) {
  print("Grade B");
} else if (marks >= 50) {
  print("Grade C");
} else {
  print("Fail");
}

// if with logical operators
let isLoggedIn = true;
let isAdmin = false;

if (isLoggedIn && isAdmin) {
  print("Welcome, admin");
} else if (isLoggedIn) {
  print("Welcome, user");
} else {
  print("Please log in");
}

// 5. SWITCH
let day = 3;

switch (day) {
  case 1:
    print("Monday");
    break;
  case 2:
    print("Tuesday");
    break;
  case 3:
    print("Wednesday");
    break;
  default:
    print("Another day");
}

// Grouping cases
let month = "feb";
switch (month) {
  case "dec":
  case "jan":
  case "feb":
    print("Winter");
    break;
  default:
    print("Not winter");
}

// 6. TERNARY OPERATOR (short if/else)
// condition ? valueIfTrue : valueIfFalse
let userAge = 16;
let status = userAge >= 18 ? "Adult" : "Minor";
print(status);   // Minor

print(marks >= 50 ? "Pass" : "Fail");   // Pass