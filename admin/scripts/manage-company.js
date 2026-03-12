document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadCompanyQuestions();

    // Sidebar
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }

    // Form
    const form = document.getElementById('addCompanyForm');
    const cancelBtn = document.getElementById('cancelBtn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        saveCompanyQuestion();
    });

    cancelBtn.addEventListener('click', resetForm);
});

function loadCompanyQuestions() {
    const list = document.getElementById('companyList');
    const questions = JSON.parse(localStorage.getItem('companyQuestions') || '[]');

    list.innerHTML = '';

    if (questions.length === 0) {
        list.innerHTML = '<p class="text-secondary" style="grid-column: 1/-1; text-align: center;">No company questions updated.</p>';
        return;
    }

    questions.forEach((q, index) => {
        const card = document.createElement('div');
        card.className = 'card glass fade-in';
        card.style.padding = '1.5rem';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.gap = '1rem';

        const tags = q.tags.split(',').map(tag => `<span class="status-badge status-info" style="margin-right:4px; font-size:0.75rem;">${tag.trim()}</span>`).join('');

        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <h4 style="font-weight: 700; color: var(--accent-primary);">${q.company}</h4>
                <div style="display: flex; gap: 0.5rem; align-items:center;">
                   <!-- Logos could go here -->
                </div>
            </div>
            <div>${tags}</div>
            <p style="color: var(--text-secondary); font-size: 0.9rem; flex: 1;">
                ${q.question.substring(0, 100)}...
            </p>
            <div style="border-top: 1px solid var(--border-color); padding-top: 1rem; display: flex; gap: 0.5rem; justify-content: flex-end;">
                 <button onclick="editQuestion(${index})" class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">
                    Edit
                </button>
                <button onclick="deleteQuestion(${index})" class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; color: #ef4444; border-color: #ef4444;">
                    Delete
                </button>
            </div>
        `;
        list.appendChild(card);
    });
}

function saveCompanyQuestion() {
    const company = document.getElementById('cName').value;
    const tags = document.getElementById('cTags').value;
    const question = document.getElementById('cQuestion').value;
    const input = document.getElementById('cInput').value;
    const output = document.getElementById('cOutput').value;
    const solution = document.getElementById('cSolution').value;
    const editIndex = document.getElementById('editIndex').value;

    const newQ = { company, tags, question, input, output, solution };
    let questions = JSON.parse(localStorage.getItem('companyQuestions') || '[]');

    if (editIndex !== '') {
        questions[editIndex] = newQ;
        showToast('Question updated!', 'success');
    } else {
        questions.push(newQ);
        showToast('Question added!', 'success');
    }

    localStorage.setItem('companyQuestions', JSON.stringify(questions));
    resetForm();
    loadCompanyQuestions();
}

function editQuestion(index) {
    const questions = JSON.parse(localStorage.getItem('companyQuestions') || '[]');
    const q = questions[index];

    document.getElementById('cName').value = q.company;
    document.getElementById('cTags').value = q.tags;
    document.getElementById('cQuestion').value = q.question;
    document.getElementById('cInput').value = q.input || '';
    document.getElementById('cOutput').value = q.output || '';
    document.getElementById('cSolution').value = q.solution || '';

    document.getElementById('editIndex').value = index;
    document.getElementById('saveBtn').innerText = 'Update Question';
    document.getElementById('cancelBtn').style.display = 'inline-block';

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteQuestion(index) {
    if (confirm('Delete this question?')) {
        let questions = JSON.parse(localStorage.getItem('companyQuestions') || '[]');
        questions.splice(index, 1);
        localStorage.setItem('companyQuestions', JSON.stringify(questions));
        showToast('Question deleted.', 'info');
        loadCompanyQuestions();
    }
}

function resetForm() {
    document.getElementById('addCompanyForm').reset();
    document.getElementById('editIndex').value = '';
    document.getElementById('saveBtn').innerText = 'Save Question';
    document.getElementById('cancelBtn').style.display = 'none';
}
