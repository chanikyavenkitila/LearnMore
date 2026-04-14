document.addEventListener('DOMContentLoaded', () => {
    checkAuth();

    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && sidebar &&
            !sidebar.contains(e.target) && toggleBtn && !toggleBtn.contains(e.target) &&
            sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        }
    });

    loadStats();
    initCharts();
});

// ── Helper ──────────────────────────────────────────────────────────────────
async function apiGet(endpoint) {
    try {
        const res = await fetch(`http://localhost:8082/api${endpoint}`);
        if (!res.ok) return null;
        return await res.json();
    } catch { return null; }
}

function setStatCard(id, value, suffix = '') {
    const el = document.getElementById(id);
    if (el) el.innerText = (value !== null && value !== undefined) ? `${value}${suffix}` : '—';
}

// ── Dynamic Stats ────────────────────────────────────────────────────────────
async function loadStats() {
    // Run all in parallel
    const [users, courses, liveClasses, doubtCounts, placements, quizQuestions] = await Promise.all([
        apiGet('/users'),
        apiGet('/courses'),
        apiGet('/liveclasses'),
        apiGet('/doubts/count'),
        apiGet('/placements'),
        apiGet('/quiz/questions')
    ]);

    const studentCount = users ? users.filter(u => u.role === 'STUDENT').length : 0;
    setStatCard('totalStudents', studentCount);
    setStatCard('totalCourses', courses ? courses.length : 0);
    setStatCard('totalLive', liveClasses ? liveClasses.length : 0);
    const pending = doubtCounts ? doubtCounts.pending : 0;
    setStatCard('pendingDoubts', pending);

    // Additional stat cards (if exist)
    setStatCard('totalPlacements', placements ? placements.length : 0);
    setStatCard('totalQuizQ', quizQuestions ? quizQuestions.length : 0);

    // Update chart with real data if possible
    updateActivityChart(courses, quizQuestions, liveClasses, doubtCounts);
}

let activityChartInstance = null;

function updateActivityChart(courses, quiz, live, doubtCounts) {
    if (!activityChartInstance) return;
    const c = courses ? courses.length : 0;
    const q = quiz ? quiz.length : 0;
    const l = live ? live.length : 0;
    const d = doubtCounts ? Number(doubtCounts.total) : 0;
    activityChartInstance.data.datasets[0].data = [q, c, l, d];
    activityChartInstance.update();
}

// ── Charts ────────────────────────────────────────────────────────────────────
function initCharts() {
    const ctxGrowth  = document.getElementById('growthChart')?.getContext('2d');
    const ctxActivity = document.getElementById('activityChart')?.getContext('2d');

    Chart.defaults.color = '#94a3b8';
    Chart.defaults.borderColor = 'rgba(148, 163, 184, 0.1)';

    if (ctxGrowth) {
        new Chart(ctxGrowth, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Student Registrations',
                    data: [5, 12, 18, 27, 38, 52],   // placeholder until real analytics added
                    backgroundColor: 'rgba(99, 102, 241, 0.2)',
                    borderColor: '#6366f1',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#6366f1'
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } }
            }
        });
    }

    if (ctxActivity) {
        activityChartInstance = new Chart(ctxActivity, {
            type: 'doughnut',
            data: {
                labels: ['Quiz Questions', 'Courses', 'Live Classes', 'Doubts'],
                datasets: [{
                    data: [0, 0, 0, 0],  // populated by updateActivityChart()
                    backgroundColor: ['#6366f1', '#3b82f6', '#22c55e', '#f59e0b'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { usePointStyle: true, padding: 20 }
                    }
                }
            }
        });
    }
}
