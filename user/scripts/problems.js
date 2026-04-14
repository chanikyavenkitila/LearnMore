async function loadProblems() {
    const problemList = document.getElementById('problemList');
    if (!problemList) return;

    try {
        const problems = await window.apiFetch('GET', '/practice');

        if (!problems || problems.length === 0) {
            problemList.innerHTML = '<p style="text-align:center; color: var(--text-secondary);">No practice problems found. Ask your admin to add some!</p>';
            return;
        }

        problemList.innerHTML = problems.map(p => {
            const diffClass = (p.difficulty || 'Easy').toLowerCase();
            return `
            <article class="question-card">
                <div class="q-header">
                    <div>
                        <h3 class="q-title">${p.title}</h3>
                        <span class="difficulty diff-${diffClass}">${p.difficulty || 'Easy'}</span>
                    </div>
                </div>
                <p style="color: var(--text-secondary); margin-bottom: 1rem;">${p.description || ''}</p>

                ${p.sampleInput || p.sampleOutput ? `
                <div class="sample-io">
                    ${p.sampleInput ? `
                    <div>
                        <h4 style="font-size: 0.875rem; margin-bottom: 0.5rem;">Sample Input</h4>
                        <div class="code-block">${p.sampleInput}</div>
                    </div>` : ''}
                    ${p.sampleOutput ? `
                    <div>
                        <h4 style="font-size: 0.875rem; margin-bottom: 0.5rem;">Sample Output</h4>
                        <div class="code-block">${p.sampleOutput}</div>
                    </div>` : ''}
                </div>` : ''}

                <div style="text-align: right; margin-top: 1.5rem;">
                    <a href="compiler.html" class="btn btn-primary" onclick="selectProblem(${JSON.stringify(p).replace(/"/g, '&quot;')})">Solve Now ➜</a>
                </div>
            </article>
            `;
        }).join('');
    } catch (err) {
        problemList.innerHTML = '<p style="text-align:center; color:red;">Failed to load problems. Make sure the backend is running.</p>';
        console.error(err);
    }
}

function selectProblem(p) {
    localStorage.setItem('currentProblem', JSON.stringify(p));
}

document.addEventListener('DOMContentLoaded', loadProblems);
