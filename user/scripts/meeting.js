// Live Class Logic

document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const lobby = document.getElementById('lobby');
    const meetingRoom = document.getElementById('meetingRoom');
    const joinBtn = document.getElementById('joinBtn');

    // Video Elements
    const previewVideo = document.getElementById('previewVideo');
    const localVideo = document.getElementById('localVideo');
    const previewPlaceholder = document.getElementById('previewPlaceholder');
    const localPlaceholder = document.getElementById('localPlaceholder');

    // Buttons - Lobby
    const preMuteBtn = document.getElementById('preMuteBtn');
    const preVideoBtn = document.getElementById('preVideoBtn');

    // Buttons - Meeting
    const muteBtn = document.getElementById('muteBtn');
    const videoBtn = document.getElementById('videoBtn');
    const screenShareBtn = document.getElementById('screenShareBtn');
    const chatToggle = document.getElementById('chatToggle');
    const endCallBtn = document.getElementById('endCallBtn');

    // Sidebar
    const sidebar = document.getElementById('sidebar');
    const closeSidebar = document.getElementById('closeSidebar');
    const chatInput = document.getElementById('chatInput');
    const sendChatBtn = document.getElementById('sendChatBtn');
    const chatContainer = document.getElementById('chatContainer');

    // State
    let isMuted = false;
    let isVideoOff = false;
    let stream = null;

    // Initialize Camera
    async function initCamera() {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            previewVideo.srcObject = stream;
            localVideo.srcObject = stream;

            // Initial State Update
            previewVideo.style.display = 'block';
            previewPlaceholder.style.display = 'none';
        } catch (err) {
            console.error("Error accessing media devices:", err);
            // Fallback for when camera access is denied or unavailable
            isVideoOff = true;
            updateVideoState();
            alert("Could not access camera/microphone. Please check permissions.");
        }
    }

    // Toggle Audio
    function toggleAudio() {
        isMuted = !isMuted;

        // Update stream tracks
        if (stream) {
            stream.getAudioTracks().forEach(track => track.enabled = !isMuted);
        }

        // Update Icons
        const icon = isMuted ? '🔇' : '🎤';
        const bg = isMuted ? '#ef4444' : '#334155';

        [preMuteBtn, muteBtn].forEach(btn => {
            if (btn) {
                btn.innerText = icon;
                if (!btn.classList.contains('control-btn')) return; // skip if generic
                btn.style.background = isMuted ? '#ef4444' : '#334155';
            }
        });
    }

    // Toggle Video
    function toggleVideo() {
        isVideoOff = !isVideoOff;

        // Update stream tracks
        if (stream) {
            stream.getVideoTracks().forEach(track => track.enabled = !isVideoOff);
        }

        updateVideoState();
    }

    function updateVideoState() {
        // Icons
        const icon = isVideoOff ? '🚫' : '📷';
        const bg = isVideoOff ? '#ef4444' : '#334155';

        [preVideoBtn, videoBtn].forEach(btn => {
            if (btn) {
                btn.innerText = icon;
                btn.style.background = isVideoOff ? '#ef4444' : '#334155';
            }
        });

        // Visibility
        if (isVideoOff) {
            previewVideo.style.display = 'none';
            previewPlaceholder.style.display = 'flex';
            localVideo.style.display = 'none';
            localPlaceholder.style.display = 'flex';
        } else {
            previewVideo.style.display = 'block';
            previewPlaceholder.style.display = 'none';
            localVideo.style.display = 'block';
            localPlaceholder.style.display = 'none';
        }
    }

    // Join Meeting
    joinBtn.addEventListener('click', () => {
        lobby.style.display = 'none';
        meetingRoom.style.display = 'flex';
        // Sync states from lobby
    });

    // Event Listeners
    preMuteBtn.addEventListener('click', toggleAudio);
    muteBtn.addEventListener('click', toggleAudio);

    preVideoBtn.addEventListener('click', toggleVideo);
    videoBtn.addEventListener('click', toggleVideo);

    endCallBtn.addEventListener('click', () => {
        if (confirm("Are you sure you want to leave the class?")) {
            window.location.href = 'home.html';
        }
    });

    // Screen Share Logic
    screenShareBtn.addEventListener('click', async () => {
        try {
            const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });

            // Apply to local video
            localVideo.srcObject = screenStream;

            // Handle "Stop Sharing" via browser UI
            screenStream.getVideoTracks()[0].onended = () => {
                // Revert to camera
                localVideo.srcObject = stream;
            };
        } catch (err) {
            console.error("Error sharing screen:", err);
        }
    });

    // Sidebar Logic (Chat & Participants)
    const participantsToggle = document.getElementById('participantsToggle');
    const sidebarTitle = document.querySelector('.sidebar-header h3');
    const chatInputArea = document.querySelector('.chat-input-area');

    function openSidebar(mode) {
        sidebar.classList.add('open');

        if (mode === 'chat') {
            sidebarTitle.textContent = 'In-Call Messages';
            chatContainer.style.display = 'block';
            chatInputArea.style.display = 'flex';
            // Hide participants if we added a container (cleaning up)
            const pList = document.getElementById('participantsList');
            if (pList) pList.style.display = 'none';
        } else if (mode === 'participants') {
            sidebarTitle.textContent = 'Participants (4)';
            chatContainer.style.display = 'none';
            chatInputArea.style.display = 'none';

            // Show/Create Participants List
            let pList = document.getElementById('participantsList');
            if (!pList) {
                pList = document.createElement('div');
                pList.id = 'participantsList';
                pList.className = 'sidebar-content';
                pList.innerHTML = `
                    <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1rem;">
                        <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" style="width:32px; height:32px; border-radius:50%;">
                        <div>
                            <div style="font-weight:600;">Prof. Adarsh</div>
                            <div style="font-size:0.8rem; color:var(--text-secondary);">Host</div>
                        </div>
                    </div>
                    <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1rem;">
                         <div style="width:32px; height:32px; border-radius:50%; background:var(--accent-primary); display:flex; align-items:center; justify-content:center; font-weight:bold;">Y</div>
                        <div>
                            <div style="font-weight:600;">You</div>
                        </div>
                    </div>
                `;
                sidebar.insertBefore(pList, chatInputArea);
            }
            pList.style.display = 'block';
        }
    }

    chatToggle.addEventListener('click', () => openSidebar('chat'));
    participantsToggle.addEventListener('click', () => openSidebar('participants'));

    closeSidebar.addEventListener('click', () => {
        sidebar.classList.remove('open');
    });

    // Chat Functionality
    function sendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-msg';
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        msgDiv.innerHTML = `
            <strong>You</strong> <span class="time-stamp">${time}</span>
            <p>${text}</p>
        `;

        chatContainer.appendChild(msgDiv);
        chatInput.value = '';
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    sendChatBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // Initialize
    initCamera();
});
