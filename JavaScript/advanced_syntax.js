const print = console.log;

// 1. SPREAD OPERATOR (...) expands items out
const arr1 = [1, 2, 3];
const arr2 = [4, 5];

print([...arr1, ...arr2]);          // [ 1, 2, 3, 4, 5 ]
print([0, ...arr1, 99]);            // [ 0, 1, 2, 3, 99 ]

const copy = [...arr1];             // copy of an array
copy.push(4);
print(arr1, copy);                  // original is unchanged

// spread into a function call
const nums = [5, 9, 2];
print(Math.max(...nums));           // 9

// spread with objects
const person = { name: "Ebad", age: 20 };
const moreInfo = { city: "Karachi", age: 21 };

const merged = { ...person, ...moreInfo };
print(merged);                      // later values win: age is 21

const updated = { ...person, age: 25 };
print(updated);                     // copy with one change

// 2. REST OPERATOR (...) collects items in
const sum = (...numbers) => numbers.reduce((total, n) => total + n, 0);
print(sum(1, 2, 3, 4));             // 10

const [first, ...remaining] = [10, 20, 30, 40];
print(first, remaining);            // 10 [ 20, 30, 40 ]

const { name, ...otherDetails } = { name: "Ebad", age: 20, city: "Karachi" };
print(name);                        // Ebad
print(otherDetails);                // { age: 20, city: 'Karachi' }

// 3. ENHANCED OBJECT LITERALS
const title = "JS Basics";
const price = 500;

// a) shorthand properties
const book = { title, price };
print(book);                        // { title: 'JS Basics', price: 500 }

// b) shorthand methods (no "function" keyword)
const calculator = {
  add(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  },
};
print(calculator.add(5, 3));        // 8

// c) computed property names (key from a variable or expression)
const field = "email";
const user = {
  name: "Ebad",
  [field]: "ebad@mail.com",
  [`${field}Verified`]: true,
};
print(user);

// 4. OPTIONAL CHAINING (?.)
const student = {
  name: "Ali",
  address: { city: "Lahore" },
};

print(student.address.city);        // Lahore
// print(student.contact.phone);    // ERROR: Cannot read properties of undefined
print(student.contact?.phone);      // undefined (no error)
print(student.address?.city);       // Lahore

// with methods
print(student.greet?.());           // undefined (method doesn't exist, no error)

// with arrays
const list = null;
print(list?.[0]);                   // undefined

// 5. NULLISH COALESCING (??)
// gives the right side ONLY when the left side is null or undefined
let username;
print(username ?? "Guest");         // Guest

let score = 0;
print(score ?? 100);                // 0   (0 is a real value)
print(score || 100);                // 100 (|| treats 0 as "empty")

let text = "";
print(text ?? "default");           // "" (empty string is kept)
print(text || "default");           // default

// 6. USING THEM TOGETHER
const settings = { theme: { color: null } };

const color = settings.theme?.color ?? "blue";
const fontSize = settings.display?.fontSize ?? 16;
print(color, fontSize);             // blue 16

// real-life style example
const getCity = (user) => user?.address?.city ?? "City not provided";
print(getCity({ address: { city: "Karachi" } }));   // Karachi
print(getCity({}));                                  // City not provided
print(getCity(null));                                // City not provided