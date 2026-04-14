document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadAdminProfile();
    loadDoubts();

    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }
});

let currentFilter = 'All';
let replyingDoubtId = -1;

function filterDoubts(status) {
    currentFilter = status;
    ['All', 'Pending', 'Resolved'].forEach(s => {
        const btn = document.getElementById('btn' + s);
        if (btn) btn.className = s === status ? 'btn btn-primary' : 'btn btn-outline';
    });
    loadDoubts();
}

async function loadDoubts() {
    const tableBody = document.getElementById('doubtsTableBody');
    tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-secondary);padding:2rem;">Loading...</td></tr>';
    try {
        const doubts = await apiFetch('GET', '/doubts');
        tableBody.innerHTML = '';
        const filtered = doubts.filter(d => currentFilter === 'All' || d.status === currentFilter);
        if (!filtered || filtered.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-secondary);padding:2rem;">No doubts found.</td></tr>';
            return;
        }
        filtered.forEach(d => {
            const row = document.createElement('tr');
            const statusBadge = d.status === 'Pending'
                ? '<span class="status-badge status-warning">⏳ Pending</span>'
                : '<span class="status-badge status-success">✅ Resolved</span>';

            // Use studentName/studentEmail (new fields), fallback to user object
            const studentName = d.studentName || (d.user ? d.user.name : 'Student');
            const studentEmail = d.studentEmail || (d.user ? d.user.email : '—');

            row.innerHTML = `
                <td>
                    <div style="font-weight:600;">${studentName}</div>
                    <div style="font-size:0.78rem; color:var(--text-secondary);">${studentEmail}</div>
                </td>
                <td>${d.course ? d.course.title : 'General'}</td>
                <td>
                    <div>${d.question}</div>
                    ${d.reply ? `<div style="margin-top:0.4rem; font-size:0.82rem; color:#6366f1; border-left:2px solid #6366f1; padding-left:0.5rem;">Reply: ${d.reply}</div>` : ''}
                </td>
                <td>${statusBadge}</td>
                <td style="text-align:right;">
                    ${d.status === 'Pending'
                        ? `<button onclick="openReplyModal(${d.id}, '${d.question.replace(/'/g, "\\'")}')" class="btn btn-primary" style="padding:0.25rem 0.75rem;font-size:0.8rem;">Reply</button>`
                        : `<button class="btn btn-outline" style="padding:0.25rem 0.75rem;font-size:0.8rem;opacity:0.6;" disabled>Resolved</button>`
                    }
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch(err) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#ef4444;padding:2rem;">Failed to load doubts. Is the backend running?</td></tr>';
    }
}

function openReplyModal(doubtId, question) {
    replyingDoubtId = doubtId;
    document.getElementById('doubtQuestionPreview').innerText = question;
    document.getElementById('replyText').value = '';
    document.getElementById('replyModal').style.display = 'block';
}

function closeReplyModal() {
    document.getElementById('replyModal').style.display = 'none';
    replyingDoubtId = -1;
}

async function submitReply() {
    const reply = document.getElementById('replyText').value;
    if (!reply.trim()) { showToast('Please enter a reply.', 'info'); return; }
    try {
        await apiFetch('POST', `/doubts/${replyingDoubtId}/reply`, { reply });
        showToast('Reply sent & marked as Resolved!', 'success');
        closeReplyModal();
        loadDoubts();
    } catch(err) {
        showToast('Failed to submit reply: ' + err.message, 'error');
    }
}
