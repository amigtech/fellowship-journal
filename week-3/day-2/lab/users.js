const url = "https://jsonplaceholder.typicode.com/users";

async function getUsers() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const users = await response.json();

    console.log("Total users:", users.length);

    users.forEach((user) => {
      console.log(`${user.name} - ${user.address.city}`);
    });

  } catch (error) {
    console.log("Could not fetch users:", error.message);
  }
}

getUsers();