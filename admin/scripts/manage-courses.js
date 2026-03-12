document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadAdminProfile(); // Load profile info
    loadCourses();

    // Sidebar
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }

    // Form
    const form = document.getElementById('addCourseForm');
    const cancelBtn = document.getElementById('cancelBtn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        saveCourse();
    });

    cancelBtn.addEventListener('click', resetForm);
});

function loadCourses() {
    const list = document.getElementById('coursesList');
    const courses = JSON.parse(localStorage.getItem('courses') || '[]');

    list.innerHTML = '';

    if (courses.length === 0) {
        list.innerHTML = '<p class="text-secondary" style="grid-column: 1/-1; text-align: center;">No courses added yet.</p>';
        return;
    }

    courses.forEach((c, index) => {
        const card = document.createElement('div');
        card.className = 'card glass fade-in';
        card.style.padding = '0'; // No padding for image overflow
        card.style.overflow = 'hidden';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';

        // Placeholder image if none provided
        const bgImage = c.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=60';

        card.innerHTML = `
            <div style="height: 140px; background-image: url('${bgImage}'); background-size: cover; background-position: center;"></div>
            <div style="padding: 1.5rem; flex: 1; display: flex; flex-direction: column; gap: 0.5rem;">
                <h4 style="font-weight: 600; margin-bottom: 0.25rem;">${c.title}</h4>
                <div style="font-size: 0.85rem; color: var(--accent-primary); font-weight: 500;">${c.instructor}</div>
                <p style="color: var(--text-secondary); font-size: 0.9rem; flex: 1; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                    ${c.description}
                </p>
                <div style="margin-top: 0.5rem;">
                    <a href="${c.videoUrl}" target="_blank" class="btn btn-outline" style="font-size: 0.8rem; padding: 0.25rem 0.5rem;">
                        <i class='bx bx-play-circle'></i> View Playlist
                    </a>
                </div>
            </div>
            <div style="padding: 1rem 1.5rem; border-top: 1px solid var(--border-color); display: flex; justify-content: flex-end; gap: 0.5rem;">
                <button onclick="editCourse(${index})" class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">
                    Edit
                </button>
                <button onclick="deleteCourse(${index})" class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; color: #ef4444; border-color: #ef4444;">
                    Delete
                </button>
            </div>
        `;
        list.appendChild(card);
    });
}

function saveCourse() {
    const title = document.getElementById('courseTitle').value;
    const instructor = document.getElementById('instructorName').value;
    const description = document.getElementById('courseDescription').value;
    const thumbnail = document.getElementById('thumbnailUrl').value;
    const videoUrl = document.getElementById('videoUrl').value;
    const editIndex = document.getElementById('editIndex').value;

    const newCourse = { title, instructor, description, thumbnail, videoUrl };
    let courses = JSON.parse(localStorage.getItem('courses') || '[]');

    if (editIndex !== '') {
        courses[editIndex] = newCourse;
        showToast('Course updated successfully!', 'success');
    } else {
        courses.push(newCourse);
        showToast('Course added successfully!', 'success');
    }

    localStorage.setItem('courses', JSON.stringify(courses));
    resetForm();
    loadCourses();
}

function editCourse(index) {
    const courses = JSON.parse(localStorage.getItem('courses') || '[]');
    const c = courses[index];

    document.getElementById('courseTitle').value = c.title;
    document.getElementById('instructorName').value = c.instructor;
    document.getElementById('courseDescription').value = c.description;
    document.getElementById('thumbnailUrl').value = c.thumbnail || '';
    document.getElementById('videoUrl').value = c.videoUrl;

    document.getElementById('editIndex').value = index;
    document.getElementById('saveBtn').innerText = 'Update Course';
    document.getElementById('cancelBtn').style.display = 'inline-block';

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteCourse(index) {
    if (confirm('Delete this course?')) {
        let courses = JSON.parse(localStorage.getItem('courses') || '[]');
        courses.splice(index, 1);
        localStorage.setItem('courses', JSON.stringify(courses));
        showToast('Course deleted.', 'info');
        loadCourses();
    }
}

function resetForm() {
    document.getElementById('addCourseForm').reset();
    document.getElementById('editIndex').value = '';
    document.getElementById('saveBtn').innerText = 'Save Course';
    document.getElementById('cancelBtn').style.display = 'none';
}
