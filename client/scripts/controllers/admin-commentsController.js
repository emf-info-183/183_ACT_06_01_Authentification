import { AppState } from "../app.js";
import { ApiService } from "../services/service.js";

let commentsCache = [];
let studentsById = {};

// Controller for administrator comments view (read/manage without creation)
export async function init() {
    const user = AppState.currentUser;

    if (!user || user.role !== "administrator") {
        Swal.fire("Access denied", "You are not allowed to access this page.", "error");
        return;
    }

    await preloadStudents();
    await loadComments();
}

async function preloadStudents() {
    try {
        const students = await ApiService.getAllStudents();
        studentsById = Object.fromEntries(students.map((s) => [s.pk_user, s]));
    } catch (err) {
        console.error("Failed to load students list for mapping:", err);
        studentsById = {};
    }
}

async function loadComments() {
    const table = document.getElementById("comments-table");
    const emptyMsg = document.getElementById("comments-empty");
    const tbody = document.getElementById("comments-body");

    try {
        const comments = await ApiService.getAllComments();
        commentsCache = comments || [];

        if (!comments || comments.length === 0) {
            table.classList.add("d-none");
            emptyMsg.classList.remove("d-none");
            return;
        }

        tbody.innerHTML = "";

        comments.forEach((c) => {
            const studentName = formatStudent(c.student_id);
            const profName = formatProfessor(c);

            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${studentName}</td>
                <td>${profName}</td>
                <td>${c.comment}</td>
                <td>${formatDate(c.date_creation)}</td>
                <td>
                    <button class="btn btn-sm btn-danger btn-delete" data-id="${c.pk_comment}">
                        Delete
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        table.classList.remove("d-none");
        emptyMsg.classList.add("d-none");

        attachDeleteHandlers();
    } catch (err) {
        console.error("Failed to load comments:", err);
        Swal.fire("Error", "Unable to load comments.", "error");
    }
}

function attachDeleteHandlers() {
    const deleteButtons = document.querySelectorAll(".btn-delete");

    deleteButtons.forEach((btn) => {
        btn.addEventListener("click", async () => {
            const commentId = btn.getAttribute("data-id");

            const confirm = await Swal.fire({
                title: "Delete comment?",
                text: "This action cannot be undone.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Delete",
            });

            if (!confirm.isConfirmed) return;

            try {
                await ApiService.deleteComment(commentId);
                await loadComments();
            } catch (err) {
                console.error("Failed to delete comment:", err);
                Swal.fire("Error", "Failed to delete comment.", "error");
            }
        });
    });
}

function formatStudent(studentId) {
    const student = studentsById[studentId];
    if (!student) return `Student #${studentId}`;
    return `${student.firstname} ${student.lastname}`;
}

function formatProfessor(comment) {
    const name = `${comment.professor_firstname || ""} ${comment.professor_lastname || ""}`.trim();
    if (name.length > 0) return name;
    return comment.professor_id ? `Professor #${comment.professor_id}` : "Unknown";
}

function formatDate(dateString) {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString() + " " + date.toLocaleTimeString();
}
