import { AppState, loadView } from "../app.js";

// Controller for the dashboard view
export function init() {
    const user = AppState.currentUser;

    const titleElement = document.getElementById("dashboard-title");
    const descElement = document.getElementById("dashboard-description");
    const actionButton = document.getElementById("dashboard-action");

    if (!user) {
        // If dashboard is loaded without being authenticated
        titleElement.textContent = "Unauthorized access";
        descElement.textContent = "You must log in to access this page.";
        return;
    }

    // Personalized welcome
    titleElement.textContent = `Welcome, ${user.firstname || user.email}!`;

    // Role-based action suggestion
    let actionText = "";
    let targetView = "";

    switch (user.role) {
        case "student":
            descElement.textContent = "You can view the comments written about you.";
            actionText = "View my comments";
            targetView = "student-comments";
            break;

        case "professor":
            descElement.textContent = "You can manage students and their comments.";
            actionText = "Manage students";
            targetView = "professor-students";
            break;

        case "administrator":
            descElement.textContent = "You can manage all users and comments.";
            actionText = "Manage users";
            targetView = "admin-users";
            break;

        default:
            descElement.textContent = "Dashboard loaded, but role is unknown.";
            break;
    }

    // Activate the button only if a target exists
    if (targetView) {
        actionButton.textContent = actionText;
        actionButton.classList.remove("d-none");

        actionButton.addEventListener("click", () => {
            loadView(targetView);
        });
    }
}
