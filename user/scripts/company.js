document.addEventListener('DOMContentLoaded', async () => {
    const list = document.getElementById('companyQuestionsList');
    if (!list) return;

    try {
        const questions = await window.apiFetch('GET', '/companies/questions');
        if (!questions || questions.length === 0) {
            list.innerHTML = '<p style="text-align:center; color: var(--text-secondary);">No company questions found. Ask your admin to add some!</p>';
            return;
        }

        list.innerHTML = questions.map(q => {
            const companyName = q.company ? q.company.name : 'TECH';
            return `
            <article class="question-card">
                <div style="margin-bottom: 1rem;">
                    <span class="company-tag">${companyName.toUpperCase()}</span>
                </div>
                <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">${q.question}</h3>
                
                ${q.sampleInput || q.sampleOutput ? `
                <div class="sample-io">
                    ${q.sampleInput ? `
                    <div>
                        <h4 style="font-size: 0.875rem; margin-bottom: 0.5rem;">Sample Input</h4>
                        <div class="code-block">${q.sampleInput}</div>
                    </div>` : ''}
                    ${q.sampleOutput ? `
                    <div>
                        <h4 style="font-size: 0.875rem; margin-bottom: 0.5rem;">Sample Output</h4>
                        <div class="code-block">${q.sampleOutput}</div>
                    </div>` : ''}
                </div>
                ` : '<div style="margin-bottom:1rem;"></div>'}

                <div style="text-align: right; margin-top: 1.5rem;">
                    <a href="compiler.html" class="btn btn-primary" onclick="solveNow(this, '${encodeURIComponent(JSON.stringify(q))}')">Solve Now ➜</a>
                </div>
            </article>
            `;
        }).join('');
    } catch (err) {
        list.innerHTML = '<p style="text-align:center; color:red;">Failed to get company questions from server.</p>';
        console.error(err);
    }
});

function solveNow(element, qStr) {
    // Navigate to compiler with this exact problem stored in local storage
    const questionData = JSON.parse(decodeURIComponent(qStr));
    const problemRecord = {
        title: questionData.question.substring(0, 50) + "...",
        description: questionData.question,
        sampleInput: questionData.sampleInput || "",
        sampleOutput: questionData.sampleOutput || ""
    };
    localStorage.setItem('currentProblem', JSON.stringify(problemRecord));
}
