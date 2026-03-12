document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadAdminProfile();
    initDoubts(); // Seed data if empty
    loadDoubts();

    // Sidebar
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }
});

let currentFilter = 'All';
let isReplyingIndex = -1;

function initDoubts() {
    const doubts = localStorage.getItem('doubts');
    if (!doubts) {
        const dummyData = [
            {
                studentName: 'Rahul Kumar',
                category: 'Full Stack',
                question: 'I am getting an error while connecting to MongoDB "Connection Refused". How to fix?',
                status: 'Pending',
                reply: ''
            },
            {
                studentName: 'Sneha Gupta',
                category: 'Java',
                question: 'Can you explain the difference between Interface and Abstract class with an example?',
                status: 'Resolved',
                reply: 'Abstract classes can have method implementations whereas interfaces cannot (in older Java versions).'
            },
            {
                studentName: 'Amit Sharma',
                category: 'DSA',
                question: 'What is the time complexity of QuickSort in the worst case?',
                status: 'Pending',
                reply: ''
            }
        ];
        localStorage.setItem('doubts', JSON.stringify(dummyData));
    }
}

function filterDoubts(status) {
    currentFilter = status;

    // Update button styles
    const buttons = {
        'All': document.getElementById('btnAll'),
        'Pending': document.getElementById('btnPending'),
        'Resolved': document.getElementById('btnResolved')
    };

    // Reset all to outline
    Object.values(buttons).forEach(btn => {
        if (btn) {
            btn.className = 'btn btn-outline';
        }
    });

    // Set active to primary
    if (buttons[status]) {
        buttons[status].className = 'btn btn-primary';
    }

    loadDoubts();
}

function loadDoubts() {
    const tableBody = document.getElementById('doubtsTableBody');
    const doubts = JSON.parse(localStorage.getItem('doubts') || '[]');

    tableBody.innerHTML = '';

    const filteredDoubts = doubts.filter(d => currentFilter === 'All' || d.status === currentFilter);

    if (filteredDoubts.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center; color: var(--text-secondary); padding: 2rem;">No doubts found for this filter.</td></tr>';
        return;
    }

    filteredDoubts.forEach((d) => {
        // Find original index to allow editing correct item in the main array
        // Note: This simple search assumes unique objects or questions. 
        // Better to use IDs, but index works for now if duplicates aren't exact.
        const originalIndex = doubts.findIndex(item => item.studentName === d.studentName && item.question === d.question);

        const row = document.createElement('tr');

        let statusBadge = '';
        if (d.status === 'Pending') statusBadge = '<span class="status-badge status-warning">Pending</span>';
        else statusBadge = '<span class="status-badge status-success">Resolved</span>';

        row.innerHTML = `
            <td>
                <div style="font-weight: 600;">${d.studentName || 'Student'}</div>
            </td>
            <td>${d.category || 'General'}</td>
            <td>
                <div title="${d.question}">${d.question}</div>
                ${d.reply ? `<div style="font-size: 0.85rem; color: var(--accent-primary); margin-top: 8px; padding-left: 10px; border-left: 2px solid var(--accent-primary);"><strong>Answer:</strong> ${d.reply}</div>` : ''}
            </td>
            <td>${statusBadge}</td>
            <td style="text-align: right;">
                ${d.status === 'Pending' ?
                `<button onclick="openReplyModal(${originalIndex})" class="btn btn-primary" style="padding: 0.25rem 0.75rem; font-size: 0.8rem;">Reply</button>` :
                `<button class="btn btn-outline" style="padding: 0.25rem 0.75rem; font-size: 0.8rem; opacity: 0.7;" disabled>Resolved</button>`
            }
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function openReplyModal(index) {
    const doubts = JSON.parse(localStorage.getItem('doubts') || '[]');
    const d = doubts[index];

    isReplyingIndex = index;
    document.getElementById('doubtQuestionPreview').innerText = d.question;
    document.getElementById('replyText').value = '';

    document.getElementById('replyModal').style.display = 'block';
}

function closeReplyModal() {
    document.getElementById('replyModal').style.display = 'none';
    isReplyingIndex = -1;
}

function submitReply() {
    const reply = document.getElementById('replyText').value;

    if (!reply.trim()) {
        showToast('Please enter a reply.', 'info');
        return;
    }

    let doubts = JSON.parse(localStorage.getItem('doubts') || '[]');
    if (isReplyingIndex > -1 && doubts[isReplyingIndex]) {
        doubts[isReplyingIndex].reply = reply;
        doubts[isReplyingIndex].status = 'Resolved'; // Update Status

        localStorage.setItem('doubts', JSON.stringify(doubts));
        showToast('Reply sent & marked as Resolved!', 'success');
        closeReplyModal();
        loadDoubts(); // Refresh list to show change
    }
}
