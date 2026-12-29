<script lang="ts">
    import { exportState } from "../lib/export/export-state.svelte";
    import { progressState } from "../lib/progress.svelte";

    type Props = {
        save: () => void;
        open: (event: Event) => void;
        exportForUdonarium: () => void;
        addHandout: () => void;
        handoutNum: number;
    };
    let props: Props = $props();

    let fileInput: HTMLInputElement;
</script>

<header class="toolbar">
    <div class="full">
        <h1>TRPGハンドアウト生成機<span class="red">V</span>2</h1>
        {#if progressState.inProgress}
            <div class="progress">
                <span>{progressState.message}</span>
                <span class="loading-animation"></span>
            </div>
        {/if}
        {#if exportState.isExporting}
            <div class="progress">
                <span>{exportState.exportMessage}</span>
                <progress value={exportState.progress} max="100"></progress>
            </div>
        {/if}
    </div>
    <div class="left">
        <button onclick={props.addHandout} disabled={progressState.inProgress}>ハンドアウト新規追加 ＋</button>
        <span id="handout-count">総ハンドアウト数：{props.handoutNum}</span>
    </div>
    <div class="right">
        <!-- 読み込み -->
        <div>
            <input id="open-handout" bind:this={fileInput} type="file" onchange={props.open} accept=".json" hidden />
            <button onclick={() => fileInput.click()} disabled={progressState.inProgress}>ファイルから開く</button>
        </div>
        <!-- 保存 -->
        <div>
            <button onclick={props.save} disabled={progressState.inProgress}>ファイルに保存</button>
        </div>
        <!-- エクスポート -->
        <div>
            <button onclick={props.exportForUdonarium} disabled={exportState.isExporting || progressState.inProgress}>
                Udonarium用にエクスポート
            </button>
        </div>
    </div>
</header>

<style>
    h1 {
        color: #aaa;
    }
    span.red {
        color: rgb(172, 0, 0);
        margin-left: 0.25em;
    }
    .toolbar {
        position: sticky;
        background-color: rgba(0 0 0 / 0.9);
        z-index: 9999;
        color: #eee;
        top: 0;
        display: flex;
        flex-wrap: wrap;
        padding-bottom: 0.5em;
        height: 75px;

        button {
            border: none;
            padding: 0.5em;
            margin: 0 0.5em 0 0.5em;
            background-color: #ddd;
            border-radius: 5px;
            cursor: pointer;

            &:active {
                background-color: #ccc;
            }
        }

        .full {
            flex-basis: 100%;

            display: flex;
            align-items: center;

            h1 {
                font-size: 24px;
                margin: 0;
                margin-bottom: 5px;
                margin-left: 8px;
            }

            .progress {
                display: flex;
                align-items: center;
                margin-left: auto;
                padding-right: 1em;
            }
        }

        .right {
            margin-left: auto;
            display: flex;
        }

        progress {
            margin-left: 5px;
        }
    }
    #handout-count {
        font-size: small;
        padding: 0.5em;
    }
    .loading-animation {
        display: inline-block;
        width: 1.5em;
        height: 1.5em;
        border-radius: 50%;
        border: 0.25em solid #ccc;
        border-top-color: #333;
        margin-left: 5px;

        animation: spinner 1s linear infinite;
    }
    @keyframes spinner {
        to {
            transform: rotate(360deg);
        }
    }
</style>
