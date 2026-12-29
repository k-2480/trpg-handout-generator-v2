<script lang="ts">
    import { type HandoutSide, BackgroundPattern } from "../lib/handout";
    import { fonts, loadAllFonts } from "../lib/fonts";
    import { FORM_TEXT_MAX_LENGTH } from "../lib/form-settings";

    let { sideName, id, side = $bindable() }: { sideName: "front" | "back"; id: string; side: HandoutSide } = $props();

    const caption = $derived(sideName === "front" ? "オモテ" : "ウラ");
    const patterns = Object.values(BackgroundPattern);
</script>

<div class="input-forms {sideName}">
    <h2>{caption}</h2>

    <label for="handout-{id}-{sideName}-title">ハンドアウトタイトル</label>
    <input
        type="text"
        id="handout-{id}-{sideName}-title"
        maxlength={FORM_TEXT_MAX_LENGTH.TITLE}
        bind:value={side.title.value}
        placeholder="{FORM_TEXT_MAX_LENGTH.TITLE}文字まで入力可能" />

    <label for="handout-{id}-{sideName}-title-color">ハンドアウトタイトル文字色</label>
    <input type="color" id="handout-{id}-{sideName}-title-color" bind:value={side.title.color} />

    <label for="handout-{id}-{sideName}-heading">見出し</label>
    <input
        type="text"
        id="handout-{id}-{sideName}-heading"
        maxlength={FORM_TEXT_MAX_LENGTH.HEADING}
        bind:value={side.heading.value}
        placeholder="{FORM_TEXT_MAX_LENGTH.HEADING}文字まで入力可能" />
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
    <input
        type="text"
        id="handout-{id}-{sideName}-name"
        maxlength={FORM_TEXT_MAX_LENGTH.NAME}
        bind:value={side.name.value}
        placeholder="{FORM_TEXT_MAX_LENGTH.NAME}文字まで入力可能" />
    <label for="handout-{id}-{sideName}-name-font-size">名称フォントサイズ</label>
    <input
        type="number"
        id="handout-{id}-{sideName}-name-font-size"
        min="6"
        max="128"
        bind:value={side.name.fontSize} />
    <input
        type="range"
        id="handout-{id}-{sideName}-name-font-size-range"
        min="6"
        max="128"
        bind:value={side.name.fontSize} />

    <label for="handout-{id}-{sideName}-notice">注釈（条件など）</label>
    <input
        id="handout-{id}-{sideName}-notice"
        maxlength={FORM_TEXT_MAX_LENGTH.NOTICE}
        bind:value={side.notice.value}
        placeholder="{FORM_TEXT_MAX_LENGTH.NOTICE}文字まで入力可能" />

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

    <label for="handout-{id}-{sideName}-notice-background-color">注釈背景色</label>
    <input type="color" id="handout-{id}-{sideName}-notice-background-color" bind:value={side.noticeBackgroundColor} />

    <label for="handout-{id}-{sideName}-body">本文</label>
    <textarea
        id="handout-{id}-{sideName}-body"
        maxlength={FORM_TEXT_MAX_LENGTH.BODY}
        placeholder="{FORM_TEXT_MAX_LENGTH.BODY}文字まで入力可能"
        bind:value={side.body.value}></textarea>

    <label for="handout-{id}-{sideName}-body-font-size">本文フォントサイズ</label>
    <input
        type="number"
        id="handout-{id}-{sideName}-body-font-size"
        min="6"
        max="128"
        bind:value={side.body.fontSize} />
    <input
        type="range"
        id="handout-{id}-{sideName}-body-font-size-range"
        min="6"
        max="128"
        bind:value={side.body.fontSize} />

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
    <input
        type="text"
        id="handout-{id}-{sideName}-background-text"
        maxlength={FORM_TEXT_MAX_LENGTH.BACKGROUND_TEXT}
        bind:value={side.backgroundText}
        placeholder="{FORM_TEXT_MAX_LENGTH.BACKGROUND_TEXT}文字まで入力可能" />

    <label for="handout-{id}-{sideName}-background-text-size">背景文字フォントサイズ</label>
    <input
        type="number"
        id="handout-{id}-{sideName}-background-text-size"
        min="6"
        max="630"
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
    h2 {
        font-size: medium;
        border-bottom: 1px solid #aaa;
    }
    .input-forms {
        display: flex;
        flex-direction: column;
        padding: 1em;
        padding-top: 0;
    }
    .back {
        background-color: #eee;
    }

    .switch-text {
        display: inline-block;
        cursor: pointer;
    }
</style>
