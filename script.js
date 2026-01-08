// Toggle between light and dark theme
function toggleTheme() {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.className);
}

// Load saved theme on page reload
window.onload = () => {
    document.body.className = localStorage.getItem("theme") || "";
};

// Sort academic table columns
function sortTable(col) {
    let table = document.getElementById("academicTable");
    let rows = Array.from(table.rows).slice(1);
    let asc = table.getAttribute("data-sort") !== "asc";

    rows.sort((a, b) => {
        let x = a.cells[col].innerText.toLowerCase();
        let y = b.cells[col].innerText.toLowerCase();
        return asc ? x.localeCompare(y) : y.localeCompare(x);
    });

    table.setAttribute("data-sort", asc ? "asc" : "desc");
    rows.forEach(row => table.tBodies[0].appendChild(row));
}

// Filter table rows using search input
function filterTable() {
    let input = document.getElementById("search").value.toLowerCase();
    let rows = document.querySelectorAll("#academicTable tbody tr");

    rows.forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(input) ? "" : "none";
    });
}

// Load CV PDF into iframe
function loadCV() {
    document.getElementById("cvFrame").src = "cv.pdf";
}

// Validate contact form before submission
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    let error = document.getElementById("error");

    if (name === "" || email === "" || message === "") {
        error.innerText = "All fields are required!";
        error.style.color = "red";
        return false;
    }

    alert("Message sent successfully!");
    return true;
}

