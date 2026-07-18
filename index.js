// Get Selectors
let userName = document.getElementById("name");
let userAge = document.getElementById("age");
let userGrade = document.getElementById("grade");
let userDepartment = document.getElementById("department");
let tBody = document.querySelector("tbody");
let button = document.getElementById("btn");
let saveBtn = document.querySelector(".saveChanges");

// Create Empty Array and link it with local storge
let students;
if (localStorage.getItem("product")) {
  students = JSON.parse(localStorage.getItem("product"));
} else {
  students = [];
}
let currentId = null;

// Add Student
function getInputs() {
  button.onclick = () => {
    if (
      userName.value === "" ||
      userAge.value === "" ||
      userGrade.value === "" ||
      userDepartment.value === ""
    ) {
      alert("Please Enter All Inputs");
      return;
    }

    if (Number(userGrade.value) < 0 || Number(userGrade.value) > 100) {
      alert("Grade must be between 0 and 100");
      return;
    }

    if (Number(userAge.value) <= 0) {
      alert("Age must be greater than 0");
      return;
    }

    let std = {
      id: Date.now(),
      name: userName.value,
      age: Number(userAge.value),
      department: userDepartment.value,
      grade: Number(userGrade.value),
    };

    students.push(std);
    localStorage.setItem("product", JSON.stringify(students));
    displayStudents();
    cleanValues();
  };
}

getInputs();
displayStudents();
// Clean Inputs
function cleanValues() {
  userName.value = "";
  userAge.value = "";
  userGrade.value = "";
  userDepartment.value = "";
}

// Reset Form
function resetForm() {
  cleanValues();
  currentId = null;
  saveBtn.style.display = "none";
  button.style.display = "block";
}

// Display Students
function displayStudents() {
  tBody.innerHTML = "";

  for (let i = 0; i < students.length; i++) {
    tBody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${students[i].id}</td>
        <td>${students[i].name}</td>
        <td>${students[i].age}</td>
        <td>${students[i].department}</td>
        <td>${students[i].grade}</td>
        <td>
          <button
            class="edit-btn btn"
            onclick="editStudent(${students[i].id})"
          >
            Edit
          </button>

          <button
            class="delete-btn btn"
            onclick="deleteStudent(${students[i].id})"
          >
            Delete
          </button>
        </td>
      </tr>
    `;
  }
}

// Delete Student
function deleteStudent(id) {
  students = students.filter((student) => {
    return student.id !== id;
  });
  localStorage.setItem("product", JSON.stringify(students));
  if (currentId === id) {
    resetForm();
  }

  displayStudents();
}

// Edit Student
function editStudent(id) {
  button.style.display = "none";
  saveBtn.style.display = "block";

  currentId = id;

  let student = students.find((item) => {
    return item.id === id;
  });

  userName.value = student.name;
  userAge.value = student.age;
  userDepartment.value = student.department;
  userGrade.value = student.grade;
}

// Save Changes
function saveChangesButton() {
  if (
    userName.value === "" ||
    userAge.value === "" ||
    userDepartment.value === "" ||
    userGrade.value === ""
  ) {
    alert("Please fill all fields");
    return;
  }

  let student = students.find((item) => {
    return item.id === currentId;
  });

  student.name = userName.value;
  student.age = Number(userAge.value);
  student.department = userDepartment.value;
  student.grade = Number(userGrade.value);
  localStorage.setItem("product", JSON.stringify(students));
  displayStudents();
  resetForm();
}
