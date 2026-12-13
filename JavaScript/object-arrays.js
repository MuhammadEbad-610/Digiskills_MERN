const print = console.log;

// 1. ARRAYS (an ordered list)
let fruits = ["apple", "banana", "mango"];

print(fruits);            // [ 'apple', 'banana', 'mango' ]
print(fruits[0]);         // apple (index starts at 0)
print(fruits[2]);         // mango
print(fruits.length);     // 3

fruits[1] = "orange";     // change a value
fruits.push("grapes");    // add to the end
fruits.pop();             // remove from the end
print(fruits);

let mixed = ["Ebad", 20, true];   // can hold different types
print(mixed);

// 2. OBJECTS (key: value pairs)
let student = {
  name: "Ebad",
  age: 20,
  isStudent: true,
};

print(student);
print(student.name);        // dot notation
print(student["age"]);      // bracket notation

student.age = 21;           // change a value
student.city = "Karachi";   // add a new property
delete student.isStudent;   // remove a property
print(student);

// 3. ARRAY inside OBJECT, OBJECT inside ARRAY
let course = {
  title: "MERN",
  topics: ["HTML", "CSS", "JS"],
};
print(course.topics[1]);    // CSS

let users = [
  { name: "Ali", age: 22 },
  { name: "Sara", age: 24 },
];
print(users[1].name);       // Sara

// 4. typeof
print(typeof "hello");      // string
print(typeof 10);           // number
print(typeof true);         // boolean
print(typeof undefined);    // undefined
print(typeof null);         // object (JavaScript quirk)
print(typeof student);      // object
print(typeof fruits);       // object (arrays are objects!)
print(Array.isArray(fruits));   // true (the correct way to check an array)

// 5. IMPLICIT conversion (JavaScript does it automatically)
print("5" + 2);       // "52"  (number becomes string)
print("5" - 2);       // 3     (string becomes number)
print("5" * "2");     // 10
print(true + 1);      // 2
print("5" == 5);      // true  (loose comparison converts)
print("5" === 5);     // false (strict comparison, no conversion)

// 6. EXPLICIT conversion (you do it on purpose)
// to Number
print(Number("42"));       // 42
print(Number("abc"));      // NaN
print(Number(""));         // 0
print(Number(true));       // 1
print(parseInt("42px"));   // 42
print(parseFloat("3.14")); // 3.14

// to String
print(String(100));        // "100"
print((100).toString());   // "100"
print(String(true));       // "true"

// to Boolean
print(Boolean(1));         // true
print(Boolean(0));         // false
print(Boolean(""));        // false
print(Boolean("hello"));   // true
print(Boolean(null));      // false
print(Boolean(undefined)); // false