export {};

const print = console.log;

// 1. UNION TYPES (one of several types, using |)
let id: number | string;

id = 101;          // OK
id = "A101";       // OK
// id = true;      // ERROR: only number or string is allowed

// union in a function parameter
function showId(id: number | string): void {
  print("ID:", id);
}
showId(5);
showId("abc");

// 2. NARROWING (check the type before using it)
function formatId(id: number | string): string {
  if (typeof id === "string") {
    return id.toUpperCase();      // here TypeScript knows it is a string
  }
  return "ID-" + id;              // here it must be a number
}
print(formatId("ab12"));          // AB12
print(formatId(7));               // ID-7

// without the check, this fails because a number has no toUpperCase:
// function bad(id: number | string) { return id.toUpperCase(); }   // ERROR

// 3. UNION WITH null
let nickname: string | null = null;
nickname = "Ebi";

function printName(name: string | null): void {
  if (name === null) {
    print("No name");
  } else {
    print(name.toUpperCase());
  }
}
printName(null);
printName("Ali");

// 4. UNION WITH ARRAYS
let values: (number | string)[] = [1, "two", 3];   // brackets needed
let either: number[] | string[] = [1, 2, 3];       // all numbers OR all strings

// 5. LITERAL TYPES (an exact value is the type)
let direction: "left" | "right" | "up" | "down";

direction = "left";       // OK
// direction = "forward"; // ERROR: not one of the four allowed values

let answer: "yes" | "no" = "yes";

let diceRoll: 1 | 2 | 3 | 4 | 5 | 6 = 4;
// diceRoll = 7;          // ERROR

function move(dir: "left" | "right"): void {
  print("Moving", dir);
}
move("left");
// move("up");            // ERROR

// 6. TYPE ALIASES (give a type a name)
type ID = number | string;              // union alias
type Direction = "left" | "right" | "up" | "down";   // literal alias
type Status = "pending" | "approved" | "rejected";

let userId: ID = 55;
let productId: ID = "P-100";

function go(dir: Direction): void {
  print("Going", dir);
}
go("up");

let orderStatus: Status = "pending";
orderStatus = "approved";
// orderStatus = "cancelled";           // ERROR

// 7. TYPE ALIAS FOR AN OBJECT
type User = {
  id: ID;
  name: string;
  status: Status;
  email?: string;                       // optional property
};

const user1: User = { id: 1, name: "Ebad", status: "approved" };
const user2: User = { id: "U-2", name: "Ali", status: "pending", email: "ali@mail.com" };

print(user1);
print(user2.name);
// const bad: User = { id: 3, name: "Sara", status: "banned" };   // ERROR

// array of the alias
const users: User[] = [user1, user2];
for (const u of users) {
  print(u.name, "-", u.status);
}

// 8. TYPE ALIAS FOR A FUNCTION
type Callback = (message: string) => void;

const logger: Callback = (message) => print("LOG:", message);
logger("Hello");

// 9. ALL TOGETHER
type Role = "admin" | "student" | "teacher";

type Person = {
  name: string;
  age: number | null;
  role: Role;
};

function describe(person: Person): string {
  const ageText = person.age === null ? "age unknown" : person.age + " years old";
  return `${person.name} (${person.role}), ${ageText}`;
}

print(describe({ name: "Ebad", age: 20, role: "student" }));
print(describe({ name: "Sir Khan", age: null, role: "teacher" }));