const table = document.querySelector(".table");
const error = document.querySelector(".error");
const loadUsers = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error("Error in Fetching users");
    const users = await response.json();
    users.map((user) => {
      const row = document.createElement("tr");
    //   if (user.address.city === "Gwenborough") {
        row.innerHTML = `
          <td>${user.id}</td>
          <td>${user.name}</td>
          <td>${user.username}</td>
          <td>${user.email}</td>
          <td>${user.address.city}</td>
          <td>${user.phone}</td>
          <td>${user.address.geo.lat + "   " + user.address.geo.lng}</td>
        `;
    //   }
      table.appendChild(row);
    });
  } catch (err) {
    error.innerText = `Error : ${err.message}`;
  }
};

loadUsers();
