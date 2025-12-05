import { AppState, loadView } from "../app.js";
import { ApiService } from "../services/service.js";

// Controller for the professor students list view
export function init() {
    const user = AppState.currentUser;

    // Security check (client-side)
    if (!user || (user.role !== "professor" && user.role !== "administrator")) {
        Swal.fire("Access denied", "You are not allowed to access this page.", "error");
        return;
    }

    setupSearch();
    loadStudents();
}

// -------------------------------
// Load students from backend
// -------------------------------
async function loadStudents() {
    const table = document.getElementById("students-table");
    const emptyMsg = document.getElementById("students-empty");
    const tbody = document.getElementById("students-body");

    try {
        const students = await ApiService.getAllStudents();

        // Store in memory for search
        allStudents = students;

        if (!students || students.length === 0) {
            table.classList.add("d-none");
            emptyMsg.classList.remove("d-none");
            return;
        }

        renderStudents(students);

        emptyMsg.classList.add("d-none");
        table.classList.remove("d-none");
    } catch (err) {
        console.error("Failed to load students:", err);
        Swal.fire("Error", "Unable to load students.", "error");
    }
}

// -------------------------------
// Render student rows
// -------------------------------
let allStudents = []; // stored globally for search

function renderStudents(students) {
    const tbody = document.getElementById("students-body");
    tbody.innerHTML = "";

    students.forEach((s) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${s.firstname}</td>
            <td>${s.lastname}</td>
            <td>${s.email}</td>
            <td>
                <button 
                    class="btn btn-sm btn-primary btn-view-comments" 
                    data-id="${s.pk_user}"
                >
                    View
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });

    // Add event listeners on buttons
    document.querySelectorAll(".btn-view-comments").forEach((btn) => {
        btn.addEventListener("click", () => {
            const studentId = btn.getAttribute("data-id");
            const student = allStudents.find((x) => x.pk_user == studentId);

            console.log(allStudents);
            console.log("Selected student for comments:", student);

            // Save selected student in state
            AppState.selectedStudent = student;

            // Load comments view
            loadView("professor-comments");
        });
    });
}

// -------------------------------
// Search system
// -------------------------------
function setupSearch() {
    const input = document.getElementById("search-input");
    const btnClear = document.getElementById("btn-clear-search");

    if (input) {
        input.addEventListener("input", () => {
            const query = input.value.toLowerCase().trim();

            const filtered = allStudents.filter((s) => `${s.firstname} ${s.lastname}`.toLowerCase().includes(query));

            renderStudents(filtered);
        });
    }

    if (btnClear) {
        btnClear.addEventListener("click", () => {
            input.value = "";
            renderStudents(allStudents);
        });
    }
}
