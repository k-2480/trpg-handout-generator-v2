export const importState = $state({
    isImporting: false,
    message: ""
});

export function startImportProgress(message: string) {
    importState.isImporting = true;
    importState.message = message;
}

export function endImportProgress() {
    importState.isImporting = false;
    importState.message = "";
}
