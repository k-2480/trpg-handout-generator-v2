<script lang="ts">
    import type { Handout } from "../lib/handout";
    import HandoutForm from "./HandoutForm.svelte";
    import HandoutPreview from "./HandoutPreview.svelte";
    import { progressState } from "../lib/progress.svelte";

    let {
        handout = $bindable(),
        index,
        deleteHandout,
        copyHandout,
    }: {
        handout: Handout;
        index: number;
        deleteHandout: (id: string, index: number) => void;
        copyHandout: (id: string) => void;
    } = $props();
</script>

<div class="handout-row">
    <div class="handout-index-col">
        <p>No. {index + 1}</p>
        <button class="delete" onclick={() => deleteHandout(handout.id, index)} disabled={progressState.inProgress}>
            削除
        </button>
        <button class="copy" onclick={() => copyHandout(handout.id)} disabled={progressState.inProgress}>複製</button>
    </div>

    <div class="input-container">
        <HandoutForm sideName="front" id={handout.id} bind:side={handout.front} />
        <HandoutForm sideName="back" id={handout.id} bind:side={handout.back} />
    </div>

    <div class="output-container">
        <HandoutPreview id={handout.id} sideName="front" side={handout.front} />
        <HandoutPreview id={handout.id} sideName="back" side={handout.back} />
    </div>
</div>

<style>
    .handout-row {
        display: grid;
        grid-template-columns: 5em 1fr 1fr;
        padding: 1rem;
    }
    .input-container {
        display: grid;
        grid-template-columns: 1fr 1fr;
    }
    .output-container {
        display: grid;
        grid-template-columns: 1fr 1fr;
    }

    .handout-index-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 0.5em;

        background-color: #ddd;

        button {
            padding: 0.5em;
            color: #fff;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            margin-bottom: 5px;

            &.delete {
                background-color: #aa3333;

                &:hover {
                    background-color: #ff5555;
                }
            }

            &.copy {
                background-color: #3333aa;

                &:hover {
                    background-color: #5555ff;
                }
            }
        }
    }
</style>
