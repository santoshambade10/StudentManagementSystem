// get Html element

const studentForm = document.getElementById("studentForm");

const studentTable = document.getElementById("studentTable");


// Create  student array
let students = [];

let editStudentId = null;


//  Add student
studentForm.addEventListener("submit", function(event) {

// Stop page refresh
event.preventDefault();

// Get student information
const student = {

id: editStudentId || Date.now(),

firstName: document.getElementById("firstName").value.trim(),

middleName: document.getElementById("middleName").value.trim(),

lastName: document.getElementById("lastName").value.trim(),

dob: document.getElementById("dob").value,

gender: document.getElementById("gender").value,

age: document.getElementById("age").value,

address: document.getElementById("address").value.trim(),

city: document.getElementById("city").value.trim(),

state: document.getElementById("state").value.trim(),

email: document.getElementById("email").value.trim(),

phone: document.getElementById("phone").value.trim(),

qualification: document.getElementById("qualification").value,

english: document.getElementById("english").value,

course: document.getElementById("course").value

};


// Check whether we are editing or adding

if (editStudentId !== null) {

// Update existing student

const index = students.findIndex(function(item) {
return item.id === editStudentId;
});

students[index] = student;

alert("Student updated successfully!");

editStudentId = null;

} else {

// Add new student

students.push(student);

alert("Student added successfully!");

}


// Display students
displayStudents();

// Clear form
studentForm.reset();

});


// Display students
function displayStudents() {

// Clear old table data
studentTable.innerHTML = "";

// Check empty array
if (students.length === 0) {

studentTable.innerHTML = `
<tr>
<td colspan="5">No students registered yet.</td>
</tr>
`;

return;
}


// Display each student
students.forEach(function(student) {

const row = document.createElement("tr");

// Student name
const nameCell = document.createElement("td");

nameCell.textContent =
student.firstName + " " + student.lastName;


// Email
const emailCell = document.createElement("td");

emailCell.textContent = student.email;


// Phone
const phoneCell = document.createElement("td");

phoneCell.textContent = student.phone;


// Course
const courseCell = document.createElement("td");

courseCell.textContent = student.course;


// Action buttons
const actionCell = document.createElement("td");


// Edit button
const editButton = document.createElement("button");

editButton.textContent = "Edit";

editButton.addEventListener("click", function() {

editStudent(student.id);

});


// Delete button
const deleteButton = document.createElement("button");

deleteButton.textContent = "Delete";

deleteButton.addEventListener("click", function() {

deleteStudent(student.id);

});


// Add buttons to action cell
actionCell.appendChild(editButton);

actionCell.appendChild(deleteButton);


// Add cells to row
row.appendChild(nameCell);

row.appendChild(emailCell);

row.appendChild(phoneCell);

row.appendChild(courseCell);

row.appendChild(actionCell);


// Add row to table
studentTable.appendChild(row);

});

}


//  Edit Student
function editStudent(id) {

// Find student
const student = students.find(function(item) {

return item.id === id;

});


if (!student) {
return;
}


// Fill form with existing information

document.getElementById("firstName").value = student.firstName;

document.getElementById("middleName").value = student.middleName;

document.getElementById("lastName").value = student.lastName;

document.getElementById("dob").value = student.dob;

document.getElementById("gender").value = student.gender;

document.getElementById("age").value = student.age;

document.getElementById("address").value = student.address;

document.getElementById("city").value = student.city;

document.getElementById("state").value = student.state;

document.getElementById("email").value = student.email;

document.getElementById("phone").value = student.phone;

document.getElementById("qualification").value = student.qualification;

document.getElementById("english").value = student.english;

document.getElementById("course").value = student.course;


// Remember which student we are editing

editStudentId = id;


// Scroll to form
studentForm.scrollIntoView({
behavior: "smooth"
});

}


// Delete Student

function deleteStudent(id) {

// Ask for confirmation

const confirmDelete = confirm(
"Are you sure you want to delete this student?"
);


if (confirmDelete) {

// Remove student from array

students = students.filter(function(student) {

return student.id !== id;

});


// Refresh table

displayStudents();

alert("Student deleted successfully!");

}

}


// Initial Display
displayStudents();

