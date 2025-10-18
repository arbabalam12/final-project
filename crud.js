let users = [];
let editIndex = null;

const idInput = document.getElementById("id");
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const ageInput = document.getElementById("age");
const genderInput = document.getElementById("gender");
const emailInput = document.getElementById("email");
const contactInput = document.getElementById("contact");
const addBtn = document.getElementById("addBtn");
const userTable = document.getElementById("userTable");

addBtn.addEventListener("click", () => {
  const id = idInput.value.trim();
  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  const age = ageInput.value.trim();
  const gender = genderInput.value;
  const email = emailInput.value.trim();
  const contact = contactInput.value.trim();

  if (!id || !firstName || !lastName || !age || !gender || !email || !contact) {
    alert("Please fill all fields!");
    return;
  }

  if (editIndex === null) {
    // CREATE
    users.push({ id, firstName, lastName, age, gender, email, contact });
  } else {
    // UPDATE
    users[editIndex] = { id, firstName, lastName, age, gender, email, contact };
    editIndex = null;
    addBtn.textContent = "Add User";
  }

  clearForm();
  displayUsers();
});

function displayUsers() {
  userTable.innerHTML = "";

  users.forEach((user, index) => {
    const row = `
      <tr>
        <td>${user.id}</td>
        <td>${user.firstName}</td>
        <td>${user.lastName}</td>
        <td>${user.age}</td>
        <td>${user.gender}</td>
        <td>${user.email}</td>
        <td>${user.contact}</td>
        <td>
          <button class="action-btn edit" onclick="editUser(${index})">Edit</button>
          <button class="action-btn delete" onclick="deleteUser(${index})">Delete</button>
        </td>
      </tr>
    `;
    userTable.innerHTML += row;
  });
}

function editUser(index) {
  const user = users[index];
  idInput.value = user.id;
  firstNameInput.value = user.firstName;
  lastNameInput.value = user.lastName;
  ageInput.value = user.age;
  genderInput.value = user.gender;
  emailInput.value = user.email;
  contactInput.value = user.contact;

  editIndex = index;
  addBtn.textContent = "Update User";
}

function deleteUser(index) {
  if (confirm("Are you sure you want to delete this record?")) {
    users.splice(index, 1);
    displayUsers();
  }
}

function clearForm() {
  idInput.value = "";
  firstNameInput.value = "";
  lastNameInput.value = "";
  ageInput.value = "";
  genderInput.value = "";
  emailInput.value = "";
  contactInput.value = "";
}
