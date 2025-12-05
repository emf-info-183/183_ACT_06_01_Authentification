import { AppState } from "../app.js";
import { ApiService } from "../services/service.js";
import { loadView } from "../app.js";

// Local cache of comments for edit prefill
let currentComments = [];

// Controller for managing comments of a specific student (professor role)
export function init() {
    const user = AppState.currentUser;

    // Role verification
    if (!user || user.role !== "professor") {
        Swal.fire("Access denied", "You cannot access this page.", "error");
        return;
    }

    // Check the selected student
    const student = AppState.selectedStudent;
    console.log("Selected student:", student);
    if (!student) {
        Swal.fire("No student selected", "Please choose a student first.", "info").then(() => loadView("professor-students"));
        return;
    }

    // Display student name
    document.getElementById("student-name").textContent = `${student.firstname} ${student.lastname}`;

    // Setup event listeners (admins cannot add comments)
    setupAddComment(student.pk_user);

    // Load existing comments
    loadComments(student.pk_user);
}

// ---------------------------------------
// Load comments for the student
// ---------------------------------------
async function loadComments(studentId) {
    const table = document.getElementById("comments-table");
    const emptyMsg = document.getElementById("comments-empty");
    const tbody = document.getElementById("comments-body");

    try {
        const comments = await ApiService.getCommentsByStudent(studentId);
        currentComments = comments || [];

        if (!comments || comments.length === 0) {
            table.classList.add("d-none");
            emptyMsg.classList.remove("d-none");
            return;
        }

        tbody.innerHTML = "";

        comments.forEach((r) => {
            const tr = document.createElement("tr");

            const profName = `${r.professor_firstname || ""} ${r.professor_lastname || ""}`.trim() || (r.professor_id ?? "Unknown");
            const isOwn = `${r.professor_id}` === `${AppState.currentUser.id}`;
            const actionsHtml = isOwn
                ? `
                    <button class="btn btn-sm btn-warning me-2 btn-edit" data-id="${r.pk_comment}">
                        Edit
                    </button>
                    <button class="btn btn-sm btn-danger btn-delete" data-id="${r.pk_comment}">
                        Delete
                    </button>
                `
                : `<span class="text-muted">Not yours</span>`;

            tr.innerHTML = `
                <td>${profName}</td>
                <td>${r.comment}</td>
                <td>${formatDate(r.date_creation)}</td>
                <td>${actionsHtml}</td>
            `;

            tbody.appendChild(tr);
        });

        table.classList.remove("d-none");
        emptyMsg.classList.add("d-none");

        attachRowEvents(studentId);
    } catch (err) {
        console.error("Failed to load comments:", err);
        Swal.fire("Error", "Unable to load comments.", "error");
    }
}

// ---------------------------------------
// Add new comment
// ---------------------------------------
function setupAddComment(studentId) {
    const btnAdd = document.getElementById("btn-add-comment");
    const textarea = document.getElementById("new-comment-content");

    btnAdd.addEventListener("click", async () => {
        const content = textarea.value.trim();

        if (content.length === 0) {
            Swal.fire("Empty comment", "Please write something.", "warning");
            return;
        }

        const newComment = {
            student_id: studentId,
            comment: content,
            professor_id: AppState.currentUser.id,
        };

        try {
            await ApiService.createComment(newComment);
            textarea.value = "";
            loadComments(studentId);
        } catch (err) {
            Swal.fire("Error", "Failed to create comment.", "error");
        }
    });
}

// ---------------------------------------
// Edit & Delete buttons
// ---------------------------------------
function attachRowEvents(studentId) {
    // Edit
    document.querySelectorAll(".btn-edit").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const commentId = btn.getAttribute("data-id");
            const current = currentComments.find((c) => `${c.pk_comment}` === commentId);
            const existingText = current?.comment ?? "";

            if (!current || `${current.professor_id}` !== `${AppState.currentUser.id}`) {
                Swal.fire("Not allowed", "You can only edit your own comments.", "warning");
                return;
            }

            // Ask user to enter new content
            const { value: newContent } = await Swal.fire({
                title: "Edit comment",
                input: "textarea",
                inputLabel: "New content",
                inputPlaceholder: "Write the updated comment...",
                inputValue: existingText,
                inputAttributes: { "aria-label": "Type here" },
                showCancelButton: true,
            });

            if (!newContent) return;

            try {
                await ApiService.updateComment(commentId, {
                    comment: newContent,
                    student_id: studentId,
                    professor_id: current?.professor_id ?? AppState.currentUser.id,
                });
                loadComments(studentId);
            } catch {
                Swal.fire("Error", "Failed to update comment.", "error");
            }
        });
    });

    // Delete
    document.querySelectorAll(".btn-delete").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const commentId = btn.getAttribute("data-id");
            const current = currentComments.find((c) => `${c.pk_comment}` === commentId);

            if (!current || `${current.professor_id}` !== `${AppState.currentUser.id}`) {
                Swal.fire("Not allowed", "You can only delete your own comments.", "warning");
                return;
            }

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
                loadComments(studentId);
            } catch {
                Swal.fire("Error", "Failed to delete comment.", "error");
            }
        });
    });
}

// ---------------------------------------
// Helpers
// ---------------------------------------
function formatDate(dateString) {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString() + " " + date.toLocaleTimeString();
}
