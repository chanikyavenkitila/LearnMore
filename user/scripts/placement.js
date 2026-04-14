/**
 * ATS (Applicant Tracking System) Resume Checker
 * Uses PDF.js to extract text and scores resume against job keywords.
 * Score >= 85 → Allow application | Score < 85 → Show improvement suggestions
 */

// ─── 1. Score Calculation ────────────────────────────────────────────────────

function getKeywordsForRole(jobRole) {
    const r = (jobRole || '').toLowerCase();
    if (r.includes('java') || r.includes('backend'))
        return ['java','spring','spring boot','rest api','mysql','hibernate','maven','microservices','junit','git','oop','design pattern'];
    if (r.includes('python') || r.includes('data') || r.includes('ml'))
        return ['python','pandas','numpy','machine learning','sql','tensorflow','scikit','jupyter','data analysis','git','matplotlib','api'];
    if (r.includes('frontend') || r.includes('react') || r.includes('ui'))
        return ['html','css','javascript','react','node','git','responsive','rest api','typescript','redux','sass','webpack'];
    if (r.includes('full') || r.includes('stack'))
        return ['java','spring boot','react','javascript','mysql','rest api','html','css','git','microservices','docker','api'];
    if (r.includes('devops') || r.includes('cloud'))
        return ['docker','kubernetes','ci/cd','jenkins','aws','linux','bash','terraform','git','monitoring','nginx'];
    // General Software Engineer
    return ['programming','java','python','javascript','git','sql','api','database','software','development','algorithms','oop'];
}

function calculateATSScore(text, jobRole) {
    const t = text.toLowerCase();
    let score = 0;
    const suggestions = [];

    // ── Section presence check (25 pts) ──
    const sectionMap = {
        'Education'   : ['education','degree','university','college','bachelor','master','b.tech','b.e','mca','bca'],
        'Experience'  : ['experience','work experience','employment','internship','worked at','job','position'],
        'Skills'      : ['skills','technologies','tech stack','tools','frameworks','languages','proficient'],
        'Contact Info': ['email','phone','mobile','linkedin','github','@'],
        'Projects'    : ['projects','project','developed','built','created','implemented','designed']
    };
    for (const [section, keywords] of Object.entries(sectionMap)) {
        if (keywords.some(k => t.includes(k))) score += 5;
        else suggestions.push(`Add a clear "${section}" section to your resume`);
    }

    // ── Role-specific keywords (30 pts) ──
    const roleKws = getKeywordsForRole(jobRole);
    let kwFound = 0;
    const missing = [];
    for (const kw of roleKws) {
        if (t.includes(kw.toLowerCase())) kwFound++;
        else missing.push(kw);
    }
    const kwScore = Math.min(30, Math.round((kwFound / roleKws.length) * 30));
    score += kwScore;
    if (missing.length > 0)
        suggestions.push(`Include these job-specific keywords: ${missing.slice(0, 6).join(', ')}`);

    // ── Action verbs (15 pts) ──
    const verbs = ['developed','implemented','designed','built','created','managed','led','achieved',
                   'improved','optimized','deployed','collaborated','analyzed','resolved','delivered',
                   'architected','automated','integrated','reduced','increased'];
    const verbCount = verbs.filter(v => t.includes(v)).length;
    score += Math.min(15, verbCount * 2);
    if (verbCount < 5)
        suggestions.push('Use strong action verbs: Developed, Implemented, Optimized, Deployed, Led…');

    // ── Quantifiable results (15 pts) ──
    const hasNumbers = /\d+\s*%|\d+\s*(percent|users|projects|team|hour|month|year|client|people|k\b|lakh|crore)/i.test(text);
    if (hasNumbers) score += 15;
    else suggestions.push('Add measurable achievements (e.g. "Reduced load time by 40%", "Led team of 5")');

    // ── Word count (10 pts) ──
    const wc = text.split(/\s+/).filter(Boolean).length;
    if (wc >= 250 && wc <= 900) score += 10;
    else if (wc < 250) suggestions.push(`Resume too short (${wc} words). Aim for 250–900 words.`);
    else suggestions.push(`Resume too long (${wc} words). Keep it concise: 250–900 words.`);

    // ── Contact completeness (5 pts) ──
    const hasEmail = /\S+@\S+\.\S+/.test(text);
    const hasPhone = /[\d\s\-\+\(\)]{10,}/.test(text);
    if (hasEmail && hasPhone) score += 5;
    else {
        if (!hasEmail) suggestions.push('Add a professional email address');
        if (!hasPhone) suggestions.push('Add your phone number');
    }

    return { score: Math.min(100, Math.max(0, score)), suggestions };
}

// ─── 2. PDF Text Extraction ───────────────────────────────────────────────────

