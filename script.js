
// helper funstion 
const $ = (id) => document.getElementById(id);

// HOME PAGE

//student storage save student information
let student = JSON.parse(localStorage.getItem("student")) || null;

// a condition for just accept number in input
["age", "grade"].forEach((id) => {

  const input = $(id);

  input?.addEventListener("input", () => {
    input.value = input.value.replace(/[^0-9]/g, "");
  });

});

// enroll new student
const enrollBtn = $("enrollBtn");

if (enrollBtn) {

  enrollBtn.addEventListener("click", () => {

    $("nameError").textContent = "";
    $("ageError").textContent = "";
    $("gradeError").textContent = "";

    const name = $("name").value.trim();
    const age = $("age").value.trim();
    const grade = $("grade").value.trim();

    let isValid = true;

    if (name === "") {
      $("nameError").textContent =
        "Please enter student name";
      isValid = false;
    }

    if (age === "") {
      $("ageError").textContent =
        "Please enter age";
      isValid = false;
    }

    if (grade === "") {
      $("gradeError").textContent =
        "Please enter grade";
      isValid = false;
    }

    if (grade < 1 || grade > 12) {
      $("gradeError").textContent =
        "Grade must be between 1 and 12";
      isValid = false;
    }

    if (isValid) {

      student = {
        name: name,
        age: age,
        grade: grade,
        status: "Active"
      };

      localStorage.setItem(
        "student",
        JSON.stringify(student)
      );

      $("message").textContent =
        "Welcome " + name +
        " to SmartLearn Academy!";


      $("summary").innerHTML =
  "<div class='summaryCard'>" +

  "<h3>Student Summary</h3>" +

  "<p><strong>Name:</strong> " + name + "</p>" +

  "<p><strong>Age:</strong> " + age + "</p>" +

  "<p><strong>Grade:</strong> " + grade + "</p>" +

  "</div>";
    }

  });

}

// PROFILE PAGE

// show student information
if (student && $("pName")) {

  $("pName").textContent =
    "Name: " + student.name;

  $("pAge").textContent =
    "Age: " + student.age;

  $("pGrade").textContent =
    "Grade: " + student.grade;

  $("status").textContent =
    "Status: " + student.status;

}


// change profile image

$("photoInput")?.addEventListener(
  "change",
  function () {

    const file = this.files[0];

    if (!file) return;

    const imageURL =
      URL.createObjectURL(file);

    $("profilePhoto").src =
      imageURL;

  }
);

// show email
var showEmailBtn = $("showEmail");

if (showEmailBtn) {

  showEmailBtn.addEventListener("click", function () {

    $("contactInfo").textContent =
      "Email: student@mail.com";
      $("contactInfo").style.color = "#344e41"

  });

}

// show phon number
var showPhoneBtn = $("showPhone");

if (showPhoneBtn) {

  showPhoneBtn.addEventListener("click", function () {

    $("contactInfo").textContent =
      "Phone: +1 234 567 890";
       $("contactInfo").style.color = "#344e41"

  });

}

// hide contact information
var hideBtn = $("hideContact");

if (hideBtn) {

  hideBtn.addEventListener("click", function () {

    $("contactInfo").textContent = "";

  });

}

// update status
var updateBtn = $("updateStatus");

if (updateBtn) {

  updateBtn.addEventListener("click", function () {

    var newStatus =
      $("newStatus").value.trim();

    if (newStatus == "") {

      alert("Please enter a status");

    } else if (
      newStatus.toLowerCase() == "active" ||
      newStatus.toLowerCase() == "suspended"
    ) {

      student.status = newStatus;

      localStorage.setItem(
        "student",
        JSON.stringify(student)
      );

      $("status").textContent =
        "Status: " + student.status;

    } else {

      alert(
        "Status must be Active or Suspended"
      );

    }

    i

  });

}


// COURSES PAGE

//  two exist course
let courses = JSON.parse(localStorage.getItem("courses")) || [
// when we add new course they appear here
];

//  render courses 
function renderCourses(list = courses) {

  const container = $("coursesContainer");

  if (!container) return;

  container.innerHTML = "";

  // loop for courses
  for (const course of list) {

    container.innerHTML += `

      <div class="course">

        <img src="${course.image}" alt="${course.name}">

        <h3>${course.name}</h3>

        <p>Instructor: ${course.instructor}</p>

        <p>Grade ${course.grade}</p>

        <button
          class="viewBtn"
          data-name="${course.name}"
          data-instructor="${course.instructor}"
          data-grade="${course.grade}"
          data-desc="${course.desc}"
        >
          View Course Details
        </button>

      </div>

    `;
  }

}
renderCourses();

//  view course details 
$("coursesContainer")?.addEventListener("click", (e) => {

  if (e.target.classList.contains("viewBtn")) {

    // dataset
    const button = e.target;

    const name = button.dataset.name;
    const instructor = button.dataset.instructor;
    const grade = button.dataset.grade;
    const desc = button.dataset.desc;

    // dynamic DOM update
    $("details").innerHTML = `

      <div class="card">

        <h2>${name}</h2>

        <p><strong>Instructor:</strong> ${instructor}</p>

        <p><strong>Grade:</strong> ${grade}</p>

        <p>${desc}</p>

      </div>

    `;

  }

});

// add new course
$("addCourse")?.addEventListener("click", () => {

  const name = $("cName").value.trim();
  const instructor = $("cInstructor").value.trim();
  const grade = $("cGrade").value.trim();
  const desc = $("cDesc").value.trim();
  const imageFile = $("cImage").files[0];

  // validation
  if (!name || !instructor || !grade || !desc || !imageFile) {

    alert("Please fill all fields");
    return;

  }

  // convert image to base64
  const reader = new FileReader();

  reader.onload = function () {

    const imageURL = reader.result;

    // push object
    courses.push({
      name,
      instructor,
      grade,
      desc,
      image: imageURL
    });

    localStorage.setItem(
      "courses",
      JSON.stringify(courses)
    );

    // re-render
    renderCourses();

    // clear form
    $("cName").value = "";
    $("cInstructor").value = "";
    $("cGrade").value = "";
    $("cDesc").value = "";
    $("cImage").value = "";

  };

  reader.readAsDataURL(imageFile);

});
//  filter courses
 document.querySelectorAll("[data-filter]").forEach(btn => { btn.addEventListener("click", () => 
  { const grade = btn.dataset.filter;
     if (grade === "all") 
      { renderCourses(); } 
     else { renderCourses(courses.filter(c => c.grade === grade)); 

     } 
    }); 
  });

// CONTACT PAGE

//  send msg 
$("sendMsg")?.addEventListener("click", () => {

  const name = $("msgName").value.trim();
  const email = $("msgEmail").value.trim();
  const message = $("msgText").value.trim();

  // validation
  if (!name || !email || !message) {
    alert("Please fill all fields");
    return;
  }

  // confirmation
  alert("Message sent successfully!");

  // reset form
  resetContactForm();

});

//  reset function for contact form 
function resetContactForm() {

  $("msgName").value = "";
  $("msgEmail").value = "";
  $("msgText").value = "";

}

// DARK MODE

const themeBtn = $("themeToggle");

// load saved theme
const savedTheme =
  localStorage.getItem("theme");

if (savedTheme === "dark") {

  document.body.classList.add("dark");

}

// toggle dark mode
themeBtn?.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  // save theme
  if (
    document.body.classList.contains("dark")
  ) {

    localStorage.setItem("theme", "dark");

  } else {

    localStorage.setItem("theme", "light");

  }

});

