import { AppState } from "../app.js";
import { ApiService } from "../services/service.js";

// Controller for the student comments view
export function init() {
    const user = AppState.currentUser;

    if (!user || user.role !== "student") {
        Swal.fire("Access denied", "You are not allowed to access this page.", "error");
        return;
    }

    loadComments(user.id);
}

// Load all comments for a student
async function loadComments(studentId) {
    const table = document.getElementById("comments-table");
    const emptyMsg = document.getElementById("comments-empty");
    const tbody = document.getElementById("comments-body");

    try {
        const comments = await ApiService.getCommentsByStudent(studentId);

        // No comments found
        if (!comments || comments.length === 0) {
            table.classList.add("d-none");
            emptyMsg.classList.remove("d-none");
            return;
        }

        // Build the table
        tbody.innerHTML = "";

        comments.forEach((r) => {
            const tr = document.createElement("tr");

            const profName = `${r.professor_firstname || ""} ${r.professor_lastname || ""}`.trim() || (r.professor_id ?? "Unknown");

            tr.innerHTML = `
                <td>${profName}</td>
                <td>${r.comment}</td>
                <td>${formatDate(r.date_creation)}</td>
            `;

            tbody.appendChild(tr);
        });

        emptyMsg.classList.add("d-none");
        table.classList.remove("d-none");
    } catch (err) {
        console.error("Failed to load comments:", err);
        Swal.fire("Error", "Unable to load comments.", "error");
    }
}

// Date formatting helper
function formatDate(dateString) {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString() + " " + date.toLocaleTimeString();
}
