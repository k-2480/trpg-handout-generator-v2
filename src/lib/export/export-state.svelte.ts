export const exportState = $state({
    isExporting: false,
    progress: 0,
    maxCount: 100,
    exportMessage: ""
});

export function startExportProgress(max: number, message: string) {
    exportState.progress = 0;
    exportState.exportMessage = message;
    exportState.maxCount = max;
    exportState.isExporting = true;
}

export function endExportProgress() {
    exportState.progress = 0;
    exportState.exportMessage = "";
    exportState.isExporting = false;
}

export function incrementProgressCount() {
    const step = 100 / exportState.maxCount;
    exportState.progress += step;
}
