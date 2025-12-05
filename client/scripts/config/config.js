// /client/scripts/config/config.js

// Global configuration file for the client application.
// Contains API endpoints, base URL, timeout values,
// and small helpers used across the entire project.

export const CONFIG = {
    // Base URL of the backend API
    API_BASE_URL: "http://localhost:3000/api",

    // Centralized list of API endpoints
    ENDPOINTS: {
        // Authentication
        AUTH: "/auth/login",

        // User management
        USERS: "/users",
        USERS_STUDENTS: "/users/students",

        // Comments management
        COMMENTS: "/comments",
    },

    // Default request timeout (in milliseconds)
    REQUEST_TIMEOUT: 8000,
};

// Helper function to construct full API request URLs
export function apiUrl(path) {
    return `${CONFIG.API_BASE_URL}${path}`;
}
