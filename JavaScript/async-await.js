const print = console.log;

// Helper functions that return promises (same idea as the last topic)
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const fetchUser = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id: id, name: "User " + id });
      } else {
        reject(new Error("Invalid user id"));
      }
    }, 1000);
  });
};

const fetchPosts = (user) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["Post 1 by " + user.name, "Post 2 by " + user.name]);
    }, 1000);
  });
};

// 1. PROMISE CHAIN vs ASYNC/AWAIT (same result)
// promise version
fetchUser(1)
  .then((user) => fetchPosts(user))
  .then((posts) => print("Then version:", posts));

// async/await version
async function showPosts() {
  const user = await fetchUser(1);       // waits here (only inside this function)
  const posts = await fetchPosts(user);
  print("Await version:", posts);
}
showPosts();

// 2. async FUNCTIONS ALWAYS RETURN A PROMISE
async function getNumber() {
  return 42;
}
getNumber().then((n) => print("Returned:", n));   // 42

// arrow function version
const getName = async () => "Ebad";
getName().then(print);

// 3. ERROR HANDLING WITH try / catch / finally
async function loadUser(id) {
  try {
    print("Loading...");
    const user = await fetchUser(id);
    print("Loaded:", user);
  } catch (error) {
    print("Error:", error.message);       // runs if the promise rejects
  } finally {
    print("Done (runs either way)");
  }
}
loadUser(2);       // success
loadUser(-1);      // error

// 4. SEQUENTIAL vs PARALLEL
async function sequential() {
  const start = Date.now();
  const a = await fetchUser(1);          // waits 1 second
  const b = await fetchUser(2);          // then waits another 1 second
  print("Sequential took", Date.now() - start, "ms");   // about 2000
}

async function parallel() {
  const start = Date.now();
  const [a, b] = await Promise.all([fetchUser(1), fetchUser(2)]);   // together
  print("Parallel took", Date.now() - start, "ms");     // about 1000
}
sequential();
parallel();

// 5. ERROR HANDLING WITH Promise.all
async function loadMany() {
  try {
    const users = await Promise.all([fetchUser(1), fetchUser(-5), fetchUser(3)]);
    print(users);
  } catch (error) {
    print("One of them failed:", error.message);
  }
}
loadMany();

// 6. await INSIDE A LOOP
async function processUsers() {
  const ids = [1, 2, 3];
  for (const id of ids) {
    const user = await fetchUser(id);    // one at a time, in order
    print("Processed", user.name);
  }
}
processUsers();

// 7. THROWING YOUR OWN ERRORS
async function withdraw(balance, amount) {
  if (amount > balance) {
    throw new Error("Not enough money");
  }
  return balance - amount;
}

async function runWithdraw() {
  try {
    print(await withdraw(100, 30));      // 70
    print(await withdraw(100, 500));     // throws
  } catch (err) {
    print("Withdraw error:", err.message);
  }
}
runWithdraw();

// 8. A REAL API CALL (needs internet, Node 18 or newer)
async function getTodo() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

    if (!response.ok) {                  // fetch does NOT reject on 404 or 500
      throw new Error("Request failed: " + response.status);
    }

    const data = await response.json();  // also returns a promise
    print("Todo:", data);
  } catch (error) {
    print("Fetch error:", error.message);
  }
}
getTodo();

// 9. A MAIN FUNCTION TO START EVERYTHING
async function main() {
  await wait(5000);                      // let the examples above finish first
  print("Main started");
  const user = await fetchUser(9);
  print("Main got:", user);
}
main();