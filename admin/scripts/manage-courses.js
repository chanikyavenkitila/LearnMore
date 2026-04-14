document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadAdminProfile();
    loadCourses();

    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }

    const form = document.getElementById('addCourseForm');
    const cancelBtn = document.getElementById('cancelBtn');
    form.addEventListener('submit', (e) => { e.preventDefault(); saveCourse(); });
    cancelBtn.addEventListener('click', resetForm);
});

async function loadCourses() {
    const list = document.getElementById('coursesList');
    list.innerHTML = '<p style="text-align:center;color:var(--text-secondary)">Loading...</p>';
    try {
        const courses = await apiFetch('GET', '/courses');
        list.innerHTML = '';
        if (!courses || courses.length === 0) {
            list.innerHTML = '<p class="text-secondary" style="grid-column:1/-1;text-align:center">No courses added yet.</p>';
            return;
        }
        courses.forEach(c => {
            const bgImage = c.thumbnailUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=60';
            const card = document.createElement('div');
            card.className = 'card glass fade-in';
            card.style.cssText = 'padding:0;overflow:hidden;display:flex;flex-direction:column;';
            card.innerHTML = `
                <div style="height:140px;background-image:url('${bgImage}');background-size:cover;background-position:center;"></div>
                <div style="padding:1.5rem;flex:1;display:flex;flex-direction:column;gap:0.5rem;">
                    <h4 style="font-weight:600;">${c.title}</h4>
                    <div style="font-size:0.85rem;color:var(--accent-primary);font-weight:500;">${c.instructor ? c.instructor.name : 'N/A'}</div>
                    <p style="color:var(--text-secondary);font-size:0.9rem;flex:1;">${(c.description || '').substring(0, 120)}...</p>
                    ${c.videoUrl ? `<a href="${c.videoUrl}" target="_blank" class="btn btn-outline" style="font-size:0.8rem;padding:0.25rem 0.5rem;">▶ View Playlist</a>` : ''}
                </div>
                <div style="padding:1rem 1.5rem;border-top:1px solid var(--border-color);display:flex;justify-content:flex-end;gap:0.5rem;">
                    <button onclick="deleteCourse(${c.id})" class="btn btn-outline" style="padding:0.4rem 0.8rem;font-size:0.8rem;color:#ef4444;border-color:#ef4444;">Delete</button>
                </div>
            `;
            list.appendChild(card);
        });
    } catch(err) {
        list.innerHTML = '<p style="text-align:center;color:#ef4444">Failed to load courses. Is the backend running on port 8082?</p>';
    }
}

async function saveCourse() {
    const course = {
        title: document.getElementById('courseTitle').value,
        description: document.getElementById('courseDescription').value,
        thumbnailUrl: document.getElementById('thumbnailUrl').value,
        videoUrl: document.getElementById('videoUrl').value
    };
    try {
        await apiFetch('POST', '/courses', course);
        showToast('Course saved to database!', 'success');
        resetForm();
        loadCourses();
    } catch(err) {
        showToast('Failed to save course: ' + err.message, 'error');
    }
}

async function deleteCourse(id) {
    if (confirm('Delete this course from the database?')) {
        try {
            await apiFetch('DELETE', `/courses/${id}`);
            showToast('Course deleted.', 'info');
            loadCourses();
        } catch(err) {
            showToast('Delete failed: ' + err.message, 'error');
        }
    }
}

function resetForm() {
    document.getElementById('addCourseForm').reset();
    document.getElementById('saveBtn').innerText = 'Save Course';
    document.getElementById('cancelBtn').style.display = 'none';
}
