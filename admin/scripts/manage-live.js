document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadAdminProfile();
    loadLiveClasses();

    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }

    const form = document.getElementById('addLiveClassForm');
    const cancelBtn = document.getElementById('cancelBtn');
    form.addEventListener('submit', (e) => { e.preventDefault(); saveLiveClass(); });
    cancelBtn.addEventListener('click', resetForm);
});

async function loadLiveClasses() {
    const listContainer = document.getElementById('liveClassesList');
    listContainer.innerHTML = '<p style="text-align:center;color:var(--text-secondary)">Loading...</p>';
    try {
        const classes = await apiFetch('GET', '/liveclasses');
        listContainer.innerHTML = '';
        if (!classes || classes.length === 0) {
            listContainer.innerHTML = '<p class="text-secondary" style="grid-column:1/-1;text-align:center">No live classes scheduled.</p>';
            return;
        }
        classes.forEach(item => {
            const courseName = item.course ? item.course.title : 'General Class';
            const roomName = 'LearnMore-' + courseName.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9\-]/g, '');
            const card = document.createElement('div');
            card.className = 'card glass fade-in';
            card.style.cssText = 'padding:1.5rem;display:flex;flex-direction:column;gap:0.5rem;';
            card.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:start;">
                    <h4 style="font-size:1.1rem;font-weight:600;">${courseName}</h4>
                    <span style="font-size:0.8rem;background:rgba(59,130,246,0.1);color:#3b82f6;padding:2px 8px;border-radius:4px;">${item.classDate || ''}</span>
                </div>
                <p style="color:var(--text-secondary);font-size:0.9rem;"><i class='bx bx-time' style="margin-right:5px;"></i>${item.classTime || ''}</p>
                ${item.meetingLink ? `<p style="font-size:0.8rem;color:var(--text-secondary);word-break:break-all;">🔗 ${item.meetingLink}</p>` : ''}
                <div style="margin-top:1rem;display:flex;gap:0.5rem;flex-wrap:wrap;">
                    <button onclick="startClass('${roomName}', '${courseName.replace(/'/g,"\\'")}', '${item.meetingLink || ''}')"
                        class="btn btn-primary" style="padding:0.4rem 0.8rem;font-size:0.8rem;">
                        🔴 Start Class
                    </button>
                    <button onclick="openBoard('${roomName}')"
                        class="btn btn-outline" style="padding:0.4rem 0.8rem;font-size:0.8rem;border-color:#8b5cf6;color:#8b5cf6;">
                        ✏️ Drawing Board
                    </button>
                    <button onclick="deleteClass(${item.id})" class="btn btn-outline"
                        style="padding:0.4rem 0.8rem;font-size:0.8rem;border-color:#ef4444;color:#ef4444;">
                        🗑 Delete
                    </button>
                </div>
            `;
            listContainer.appendChild(card);
        });
    } catch(err) {
        listContainer.innerHTML = '<p style="text-align:center;color:#ef4444">Failed to load classes. Is the backend running?</p>';
    }
}

async function saveLiveClass() {
    const liveClass = {
        classDate: document.getElementById('classDate').value,
        classTime: document.getElementById('classTime').value,
        meetingLink: document.getElementById('meetingLink').value,
        recordingLink: document.getElementById('recordingLink') ? document.getElementById('recordingLink').value : ''
    };
    try {
        await apiFetch('POST', '/liveclasses', liveClass);
        showToast('Class scheduled in database!', 'success');
        resetForm();
        loadLiveClasses();
    } catch(err) {
        showToast('Failed to schedule class: ' + err.message, 'error');
    }
}

async function deleteClass(id) {
    if (confirm('Delete this live class from the database?')) {
        try {
            await apiFetch('DELETE', `/liveclasses/${id}`);
            showToast('Class deleted.', 'info');
            loadLiveClasses();
        } catch(err) {
            showToast('Delete failed: ' + err.message, 'error');
        }
    }
}

function resetForm() {
    document.getElementById('addLiveClassForm').reset();
    document.getElementById('saveBtn').innerText = 'Schedule Class';
    document.getElementById('cancelBtn').style.display = 'none';
}

// Navigate trainer to the live classroom
function startClass(roomName, title, meetingLink) {
    // If admin set a custom meeting link (Zoom/Teams/Meet), open it
    if (meetingLink && !meetingLink.includes('LearnMore')) {
        if (confirm(`Open external meeting link?\n${meetingLink}\n\nClick "Cancel" to use built-in classroom instead.`)) {
            window.open(meetingLink, '_blank');
            return;
        }
    }
    // Navigate to built-in live classroom
    const url = `../user/live-classroom.html?room=${encodeURIComponent(roomName)}&title=${encodeURIComponent(title)}&role=trainer`;
    window.location.href = url;
}

// Open drawing board directly (without launching classroom)
function openBoard(roomName) {
    window.open('https://excalidraw.com/', '_blank');
}
