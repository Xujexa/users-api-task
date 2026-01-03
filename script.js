const button = document.getElementById("loadUsers");
const usersDiv = document.getElementById("users");

async function getUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await response.json();

        usersDiv.innerHTML = "";

        users.forEach(user => {
            const userDiv = document.createElement("div");
            userDiv.classList.add("user");

            userDiv.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Username:</strong> ${user.username}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
            `;

            usersDiv.appendChild(userDiv);
        });

    } catch (error) {
        console.error("შეცდომა:", error);
    }
}

button.addEventListener("click", getUsers);
