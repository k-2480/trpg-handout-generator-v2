<script lang="ts">
    import { exportState } from "../lib/export/export-state.svelte";
    import { importState } from "../lib/import-state.svelte";

    type Props = {
        save: () => void;
        open: (event: Event) => void;
        exportForUdonarium: () => void;
        appName: string;
    };
    let props: Props = $props();
</script>

<header>
    <h1>{props.appName}</h1>
    <input type="file" onchange={props.open} />
    {#if importState.isImporting}
        <span>
            <span>{importState.message}</span>
            <span class="loading-animation"></span>
        </span>
    {/if}
    <button onclick={props.save}>保存</button>
    <button onclick={props.exportForUdonarium} disabled={exportState.isExporting}>Udonarium用にエクスポート</button>
    {#if exportState.isExporting}
        <div>
            <span>{exportState.exportMessage}</span>
            <progress value={exportState.progress} max="100"></progress>
        </div>
    {/if}
</header>
