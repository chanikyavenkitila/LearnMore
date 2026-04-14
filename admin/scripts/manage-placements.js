document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadAdminProfile();
    loadPlacements();

    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }

    const form = document.getElementById('addPlacementForm');
    const cancelBtn = document.getElementById('cancelBtn');
    form.addEventListener('submit', (e) => { e.preventDefault(); savePlacement(); });
    cancelBtn.addEventListener('click', resetForm);
});

async function loadPlacements() {
    const list = document.getElementById('placementsList');
    list.innerHTML = '<p style="text-align:center;color:var(--text-secondary)">Loading...</p>';
    try {
        const placements = await apiFetch('GET', '/placements');
        list.innerHTML = '';
        if (!placements || placements.length === 0) {
            list.innerHTML = '<p class="text-secondary" style="grid-column:1/-1;text-align:center">No placements added yet.</p>';
            return;
        }
        placements.forEach(p => {
            const companyName = p.company ? p.company.name : 'N/A';
            const card = document.createElement('div');
            card.className = 'card glass fade-in';
            card.style.cssText = 'padding:1.5rem;display:flex;align-items:center;gap:1rem;';
            card.innerHTML = `
                <div style="flex:1;">
                    <h4 style="font-weight:600;">${companyName}</h4>
                    <div style="font-size:0.9rem;color:var(--text-secondary);">${p.jobRole || 'Role N/A'}</div>
                    <div style="display:flex;align-items:center;gap:0.5rem;margin-top:0.25rem;">
                        <span style="font-size:0.8rem;padding:2px 6px;background:rgba(34,197,94,0.1);color:#22c55e;border-radius:4px;">${p.packageDetails || 'N/A'}</span>
                        <span style="font-size:0.8rem;color:var(--text-secondary);">📍 ${p.location || ''}</span>
                    </div>
                </div>
                <button onclick="deletePlacement(${p.id})" class="btn btn-outline" style="padding:0.25rem;width:32px;height:32px;display:flex;align-items:center;justify-content:center;color:#ef4444;border-color:#ef4444;">
                    <i class='bx bx-trash'></i>
                </button>
            `;
            list.appendChild(card);
        });
    } catch(err) {
        list.innerHTML = '<p style="text-align:center;color:#ef4444">Failed to load placements. Is the backend running?</p>';
    }
}

async function savePlacement() {
    const placement = {
        jobRole: document.getElementById('jobRole').value,
        packageDetails: document.getElementById('package') ? document.getElementById('package').value : '',
        location: document.getElementById('location') ? document.getElementById('location').value : '',
        requirement: document.getElementById('requirement') ? document.getElementById('requirement').value : ''
    };
    try {
        await apiFetch('POST', '/placements', placement);
        showToast('Placement saved to database!', 'success');
        resetForm();
        loadPlacements();
    } catch(err) {
        showToast('Failed to save placement: ' + err.message, 'error');
    }
}

async function deletePlacement(id) {
    if (confirm('Delete this placement from the database?')) {
        try {
            await apiFetch('DELETE', `/placements/${id}`);
            showToast('Deleted successfully.', 'info');
            loadPlacements();
        } catch(err) {
            showToast('Delete failed: ' + err.message, 'error');
        }
    }
}

function resetForm() {
    document.getElementById('addPlacementForm').reset();
    document.getElementById('saveBtn').innerText = 'Save Story';
    document.getElementById('cancelBtn').style.display = 'none';
}
