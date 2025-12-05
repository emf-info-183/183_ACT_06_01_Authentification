import { ApiService } from "../services/service.js";
import { loadView } from "../app.js";

// Controller for the register view
export function init() {
    const form = document.getElementById("register-form");
    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            // Collect all form fields
            const firstname = document.getElementById("firstname")?.value.trim();
            const lastname = document.getElementById("lastname")?.value.trim();
            const email = document.getElementById("email")?.value.trim();
            const password = document.getElementById("password")?.value;
            const confirmPassword = document.getElementById("confirm-password")?.value;
            const role = document.getElementById("role")?.value;

            // No validation as required — send raw data to backend
            const newUser = {
                firstname,
                lastname,
                email,
                password,
                confirmPassword,
                role,
            };

            try {
                await ApiService.createUser(newUser);

                await Swal.fire("Registration successful", "You can now log in using your credentials.", "success");

                // Redirect to login page
                loadView("login");
            } catch (err) {
                Swal.fire("Error", "Failed to register user.", "error");
            }
        });
    }

    // Back to home
    const btnBack = document.getElementById("btn-back-home");
    if (btnBack) {
        btnBack.addEventListener("click", () => loadView("public-home"));
    }
}
