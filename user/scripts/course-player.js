document.addEventListener('DOMContentLoaded', () => {
    // Mock Data for the Course (similar to the image provided)
    const courseData = [
        {
            title: "Module 1: Introduction to Java",
            duration: "1h 45m",
            lessons: [
                { id: 1, title: "Course Introduction", duration: "10:05", video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
                { id: 2, title: "Setting up the Environment", duration: "15:30", video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
                { id: 3, title: "Your First Java Program", duration: "20:00", video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" }
            ]
        },
        {
            title: "Module 2: Programming Basics",
            duration: "2h 30m",
            lessons: [
                { id: 4, title: "Variables and Data Types", duration: "18:45", video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
                { id: 5, title: "Control Flow (If/Else)", duration: "22:10", video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
                { id: 6, title: "Loops (For, While)", duration: "25:00", video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" }
            ]
        },
        {
            title: "Module 3: Object Oriented Programming",
            duration: "3h 15m",
            lessons: [
                { id: 7, title: "Classes and Objects", duration: "30:00", video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
                { id: 8, title: "Inheritance", duration: "28:15", video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4" },
                { id: 9, title: "Polymorphism", duration: "35:00", video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4" }
            ]
        },
        {
            title: "Module 4: Data Structures",
            duration: "4h 00m",
            lessons: [
                { id: 10, title: "Arrays and ArrayLists", duration: "40:00", video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" },
                { id: 11, title: "LinkedLists", duration: "45:00", video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4" }
            ]
        },
        {
            title: "Module 5: Advanced Java",
            duration: "40h 12m",
            lessons: [
                { id: 12, title: "Streams API", duration: "55:00", video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4" }
            ]
        }
    ];

    const contentContainer = document.getElementById('courseContent');
    const mainVideo = document.getElementById('mainVideo');
    const lessonTitle = document.getElementById('lessonTitle');

    // State
    let currentLessonId = 1;

    // Render Sidebar
    function renderSidebar() {
        contentContainer.innerHTML = '';

        courseData.forEach((module, moduleIdx) => {
            const moduleEl = document.createElement('div');
            moduleEl.className = `module-item ${moduleIdx === 0 ? 'active' : ''}`; // Expand first by default

            // Header
            const header = document.createElement('div');
            header.className = 'module-header';
            header.innerHTML = `
                <div>
                    <div class="module-title">${module.title}</div>
                    <div class="module-meta">${module.lessons.length} lessons • ${module.duration}</div>
                </div>
                <span>⌄</span>
            `;

            header.addEventListener('click', () => {
                moduleEl.classList.toggle('active');
                // Optional: Rotate arrow
            });

            // Lesson List
            const list = document.createElement('div');
            list.className = 'lesson-list';

            module.lessons.forEach(lesson => {
                const item = document.createElement('div');
                item.className = `lesson-item ${lesson.id === currentLessonId ? 'active' : ''}`;
                item.innerHTML = `
                    <div class="lesson-icon">${lesson.id === currentLessonId ? '▶' : '📄'}</div>
                    <div class="lesson-info">
                        <div class="lesson-title">${lesson.title}</div>
                        <div class="lesson-duration">${lesson.duration}</div>
                    </div>
                `;

                item.addEventListener('click', (e) => {
                    e.stopPropagation();
                    loadLesson(lesson);
                });

                list.appendChild(item);
            });

            moduleEl.appendChild(header);
            moduleEl.appendChild(list);
            contentContainer.appendChild(moduleEl);
        });
    }

    function loadLesson(lesson) {
        currentLessonId = lesson.id;

        // Update Video
        // Note: In a real app, you might want to save current time or auth token
        mainVideo.src = lesson.video;
        mainVideo.play();

        // Update Title
        lessonTitle.textContent = lesson.title;

        // Re-render sidebar to update active state
        renderSidebar();
    }

    // Tab Logic
    const tabs = document.querySelectorAll('.tab-btn');
    const tabContent = document.querySelector('.tab-content');

    const tabData = {
        'Overview': `
            <h3 style="margin-bottom: 1rem;">About this lesson</h3>
            <p style="color: var(--text-secondary); line-height: 1.6;">
                Welcome to the Full Stack Web Development course! In this introductory lesson, we'll go over the course curriculum, the technologies we'll be learning (HTML, CSS, JS, React, Node), and how to get the most out of your learning journey.
            </p>
        `,
        'Q&A': `
            <h3 style="margin-bottom: 1rem;">Discussion (3)</h3>
            <div class="chat-msg" style="margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem;">
                <strong>Alex M.</strong> <span style="font-size:0.8rem; color:var(--text-secondary);">2 hours ago</span>
                <p>Is this course suitable for complete beginners?</p>
                <p style="margin-top:0.5rem; padding-left:1rem; border-left: 2px solid var(--accent-primary); color:var(--text-secondary);">
                    <strong>Instructor:</strong> Yes! We start from scratch.
                </p>
            </div>
             <div class="chat-msg">
                <strong>Sarah K.</strong> <span style="font-size:0.8rem; color:var(--text-secondary);">1 day ago</span>
                <p>Will we build a real project?</p>
            </div>
        `,
        'Notes': `
             <h3 style="margin-bottom: 1rem;">My Notes</h3>
             <textarea id="notesArea" class="input-field" rows="5" placeholder="Type your notes here... this will be saved to your local storage." style="width:100%; background:var(--bg-secondary); color:white; border:1px solid var(--border-color); padding:1rem; border-radius:0.5rem;"></textarea>
             <button id="saveNotesBtn" class="btn btn-primary" style="margin-top:1rem;">Save Notes</button>
        `,
        'Reviews': `
            <h3 style="margin-bottom: 1rem;">Reviews</h3>
            <div style="display:flex; align-items:center; gap:0.5rem; margin-bottom:1rem;">
                <span style="font-size:2rem; font-weight:bold; color:var(--accent-primary);">4.8</span>
                <span style="color:#fbbf24;">★★★★★</span>
                <span style="color:var(--text-secondary);">(1,240 ratings)</span>
            </div>
            <p><strong>Great course!</strong> - The explanation is very clear.</p>
        `
    };

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all
            tabs.forEach(t => t.classList.remove('active'));
            // Add active to clicked
            tab.classList.add('active');

            // Update content
            const tabName = tab.textContent.trim();
            if (tabData[tabName]) {
                tabContent.innerHTML = tabData[tabName];
            }
        });
    });

    // Event Delegation for Dynamic Content (Save Notes)
    tabContent.addEventListener('click', (e) => {
        if (e.target && e.target.id === 'saveNotesBtn') {
            const notes = document.getElementById('notesArea').value;
            // Simulate saving
            localStorage.setItem('course_notes', notes);

            if (window.showToast) {
                window.showToast('Notes saved successfully!');
            } else {
                alert('✓ Notes saved successfully!');
            }
        }
    });

    // Initial Render
    renderSidebar();
});
