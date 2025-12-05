// /client/scripts/app.js

import { ApiService } from "./services/service.js";

// Global state of the application
export const AppState = {
    currentUser: null, // Will contain the authenticated user object
    currentView: null, // Name of the active view
};

// ------------------------------
// View Loader (SPA engine)
// ------------------------------
export async function loadView(viewName) {
    try {
        const response = await fetch(`./views/${viewName}.html`);
        const html = await response.text();

        // Insert the view into the main container
        document.getElementById("app").innerHTML = html;
        AppState.currentView = viewName;

        // Dynamically load the matching controller
        await loadController(viewName);
    } catch (err) {
        console.error("Failed to load view:", viewName, err);
    }
}

// Load the controller associated with the view
async function loadController(viewName) {
    try {
        const controllerModule = await import(`./controllers/${viewName}Controller.js`);
        if (controllerModule && typeof controllerModule.init === "function") {
            controllerModule.init(); // Call controller initializer
        }
    } catch (err) {
        console.error(`Controller not found for view: ${viewName}`, err);
    }
}

// ------------------------------
// Authentication Helpers
// ------------------------------
export async function authenticate(loginData) {
    try {
        const user = await ApiService.login(loginData);
        // Standardize user id key for the client while keeping backend fields
        AppState.currentUser = {
            ...user,
            id: user.id ?? user.pk_user,
        };

        updateMenu();

        // Redirect based on role
        switch (AppState.currentUser.role) {
            case "student":
                loadView("student-comments");
                break;

            case "professor":
                loadView("professor-students");
                break;

            case "director":
                loadView("director-students");
                break;

            case "administrator":
                loadView("admin-users");
                break;

            default:
                loadView("dashboard");
        }
    } catch (err) {
        console.error("Login failed", err);
        Swal.fire("Login failed", "Invalid credentials.", "error");
    }
}

// ------------------------------
// Menu Rendering
// ------------------------------
export function updateMenu() {
    const user = AppState.currentUser;

    const menuStudent = document.getElementById("menu-student");
    const menuProfessor = document.getElementById("menu-professor");
    const menuAdmin = document.getElementById("menu-admin");
    const menuAdminComments = document.getElementById("menu-admin-comments");
    const menuDirector = document.getElementById("menu-director");

    // Hide everything first
    menuStudent?.classList.add("d-none");
    menuProfessor?.classList.add("d-none");
    menuAdmin?.classList.add("d-none");
    menuAdminComments?.classList.add("d-none");
    menuDirector?.classList.add("d-none");

    if (!user) return;

    if (user.role === "student") menuStudent?.classList.remove("d-none");
    if (user.role === "professor") menuProfessor?.classList.remove("d-none");
    if (user.role === "director") menuDirector?.classList.remove("d-none");
    if (user.role === "administrator") {
        menuAdmin?.classList.remove("d-none");
        menuAdminComments?.classList.remove("d-none");
    }
}

// ------------------------------
// App Initialization
// ------------------------------
export function startApp() {
    updateMenu();

    // If not logged in → load public home
    if (!AppState.currentUser) {
        loadView("public-home");
        return;
    }

    // If logged in → go to dashboard
    loadView("dashboard");
}

// Start the application
document.addEventListener("DOMContentLoaded", startApp);
