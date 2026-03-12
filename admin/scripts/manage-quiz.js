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

function loadQuestions() {
    const tableBody = document.getElementById('quizTableBody');
    const questions = JSON.parse(localStorage.getItem('quizQuestions') || '[]');

    tableBody.innerHTML = '';

    if (questions.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="3" style="text-align:center; color: var(--text-secondary);">No questions added yet.</td></tr>';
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
            </td>
            <td>
                <span class="status-badge status-success">${correctText}</span>
            </td>
            <td style="text-align: right;">
                <button onclick="editQuestion(${index})" class="btn btn-outline" style="padding: 0.25rem 0.5rem; border:none;">
                    <i class='bx bx-edit'></i>
                </button>
                <button onclick="deleteQuestion(${index})" class="btn btn-outline" style="padding: 0.25rem 0.5rem; border:none; color: #ef4444;">
                    <i class='bx bx-trash'></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function saveQuestion() {
    const question = document.getElementById('questionText').value;
    const opt1 = document.getElementById('option1').value;
    const opt2 = document.getElementById('option2').value;
    const opt3 = document.getElementById('option3').value;
    const opt4 = document.getElementById('option4').value;
    const correct = document.getElementById('correctOption').value;
    const explanation = document.getElementById('explanation').value;
    const editIndex = document.getElementById('editIndex').value;

    const newQ = { question, opt1, opt2, opt3, opt4, correct, explanation };
    let questions = JSON.parse(localStorage.getItem('quizQuestions') || '[]');

    if (editIndex !== '') {
        questions[editIndex] = newQ;
        showToast('Question updated successfully!', 'success');
    } else {
        questions.push(newQ);
        showToast('Question added successfully!', 'success');
    }

    localStorage.setItem('quizQuestions', JSON.stringify(questions));
    resetForm();
    loadQuestions();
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

function deleteQuestion(index) {
    if (confirm('Delete this question?')) {
        let questions = JSON.parse(localStorage.getItem('quizQuestions') || '[]');
        questions.splice(index, 1);
        localStorage.setItem('quizQuestions', JSON.stringify(questions));
        showToast('Question deleted.', 'info');
        loadQuestions();
    }
}

function resetForm() {
    document.getElementById('addQuizForm').reset();
    document.getElementById('editIndex').value = '';
    document.getElementById('saveBtn').innerText = 'Add Question';
    document.getElementById('cancelBtn').style.display = 'none';
}
