export const progressState = $state({
    inProgress: false,
    message: ""
});

export function startProgress(message: string) {
    progressState.inProgress = true;
    progressState.message = message;
}

export function endProgress() {
    progressState.inProgress = false;
    progressState.message = "";
}
