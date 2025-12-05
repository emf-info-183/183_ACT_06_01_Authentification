// /client/scripts/services/service.js

import { CONFIG, apiUrl } from "../config/config.js";

// Helper used to apply a timeout on fetch requests
function fetchWithTimeout(resource, options = {}) {
    const { timeout = CONFIG.REQUEST_TIMEOUT } = options;

    return Promise.race([fetch(resource, options), new Promise((_, reject) => setTimeout(() => reject(new Error("Request timeout exceeded")), timeout))]);
}

// Base request function wrapping all API calls
async function apiRequest(method, endpoint, data = null) {
    const options = {
        method,
        headers: {
            "Content-Type": "application/json",
        },
    };

    // Attach body only when needed
    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetchWithTimeout(apiUrl(endpoint), options);

        if (!response.ok) {
            // Convert backend error into a JS error
            const errorMsg = await response.text();
            throw new Error(errorMsg || "API error occurred");
        }

        // If the response has JSON content, parse it
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
            return await response.json();
        }

        return null;
    } catch (err) {
        console.error("API request failed:", err);
        throw err;
    }
}

// Exported service object
export const ApiService = {
    // -------------------------
    // Authentication
    // -------------------------
    login(credentials) {
        // POST /auth/login
        return apiRequest("POST", CONFIG.ENDPOINTS.AUTH, credentials);
    },

    // -------------------------
    // Users management
    // -------------------------
    getAllUsers() {
        return apiRequest("GET", CONFIG.ENDPOINTS.USERS);
    },

    getUserById(id) {
        return apiRequest("GET", `${CONFIG.ENDPOINTS.USERS}/${id}`);
    },

    createUser(user) {
        return apiRequest("POST", CONFIG.ENDPOINTS.USERS, user);
    },

    updateUser(id, user) {
        return apiRequest("PUT", `${CONFIG.ENDPOINTS.USERS}/${id}`, user);
    },

    deleteUser(id) {
        return apiRequest("DELETE", `${CONFIG.ENDPOINTS.USERS}/${id}`);
    },

    getAllStudents() {
        return apiRequest("GET", CONFIG.ENDPOINTS.USERS_STUDENTS);
    },

    // -------------------------
    // Comments
    // -------------------------
    createComment(comment) {
        return apiRequest("POST", CONFIG.ENDPOINTS.COMMENTS, comment);
    },

    getAllComments() {
        return apiRequest("GET", CONFIG.ENDPOINTS.COMMENTS);
    },

    getCommentsByStudent(studentId) {
        return apiRequest("GET", `${CONFIG.ENDPOINTS.COMMENTS}/student/${studentId}`);
    },

    getCommentsByProfessor(professorId) {
        return apiRequest("GET", `${CONFIG.ENDPOINTS.COMMENTS}/professor/${professorId}`);
    },

    updateComment(commentId, comment) {
        return apiRequest("PUT", `${CONFIG.ENDPOINTS.COMMENTS}/${commentId}`, comment);
    },

    deleteComment(commentId) {
        return apiRequest("DELETE", `${CONFIG.ENDPOINTS.COMMENTS}/${commentId}`);
    },
};
