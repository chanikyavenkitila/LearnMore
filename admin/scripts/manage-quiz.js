document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadQuestions();

    // Sidebar
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
    }

    // Form
    const form = document.getElementById('addQuizForm');
    const cancelBtn = document.getElementById('cancelBtn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        saveQuestion();
    });

    cancelBtn.addEventListener('click', resetForm);
});

async function loadQuestions() {
    const tableBody = document.getElementById('quizTableBody');
    tableBody.innerHTML = '<tr><td colspan="4" style="text-align:center; color: var(--text-secondary);">Loading...</td></tr>';

    try {
        const questions = await apiFetch('GET', '/quiz/questions');
        tableBody.innerHTML = '';

        if (!questions || questions.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="4" style="text-align:center; color: var(--text-secondary);">No questions added yet.</td></tr>';
            return;
        }

    questions.forEach((q, index) => {
        const row = document.createElement('tr');

        let correctText = '';
        if (q.correct === '1') correctText = 'A: ' + q.opt1;
        if (q.correct === '2') correctText = 'B: ' + q.opt2;
        if (q.correct === '3') correctText = 'C: ' + q.opt3;
        if (q.correct === '4') correctText = 'D: ' + q.opt4;

        // Truncate question for view
        const shortQ = q.question.length > 60 ? q.question.substring(0, 60) + '...' : q.question;

        row.innerHTML = `
            <td>
                <div style="font-weight: 500;">${shortQ}</div>
                <div style="font-size: 0.8rem; color: var(--text-secondary);">${q.category || 'general'}</div>
            </td>
            <td>
                <span class="status-badge status-success">${correctText}</span>
            </td>
            <td style="text-align: right;">
                <button onclick="editQuestion(${q.id})" class="btn btn-outline" style="padding: 0.25rem 0.5rem; border:none; display:none;">
                    <i class='bx bx-edit'></i>
                </button>
                <button onclick="deleteQuestion(${q.id})" class="btn btn-outline" style="padding: 0.25rem 0.5rem; border:none; color: #ef4444;">
                    <i class='bx bx-trash'></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
    } catch (e) {
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align:center; color: #ef4444;">Failed to load. Is backend running?</td></tr>';
    }
}

async function saveQuestion() {
    const question = document.getElementById('questionText').value;
    const opt1 = document.getElementById('option1').value;
    const opt2 = document.getElementById('option2').value;
    const opt3 = document.getElementById('option3').value;
    const opt4 = document.getElementById('option4').value;
    const correct = document.getElementById('correctOption').value;
    const explanation = document.getElementById('explanation').value;
    const category = document.getElementById('category').value;

    const newQ = { question, opt1, opt2, opt3, opt4, correct, explanation, category };

    try {
        await apiFetch('POST', '/quiz/questions', newQ);
        showToast('Question added successfully!', 'success');
        resetForm();
        loadQuestions();
    } catch(err) {
        showToast('Failed to save question: ' + err.message, 'error');
    }
}

function editQuestion(index) {
    const questions = JSON.parse(localStorage.getItem('quizQuestions') || '[]');
    const q = questions[index];

    document.getElementById('questionText').value = q.question;
    document.getElementById('option1').value = q.opt1;
    document.getElementById('option2').value = q.opt2;
    document.getElementById('option3').value = q.opt3;
    document.getElementById('option4').value = q.opt4;
    document.getElementById('correctOption').value = q.correct;
    document.getElementById('explanation').value = q.explanation || '';

    document.getElementById('editIndex').value = index;
    document.getElementById('saveBtn').innerText = 'Update Question';
    document.getElementById('cancelBtn').style.display = 'inline-block';

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteQuestion(id) {
    if (confirm('Delete this question from database?')) {
        try {
            await apiFetch('DELETE', `/quiz/questions/${id}`);
            showToast('Question deleted.', 'info');
            loadQuestions();
        } catch(err) {
            showToast('Delete failed: ' + err.message, 'error');
        }
    }
}

function resetForm() {
    document.getElementById('addQuizForm').reset();
    document.getElementById('editIndex').value = '';
    document.getElementById('saveBtn').innerText = 'Add Question';
    document.getElementById('cancelBtn').style.display = 'none';
}
