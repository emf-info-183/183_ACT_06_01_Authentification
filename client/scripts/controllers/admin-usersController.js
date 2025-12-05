import { AppState } from "../app.js";
import { ApiService } from "../services/service.js";

// Global cache for filtering
let allUsers = [];

// Controller entry point
export function init() {
    const user = AppState.currentUser;

    // Role verification
    if (!user || user.role !== "administrator") {
        Swal.fire("Access denied", "You are not allowed to access this page.", "error");
        return;
    }

    setupSearch();
    setupCreateUser();
    loadUsers();
}

// -------------------------------------------
// Load all users from backend
// -------------------------------------------
async function loadUsers() {
    const table = document.getElementById("users-table");
    const emptyMsg = document.getElementById("users-empty");
    const tbody = document.getElementById("users-body");

    try {
        const users = await ApiService.getAllUsers();
        allUsers = users;

        if (!users || users.length === 0) {
            table.classList.add("d-none");
            emptyMsg.classList.remove("d-none");
            return;
        }

        renderUsers(users);

        emptyMsg.classList.add("d-none");
        table.classList.remove("d-none");
    } catch (err) {
        console.error("Failed to load users:", err);
        Swal.fire("Error", "Unable to load users.", "error");
    }
}

// -------------------------------------------
// Render user rows in table
// -------------------------------------------
function renderUsers(users) {
    const tbody = document.getElementById("users-body");
    tbody.innerHTML = "";

    users.forEach((u) => {
        const userId = u.pk_user ?? u.id;
        const lastConn = u.last_connection ? new Date(u.last_connection) : null;
        const lastConnText = lastConn ? lastConn.toLocaleString() : "-";
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${u.firstname || ""}</td>
            <td>${u.lastname || ""}</td>
            <td>${u.email}</td>
            <td>${lastConnText}</td>
            <td>${u.role}</td>
            <td>
                <button class="btn btn-sm btn-warning me-2 btn-edit" data-id="${userId}">
                    Edit
                </button>
                <button class="btn btn-sm btn-danger btn-delete" data-id="${userId}">
                    Delete
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });

    attachRowEvents();
}

// -------------------------------------------
// Create new user
// -------------------------------------------
function setupCreateUser() {
    const btn = document.getElementById("btn-create-user");

    btn.addEventListener("click", async () => {
        const { value: formValues } = await Swal.fire({
            title: "Add New User",
            html: `
                <input id="swal-fn" class="swal2-input" placeholder="First name">
                <input id="swal-ln" class="swal2-input" placeholder="Last name">
                <input id="swal-email" class="swal2-input" placeholder="Email">
                <input id="swal-pwd" class="swal2-input" placeholder="Password" type="password">
                <input id="swal-cpwd" class="swal2-input" placeholder="Confirm Password" type="password">
                <select id="swal-role" class="swal2-input">
                    <option value="student">Student</option>
                    <option value="professor">Professor</option>
                    <option value="administrator">Administrator</option>
                    <option value="director">Director</option>
                </select>
            `,
            focusConfirm: false,
            showCancelButton: true,
            preConfirm: () => ({
                firstname: document.getElementById("swal-fn").value,
                lastname: document.getElementById("swal-ln").value,
                email: document.getElementById("swal-email").value,
                password: document.getElementById("swal-pwd").value,
                confirmPassword: document.getElementById("swal-cpwd").value,
                role: document.getElementById("swal-role").value,
            }),
        });

        if (!formValues) return;

        try {
            await ApiService.createUser(formValues);
            loadUsers();
        } catch {
            Swal.fire("Error", "Failed to create user.", "error");
        }
    });
}

// -------------------------------------------
// Edit & delete actions
// -------------------------------------------
function attachRowEvents() {
    // Edit user
    document.querySelectorAll(".btn-edit").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const id = btn.getAttribute("data-id");
            const user = allUsers.find((u) => (u.pk_user ?? u.id) == id);

            const { value: formValues } = await Swal.fire({
                title: "Edit User",
                html: `
                    <input id="swal-fn" class="swal2-input" placeholder="First name" value="${user.firstname || ""}">
                    <input id="swal-ln" class="swal2-input" placeholder="Last name" value="${user.lastname || ""}">
                    <input id="swal-email" class="swal2-input" placeholder="Email" value="${user.email}">
                <select id="swal-role" class="swal2-input">
                    <option value="student" ${user.role === "student" ? "selected" : ""}>Student</option>
                    <option value="professor" ${user.role === "professor" ? "selected" : ""}>Professor</option>
                    <option value="administrator" ${user.role === "administrator" ? "selected" : ""}>Administrator</option>
                    <option value="director" ${user.role === "director" ? "selected" : ""}>Director</option>
                </select>
            `,
                showCancelButton: true,
                preConfirm: () => ({
                    firstname: document.getElementById("swal-fn").value,
                    lastname: document.getElementById("swal-ln").value,
                    email: document.getElementById("swal-email").value,
                    role: document.getElementById("swal-role").value,
                }),
            });

            if (!formValues) return;

            try {
                await ApiService.updateUser(id, formValues);
                loadUsers();
            } catch {
                Swal.fire("Error", "Failed to update user.", "error");
            }
        });
    });

    // Delete user
    document.querySelectorAll(".btn-delete").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const id = btn.getAttribute("data-id");

            const confirm = await Swal.fire({
                title: "Delete user?",
                text: "This action cannot be undone.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Delete",
            });

            if (!confirm.isConfirmed) return;

            try {
                await ApiService.deleteUser(id);
                loadUsers();
            } catch {
                Swal.fire("Error", "Failed to delete user.", "error");
            }
        });
    });
}

// -------------------------------------------
// Search
// -------------------------------------------
function setupSearch() {
    const input = document.getElementById("search-input");
    const btnClear = document.getElementById("btn-clear-search");

    if (input) {
        input.addEventListener("input", () => {
            const q = input.value.toLowerCase().trim();

            const filtered = allUsers.filter((u) => `${u.firstname} ${u.lastname}`.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));

            renderUsers(filtered);
        });
    }

    if (btnClear) {
        btnClear.addEventListener("click", () => {
            input.value = "";
            renderUsers(allUsers);
        });
    }
}
