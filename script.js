const STUDENTS_API = "/students";
const REGISTER_API = "/api/register"; // FIX 1: must match app.post('/api/register') in the server


const form = document.getElementById("studentForm");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const course = document.getElementById("course_type");
const gender = document.getElementById("gender");
const studentList = document.getElementById("studentList");
const totalStudents = document.getElementById("totalStudents");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

const courseNames = {
  fullstack: "Fullstack",
  cybersecurity: "Cyber Security",
  datascience: "Data Science",
};


let editId = null;


function showMessage(text, isError = false) {
  if (!message) return;
  message.textContent = text;
  message.className = isError ? "error" : "success";
}

function resetForm() {
  if (!form) return;
  form.reset();
  editId = null;
  formTitle.textContent = "Register student";
  submitBtn.textContent = "Register student";
  cancelBtn.hidden = true;
  window.history.replaceState({}, "", "/"); // remove ?edit=id from the address bar
}

async function loadStudents() {
  try {
    const response = await fetch(STUDENTS_API);
    const students = await response.json();

    if (!response.ok) {
      showMessage(students.message, true);
      return;
    }
    renderStudents(students);
  } catch (error) {
    showMessage("Cannot reach the server. Is it running?", true);
  }
}

// Build table rows with textContent so user input is never run as HTML
function renderStudents(students) {
  studentList.innerHTML = "";
  totalStudents.textContent = students.length;

  if (students.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 6;
    td.className = "empty";
    td.textContent = "No students yet. Use the form to register the first one.";
    tr.appendChild(td);
    studentList.appendChild(tr);
    return;
  }

  students.forEach((student) => {
    const tr = document.createElement("tr");

    [
      student.id,
      student.fullname,
      student.email,
      courseNames[student.course_type] || student.course_type,
      student.gender,
    ].forEach((value) => {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });

    const actions = document.createElement("td");
    actions.className = "row-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn small btn-warning";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      window.location.href = `/?edit=${student.id}`; // FIX 2: server has "/" but no "/index.html"
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn small btn-danger";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteStudent(student));

    actions.append(editBtn, deleteBtn);
    tr.appendChild(actions);
    studentList.appendChild(tr);
  });
}
async function deleteStudent(student) {
  if (!confirm(`Delete ${student.fullname}?`)) return;

  try {
    const response = await fetch(`${STUDENTS_API}/${student.id}`, {
      method: "DELETE",
    });
    const data = await response.json();

    if (response.ok) {
      await loadStudents();
    }
    showMessage(data.message, !response.ok);
  } catch (error) {
    showMessage("Cannot reach the server. Is it running?", true);
  }
}

// ---------- CREATE and UPDATE: form submit ----------
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const student = {
      fullname: fullname.value.trim(),
      email: email.value.trim(),
      course_type: course.value,
      gender: gender.value,
    };

    const isEditing = editId !== null;
    const url = isEditing ? `${STUDENTS_API}/${editId}` : REGISTER_API;
    const method = isEditing ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      });
      const data = await response.json();

      showMessage(data.message, !response.ok);

      if (response.ok) {
        resetForm();
      }
    } catch (error) {
      showMessage("Cannot reach the server. Is it running?", true);
    }
  });

  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      resetForm();
      if (message) message.textContent = "";
    });
  }

  // Check if redirected from admin.html with ?edit=id
  const editParam = new URLSearchParams(window.location.search).get("edit");
  if (editParam) {
    loadStudentForEdit(editParam);
  }
}

async function loadStudentForEdit(id) {
  try {
    const response = await fetch(`${STUDENTS_API}/${id}`);
    const student = await response.json();

    if (!response.ok) {
      showMessage(student.message, true);
      return;
    }

    editId = student.id;
    fullname.value = student.fullname;
    email.value = student.email;
    course.value = student.course_type;
    gender.value = student.gender;

    formTitle.textContent = "Edit student";
    submitBtn.textContent = "Save changes";
    cancelBtn.hidden = false;
    fullname.focus();
  } catch (error) {
    showMessage("Cannot reach the server. Is it running?", true);
  }
}

// ---------- Start ----------
if (studentList) {
  loadStudents();
}
