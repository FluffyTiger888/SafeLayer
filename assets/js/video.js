// Canvas-based "How to determine your skin type" explainer

const videoDuration = 40; // 40 seconds interactive clinical film
let videoTime = 0;
let isVideoPlaying = false;
let videoAudioEnabled = true;
let lastFrameTimestamp = null;
let activeChapterIndex = 0;

function setIcon(id, name) {
    document.getElementById(id).innerHTML = icon(name);
}

function toggleVideoPlay() {
    isVideoPlaying = !isVideoPlaying;
    document.getElementById('video-center-play').classList.toggle('is-hidden', isVideoPlaying);
    setIcon('video-play-btn', isVideoPlaying ? 'pause' : 'play');
    if (isVideoPlaying) {
        lastFrameTimestamp = performance.now();
        playSubtleChime(440);
    }
}

// Scroll to the guide and start it (never pauses a video that is already playing)
function watchGuide() {
    // The consultation page shows the guide in a popup, the home page already has it
    if (document.getElementById('video-modal')) openDialog('video-modal');
    else document.getElementById('video-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (!isVideoPlaying) toggleVideoPlay();
}

function openGuide(chapter) {
    jumpToChapter(chapter);
    watchGuide();
}

function stepChapter(delta) {
    const total = videoChapters.length;
    jumpToChapter((activeChapterIndex + delta + total) % total);
}

function toggleVideoAudio() {
    videoAudioEnabled = !videoAudioEnabled;
    setIcon('video-audio-btn', videoAudioEnabled ? 'volume' : 'mute');
}

function jumpToChapter(index) {
    videoTime = videoChapters[index].start + 0.1;
    updateVideoUI();
    if (!isVideoPlaying) toggleVideoPlay();
}

function seekVideo(value) {
    videoTime = Math.min(videoDuration - 0.05, Number(value));
    updateVideoUI();
}

let audioContext = null;
function playSubtleChime(freq = 440) {
    if (!videoAudioEnabled) return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioContext = audioContext || new AudioCtx();
        const ctx = audioContext;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.03, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.45);
    } catch (e) {}
}

function updateVideoSubtitle() {
    const chap = videoChapters[activeChapterIndex];
    const subEl = document.getElementById('video-subtitle-text');
    if (subEl && chap) {
        subEl.textContent = currentLang === 'bn' ? chap.bnSub : chap.enSub;
    }
}

function updateVideoUI() {
    const seek = document.getElementById('video-seek');
    seek.value = videoTime;
    seek.style.setProperty('--fill', `${(videoTime / videoDuration) * 100}%`);

    const curSec = Math.floor(videoTime).toString().padStart(2, '0');
    document.getElementById('video-time-display').textContent = `00:${curSec} / 00:${videoDuration}`;

    const newChap = Math.min(3, Math.floor(videoTime / 10));
    if (newChap !== activeChapterIndex) {
        activeChapterIndex = newChap;
        if (isVideoPlaying) playSubtleChime(480 + newChap * 40);
        updateVideoSubtitle();
    }

    document.querySelectorAll('.video-chap-btn').forEach((btn, idx) => {
        btn.classList.toggle('is-active', idx === activeChapterIndex);
    });
}

