<script lang="ts">
    import type { Handout } from "./lib/handout";
    import { createDefaultHandout } from "./lib/handout-factory";
    import { saveHandout, openHandout } from "./lib/handout-file";

    import ToolBar from "./components/ToolBar.svelte";
    import HandoutRow from "./components/HandoutRow.svelte";
    import { onMount } from "svelte";
    import { loadAllFonts } from "./lib/fonts";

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

<ToolBar {appName} {save} {open} />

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