async function extractTextFromPDF(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const typedArray = new Uint8Array(e.target.result);
                const pdf = await pdfjsLib.getDocument({ data: typedArray }).promise;
                let fullText = '';
                for (let i = 1; i <= pdf.numPages; i++) {
                    const page = await pdf.getPage(i);
                    const content = await page.getTextContent();
                    fullText += content.items.map(item => item.str).join(' ') + '\n';
                }
                resolve(fullText);
            } catch (err) { reject(err); }
        };
        reader.onerror = reject;
        reader.readAsArrayBuffer(file);
    });
}

// ─── 3. Modal UI ──────────────────────────────────────────────────────────────

let currentJobRole = '';

function openATSModal(jobRole, companyName) {
    currentJobRole = jobRole || 'Software Engineer';
    if (document.getElementById('atsModal')) document.getElementById('atsModal').remove();

    const overlay = document.createElement('div');
    overlay.className = 'ats-modal-overlay';
    overlay.id = 'atsModal';
    overlay.innerHTML = `
        <div class="ats-modal">
            <button class="ats-close" onclick="closeATSModal()">✕</button>
            <h2 class="ats-title">📋 ATS Resume Checker</h2>
            <p class="ats-subtitle">Apply for <strong style="color:var(--accent-primary)">${companyName}</strong> — <em>${currentJobRole}</em></p>

            <div id="atsUploadSection">
                <div class="upload-zone" id="uploadZone" onclick="document.getElementById('resumeFile').click()">
                    <div class="upload-icon">📄</div>
                    <strong>Click to upload your Resume</strong>
                    <p>PDF format only · Max 5MB</p>
                    <input type="file" id="resumeFile" accept=".pdf" onchange="handleResumeUpload(this)">
                </div>
                <p style="text-align:center; margin-top: 1rem; font-size:0.8rem; color:var(--text-secondary);">
                    Your resume must score <strong style="color:#6366f1">85+</strong> on ATS to apply.
                </p>
            </div>

            <div id="atsAnalyzing" style="display:none;">
                <div class="ats-analyzing">
                    <div class="ats-spinner"></div>
                    <p>Analyzing your resume with ATS engine…</p>
                </div>
            </div>

            <div id="atsResults" style="display:none;"></div>
        </div>
    `;

    // Drag and drop
    overlay.querySelector('#uploadZone').addEventListener('dragover', e => { e.preventDefault(); e.currentTarget.classList.add('drag-over'); });
    overlay.querySelector('#uploadZone').addEventListener('dragleave', e => e.currentTarget.classList.remove('drag-over'));
    overlay.querySelector('#uploadZone').addEventListener('drop', e => {
        e.preventDefault(); e.currentTarget.classList.remove('drag-over');
        const f = e.dataTransfer.files[0];
        if (f) processFile(f);
    });
    // Close on backdrop click
    overlay.addEventListener('click', e => { if (e.target === overlay) closeATSModal(); });
    document.body.appendChild(overlay);
}

function closeATSModal() {
    const m = document.getElementById('atsModal');
    if (m) m.remove();
}

async function handleResumeUpload(input) {
    if (!input.files[0]) return;
    processFile(input.files[0]);
}

async function processFile(file) {
    if (!file.type.includes('pdf')) {
        alert('Please upload a PDF file only.'); return;
    }
    if (file.size > 5 * 1024 * 1024) {
        alert('File too large. Max 5MB allowed.'); return;
    }

    document.getElementById('atsUploadSection').style.display = 'none';
    document.getElementById('atsAnalyzing').style.display = 'block';
    document.getElementById('atsResults').style.display = 'none';

    try {
        const text = await extractTextFromPDF(file);
        // Simulate realistic analysis time
        await new Promise(r => setTimeout(r, 1500));
        const { score, suggestions } = calculateATSScore(text, currentJobRole);
        showATSResults(score, suggestions, file.name);
    } catch (err) {
        document.getElementById('atsAnalyzing').style.display = 'none';
        document.getElementById('atsUploadSection').style.display = 'block';
        alert('Failed to read PDF. Please make sure it is a valid, text-based PDF (not scanned image).');
        console.error(err);
    }
}

