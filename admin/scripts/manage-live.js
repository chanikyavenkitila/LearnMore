document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadLiveClasses();

    // Sidebar Toggle
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }

    // Form Handling
    const form = document.getElementById('addLiveClassForm');
    const cancelBtn = document.getElementById('cancelBtn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        saveLiveClass();
    });

    cancelBtn.addEventListener('click', resetForm);
});

function loadLiveClasses() {
    const listContainer = document.getElementById('liveClassesList');
    const classes = JSON.parse(localStorage.getItem('liveClasses') || '[]');

    listContainer.innerHTML = '';

    if (classes.length === 0) {
        listContainer.innerHTML = '<p class="text-secondary" style="grid-column: 1/-1; text-align: center;">No live classes scheduled.</p>';
        return;
    }

    classes.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card glass fade-in';
        card.style.padding = '1.5rem';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.gap = '0.5rem';

        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:start;">
                <h4 style="font-size: 1.1rem; font-weight: 600;">${item.title}</h4>
                <span style="font-size: 0.8rem; background: rgba(59,130,246,0.1); color: #3b82f6; padding: 2px 8px; border-radius: 4px;">
                    ${item.date}
                </span>
            </div>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
                <i class='bx bx-user' style="margin-right: 5px;"></i> ${item.instructor}
            </p>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">
                <i class='bx bx-time' style="margin-right: 5px;"></i> ${item.time}
            </p>
            <div style="margin-top: 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
                <a href="${item.meetingLink}" target="_blank" class="btn btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.25rem;">
                    <i class='bx bx-play-circle'></i> Start Class
                </a>
                <a href="https://excalidraw.com/" target="_blank"
                    class="btn btn-outline"
                    title="Open Drawing Board (Trainer Only)"
                    style="padding: 0.4rem 0.8rem; font-size: 0.8rem; text-decoration: none; display: inline-flex; align-items: center; gap: 0.25rem; border-color: #8b5cf6; color: #8b5cf6;">
                    <i class='bx bx-pencil'></i> Drawing Board
                </a>
                <button onclick="editClass(${index})" class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">
                    <i class='bx bx-edit'></i> Edit
                </button>
                <button onclick="deleteClass(${index})" class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; border-color: #ef4444; color: #ef4444;">
                    <i class='bx bx-trash'></i> Delete
                </button>
            </div>
        `;
        listContainer.appendChild(card);
    });
}

function saveLiveClass() {
    const title = document.getElementById('classTitle').value;
    const instructor = document.getElementById('instructorName').value;
    const date = document.getElementById('classDate').value;
    const time = document.getElementById('classTime').value;
    const meetingLink = document.getElementById('meetingLink').value;
    const recordingLink = document.getElementById('recordingLink').value;
    const editIndex = document.getElementById('editIndex').value;

    const newClass = { title, instructor, date, time, meetingLink, recordingLink };
    let classes = JSON.parse(localStorage.getItem('liveClasses') || '[]');

    if (editIndex !== '') {
        // Update existing
        classes[editIndex] = newClass;
        showToast('Class updated successfully!', 'success');
    } else {
        // Add new
        classes.push(newClass);
        showToast('Class scheduled successfully!', 'success');
    }

    localStorage.setItem('liveClasses', JSON.stringify(classes));
    resetForm();
    loadLiveClasses();
}

function editClass(index) {
    const classes = JSON.parse(localStorage.getItem('liveClasses') || '[]');
    const item = classes[index];

    document.getElementById('classTitle').value = item.title;
    document.getElementById('instructorName').value = item.instructor;
    document.getElementById('classDate').value = item.date;
    document.getElementById('classTime').value = item.time;
    document.getElementById('meetingLink').value = item.meetingLink;
    document.getElementById('recordingLink').value = item.recordingLink || '';

    document.getElementById('editIndex').value = index;
    document.getElementById('saveBtn').innerText = 'Update Class';
    document.getElementById('cancelBtn').style.display = 'inline-block';

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteClass(index) {
    if (confirm('Are you sure you want to delete this class?')) {
        let classes = JSON.parse(localStorage.getItem('liveClasses') || '[]');
        classes.splice(index, 1);
        localStorage.setItem('liveClasses', JSON.stringify(classes));
        showToast('Class deleted.', 'info');
        loadLiveClasses();
    }
}

function resetForm() {
    document.getElementById('addLiveClassForm').reset();
    document.getElementById('editIndex').value = '';
    document.getElementById('saveBtn').innerText = 'Schedule Class';
    document.getElementById('cancelBtn').style.display = 'none';
}
