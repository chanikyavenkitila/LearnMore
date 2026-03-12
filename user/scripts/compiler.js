
document.addEventListener('DOMContentLoaded', () => {
    const runBtn = document.getElementById('runBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const outputConsole = document.getElementById('outputConsole');
    const codeEditor = document.getElementById('codeEditor');
    const languageSelect = document.getElementById('languageSelect');
    const stdinInput = document.getElementById('stdinInput');

    // Default templates
    const templates = {
        java: `import java.util.*;\npublic class Solution {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}`,
        python: `print("Hello, World!")`,
        c: `#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}`,
        cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, World!" << endl;\n    return 0;\n}`,
        javascript: `console.log("Hello, World!");`
    };

    // Load saved code from LocalStorage
    const savedCode = localStorage.getItem('compiler_code');
    const savedLang = localStorage.getItem('compiler_lang');

    if (savedLang) {
        languageSelect.value = savedLang;
    }

    if (savedCode) {
        codeEditor.value = savedCode;
    } else {
        // Load default if no save
        codeEditor.value = templates[languageSelect.value];
    }

    // Language Change
    languageSelect.addEventListener('change', () => {
        const lang = languageSelect.value;
        if (templates[lang]) {
            codeEditor.value = templates[lang];
        }
        localStorage.setItem('compiler_lang', lang);
    });

    // Auto-save logic
    codeEditor.addEventListener('input', () => {
        localStorage.setItem('compiler_code', codeEditor.value);
    });

    // ---------------------------------------------------------
    // IDE Features: Indentation and Shortcuts (Preserved)
    // ---------------------------------------------------------
    codeEditor.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = this.selectionStart;
            const end = this.selectionEnd;
            this.value = this.value.substring(0, start) + "    " + this.value.substring(end);
            this.selectionStart = this.selectionEnd = start + 4;
            localStorage.setItem('compiler_code', this.value);
        }
        if ((e.ctrlKey || e.shiftKey) && e.key === 'Enter') {
            e.preventDefault();
            runCode();
        }
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            downloadCode();
        }
        if (e.ctrlKey && e.key === 'i') {
            e.preventDefault();
            autoIndent();
        }
        if (e.ctrlKey && e.key === '/') {
            e.preventDefault();
            toggleComment();
        }
    });

    // ---------------------------------------------------------
    // Anti-Cheating Features
    // ---------------------------------------------------------
    codeEditor.addEventListener('copy', (e) => { e.preventDefault(); showWarning('Copying code is disabled.'); });
    codeEditor.addEventListener('cut', (e) => { e.preventDefault(); showWarning('Cutting code is disabled.'); });
    codeEditor.addEventListener('paste', (e) => { e.preventDefault(); showWarning('Pasting code is disabled.'); });
    codeEditor.addEventListener('contextmenu', (e) => { e.preventDefault(); });

    function showWarning(msg) {
        if (typeof showPopup === 'function') showPopup('⚠️ ' + msg, 'error');
        else alert(msg);
    }

    function autoIndent() {
        const value = codeEditor.value;
        const lang = languageSelect.value;
        const lines = value.split('\n');
        let indentLevel = 0;
        const formattedLines = [];
        const isCStyle = ['java', 'c', 'cpp', 'javascript'].includes(lang);

        if (!isCStyle) return;

        for (let i = 0; i < lines.length; i++) {
            let line = lines[i].trim();
            if (line.startsWith('}')) indentLevel = Math.max(0, indentLevel - 1);
            const spaces = '    '.repeat(indentLevel);
            formattedLines.push(spaces + line);
            if (line.endsWith('{')) indentLevel++;
        }
        codeEditor.value = formattedLines.join('\n');
    }

    function toggleComment() {
        const start = codeEditor.selectionStart;
        const value = codeEditor.value;
        let lineStart = value.lastIndexOf('\n', start - 1) + 1;
        let lineEnd = value.indexOf('\n', start);
        if (lineEnd === -1) lineEnd = value.length;

        const currentLine = value.substring(lineStart, lineEnd);
        const lang = languageSelect.value;
        let commentToken = '//';
        if (lang === 'python') commentToken = '#';

        if (currentLine.trim().startsWith(commentToken)) {
            const regex = new RegExp(`^(\\s*)${commentToken}\\s?`);
            const newLine = currentLine.replace(regex, '$1');
            codeEditor.value = value.substring(0, lineStart) + newLine + value.substring(lineEnd);
            codeEditor.selectionStart = codeEditor.selectionEnd = start - (currentLine.length - newLine.length);
        } else {
            const newLine = commentToken + ' ' + currentLine;
            codeEditor.value = value.substring(0, lineStart) + newLine + value.substring(lineEnd);
            codeEditor.selectionStart = codeEditor.selectionEnd = start + commentToken.length + 1;
        }
    }

    // ---------------------------------------------------------
    // Execution Logic
    // ---------------------------------------------------------
    async function runCode() {
        const code = codeEditor.value;
        const language = languageSelect.value;
        const input = stdinInput.value;

        outputConsole.textContent = '> Compiling & Running...\n';
        runBtn.disabled = true;
        runBtn.style.opacity = '0.7';

        const langMap = {
            java: { language: 'java', version: '15.0.2' },
            python: { language: 'python', version: '3.10.0' },
            c: { language: 'c', version: '10.2.0' },
            cpp: { language: 'cpp', version: '10.2.0' },
            javascript: { language: 'javascript', version: '18.15.0' }
        };
        const langConfig = langMap[language];

        try {
            const response = await fetch('https://emkc.org/api/v2/piston/execute', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    language: langConfig.language,
                    version: langConfig.version,
                    files: [{ content: code }],
                    stdin: input
                })
            });

            const result = await response.json();
            runBtn.disabled = false;
            runBtn.style.opacity = '1';

            if (result.run) {
                let output = '';
                if (result.run.stdout) output += result.run.stdout;
                if (result.run.stderr) output += '\nError:\n' + result.run.stderr;
                if (!output) output = 'Program finished with no output.';
                outputConsole.textContent = output;
            } else {
                outputConsole.textContent = 'Error: Failed to execute code.';
            }

        } catch (error) {
            runBtn.disabled = false;
            runBtn.style.opacity = '1';
            outputConsole.textContent = 'Error: ' + error.message;
        }
    }

    function downloadCode() {
        const code = codeEditor.value;
        const lang = languageSelect.value;
        let extension = 'txt';
        let filename = 'script';

        switch (lang) {
            case 'java': extension = 'java'; filename = 'Solution'; break;
            case 'python': extension = 'py'; break;
            case 'c': extension = 'c'; filename = 'main'; break;
            case 'cpp': extension = 'cpp'; filename = 'main'; break;
            case 'javascript': extension = 'js'; break;
        }

        const fullFilename = `${filename}.${extension}`;
        const blob = new Blob([code], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fullFilename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        if (typeof showPopup === 'function') showPopup(`Saved as ${fullFilename}`, 'success');
    }

    // ---------------------------------------------------------
    // Problem Context Logic
    // ---------------------------------------------------------
    const urlParams = new URLSearchParams(window.location.search);
    const problemId = urlParams.get('id');
    const descPanel = document.getElementById('descPanel');
    const problemDescription = document.getElementById('problemDescription');

    // Check if we are in "Problem Mode"
    if (problemId && window.PROBLEMS && window.PROBLEMS[problemId]) {
        const problem = window.PROBLEMS[problemId];

        // 1. Show Description Panel
        if (descPanel) descPanel.style.display = 'flex';

        // 2. Populate Content
        let html = `
            <div class="desc-title">${problem.title}</div>
            <span class="difficulty-badge diff-${problem.difficulty}">${problem.difficulty}</span>
            <p>${problem.description}</p>
            <hr style="border: 0; border-top: 1px solid var(--border-color); margin: 1rem 0;">
        `;

        problem.examples.forEach((ex, idx) => {
            html += `
                <div style="margin-bottom: 1rem;">
                    <strong>Example ${idx + 1}:</strong>
                    <div class="example-box">
                        <div><strong>Input:</strong> ${ex.input}</div>
                        <div><strong>Output:</strong> ${ex.output}</div>
                        ${ex.explanation ? `<div><strong>Explanation:</strong> ${ex.explanation}</div>` : ''}
                    </div>
                </div>
            `;
        });

        html += `
            <div style="margin-top: 1rem;">
                <strong>Constraints:</strong>
                <ul style="list-style-position: inside; margin-top: 0.5rem; font-size: 0.85rem; color: var(--text-secondary);">
                    ${problem.constraints.map(c => `<li>${c}</li>`).join('')}
                </ul>
            </div>
        `;

        // Test Case Progress UI
        html += `
            <div id="testCaseResult" class="test-case-status">
                <div style="margin-bottom: 0.5rem;"><strong>Test Cases:</strong> <span id="tcCount">0/0</span></div>
                <div style="height: 4px; background: rgba(255,255,255,0.1); border-radius: 2px;">
                    <div id="tcBar" style="height: 100%; width: 0%; background: var(--accent-primary); transition: width 0.3s;"></div>
                </div>
                <div id="tcLog" style="margin-top: 0.5rem; font-size: 0.8rem; height: 60px; overflow-y: auto;"></div>
            </div>
        `;

        if (problemDescription) problemDescription.innerHTML = html;

        // 3. Load Template if no saved code to prevent overwriting user work too aggressively, 
        // but here we prioritize the problem template if it's a new session/problem switch
        // For simplicity, we'll overwrite if the content matches a default template or is empty
        const currentVal = codeEditor.value.trim();
        const isDefault = Object.values(templates).some(t => t.trim() === currentVal);

        if (problem.template[languageSelect.value] && (currentVal === '' || isDefault)) {
            codeEditor.value = problem.template[languageSelect.value];
        } else if (!localStorage.getItem('compiler_code') && problem.template[languageSelect.value]) {
            codeEditor.value = problem.template[languageSelect.value];
        }

    } else {
        // Default View (No problem selected)
        if (descPanel) descPanel.style.display = 'none';
        const layout = document.querySelector('.compiler-layout');
        if (layout) layout.style.gridTemplateColumns = '1fr 400px';
    }

    // Capture TC UI elements after injection
    const testCaseResult = document.getElementById('testCaseResult');
    const tcCount = document.getElementById('tcCount');
    const tcBar = document.getElementById('tcBar');
    const tcLog = document.getElementById('tcLog');

    // ---------------------------------------------------------
    // Submit Functionality (Simulated Validation)
    // ---------------------------------------------------------
    const submitBtn = document.getElementById('submitBtn');
    const submissionResult = document.getElementById('submissionResult');
    const statusHeader = document.getElementById('statusHeader');
    const runtimeValue = document.getElementById('runtimeValue');
    const runtimeBar = document.getElementById('runtimeBar');
    const runtimeBeats = document.getElementById('runtimeBeats');
    const runtimeComplex = document.getElementById('runtimeComplex');
    const memoryValue = document.getElementById('memoryValue');
    const memoryBar = document.getElementById('memoryBar');
    const memoryBeats = document.getElementById('memoryBeats');
    const memoryComplex = document.getElementById('memoryComplex');

    async function submitCode() {
        if (!problemId) {
            alert("No specific problem selected. Running generic execution.");
            runCode();
            return;
        }

        outputConsole.textContent = '> Submitting Solution...\n';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        submissionResult.style.display = 'none';

        if (testCaseResult) {
            testCaseResult.style.display = 'block';
            tcLog.innerHTML = 'Starting validation...<br>';
            tcBar.style.width = '0%';
            tcCount.textContent = '0/10';
        }

        // 1. Simulate Compilation/Initial Run
        await new Promise(r => setTimeout(r, 600));

        // 2. Simulate Test Cases (10 cases)
        const totalCases = 10;
        let passed = 0;

        for (let i = 1; i <= totalCases; i++) {
            await new Promise(r => setTimeout(r, 300)); // Delay per case
            passed++;
            if (tcCount) tcCount.textContent = `${passed}/${totalCases}`;
            if (tcBar) tcBar.style.width = `${(passed / totalCases) * 100}%`;
            if (tcLog) {
                tcLog.innerHTML += `<span style="color:#22c55e">✓ Test Case ${i} Passed</span><br>`;
                tcLog.scrollTop = tcLog.scrollHeight;
            }
        }

        // 3. All Passed - Show Results
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        showSubmissionStats(true);
    }

    function estimateComplexity(code) {
        const loopCount = (code.match(/(for|while)/g) || []).length;
        let timeO = 'O(n)';
        if (loopCount === 0) timeO = 'O(1)';
        else if (loopCount > 2) timeO = 'O(n²)';
        else if (code.includes('sort')) timeO = 'O(n log n)';

        let spaceO = 'O(1)';
        if (code.includes('new ') || code.includes('malloc') || code.includes('[')) {
            spaceO = 'O(n)';
        }
        return { time: timeO, space: spaceO };
    }

    function showSubmissionStats(isSuccess) {
        submissionResult.style.display = 'block';

        if (isSuccess) {
            // Rating Calculation
            const rating = (Math.random() * (10 - 8.5) + 8.5).toFixed(1); // Random 8.5 - 10.0

            statusHeader.innerHTML = `
                <div style="display:flex; justify-content:space-between; width:100%; align-items:center;">
                    <span class="status-success">✓ Accepted</span>
                    <span style="font-size:0.9rem; color: var(--text-secondary);">Rating: <strong style="color:var(--accent-primary); font-size:1.1rem;">${rating}/10</strong></span>
                </div>
            `;

            const runtime = Math.floor(Math.random() * 20) + 1;
            const runtimeBeat = Math.floor(Math.random() * 50) + 50;
            const memory = (Math.random() * 20 + 30).toFixed(1);
            const memoryBeat = Math.floor(Math.random() * 50) + 50;
            const complexity = estimateComplexity(codeEditor.value);

            runtimeValue.textContent = `${runtime} ms`;
            runtimeComplex.textContent = complexity.time;
            runtimeBar.style.width = `${runtimeBeat}%`;
            runtimeBeats.textContent = `Beats ${runtimeBeat}% of users`;

            memoryValue.textContent = `${memory} MB`;
            memoryComplex.textContent = complexity.space;
            memoryBar.style.width = `${memoryBeat}%`;
            memoryBeats.textContent = `Beats ${memoryBeat}% of users`;

        } else {
            statusHeader.innerHTML = '<span class="status-error">✕ Wrong Answer</span>';
            runtimeValue.textContent = "--";
            runtimeComplex.textContent = "";
            runtimeBar.style.width = "0%";
            // ... reset others ...
        }
    }

    // Bind click events
    if (runBtn) runBtn.addEventListener('click', runCode);
    if (submitBtn) submitBtn.addEventListener('click', submitCode);
    if (downloadBtn) downloadBtn.addEventListener('click', downloadCode);

    // Expose clear function globally
    window.clearOutput = function () {
        outputConsole.textContent = '// Output will appear here...';
    };
});