function showATSResults(score, suggestions, fileName) {
    document.getElementById('atsAnalyzing').style.display = 'none';
    const resultsDiv = document.getElementById('atsResults');
    resultsDiv.style.display = 'block';

    const pass = score >= 85;
    const color = score >= 85 ? '#10b981' : score >= 65 ? '#f59e0b' : '#ef4444';
    const circumference = 2 * Math.PI * 54; // r=54
    const dashOffset = circumference - (score / 100) * circumference;

    const suggestionsHTML = suggestions.length > 0
        ? `<ul class="suggestions-list">${suggestions.map(s => `<li>${s}</li>`).join('')}</ul>`
        : '';

    resultsDiv.innerHTML = `
        <div style="text-align:center; margin-bottom:0.5rem; font-size:0.85rem; color:var(--text-secondary);">
            Analyzed: <strong>${fileName}</strong>
        </div>

        <div class="score-section">
            <div class="score-ring-wrap">
                <svg width="130" height="130" viewBox="0 0 130 130">
                    <circle cx="65" cy="65" r="54" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="10"/>
                    <circle cx="65" cy="65" r="54" fill="none" stroke="${color}" stroke-width="10"
                        stroke-dasharray="${circumference}" stroke-dashoffset="${dashOffset}"
                        stroke-linecap="round" style="transition: stroke-dashoffset 1.2s ease;"/>
                </svg>
                <div class="score-text">
                    <span class="score-number" style="color:${color}">${score}</span>
                    <span class="score-label">/ 100</span>
                </div>
            </div>
            <div style="margin-top:0.75rem; font-weight:600; color:${color}; font-size:1rem;">
                ${score >= 85 ? '🎉 ATS Passed!' : score >= 65 ? '⚠️ Needs Improvement' : '❌ Below Standard'}
            </div>
        </div>

        ${pass
            ? `<div class="ats-pass-msg">✅ Your resume passed the ATS check! You can now submit your application.</div>`
            : `<div class="ats-fail-msg">Your resume scored ${score}/100. Minimum 85 required to apply.</div>`
        }

        ${suggestions.length > 0 ? `
        <div style="margin-bottom:0.5rem; font-weight:600; font-size:0.9rem;">💡 Suggestions to Improve:</div>
        ${suggestionsHTML}` : ''}

        <div style="display:flex; gap:0.75rem; margin-top:1.5rem;">
            <button onclick="retryATS()" class="btn btn-outline" style="flex:1;">
                🔄 Upload Different Resume
            </button>
            ${pass
                ? `<button onclick="submitApplication()" class="btn btn-primary" style="flex:1;">
                    ✅ Submit Application
                   </button>`
                : `<button class="btn btn-primary" style="flex:1; opacity:0.4; cursor:not-allowed;" disabled>
                    🔒 Apply Now (Score too low)
                   </button>`
            }
        </div>
    `;
}

function retryATS() {
    document.getElementById('atsUploadSection').style.display = 'block';
    document.getElementById('atsResults').style.display = 'none';
    document.getElementById('atsAnalyzing').style.display = 'none';
    document.getElementById('resumeFile').value = '';
}

function submitApplication() {
    closeATSModal();
    // Show success toast
    const toast = document.createElement('div');
    toast.style.cssText = 'position:fixed;bottom:2rem;right:2rem;background:#10b981;color:white;padding:1rem 1.5rem;border-radius:0.75rem;font-weight:600;z-index:9999;box-shadow:0 10px 30px rgba(16,185,129,0.4);animation:fadeIn 0.3s ease;';
    toast.textContent = '🎉 Application submitted successfully! You will be contacted shortly.';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
}

// ─── 4. Placement Card Loader ─────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.getElementById('placementsGrid');
    if (!grid) return;

    try {
        const placements = await window.apiFetch('GET', '/placements');
        if (!placements || placements.length === 0) {
            grid.innerHTML = '<p style="text-align:center; color: var(--text-secondary); width:100%;">No placements available right now. Check back later!</p>';
            return;
        }

        grid.innerHTML = placements.map(p => {
            const companyName = p.company ? p.company.name : 'Unknown Company';
            const requirements = p.requirement
                ? p.requirement.split(',').filter(r => r.trim()).map(r => `<li>${r.trim()}</li>`).join('')
                : '<li>Basic Programming Knowledge</li>';

            return `
            <article class="job-card">
                <div class="company-header">
                    <h3 class="company-name">${companyName}</h3>
                    <span class="course-tag" style="position:static; background:var(--accent-primary);">Active</span>
                </div>
                <div style="font-size:1rem; font-weight:600; margin-bottom:1rem; color:var(--accent-secondary);">${p.jobRole || 'Software Engineer'}</div>
                <div class="job-details">
                    <div class="detail-item">
                        <span class="detail-label">Location</span>
                        <span class="detail-value">${p.location || 'Remote'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Package</span>
                        <span class="detail-value">${p.packageDetails || 'N/A'}</span>
                    </div>
                </div>
                <h4 style="font-size:0.9rem; margin-bottom:0.5rem; font-weight:600;">Requirements:</h4>
                <ul class="requirements-list">${requirements}</ul>
                <button onclick="openATSModal('${(p.jobRole || 'Software Engineer').replace(/'/g, "\\'")}', '${companyName.replace(/'/g, "\\'")}')"
                    class="btn btn-primary" style="width:100%; margin-top:0.5rem; cursor:pointer;">
                    Apply Now →
                </button>
            </article>`;
        }).join('');
    } catch (err) {
        grid.innerHTML = '<p style="text-align:center; color:red; width:100%;">Failed to fetch placements from server.</p>';
        console.error(err);
    }
});
