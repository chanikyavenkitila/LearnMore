document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadAdminProfile();
    loadProblems();

    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }

    const form = document.getElementById('addPracticeForm');
    const cancelBtn = document.getElementById('cancelBtn');
    form.addEventListener('submit', (e) => { e.preventDefault(); saveProblem(); });
    cancelBtn.addEventListener('click', resetForm);
});

async function loadProblems() {
    const list = document.getElementById('practiceList');
    list.innerHTML = '<p style="text-align:center;color:var(--text-secondary)">Loading...</p>';
    try {
        const problems = await apiFetch('GET', '/practice');
        list.innerHTML = '';
        if (!problems || problems.length === 0) {
            list.innerHTML = '<p class="text-secondary" style="grid-column:1/-1;text-align:center">No practice problems added.</p>';
            return;
        }
        problems.forEach(p => {
            let badgeColor = '#22c55e';
            let badgeBg = 'rgba(34,197,94,0.1)';
            if (p.difficulty === 'Medium') { badgeColor = '#f59e0b'; badgeBg = 'rgba(245,158,11,0.1)'; }
            if (p.difficulty === 'Hard') { badgeColor = '#ef4444'; badgeBg = 'rgba(239,68,68,0.1)'; }

            const card = document.createElement('div');
            card.className = 'card glass fade-in';
            card.style.cssText = 'padding:1.5rem;display:flex;flex-direction:column;gap:1rem;';
            card.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                    <h4 style="font-weight:600;">${p.title}</h4>
                    <span class="status-badge" style="background:${badgeBg};color:${badgeColor};">${p.difficulty || 'Easy'}</span>
                </div>
                <p style="color:var(--text-secondary);font-size:0.9rem;flex:1;">${(p.description || '').substring(0, 100)}...</p>
                <div style="border-top:1px solid var(--border-color);padding-top:1rem;display:flex;gap:0.5rem;justify-content:flex-end;">
                    <button onclick="deleteProblem(${p.id})" class="btn btn-outline" style="padding:0.4rem 0.8rem;font-size:0.8rem;color:#ef4444;border-color:#ef4444;">Delete</button>
                </div>
            `;
            list.appendChild(card);
        });
    } catch(err) {
        list.innerHTML = '<p style="text-align:center;color:#ef4444">Failed to load problems. Is the backend running?</p>';
    }
}

async function saveProblem() {
    const problem = {
        title: document.getElementById('pTitle').value,
        difficulty: document.getElementById('pDifficulty').value,
        description: document.getElementById('pDescription').value,
        sampleInput: document.getElementById('pInput') ? document.getElementById('pInput').value : '',
        sampleOutput: document.getElementById('pOutput') ? document.getElementById('pOutput').value : ''
    };
    try {
        await apiFetch('POST', '/practice', problem);
        showToast('Problem saved to database!', 'success');
        resetForm();
        loadProblems();
    } catch(err) {
        showToast('Failed to save problem: ' + err.message, 'error');
    }
}

async function deleteProblem(id) {
    if (confirm('Delete this problem from the database?')) {
        try {
            await apiFetch('DELETE', `/practice/${id}`);
            showToast('Problem deleted.', 'info');
            loadProblems();
        } catch(err) {
            showToast('Delete failed: ' + err.message, 'error');
        }
    }
}

function resetForm() {
    document.getElementById('addPracticeForm').reset();
    document.getElementById('saveBtn').innerText = 'Save Problem';
    document.getElementById('cancelBtn').style.display = 'none';
}
