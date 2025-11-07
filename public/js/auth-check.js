// Check if user is authenticated
function isAuthenticated() {
    return localStorage.getItem('token') !== null;
}

// Redirect to login if not authenticated
if (!isAuthenticated()) {
    window.location.href = '/login.html';
}