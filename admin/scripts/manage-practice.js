document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadProblems();

    // Sidebar
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }

    // Form
    const form = document.getElementById('addPracticeForm');
    const cancelBtn = document.getElementById('cancelBtn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        saveProblem();
    });

    cancelBtn.addEventListener('click', resetForm);
});

function loadProblems() {
    const list = document.getElementById('practiceList');
    const problems = JSON.parse(localStorage.getItem('practiceQuestions') || '[]');

    list.innerHTML = '';

    if (problems.length === 0) {
        list.innerHTML = '<p class="text-secondary" style="grid-column: 1/-1; text-align: center;">No practice problems added.</p>';
        return;
    }

    problems.forEach((p, index) => {
        const card = document.createElement('div');
        card.className = 'card glass fade-in';
        card.style.padding = '1.5rem';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.gap = '1rem';

        let badgeColor = 'green';
        if (p.difficulty === 'Medium') badgeColor = 'orange';
        if (p.difficulty === 'Hard') badgeColor = 'red';

        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <h4 style="font-weight: 600;">${p.title}</h4>
                <span class="status-badge" style="background: ${badgeColor === 'green' ? 'rgba(34,197,94,0.1)' : badgeColor === 'orange' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)'}; color: ${badgeColor === 'green' ? '#22c55e' : badgeColor === 'orange' ? '#f59e0b' : '#ef4444'};">
                    ${p.difficulty}
                </span>
            </div>
            <p style="color: var(--text-secondary); font-size: 0.9rem; flex: 1;">
                ${p.description.substring(0, 100)}...
            </p>
            <div style="border-top: 1px solid var(--border-color); padding-top: 1rem; display: flex; gap: 0.5rem; justify-content: flex-end;">
                <button onclick="editProblem(${index})" class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">
                    Edit
                </button>
                <button onclick="deleteProblem(${index})" class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; color: #ef4444; border-color: #ef4444;">
                    Delete
                </button>
            </div>
        `;
        list.appendChild(card);
    });
}

function saveProblem() {
    const title = document.getElementById('pTitle').value;
    const difficulty = document.getElementById('pDifficulty').value;
    const language = document.getElementById('pLanguage').value; // New Field
    const description = document.getElementById('pDescription').value;
    const input = document.getElementById('pInput').value;
    const output = document.getElementById('pOutput').value;
    const explanation = document.getElementById('pExplanation').value;
    const editIndex = document.getElementById('editIndex').value;

    const newProblem = { title, difficulty, language, description, input, output, explanation };
    let problems = JSON.parse(localStorage.getItem('practiceQuestions') || '[]');

    if (editIndex !== '') {
        problems[editIndex] = newProblem;
        showToast('Problem updated!', 'success');
    } else {
        problems.push(newProblem);
        showToast('Problem added!', 'success');
    }

    localStorage.setItem('practiceQuestions', JSON.stringify(problems));
    resetForm();
    loadProblems();
}

function editProblem(index) {
    const problems = JSON.parse(localStorage.getItem('practiceQuestions') || '[]');
    const p = problems[index];

    document.getElementById('pTitle').value = p.title;
    document.getElementById('pDifficulty').value = p.difficulty;
    document.getElementById('pLanguage').value = p.language || 'Java'; // Default
    document.getElementById('pDescription').value = p.description;
    document.getElementById('pInput').value = p.input || '';
    document.getElementById('pOutput').value = p.output || '';
    document.getElementById('pExplanation').value = p.explanation || '';

    document.getElementById('editIndex').value = index;
    document.getElementById('saveBtn').innerText = 'Update Problem';
    document.getElementById('cancelBtn').style.display = 'inline-block';

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteProblem(index) {
    if (confirm('Delete this problem?')) {
        let problems = JSON.parse(localStorage.getItem('practiceQuestions') || '[]');
        problems.splice(index, 1);
        localStorage.setItem('practiceQuestions', JSON.stringify(problems));
        showToast('Problem deleted.', 'info');
        loadProblems();
    }
}

function resetForm() {
    document.getElementById('addPracticeForm').reset();
    document.getElementById('editIndex').value = '';
    document.getElementById('saveBtn').innerText = 'Save Problem';
    document.getElementById('cancelBtn').style.display = 'none';
}
