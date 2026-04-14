let cacheQuestions = [];

async function startQuiz(course) {
    const selector = document.getElementById('quizSelector');
    const container = document.getElementById('quizContainer');
    selector.style.display = 'none';
    container.style.display = 'block';

    let html = `<h2 style="text-align: center; margin-bottom: 2rem; font-size: 1.75rem;">${course.toUpperCase()} Quiz</h2>`;
    container.innerHTML = '<p style="text-align:center;">Loading questions...</p>';

    try {
        if (cacheQuestions.length === 0) {
            cacheQuestions = await apiFetch('GET', '/quiz/questions');
        }

        const questions = cacheQuestions.filter(q => q.category && q.category.toLowerCase() === course.toLowerCase());

        if (questions.length === 0) {
            container.innerHTML = `<h2 style="text-align: center; margin-bottom: 2rem;">${course.toUpperCase()} Quiz</h2><p style="text-align:center;">No questions found for this topic.</p><button class="btn btn-primary" onclick="location.reload()" style="width: 100%; margin-top: 2rem;">Try Another Quiz</button>`;
            return;
        }

        html += questions.map((item, index) => {
            const options = [item.opt1, item.opt2, item.opt3, item.opt4];
            return `
                <div class="question-card" data-correct="${item.correct}">
                    <h3 style="margin-bottom: 1.5rem;">Q${index + 1}. ${item.question}</h3>
                    ${options.map((opt, i) => `
                        <div class="option" onclick="checkAnswer(this, ${i + 1})">${opt}</div>
                    `).join('')}
                    <div class="explanation" style="display:none; margin-top:1rem; padding:1rem; background:rgba(99,102,241,0.1); border-radius:0.5rem;">
                        <strong>Explanation:</strong> ${item.explanation || 'No explanation provided.'}
                    </div>
                </div>
            `;
        }).join('');

        html += `<button class="btn btn-primary" onclick="location.reload()" style="width: 100%; margin-top: 2rem;">Try Another Quiz</button>`;
        container.innerHTML = html;
    } catch (e) {
        container.innerHTML = '<p style="text-align:center; color:red;">Failed to get quiz questions from server.</p>';
        console.error(e);
    }
}

function checkAnswer(optionEl, selectedIndex) {
    const card = optionEl.closest('.question-card');
    const correctIndex = parseInt(card.dataset.correct);
    const allOptions = card.querySelectorAll('.option');
    const explanation = card.querySelector('.explanation');

    allOptions.forEach((opt, i) => {
        opt.style.pointerEvents = 'none';
        if ((i + 1) === correctIndex) {
            opt.classList.add('correct');
        } else if ((i + 1) === selectedIndex) {
            opt.classList.add('wrong');
        }
    });

    explanation.style.display = 'block';
}
