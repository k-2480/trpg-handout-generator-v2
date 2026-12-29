<script lang="ts">
    import type { Handout } from "./lib/handout";

    import { onMount } from "svelte";
    import { createDefaultHandout } from "./lib/handout-factory";
    import { saveHandout, openHandout } from "./lib/handout-file";
    import { loadAllFonts } from "./lib/fonts";
    import { exportHandoutForUdonarium } from "./lib/export/handout-exporter";

    import ToolBar from "./components/ToolBar.svelte";
    import HandoutRow from "./components/HandoutRow.svelte";
    import { exportState } from "./lib/export/export-state.svelte";
    import { startImportProgress, endImportProgress } from "./lib/import-state.svelte";

    const appName = "TRPGハンドアウト生成機";

    const maxUploadFileSize = 5 * 1024 * 1024;
    const errorMessage = {
        fileNotFount: "ファイルがありません。",
        unsupportedFileFormat: "未対応のファイル形式です。",
        fileSizeExceeded: "最大ファイルサイズ（5MB）を超過しています。",
    };

    let handouts: Handout[] = $state([]);

    const save = () => {
        saveHandout($state.snapshot(handouts));
        console.log("SAVED!");
    };

    const open = async (event: Event) => {
        const target = event.target as HTMLInputElement;
        const file = (target.files as FileList)[0];

        startImportProgress("読み込み中です。");

        try {
            if (!file) {
                console.error(errorMessage.fileNotFount);
                alert(errorMessage.fileNotFount);

                target.value = "";

                return;
            }
            console.log(file.type);
            if (!file.type.startsWith("application/json")) {
                console.error(errorMessage.unsupportedFileFormat);
                alert(errorMessage.unsupportedFileFormat);

                target.value = "";

                return;
            }
            if (file.size > maxUploadFileSize) {
                console.error(errorMessage.fileSizeExceeded);
                alert(errorMessage.fileSizeExceeded);

                target.value = "";

                return;
            }

            const loadedHandouts = await openHandout(file);
            if (loadedHandouts.length === 0) return;

            handouts = loadedHandouts;

            console.log("OPENED!");
        } catch (error) {
            console.error(error);
            alert(`取り込みが失敗しました：${error}`);
        } finally {
            endImportProgress();
        }
    };

    const exportForUdonarium = () => {
        if (exportState.isExporting) return;
        console.log("export");
        exportHandoutForUdonarium($state.snapshot(handouts));
    };

    const addHandout = () => {
        handouts.push(createDefaultHandout());
    };

    const deleteHandout = (id: string) => {
        handouts = handouts.filter((handout) => handout.id !== id);
    };

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
        event.preventDefault();
    };

    onMount(() => {
        loadAllFonts();
    });
</script>

<ToolBar {appName} {save} {open} {exportForUdonarium} />

<div class="handout-list">
    {#each handouts as handout, index (handout.id)}
        <HandoutRow bind:handout={handouts[index]} {index} {deleteHandout} />
    {/each}
</div>

<button onclick={addHandout}>ハンドアウト追加 ＋</button>

<svelte:window onbeforeunload={handleBeforeUnload} />

<style>
    .handout-list {
        border: 1px solid gray;
        padding: 1px;
    }
</style>
