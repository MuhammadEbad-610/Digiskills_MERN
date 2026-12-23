const print = console.log;

// 1. FOR LOOP (use when you know how many times)
for (let i = 1; i <= 5; i++) {
  print("Number:", i);
}

// counting backwards
for (let i = 3; i >= 1; i--) {
  print("Countdown:", i);
}

// step by 2
for (let i = 0; i <= 10; i += 2) {
  print("Even:", i);
}

// 2. WHILE LOOP (use when you don't know how many times)
let count = 1;
while (count <= 3) {
  print("While count:", count);
  count++;   // without this, the loop never ends
}

// 3. DO...WHILE LOOP (runs at least once)
let n = 10;
do {
  print("Do-while runs once, n =", n);
  n++;
} while (n < 5);   // condition is false, but the code ran once already

// 4. LOOPING THROUGH AN ARRAY
let fruits = ["apple", "banana", "mango"];

// normal for loop
for (let i = 0; i < fruits.length; i++) {
  print(i, fruits[i]);
}

// 5. FOR...OF (gives the VALUES of an array)
for (const fruit of fruits) {
  print("Fruit:", fruit);
}

// for...of also works on strings
for (const letter of "Ebad") {
  print(letter);
}

// 6. FOR...IN (gives the KEYS of an object)
let student = { name: "Ebad", age: 20, city: "Karachi" };

for (const key in student) {
  print(key, "=", student[key]);
}

// for...in on an array gives the INDEXES (not recommended for arrays)
for (const index in fruits) {
  print("Index:", index);
}

// 7. BREAK (stops the loop completely)
for (let i = 1; i <= 10; i++) {
  if (i === 4) {
    break;
  }
  print("Break example:", i);   // prints 1, 2, 3
}

// 8. CONTINUE (skips the current round, keeps looping)
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue;
  }
  print("Continue example:", i);   // prints 1, 2, 4, 5
}

// 9. NESTED LOOP (loop inside a loop)
for (let row = 1; row <= 3; row++) {
  let line = "";
  for (let col = 1; col <= 3; col++) {
    line += "* ";
  }
  print(line);
}

// 10. PRACTICAL EXAMPLES
// sum of 1 to 10
let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum += i;
}
print("Sum:", sum);   // 55

// multiplication table
for (let i = 1; i <= 5; i++) {
  print("5 x", i, "=", 5 * i);
}

// find a value in an array
let names = ["Ali", "Sara", "Ebad", "Ahmed"];
for (const name of names) {
  if (name === "Ebad") {
    print("Found Ebad!");
    break;
  }
}