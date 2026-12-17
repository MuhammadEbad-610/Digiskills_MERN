const print = console.log;

// 1. LEXICAL SCOPE
// A function can use variables from the place where it was WRITTEN
const outerVar = "I am outside";

function showMessage() {
  print(outerVar);   // can see the outer variable
}
showMessage();

// 2. YOUR FIRST CLOSURE
function outer() {
  const message = "Hello from outer";

  function inner() {
    print(message);   // inner uses a variable from outer
  }

  return inner;       // return the function itself (no brackets)
}

const myFunction = outer();   // outer() has finished running
myFunction();                 // still prints: Hello from outer

// 3. A CLOSURE REMEMBERS AND KEEPS CHANGES
function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();
print(counter());   // 1
print(counter());   // 2
print(counter());   // 3

// each call to createCounter() makes a separate counter
const counterA = createCounter();
const counterB = createCounter();
print(counterA());  // 1
print(counterA());  // 2
print(counterB());  // 1 (its own count)

// 4. DATA PRIVACY
function createBankAccount(startingBalance) {
  let balance = startingBalance;   // private: cannot be reached from outside

  return {
    deposit: function (amount) {
      balance += amount;
      return balance;
    },
    withdraw: function (amount) {
      if (amount > balance) {
        return "Not enough money";
      }
      balance -= amount;
      return balance;
    },
    getBalance: function () {
      return balance;
    },
  };
}

const account = createBankAccount(100);
print(account.deposit(50));     // 150
print(account.withdraw(30));    // 120
print(account.withdraw(500));   // Not enough money
print(account.getBalance());    // 120
print(account.balance);         // undefined (cannot touch it directly)

// 5. FUNCTION FACTORY (makes custom functions)
function createMultiplier(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

print(double(5));    // 10
print(triple(5));    // 15

// another factory: custom greetings
const makeGreeter = (greeting) => (name) => `${greeting}, ${name}!`;

const sayHello = makeGreeter("Hello");
const sayWelcome = makeGreeter("Welcome");

print(sayHello("Ebad"));      // Hello, Ebad!
print(sayWelcome("Ali"));     // Welcome, Ali!

// 6. COMMON LOOP PROBLEM (var vs let)
const withVar = [];
for (var i = 0; i < 3; i++) {
  withVar.push(() => i);
}
print(withVar[0](), withVar[1](), withVar[2]());   // 3 3 3 (all share one i)

const withLet = [];
for (let j = 0; j < 3; j++) {
  withLet.push(() => j);
}
print(withLet[0](), withLet[1](), withLet[2]());   // 0 1 2 (each has its own j)