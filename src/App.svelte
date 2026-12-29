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

    const appName = "TRPGハンドアウト生成機";
    let handouts: Handout[] = $state([]);

    const save = () => {
        saveHandout($state.snapshot(handouts));
        console.log("SAVED!");
    };

    const open = async (event: Event) => {
        const target = event.target as HTMLInputElement;
        const file = (target.files as FileList)[0];

        if (!file) {
            console.error("ファイルがありません。");
            return;
        }
        console.log(file.type);
        if (!file.type.startsWith("application/json")) {
            console.error("未対応のファイル形式です。");
            return;
        }

        handouts = await openHandout(file);

        console.log("OPENED!");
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
