// Boot: load this file last. Every page runs it, so check what the page contains.

const onPage = id => document.getElementById(id) !== null;

renderIcons();
applyLanguage();
if (onPage('skin-explainer-canvas')) {
    initExplainerCanvas();
    if (currentLang === 'bn') updateVideoSubtitle();
}
initConsultation();
switchAuthTab(authMode);
renderNavbarUser();
renderProductGrid();
updateBagUI();
initPageEffects();
if (onPage('camera-modal')) document.getElementById('camera-modal').addEventListener('close', stopCamera);
if (onPage('video-modal')) {
    document.getElementById('video-modal').addEventListener('close', () => {
        if (isVideoPlaying) toggleVideoPlay();
    });
}
