
let attendanceRecords = [];

function addAttendance() {

    let name = document.getElementById("name").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let date = document.getElementById("date").value;
    let status = document.getElementById("status").value;

    if (name === "" || subject === "" || date === "") {
        alert("Please fill all the details!");
        return;
    }

    let record = {
        name: name,
        subject: subject,
        date: date,
        status: status
    };

    attendanceRecords.push(record);

    showRecords();
    updateDashboard();

    document.getElementById("name").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("date").value = "";

    alert("Attendance added successfully!");
}

function showRecords() {

    let table = document.getElementById("recordList");

    table.innerHTML = "";

    attendanceRecords.forEach(function(record) {

        let row = table.insertRow();

        row.insertCell(0).innerText = record.name;
        row.insertCell(1).innerText = record.subject;
        row.insertCell(2).innerText = record.date;

        let statusCell = row.insertCell(3);

        let badge = document.createElement("span");

        badge.innerText = record.status;
        badge.className = record.status === "Present"
            ? "badge present-badge"
            : "badge absent-badge";

        statusCell.appendChild(badge);
    });
}

function updateDashboard() {

    let total = attendanceRecords.length;

    let presentCount = attendanceRecords.filter(
        record => record.status === "Present"
    ).length;

    let absentCount = attendanceRecords.filter(
        record => record.status === "Absent"
    ).length;

    let percentage = total === 0
        ? 0
        : Math.round((presentCount / total) * 100);

    document.getElementById("total").innerText = total;

    document.getElementById("present").innerText = presentCount;

    document.getElementById("absent").innerText = absentCount;

    document.getElementById("percentage").innerText = percentage + "%";
}

// SIDEBAR NAVIGATION AND SECTION HIGHLIGHT

let menuLinks = document.querySelectorAll(".sidebar a");

menuLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        // Remove active class from all links
        menuLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        // Highlight clicked menu
        link.classList.add("active");

        // Find selected section
        let sectionId = link.getAttribute("href").substring(1);
        let section = document.getElementById(sectionId);

        if (section) {

            // Scroll to selected section
            section.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            // Restart highlight animation
            section.classList.remove("highlight-section");

            void section.offsetWidth;

            section.classList.add("highlight-section");

            // Remove highlight after animation
            setTimeout(function() {
                section.classList.remove("highlight-section");
            }, 1200);
        }
    });

});
