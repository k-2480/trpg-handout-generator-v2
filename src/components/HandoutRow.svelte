<script lang="ts">
    import type { Handout } from "../lib/handout";
    import HandoutForm from "./HandoutForm.svelte";
    import HandoutPreview from "./HandoutPreview.svelte";

    let {
        handout = $bindable(),
        index,
        deleteHandout,
    }: { handout: Handout; index: number; deleteHandout: (id: string) => void } = $props();
</script>

<div class="handout-row">
    <div class="handout-index-col">
        <p>No. {index + 1}</p>
        <button onclick={() => deleteHandout(handout.id)}>削除</button>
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

        background-color: #eee;

        button {
            padding: 0.5em;
            background-color: #aa3333;
            color: #fff;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }
        button:hover {
            background-color: #ff5555;
        }
    }
</style>
