document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadAdminProfile();
    loadPlacements();

    // Sidebar
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }

    // Form
    const form = document.getElementById('addPlacementForm');
    const cancelBtn = document.getElementById('cancelBtn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        savePlacement();
    });

    cancelBtn.addEventListener('click', resetForm);
});

function loadPlacements() {
    const list = document.getElementById('placementsList');
    const placements = JSON.parse(localStorage.getItem('placements') || '[]');

    list.innerHTML = '';

    if (placements.length === 0) {
        list.innerHTML = '<p class="text-secondary" style="grid-column: 1/-1; text-align: center;">No placement stories added yet.</p>';
        return;
    }

    placements.forEach((p, index) => {
        const card = document.createElement('div');
        card.className = 'card glass fade-in';
        card.style.padding = '1.5rem';
        card.style.display = 'flex';
        card.style.alignItems = 'center';
        card.style.gap = '1rem';

        // Avatars
        const studentImg = p.studentPhoto || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(p.name);

        card.innerHTML = `
            <img src="${studentImg}" alt="${p.name}" style="width: 60px; height: 60px; border-radius: 50%; object-fit: cover; border: 2px solid var(--accent-primary);">
            
            <div style="flex: 1;">
                <h4 style="font-weight: 600;">${p.name}</h4>
                <div style="font-size: 0.9rem; color: var(--text-secondary);">${p.role || 'Software Engineer'}</div>
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.25rem;">
                   <span style="font-weight: bold; color: var(--accent-secondary);">${p.company}</span>
                   <span style="font-size: 0.8rem; padding: 2px 6px; background: rgba(34,197,94,0.1); color: #22c55e; border-radius: 4px;">${p.package}</span>
                </div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                <button onclick="editPlacement(${index})" class="btn btn-outline" style="padding: 0.25rem; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center;">
                    <i class='bx bx-edit'></i>
                </button>
                <button onclick="deletePlacement(${index})" class="btn btn-outline" style="padding: 0.25rem; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; color: #ef4444; border-color: #ef4444;">
                    <i class='bx bx-trash'></i>
                </button>
            </div>
        `;
        list.appendChild(card);
    });
}

function savePlacement() {
    const name = document.getElementById('studentName').value;
    const company = document.getElementById('companyName').value;
    const package = document.getElementById('package').value;
    const role = document.getElementById('jobRole').value;
    const studentPhoto = document.getElementById('studentPhoto').value;
    const companyLogo = document.getElementById('companyLogo').value;

    // New Fields
    const location = document.getElementById('location').value;
    const batch = document.getElementById('batch').value;
    const gender = document.getElementById('gender').value;
    const qualification = document.getElementById('qualification').value;
    const bond = document.getElementById('bond').value;
    const requirement = document.getElementById('requirement').value;

    const editIndex = document.getElementById('editIndex').value;

    const newPlacement = {
        name, company, package, role, studentPhoto, companyLogo,
        location, batch, gender, qualification, bond, requirement
    };

    let placements = JSON.parse(localStorage.getItem('placements') || '[]');

    if (editIndex !== '') {
        placements[editIndex] = newPlacement;
        showToast('Placement story updated!', 'success');
    } else {
        placements.push(newPlacement);
        showToast('Placement story added!', 'success');
    }

    localStorage.setItem('placements', JSON.stringify(placements));
    resetForm();
    loadPlacements();
}

function editPlacement(index) {
    const placements = JSON.parse(localStorage.getItem('placements') || '[]');
    const p = placements[index];

    document.getElementById('studentName').value = p.name;
    document.getElementById('companyName').value = p.company;
    document.getElementById('package').value = p.package;
    document.getElementById('jobRole').value = p.role || '';
    document.getElementById('studentPhoto').value = p.studentPhoto || '';
    document.getElementById('companyLogo').value = p.companyLogo || '';

    // New Fields
    document.getElementById('location').value = p.location || '';
    document.getElementById('batch').value = p.batch || '';
    document.getElementById('gender').value = p.gender || 'Male';
    document.getElementById('qualification').value = p.qualification || '';
    document.getElementById('bond').value = p.bond || '';
    document.getElementById('requirement').value = p.requirement || '';

    document.getElementById('editIndex').value = index;
    document.getElementById('saveBtn').innerText = 'Update Story';
    document.getElementById('cancelBtn').style.display = 'inline-block';

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deletePlacement(index) {
    if (confirm('Delete this success story?')) {
        let placements = JSON.parse(localStorage.getItem('placements') || '[]');
        placements.splice(index, 1);
        localStorage.setItem('placements', JSON.stringify(placements));
        showToast('Deleted successfully.', 'info');
        loadPlacements();
    }
}

function resetForm() {
    document.getElementById('addPlacementForm').reset();
    document.getElementById('editIndex').value = '';
    document.getElementById('saveBtn').innerText = 'Save Story';
    document.getElementById('cancelBtn').style.display = 'none';
}
