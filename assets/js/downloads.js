// App download modal and clinical guide downloads

function openAppDownloadModal(platformName) {
    document.getElementById('app-modal-platform').textContent = platformName;
    openDialog('app-download-modal');
}

function closeAppDownloadModal() {
    closeDialog('app-download-modal');
}

function triggerDirectInstaller() {
    const platform = document.getElementById('app-modal-platform').textContent;
    closeAppDownloadModal();
    showToast(tr('app_starting', { name: platform }));
}

function downloadClinicalGuide(guideNum) {
    const selected = clinicalGuides[guideNum];
    if (!selected) return;

    const blob = new Blob([selected.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = selected.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(tr('downloaded', { name: selected.filename }));
}
