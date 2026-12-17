const print = console.log;

// 1. TEMPLATE LITERALS (backticks)
const name = "Ebad";
const age = 20;

// old way
print("My name is " + name + " and I am " + age + " years old.");

// new way
print(`My name is ${name} and I am ${age} years old.`);

// any expression works inside ${}
print(`Next year I will be ${age + 1}`);
print(`Status: ${age >= 18 ? "Adult" : "Minor"}`);

// multi-line text
const poem = `Line one
Line two
Line three`;
print(poem);

// 2. ARRAY DESTRUCTURING
const colors = ["red", "green", "blue"];

// old way
const first = colors[0];
const second = colors[1];

// new way (matched by position)
const [c1, c2, c3] = colors;
print(c1, c2, c3);          // red green blue

// skip an item with an empty slot
const [, , lastColor] = colors;
print(lastColor);           // blue

// default value
const [x, y, z, w = "yellow"] = colors;
print(w);                   // yellow

// rest: collect the remaining items
const [head, ...others] = colors;
print(head);                // red
print(others);              // [ 'green', 'blue' ]

// swap two variables
let a = 1;
let b = 2;
[a, b] = [b, a];
print(a, b);                // 2 1

// 3. OBJECT DESTRUCTURING
const student = {
  name: "Ebad",
  age: 20,
  city: "Karachi",
};

// old way
const oldName = student.name;

// new way (matched by key name, not position)
const { name: studentName, age: studentAge } = student;
print(studentName, studentAge);   // Ebad 20

// rename a variable
const { city: location } = student;
print(location);            // Karachi

// default value
const { country = "Pakistan" } = student;
print(country);             // Pakistan

// nested object
const user = {
  id: 1,
  profile: { email: "ebad@mail.com", phone: "123" },
};
const { profile: { email } } = user;
print(email);               // ebad@mail.com

// 4. DESTRUCTURING IN FUNCTION PARAMETERS
const showStudent = ({ name, age }) => {
  print(`${name} is ${age} years old`);
};
showStudent(student);       // Ebad is 20 years old

const printFirstTwo = ([one, two]) => {
  print(one, two);
};
printFirstTwo(colors);      // red green

// 5. DESTRUCTURING IN LOOPS
const users = [
  { name: "Ali", age: 22 },
  { name: "Sara", age: 24 },
];
for (const { name, age } of users) {
  print(`${name}: ${age}`);
}

// 6. SPREAD OPERATOR (...) expands items
const arr1 = [1, 2, 3];
const arr2 = [4, 5];
const combined = [...arr1, ...arr2];
print(combined);            // [ 1, 2, 3, 4, 5 ]

const copy = [...arr1];     // makes a copy
copy.push(99);
print(arr1);                // [ 1, 2, 3 ] (original unchanged)

const person = { name: "Ebad", age: 20 };
const updatedPerson = { ...person, age: 21, job: "Student" };
print(updatedPerson);       // { name: 'Ebad', age: 21, job: 'Student' }

// 7. SHORTHAND PROPERTIES
const userName = "Ebad";
const userAge = 20;

// old way
const obj1 = { userName: userName, userAge: userAge };

// new way (when the key and variable have the same name)
const obj2 = { userName, userAge };
print(obj2);                // { userName: 'Ebad', userAge: 20 }