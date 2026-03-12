document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    checkAuth();

    // Sidebar Toggle Logic
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target) && sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        }
    });

    // Load Statistics
    loadStats();

    // Initialize Charts
    initCharts();
});

function loadStats() {
    // 1. Total Students
    // Try to get from 'users' key (if it exists from user app), otherwise default to 0 or a demo number
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    // If no users found in localstorage, we show 0 to be accurate, or a placeholder if requested. 
    // Given the user wants "functionality", showing 0 is better than a hardcoded static number if the system is empty.
    const totalStudents = users.length > 0 ? users.length : 0;
    document.getElementById('totalStudents').innerText = totalStudents;

    // 2. Total Courses
    const courses = JSON.parse(localStorage.getItem('courses') || '[]');
    document.getElementById('totalCourses').innerText = courses.length;

    // 3. Live Classes
    const liveClasses = JSON.parse(localStorage.getItem('liveClasses') || '[]');
    document.getElementById('totalLive').innerText = liveClasses.length;

    // 4. Pending Doubts
    const doubts = JSON.parse(localStorage.getItem('doubts') || '[]');
    const pendingDoubts = doubts.filter(d => d.status === 'Pending').length;
    document.getElementById('pendingDoubts').innerText = pendingDoubts;
}

function initCharts() {
    const ctxGrowth = document.getElementById('growthChart').getContext('2d');
    const ctxActivity = document.getElementById('activityChart').getContext('2d');

    // Chart.js global config for dark mode/theme
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.borderColor = 'rgba(148, 163, 184, 0.1)';

    new Chart(ctxGrowth, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'New Students',
                data: [65, 78, 90, 115, 145, 180],
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                borderColor: '#3b82f6',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    new Chart(ctxActivity, {
        type: 'doughnut',
        data: {
            labels: ['Quiz', 'Practice', 'Classes', 'Doubts'],
            datasets: [{
                data: [35, 25, 25, 15],
                backgroundColor: [
                    '#3b82f6', // blue
                    '#8b5cf6', // purple
                    '#22c55e', // green
                    '#f59e0b'  // yellow
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                }
            }
        }
    });
}
