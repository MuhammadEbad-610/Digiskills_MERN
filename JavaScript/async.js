const print = console.log;

// 1. SYNCHRONOUS vs ASYNCHRONOUS
print("1. Start");

setTimeout(() => {
  print("2. Inside setTimeout (runs after 2 seconds)");
}, 2000);

print("3. End");
// Output order: 1, 3, then 2. JavaScript does not wait for the timer.

// 2. CALLBACKS
// A callback is a function you pass to another function to run later
function greet(name, callback) {
  print("Hello, " + name);
  callback();
}
greet("Ebad", () => print("Callback finished"));

// callback with a delay (fake data loading)
function getUser(callback) {
  setTimeout(() => {
    callback({ id: 1, name: "Ebad" });
  }, 1000);
}
getUser((user) => print("Got user:", user));

// 3. CALLBACK HELL (why promises exist)
function step1(cb) { setTimeout(() => { print("Step 1 done"); cb(); }, 500); }
function step2(cb) { setTimeout(() => { print("Step 2 done"); cb(); }, 500); }
function step3(cb) { setTimeout(() => { print("Step 3 done"); cb(); }, 500); }

step1(() => {
  step2(() => {
    step3(() => {
      print("All steps done (deeply nested, hard to read)");
    });
  });
});

// 4. CREATING A PROMISE
// A promise is in one of three states: pending, fulfilled, or rejected
const myPromise = new Promise((resolve, reject) => {
  const success = true;

  setTimeout(() => {
    if (success) {
      resolve("Data loaded!");     // success
    } else {
      reject("Something failed");  // failure
    }
  }, 1500);
});

// 5. USING A PROMISE: then, catch, finally
myPromise
  .then((result) => print("Success:", result))
  .catch((error) => print("Error:", error))
  .finally(() => print("Finished (runs either way)"));

// 6. A REUSABLE PROMISE FUNCTION
const fetchUser = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id: id, name: "User " + id });
      } else {
        reject("Invalid user id");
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

// 7. PROMISE CHAINING (each then returns a new promise)
fetchUser(5)
  .then((user) => {
    print("User:", user);
    return fetchPosts(user);          // return the next promise
  })
  .then((posts) => {
    print("Posts:", posts);
    return posts.length;              // can also return a plain value
  })
  .then((count) => {
    print("Number of posts:", count);
  })
  .catch((error) => {
    print("Chain error:", error);     // catches ANY error in the chain
  });

// 8. ERROR HANDLING
fetchUser(-1)
  .then((user) => print("This will not run", user))
  .catch((error) => print("Caught:", error))     // Caught: Invalid user id
  .finally(() => print("Cleanup done"));

// an error thrown inside then() is also caught
Promise.resolve("data")
  .then((data) => {
    throw new Error("Something broke in then");
  })
  .catch((err) => print("Caught thrown error:", err.message));

// 9. RUNNING PROMISES TOGETHER
const p1 = fetchUser(1);
const p2 = fetchUser(2);
const p3 = fetchUser(3);

Promise.all([p1, p2, p3])
  .then((users) => print("All users:", users))      // waits for ALL
  .catch((err) => print("One failed:", err));

Promise.race([fetchUser(1), fetchUser(2)])
  .then((first) => print("First to finish:", first)); // fastest one wins