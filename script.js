let form = document.getElementById("form");
let tableBody = document.getElementById("tableBody");
let msg = document.getElementById("msg");

let users = JSON.parse(localStorage.getItem("users")) || [];
let editIndex = null;

// render function
function render() {
  tableBody.innerHTML = "";

  users.forEach((user, index) => {
    let row = document.createElement("tr");

    row.innerHTML = `
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      </td>
    `;

    // delete
    row.querySelector(".delete").onclick = () => {
      users.splice(index, 1);
      saveData();
    };

    // edit
    row.querySelector(".edit").onclick = () => {
      document.getElementById("name").value = user.name;
      document.getElementById("email").value = user.email;
      editIndex = index;
    };

    tableBody.appendChild(row);
  });
}

// save to localStorage
function saveData() {
  localStorage.setItem("users", JSON.stringify(users));
  render();
}

// form submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if (editIndex === null) {
    users.push({ name, email });
    msg.innerText = "User Added ✔";
  } else {
    users[editIndex] = { name, email };
    msg.innerText = "User Updated ✏️";
    editIndex = null;
  }

  saveData();
  form.reset();

  setTimeout(() => {
    msg.innerText = "";
  }, 2000);
});

// initial load
render();