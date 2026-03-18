// Load data from localStorage
let students = JSON.parse(localStorage.getItem("students")) || [];
let events = JSON.parse(localStorage.getItem("events")) || [];
let registrations = JSON.parse(localStorage.getItem("registrations")) || [];

// Save data
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
    localStorage.setItem("events", JSON.stringify(events));
    localStorage.setItem("registrations", JSON.stringify(registrations));
}

// Add Student
function addStudent() {
    let name = document.getElementById("name").value;
    let dept = document.getElementById("dept").value;

    if (name === "" || dept === "") {
        alert("Enter all details!");
        return;
    }

    students.push({ name: name, dept: dept });
    saveData();

    document.getElementById("name").value = "";
    document.getElementById("dept").value = "";

    alert("Student Added Successfully!");
}

// Add Event
function addEvent() {
    let eventName = document.getElementById("event").value;
    let venue = document.getElementById("venue").value;

    if (eventName === "" || venue === "") {
        alert("Enter all details!");
        return;
    }

    events.push({ event: eventName, venue: venue });
    saveData();

    document.getElementById("event").value = "";
    document.getElementById("venue").value = "";

    alert("Event Added Successfully!");
}

// Load dropdown data
function loadData() {
    let studentList = document.getElementById("studentList");
    let eventList = document.getElementById("eventList");

    if (!studentList || !eventList) return;

    studentList.innerHTML = "";
    eventList.innerHTML = "";

    for (let i = 0; i < students.length; i++) {
        let option = document.createElement("option");
        option.value = i;
        option.text = students[i].name + " (" + students[i].dept + ")";
        studentList.appendChild(option);
    }

    for (let i = 0; i < events.length; i++) {
        let option = document.createElement("option");
        option.value = i;
        option.text = events[i].event + " - " + events[i].venue;
        eventList.appendChild(option);
    }

    displayRegistrations();
}

// Register
function register() {
    let sIndex = document.getElementById("studentList").selectedIndex;
    let eIndex = document.getElementById("eventList").selectedIndex;

    if (sIndex < 0 || eIndex < 0) {
        alert("Please select both student and event!");
        return;
    }

    let student = students[sIndex];
    let event = events[eIndex];

    registrations.push({
        student: student.name,
        event: event.event
    });

    saveData();
    displayRegistrations();

    alert("Registration Successful!");
}

// Show registrations
function displayRegistrations() {
    let output = document.getElementById("output");
    if (!output) return;

    output.innerHTML = "";

    for (let i = 0; i < registrations.length; i++) {
        let li = document.createElement("li");
        li.textContent = registrations[i].student + " -> " + registrations[i].event;
        output.appendChild(li);
    }
}

// View page data
function loadViewData() {
    let studentOut = document.getElementById("studentOutput");
    let eventOut = document.getElementById("eventOutput");
    let regOut = document.getElementById("registrationOutput");

    if (!studentOut || !eventOut || !regOut) return;

    studentOut.innerHTML = "";
    eventOut.innerHTML = "";
    regOut.innerHTML = "";

    for (let i = 0; i < students.length; i++) {
        let li = document.createElement("li");
        li.textContent = students[i].name + " (" + students[i].dept + ")";
        studentOut.appendChild(li);
    }

    for (let i = 0; i < events.length; i++) {
        let li = document.createElement("li");
        li.textContent = events[i].event + " - " + events[i].venue;
        eventOut.appendChild(li);
    }

    for (let i = 0; i < registrations.length; i++) {
        let li = document.createElement("li");
        li.textContent = registrations[i].student + " -> " + registrations[i].event;
        regOut.appendChild(li);
    }
}