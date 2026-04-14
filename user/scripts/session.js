// =============================================
// SESSION.JS — User-Specific Data Management
// Every user page loads this to know who is
// logged in and fetch only their data.
// =============================================

window.API_BASE = 'http://localhost:8082/api';

// Get the currently logged-in user from localStorage
window.getCurrentUser = function() {
    const user = localStorage.getItem('currentUser');
    if (!user) {
        // Not logged in — redirect to login page
        window.location.href = 'index.html';
        return null;
    }
    return JSON.parse(user);
};

// Fetch user profile from backend by their ID
window.loadUserProfile = async function() {
    const user = getCurrentUser();
    if (!user) return null;
    try {
        const res = await fetch(`${API_BASE}/users/${user.id}`);
        if (!res.ok) throw new Error('Failed');
        return await res.json();
    } catch(e) {
        console.error('Failed to load user profile:', e);
        return null;
    }
};

// Update user profile via backend API
window.updateUserProfile = async function(profileData) {
    const user = getCurrentUser();
    if (!user) return false;
    try {
        const res = await fetch(`${API_BASE}/users/${user.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(profileData)
        });
        
        if (res.ok) {
            // Also update the local currentUser name if it changed
            if (profileData.name) {
                user.name = profileData.name;
                localStorage.setItem('currentUser', JSON.stringify(user));
                localStorage.setItem('userName', user.name);
            }
            return true;
        }
        return false;
    } catch(e) {
        console.error('Failed to update user profile:', e);
        return false;
    }
};

// Fetch courses enrolled by this user
window.loadUserEnrollments = async function() {
    const user = getCurrentUser();
    if (!user) return [];
    try {
        const res = await fetch(`${API_BASE}/users/${user.id}/enrollments`);
        if (!res.ok) throw new Error('Failed');
        return await res.json();
    } catch(e) {
        console.error('Failed to load enrollments:', e);
        return [];
    }
};

// Fetch doubts submitted by this user
window.loadUserDoubts = async function() {
    const user = getCurrentUser();
    if (!user) return [];
    try {
        const res = await fetch(`${API_BASE}/users/${user.id}/doubts`);
        if (!res.ok) throw new Error('Failed');
        return await res.json();
    } catch(e) {
        console.error('Failed to load doubts:', e);
        return [];
    }
};

// Submit a doubt for this user
window.submitDoubt = async function(questionText) {
    const user = getCurrentUser();
    if (!user) return;
    const res = await fetch(`${API_BASE}/users/${user.id}/doubts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: questionText })
    });
    return res.ok;
};

// Enroll this user into a course
window.enrollInCourse = async function(courseId) {
    const user = getCurrentUser();
    if (!user) return;
    const res = await fetch(`${API_BASE}/users/${user.id}/enrollments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId })
    });
    return res.ok;
};

// Display the logged-in user's name in the UI header
window.displayUserName = function() {
    const user = getCurrentUser();
    if (!user) return;
    const nameEls = document.querySelectorAll('.user-name, .username-display, #userName');
    nameEls.forEach(el => el.textContent = user.name);
};

// Logout
window.logoutUser = function() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
};

// Auto-display username on every page load
document.addEventListener('DOMContentLoaded', displayUserName);
