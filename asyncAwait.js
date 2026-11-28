const table = document.querySelector(".table");
const loadUsers = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    const users = await response.json();

    users.map((user) => {
      const row = document.createElement("tr");
      if (user.address.city === "Gwenborough") {
        row.innerHTML = `
          <td>${user.id}</td>
          <td>${user.name}</td>
          <td>${user.username}</td>
          <td>${user.email}</td>
          <td>${user.address.city}</td>
          <td>${user.phone}</td>
          <td>${user.address.geo.lat + "   " + user.address.geo.lng}</td>
        `;
      }

      table.appendChild(row);
    });
  } catch (error) {}
};

loadUsers();
