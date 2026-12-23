const print = console.log;
const BASE_URL = "https://jsonplaceholder.typicode.com";

// 1. GET REQUEST (read data)
async function getUser() {
  const response = await fetch(`${BASE_URL}/users/1`);

  print(response.status);   // 200
  print(response.ok);       // true (status 200 to 299)

  const user = await response.json();   // convert JSON text to a JS object
  print(user.name);
  print(user.email);
  print(user.address.city);
}

// 2. GET A LIST
async function getPosts() {
  const response = await fetch(`${BASE_URL}/posts?_limit=3`);   // ?_limit=3 is a query parameter
  const posts = await response.json();

  print(posts.length);                  // 3
  for (const post of posts) {
    print(post.id, post.title);
  }
}

// 3. POST REQUEST (create data)
async function createPost() {
  const newPost = {
    title: "My first post",
    body: "Hello from Node",
    userId: 1,
  };

  const response = await fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",     // tells the server we are sending JSON
    },
    body: JSON.stringify(newPost),             // convert object to JSON text
  });

  const created = await response.json();
  print(response.status);                      // 201 (created)
  print(created);                              // includes a new id
}

// 4. PUT REQUEST (update data)
async function updatePost() {
  const response = await fetch(`${BASE_URL}/posts/1`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: 1, title: "Updated title", body: "New body", userId: 1 }),
  });
  print(await response.json());
}

// 5. DELETE REQUEST (remove data)
async function deletePost() {
  const response = await fetch(`${BASE_URL}/posts/1`, { method: "DELETE" });
  print("Delete status:", response.status);    // 200
}

// 6. JSON BASICS
const student = { name: "Ebad", age: 20, skills: ["HTML", "CSS"] };

const jsonText = JSON.stringify(student);      // object to text
print(jsonText);                               // {"name":"Ebad","age":20,"skills":["HTML","CSS"]}
print(typeof jsonText);                        // string

const backToObject = JSON.parse(jsonText);     // text to object
print(backToObject.name);                      // Ebad

// 7. ERROR HANDLING (the important part)
async function safeGetUser(id) {
  try {
    const response = await fetch(`${BASE_URL}/users/${id}`);

    // fetch does NOT reject on 404 or 500, so check it yourself
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const user = await response.json();
    return user;
  } catch (error) {
    // runs for network failures AND the error thrown above
    print("Error:", error.message);
    return null;
  }
}

async function testErrors() {
  print(await safeGetUser(1));                 // works
  print(await safeGetUser(9999));              // 404, handled
}

// 8. A REUSABLE HELPER FUNCTION
async function request(url, options = {}) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`HTTP error ${response.status}`);
  }

  return response.json();
}

async function useHelper() {
  try {
    const todo = await request(`${BASE_URL}/todos/1`);
    print(todo);
  } catch (error) {
    print("Helper error:", error.message);
  }
}

// 9. SEVERAL REQUESTS AT ONCE
async function getTwoUsers() {
  try {
    const [user1, user2] = await Promise.all([
      request(`${BASE_URL}/users/1`),
      request(`${BASE_URL}/users/2`),
    ]);
    print(user1.name, "and", user2.name);
  } catch (error) {
    print("One request failed:", error.message);
  }
}

// RUN ONE AT A TIME (uncomment the line you want to test)
getUser();
// getPosts();
// createPost();
// updatePost();
// deletePost();
// testErrors();
// useHelper();
// getTwoUsers();