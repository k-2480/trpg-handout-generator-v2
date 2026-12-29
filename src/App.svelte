<script lang="ts">
    import type { Handout } from "./lib/handout";

    import { onMount, tick } from "svelte";
    import { createDefaultHandout } from "./lib/handout-factory";
    import { saveHandout, openHandout } from "./lib/handout-file";
    import { loadAllFonts } from "./lib/fonts";
    import { exportHandoutForUdonarium } from "./lib/export/handout-exporter";

    import ToolBar from "./components/ToolBar.svelte";
    import HandoutRow from "./components/HandoutRow.svelte";
    import { exportState } from "./lib/export/export-state.svelte";
    import { startProgress, endProgress } from "./lib/progress.svelte";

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

            startProgress("読み込み中");

            const loadedHandouts = await openHandout(file);
            if (loadedHandouts.length === 0) return;

            handouts = loadedHandouts;

            console.log("OPENED!");
        } catch (error) {
            console.error(error);
            alert(`取り込みが失敗しました：${error}`);
        } finally {
            endProgress();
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

    const deleteHandout = async (id: string, index: number) => {
        if (!confirm(`No.${index + 1} のハンドアウトを削除しますか？`)) {
            return;
        }
        try {
            startProgress(`ハンドアウト No.${index + 1} を削除中です`);

            // 画面更新待機用
            await new Promise<void>((resolve) => setTimeout(resolve, 0));

            handouts = handouts.filter((handout) => handout.id !== id);
        } finally {
            endProgress();
        }
    };

    const copyHandout = async (id: string) => {
        const index = handouts.findIndex((handout) => handout.id === id);
        if (index === -1) return;

        try {
            startProgress(`ハンドアウトを複製しています`);

            // 画面更新待機用
            await new Promise<void>((resolve) => setTimeout(resolve, 0));

            const copiedHandout = $state.snapshot(handouts[index]);
            copiedHandout.id = crypto.randomUUID();

            handouts.splice(index + 1, 0, copiedHandout);
        } finally {
            endProgress();
        }
    };

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
        event.preventDefault();
    };

    onMount(() => {
        loadAllFonts();
    });
</script>

<ToolBar {save} {open} {exportForUdonarium} {addHandout} handoutNum={handouts.length} />

<div class="handout-list">
    {#if handouts.length === 0}
        <div class="handout-row flex-center">
            <button onclick={addHandout}>「ハンドアウト新規作成」からハンドアウトを追加してください。</button>
        </div>
    {/if}
    {#each handouts as handout, index (handout.id)}
        <HandoutRow bind:handout={handouts[index]} {index} {deleteHandout} {copyHandout} />
    {/each}
</div>

<svelte:window onbeforeunload={handleBeforeUnload} />

<style>
    .flex-center {
        display: flex;
        justify-content: center;
        align-items: center;
        button {
            font-size: 32px;
            background-color: white;
            color: #ccc;

            border: 5px dashed #ccc;
            border-radius: 20px;

            margin: 15px;
            padding: 20px;
        }
    }
</style>
