import { loadView } from "../app.js";

// Controller for the public home page
export function init() {
    // Login button
    const btnLogin = document.getElementById("btn-login");
    if (btnLogin) {
        btnLogin.addEventListener("click", () => {
            loadView("login");
        });
    }

    // Register button
    const btnRegister = document.getElementById("btn-register");
    if (btnRegister) {
        btnRegister.addEventListener("click", () => {
            loadView("register");
        });
    }
}