function initExplainerCanvas() {
    const canvas = document.getElementById('skin-explainer-canvas');
    const ctx = canvas.getContext('2d');

    function render(now) {
        if (isVideoPlaying) {
            if (lastFrameTimestamp) {
                // The frame time can be earlier than the click that started playback, so never go backwards
                videoTime += Math.max(0, now - lastFrameTimestamp) / 1000;
                if (videoTime >= videoDuration) {
                    videoTime = 0;
                    toggleVideoPlay();
                }
                updateVideoUI();
            }
            lastFrameTimestamp = now;
        } else {
            lastFrameTimestamp = null;
        }

        // Draw at screen resolution so the picture stays sharp on phones
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const t = now * 0.001;

        // Bright Sunlit Alabaster Studio Background
        ctx.fillStyle = '#FBEDE5';
        ctx.fillRect(0, 0, w, h);

        // Subtle Botanical Sage Grid Lines
        ctx.strokeStyle = 'rgba(138, 113, 72, 0.08)';
        ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 36) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = 0; y < h; y += 36) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }

        const cx = w * 0.5;
        const cy = h * 0.56;
        const scale = Math.max(0.7, Math.min(1.5, (h - 50) / 200));
        const chap = videoChapters[activeChapterIndex];

        // Top Chapter Header inside Canvas
        ctx.fillStyle = '#1B1714';
        ctx.font = '700 12px "Plus Jakarta Sans", "Hind Siliguri", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(currentLang === 'bn' ? chap.bnTitle : chap.enTitle, cx, 28);

        // Stylized Facial Diagnostic Contour
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(scale, scale);

        // Outer Aura Ring
        const pulse = 1 + Math.sin(t * 2.5) * 0.03;
        ctx.beginPath();
        ctx.ellipse(0, 0, 74 * pulse, 96 * pulse, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(138, 113, 72, 0.22)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Face Outline
        ctx.beginPath();
        ctx.ellipse(0, 0, 58, 78, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(138, 113, 72, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Chapter-Specific Visual Animation
        if (activeChapterIndex === 0) {
            for (let i = 0; i < 6; i++) {
                const angle = (i / 6) * Math.PI * 2 + t;
                const dx = Math.cos(angle) * 86;
                const dy = Math.sin(angle) * 60;
                ctx.beginPath();
                ctx.arc(dx, dy, 4, 0, Math.PI * 2);
                ctx.fillStyle = '#1B1714';
                ctx.fill();
            }
            ctx.fillStyle = '#1B1714';
            ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
            ctx.fillText('30:00 MIN', 0, 52);
        } else if (activeChapterIndex === 1) {
            ctx.beginPath();
            ctx.arc(-22, -5, 22 + Math.sin(t * 3) * 3, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(217, 155, 38, 0.25)';
            ctx.fill();

            ctx.beginPath();
            ctx.arc(22, -5, 22, 0, Math.PI * 2);
            ctx.strokeStyle = '#FF6A13';
            ctx.setLineDash([3, 3]);
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.fillStyle = '#9A6700';
            ctx.font = '600 10px "Plus Jakarta Sans", "Hind Siliguri", sans-serif';
            ctx.fillText(currentLang === 'bn' ? 'তৈলাক্ত' : 'OILY', -24, 34);
            ctx.fillStyle = '#B0664D';
            ctx.fillText(currentLang === 'bn' ? 'শুষ্ক' : 'DRY', 24, 34);
        } else if (activeChapterIndex === 2) {
            ctx.fillStyle = 'rgba(255, 106, 19, 0.35)';
            ctx.fillRect(-32, -45, 64, 18);
            ctx.fillRect(-10, -27, 20, 68);
            ctx.fillStyle = '#1B1714';
            ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
            ctx.fillText('T-ZONE SEBUM', 0, 58);
        } else {
            ctx.beginPath();
            ctx.arc(-22, 6, 12 + Math.sin(t * 4) * 2, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 106, 19, 0.35)';
            ctx.fill();

            ctx.beginPath();
            ctx.arc(22, 6, 12, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(138, 113, 72, 0.25)';
            ctx.fill();

            ctx.fillStyle = '#B0664D';
            ctx.font = '600 10px "Plus Jakarta Sans", "Hind Siliguri", sans-serif';
            ctx.fillText(currentLang === 'bn' ? 'সংবেদনশীল' : 'SENSITIVE', -28, 38);
            ctx.fillStyle = '#1B1714';
            ctx.fillText(currentLang === 'bn' ? 'স্বাভাবিক' : 'NORMAL', 26, 38);
        }

        ctx.restore();
        requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
}
