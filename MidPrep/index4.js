// Practical Question — Fetch API + Async/Await + DOM (Medium-Hard)
// Task: Create a webpage that fetches users from this API:
// https://jsonplaceholder.typicode.com/users
// Your requirements:
// 1. Create a button named Load Users.
// 2. When clicked, fetch users using async/await.
// 3. Display each user's:
//    - Name
//    - Email
//    - City
// 4. Display all users inside a <div id="users">.
// 5. Use try/catch for error handling.
// 6. Check response.ok before converting the response to JSON.
// 7. If an error occurs, display "Failed to load users"

const users = document.getElementById("users");
const loadBtn = document.getElementById("loadBtn");
const fetchUsers = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      alert("Error getting users");
      return;
    }

    const fetchedUsers = await response.json();
    fetchedUsers.map((user) => {
      users.innerHTML += `
            <h3>UserID- ${user.id}</h3>
            <ul>
                <li>Name : ${user.name}</li>
                <li>Email : ${user.email}</li>
                <li>City : ${user.address.city}</li>
            </ul>
        `;
    });
  } catch (error) {
    document.getElementById("error").textContent =
      `Error Fetching Users(${error})`;
  }
};
loadBtn.addEventListener("click", fetchUsers);
