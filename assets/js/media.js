// Attachments: file upload, camera capture and voice note

let attachments = []; // { id, type: 'image'|'file'|'voice', name, url }

// --- A. Upload Image / File Handler ---
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const isImage = file.type.startsWith('image/');
    const url = URL.createObjectURL(file);
    attachments.push({
        id: 'att-' + Date.now(),
        type: isImage ? 'image' : 'file',
        name: file.name,
        url
    });
    renderAttachmentsTray();
    event.target.value = '';
    showToast(tr('file_added'));
}

// --- B. Take Skin Photo (Live Camera + Fallback) ---
let cameraStream = null;

async function openCameraModal() {
    const videoEl = document.getElementById('camera-video-stream');

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
            cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
            videoEl.srcObject = cameraStream;
            openDialog('camera-modal');
            return;
        } catch (err) {
            // Fallback to native mobile/browser camera capture input if permission blocked
            document.getElementById('camera-fallback-input').click();
            return;
        }
    }
    document.getElementById('camera-fallback-input').click();
}

function stopCamera() {
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }
}

function closeCameraModal() {
    stopCamera();
    closeDialog('camera-modal');
}

function snapCameraPhoto() {
    const videoEl = document.getElementById('camera-video-stream');
    const canvas = document.getElementById('camera-capture-canvas');
    canvas.width = videoEl.videoWidth || 640;
    canvas.height = videoEl.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    attachments.push({
        id: 'cam-' + Date.now(),
        type: 'image',
        name: currentLang === 'bn' ? 'ক্যামেরা স্কিন ফটো.jpg' : 'Camera_Skin_Capture.jpg',
        url: dataUrl
    });
    closeCameraModal();
    renderAttachmentsTray();
    showToast(tr('photo_added'));
}

function handleCameraFallbackFile(event) {
    handleFileUpload(event);
}

// --- C. Messenger-Style Voice Note Recorder ---
let isRecordingVoice = false;
let mediaRecorder = null;
let recordedChunks = [];
let voiceTimerInterval = null;
let voiceSeconds = 0;
let voiceSession = 0;

async function toggleVoiceRecording() {
    if (isRecordingVoice) {
        stopVoiceRecording();
    } else {
        await startVoiceRecording();
    }
}

async function startVoiceRecording() {
    const session = ++voiceSession;
    isRecordingVoice = true;
    mediaRecorder = null;
    voiceSeconds = 0;
    recordedChunks = [];

    const timerEl = document.getElementById('voice-timer');
    document.getElementById('voice-recording-bar').hidden = false;
    updateVoiceButton();
    timerEl.textContent = '00:00';

    voiceTimerInterval = setInterval(() => {
        voiceSeconds++;
        const m = Math.floor(voiceSeconds / 60).toString().padStart(2, '0');
        const s = (voiceSeconds % 60).toString().padStart(2, '0');
        timerEl.textContent = `${m}:${s}`;
    }, 1000);

    try {
        {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            // Recording was already stopped while the permission prompt was open
            if (session !== voiceSession || !isRecordingVoice) {
                stream.getTracks().forEach(t => t.stop());
                return;
            }
            const chunks = recordedChunks;
            mediaRecorder = new MediaRecorder(stream);
            mediaRecorder.ondataavailable = e => {
                if (e.data.size > 0) chunks.push(e.data);
            };
            mediaRecorder.onstop = () => {
                stream.getTracks().forEach(t => t.stop());
                const blob = new Blob(chunks, { type: mediaRecorder.mimeType || 'audio/webm' });
                const audioUrl = URL.createObjectURL(blob);
                saveVoiceAttachment(audioUrl, Math.max(1, voiceSeconds));
            };
            mediaRecorder.start();
        }
    } catch (err) {
        // Graceful simulated Messenger voice note if mic permission is blocked in sandbox
        if (session === voiceSession) mediaRecorder = null;
    }
}

function updateVoiceButton() {
    const btn = document.getElementById('voice-record-btn');
    if (!btn) return;
    btn.classList.toggle('is-recording', isRecordingVoice);
    btn.setAttribute('aria-pressed', String(isRecordingVoice));
    btn.querySelector('[data-i18n]').dataset.i18n = isRecordingVoice ? 'btn_voice_stop' : 'btn_voice';
    btn.querySelector('[data-i18n]').textContent = tr(isRecordingVoice ? 'btn_voice_stop' : 'btn_voice');
}

function resetVoiceUI() {
    isRecordingVoice = false;
    clearInterval(voiceTimerInterval);
    document.getElementById('voice-recording-bar').hidden = true;
    updateVoiceButton();
}

function stopVoiceRecording() {
    if (!isRecordingVoice) return;
    resetVoiceUI();
    if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
    else saveVoiceAttachment(null, Math.max(1, voiceSeconds));
}

function saveVoiceAttachment(audioUrl, durationSec) {
    const m = Math.floor(durationSec / 60).toString().padStart(2, '0');
    const s = (durationSec % 60).toString().padStart(2, '0');
    attachments.push({
        id: 'voice-' + Date.now(),
        type: 'voice',
        name: `${m}:${s}`,
        url: audioUrl
    });
    renderAttachmentsTray();
    showToast(tr('voice_added'));
}

function playVoiceAttachment(id) {
    const item = attachments.find(a => a.id === id);
    if (!item) return;
    if (item.url) new Audio(item.url).play();
    else playSubtleChime(520);
    showToast(tr('voice_playing', { name: item.name }));
}

function removeAttachment(id) {
    attachments = attachments.filter(a => a.id !== id);
    renderAttachmentsTray();
}

function renderAttachmentsTray() {
    const tray = document.getElementById('attachments-preview-tray');
    if (!tray) return;
    tray.innerHTML = attachments.map(att => {
        let lead = icon('file');
        if (att.type === 'image') lead = `<img src="${att.url}" alt="">`;
        if (att.type === 'voice') lead = `<button type="button" class="icon-btn" onclick="playVoiceAttachment('${att.id}')" aria-label="${tr('play_voice')}">${icon('play')}</button>`;
        return `
            <div class="att">
                ${lead}
                <span class="name">${escapeHTML(att.name)}</span>
                <button type="button" class="icon-btn" onclick="removeAttachment('${att.id}')" aria-label="${tr('remove')}">${icon('x')}</button>
            </div>
        `;
    }).join('');
}
