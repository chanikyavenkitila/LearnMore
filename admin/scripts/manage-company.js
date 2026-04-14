document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadAdminProfile();
    loadCompanyQuestions();

    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }

    const form = document.getElementById('addCompanyForm');
    const cancelBtn = document.getElementById('cancelBtn');
    form.addEventListener('submit', (e) => { e.preventDefault(); saveCompanyQuestion(); });
    cancelBtn.addEventListener('click', resetForm);
});

async function loadCompanyQuestions() {
    const list = document.getElementById('companyList');
    list.innerHTML = '<p style="text-align:center;color:var(--text-secondary)">Loading...</p>';
    try {
        const questions = await apiFetch('GET', '/companies/questions');
        list.innerHTML = '';
        if (!questions || questions.length === 0) {
            list.innerHTML = '<p class="text-secondary" style="grid-column:1/-1;text-align:center">No company questions added yet.</p>';
            return;
        }
        questions.forEach(q => {
            const companyName = q.company ? q.company.name : 'N/A';
            const card = document.createElement('div');
            card.className = 'card glass fade-in';
            card.style.cssText = 'padding:1.5rem;display:flex;flex-direction:column;gap:1rem;';
            card.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <h4 style="font-weight:700;color:var(--accent-primary);">${companyName}</h4>
                </div>
                <p style="color:var(--text-secondary);font-size:0.9rem;flex:1;">${(q.question || '').substring(0, 100)}...</p>
                <div style="border-top:1px solid var(--border-color);padding-top:1rem;display:flex;gap:0.5rem;justify-content:flex-end;">
                    <button onclick="deleteQuestion(${q.id})" class="btn btn-outline" style="padding:0.4rem 0.8rem;font-size:0.8rem;color:#ef4444;border-color:#ef4444;">Delete</button>
                </div>
            `;
            list.appendChild(card);
        });
    } catch(err) {
        list.innerHTML = '<p style="text-align:center;color:#ef4444">Failed to load questions. Is the backend running?</p>';
    }
}

async function saveCompanyQuestion() {
    const companyName = document.getElementById('cName').value;
    const questionText = document.getElementById('cQuestion').value;
    const sampleInput = document.getElementById('cInput') ? document.getElementById('cInput').value : '';
    const sampleOutput = document.getElementById('cOutput') ? document.getElementById('cOutput').value : '';
    const solution = document.getElementById('cSolution') ? document.getElementById('cSolution').value : '';

    try {
        // First ensure company exists or create it
        const companies = await apiFetch('GET', '/companies');
        let company = companies.find(c => c.name.toLowerCase() === companyName.toLowerCase());
        if (!company) {
            company = await apiFetch('POST', '/companies', { name: companyName });
        }

        await apiFetch('POST', '/companies/questions', {
            company: { id: company.id },
            question: questionText,
            sampleInput,
            sampleOutput,
            solution
        });
        showToast('Question saved to database!', 'success');
        resetForm();
        loadCompanyQuestions();
    } catch(err) {
        showToast('Failed to save question: ' + err.message, 'error');
    }
}

async function deleteQuestion(id) {
    if (confirm('Delete this question from the database?')) {
        try {
            await apiFetch('DELETE', `/companies/questions/${id}`);
            showToast('Question deleted.', 'info');
            loadCompanyQuestions();
        } catch(err) {
            showToast('Delete failed: ' + err.message, 'error');
        }
    }
}

function resetForm() {
    document.getElementById('addCompanyForm').reset();
    document.getElementById('saveBtn').innerText = 'Save Question';
    document.getElementById('cancelBtn').style.display = 'none';
}
