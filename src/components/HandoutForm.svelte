<script lang="ts">
    import { type HandoutSide, BackgroundPattern } from "../lib/handout";
    import { fonts, loadAllFonts } from "../lib/fonts";

    let { sideName, id, side = $bindable() }: { sideName: "front" | "back"; id: string; side: HandoutSide } = $props();

    const caption = $derived(sideName === "front" ? "オモテ" : "ウラ");
    const patterns = Object.values(BackgroundPattern);

    loadAllFonts();
</script>

<div class="input-forms">
    <p>{caption}</p>

    <label for="handout-{id}-{sideName}-title">ハンドアウトタイトル</label>
    <input type="text" id="handout-{id}-{sideName}-title" bind:value={side.title.value} />
    <label for="handout-{id}-{sideName}-title-color">ハンドアウトタイトル文字色</label>
    <input type="color" id="handout-{id}-{sideName}-title-color" bind:value={side.title.color} />

    <label for="handout-{id}-{sideName}-heading">見出し</label>
    <input type="text" id="handout-{id}-{sideName}-heading" bind:value={side.heading.value} />
    <label for="handout-{id}-{sideName}-heading-font-size">見出しフォントサイズ({side.heading.fontSize}px)</label>
    <input
        type="number"
        id="handout-{id}-{sideName}-heading-font-size"
        min="6"
        max="128"
        bind:value={side.heading.fontSize} />
    <input
        type="range"
        id="handout-{id}-{sideName}-heading-font-size-range"
        min="6"
        max="128"
        bind:value={side.heading.fontSize} />

    <label for="handout-{id}-{sideName}-name">名称</label>
    <label for="handout-{id}-{sideName}-name-font-size">名称フォントサイズ</label>
    <input
        type="number"
        id="handout-{id}-{sideName}-name-font-size"
        min="6"
        max="128"
        bind:value={side.name.fontSize} />
    <input type="text" id="handout-{id}-{sideName}-name" bind:value={side.name.value} />
    <input
        type="range"
        id="handout-{id}-{sideName}-name-font-size-range"
        min="6"
        max="128"
        bind:value={side.name.fontSize} />

    <label for="handout-{id}-{sideName}-notice">注釈（条件など）</label>
    <textarea id="handout-{id}-{sideName}-notice" bind:value={side.notice.value}></textarea>
    <label for="handout-{id}-{sideName}-notice-font-size">注釈フォントサイズ</label>
    <input
        type="number"
        id="handout-{id}-{sideName}-notice-font-size"
        min="6"
        max="128"
        bind:value={side.notice.fontSize} />
    <input
        type="range"
        id="handout-{id}-{sideName}-notice-font-size-range"
        min="6"
        max="128"
        bind:value={side.notice.fontSize} />

    <label for="handout-{id}-{sideName}-body">本文</label>
    <textarea id="handout-{id}-{sideName}-body" bind:value={side.body.value}></textarea>

    <label for="handout-{id}-{sideName}-font-family">フォント</label>
    <select
        id="handout-{id}-{sideName}-font-family"
        bind:value={side.fontFamily}
        style="font-family: '{side.fontFamily}';">
        {#each fonts as font}
            <option value={font} style="font-family: '{font}';">{font}</option>
        {/each}
    </select>

    <label for="handout-{id}-{sideName}-background-color">背景色</label>
    <input type="color" id="handout-{id}-{sideName}-background-color" bind:value={side.backgroundColor} />
    <label for="handout-{id}-{sideName}-text-box-opacity">テキストボックス不透明度</label>
    <input
        type="range"
        id="handout-{id}-{sideName}-text-box-opacity"
        min="0"
        max="1"
        step="0.1"
        bind:value={side.textBoxOpacity} />
    <label for="handout-{id}-{sideName}-text-box-line-width">テキストボックス枠線幅</label>
    <input
        type="range"
        id="handout-{id}-{sideName}-text-box-line-width"
        min="1"
        max="6"
        step="1"
        bind:value={side.strokeLineWidth} />

    <label for="handout-{id}-{sideName}-background-text">背景文字</label>
    <input type="text" id="handout-{id}-{sideName}-background-text" bind:value={side.backgroundText} />

    <label for="handout-{id}-{sideName}-background-text-size">背景文字フォントサイズ</label>
    <input
        type="number"
        id="handout-{id}-{sideName}-background-text-size"
        min="6"
        max="128"
        bind:value={side.backgroundTextSize} />
    <input
        type="range"
        id="handout-{id}-{sideName}-background-text-size-range"
        min="6"
        max="630"
        bind:value={side.backgroundTextSize} />

    <label for="handout-{id}-{sideName}-background-text-color">背景文字色</label>
    <input type="color" id="handout-{id}-{sideName}-background-text-color" bind:value={side.backgroundTextColor} />

    <label for="handout-{id}-{sideName}-background-text-opacity">背景文字不透明度</label>
    <input
        type="range"
        id="handout-{id}-{sideName}-background-text-opacity"
        min="0"
        max="1"
        step="0.1"
        bind:value={side.backgroundTextOpacity} />

    <label for="handout-{id}-{sideName}-background-text-rotation">背景文字アングル</label>
    <input
        type="range"
        id="handout-{id}-{sideName}-background-text-rotation"
        min="0"
        max="360"
        step="1"
        bind:value={side.backgroundTextRotation} />

    <label for="handout-{id}-{sideName}-background-pattern">背景模様</label>
    <select id="handout-{id}-{sideName}-background-pattern" bind:value={side.backgroundPattern}>
        {#each patterns as pattern}
            <option value={pattern}>{pattern}</option>
        {/each}
    </select>

    <label for="handout-{id}-{sideName}-background-pattern-color">背景模様色</label>
    <input
        type="color"
        id="handout-{id}-{sideName}-background-pattern-color"
        bind:value={side.backgroundPatternColor} />

    <label for="handout-{id}-{sideName}-background-pattern-opacity">背景模様不透明度</label>
    <input
        type="range"
        id="handout-{id}-{sideName}-background-pattern-opacity"
        min="0"
        max="1"
        step="0.1"
        bind:value={side.backgroundPatternOpacity} />
</div>

<style>
    .input-forms {
        display: flex;
        flex-direction: column;
    }
</style>
