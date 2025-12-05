// /client/scripts/controllers/loginController.js

import { authenticate, loadView } from "../app.js";

// Controller for the login view
export function init() {
    // Login form submit handler
    const form = document.getElementById("login-form");
    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            const email = document.getElementById("email")?.value.trim();
            const password = document.getElementById("password")?.value;

            // No validation here — send data directly to the backend
            const credentials = { email, password };

            try {
                await authenticate(credentials);
            } catch {
                Swal.fire("Login failed", "Invalid email or password.", "error");
            }
        });
    }

    // Back to home page
    const btnBack = document.getElementById("btn-back-home");
    if (btnBack) {
        btnBack.addEventListener("click", () => {
            loadView("public-home");
        });
    }
}
