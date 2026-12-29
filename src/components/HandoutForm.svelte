<script lang="ts">
    import { type HandoutSide, BackgroundPattern } from "../lib/handout";
    import { fonts, loadAllFonts } from "../lib/fonts";
    import { FORM_TEXT_MAX_LENGTH } from "../lib/form-settings";
    import ExMenuButton from "./ExMenuButton.svelte";

    let { sideName, id, side = $bindable() }: { sideName: "front" | "back"; id: string; side: HandoutSide } = $props();

    let isExMenuOpen = $state(false);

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

    <label for="handout-{id}-{sideName}-heading">見出し</label>
    <input
        type="text"
        id="handout-{id}-{sideName}-heading"
        maxlength={FORM_TEXT_MAX_LENGTH.HEADING}
        bind:value={side.heading.value}
        placeholder="{FORM_TEXT_MAX_LENGTH.HEADING}文字まで入力可能" />

    <label for="handout-{id}-{sideName}-name">名称</label>
    <input
        type="text"
        id="handout-{id}-{sideName}-name"
        maxlength={FORM_TEXT_MAX_LENGTH.NAME}
        bind:value={side.name.value}
        placeholder="{FORM_TEXT_MAX_LENGTH.NAME}文字まで入力可能" />

    <label for="handout-{id}-{sideName}-notice">注釈（条件など）</label>
    <input
        id="handout-{id}-{sideName}-notice"
        maxlength={FORM_TEXT_MAX_LENGTH.NOTICE}
        bind:value={side.notice.value}
        placeholder="{FORM_TEXT_MAX_LENGTH.NOTICE}文字まで入力可能" />

    <label for="handout-{id}-{sideName}-body">本文</label>
    <textarea
        id="handout-{id}-{sideName}-body"
        class="body-textarea"
        maxlength={FORM_TEXT_MAX_LENGTH.BODY}
        placeholder="{FORM_TEXT_MAX_LENGTH.BODY}文字まで入力可能"
        bind:value={side.body.value}></textarea>

    <div class="ex-menu-container">
        <ExMenuButton bind:isExMenuOpen />

        {#if isExMenuOpen}
            <!-- フォント -->
            <div class="ex-menu-row">
                <h3>テキスト設定</h3>
                <label for="handout-{id}-{sideName}-font-family">フォント</label>
                <select
                    id="handout-{id}-{sideName}-font-family"
                    bind:value={side.fontFamily}
                    style="font-family: '{side.fontFamily}';">
                    {#each fonts as font}
                        <option value={font} style="font-family: '{font}';">{font}</option>
                    {/each}
                </select>
            </div>

            <!-- テキストボックス背景 -->
            <div class="ex-menu-row">
                <h3>テキストボックス設定</h3>
                <label for="handout-{id}-{sideName}-text-box-opacity">
                    テキストボックス不透明度
                    <span class="param-preview">{side.textBoxOpacity * 100}%</span>
                </label>
                <input
                    type="range"
                    id="handout-{id}-{sideName}-text-box-opacity"
                    min="0"
                    max="1"
                    step="0.1"
                    bind:value={side.textBoxOpacity} />
                <label for="handout-{id}-{sideName}-text-box-line-width">
                    テキストボックス枠線幅
                    <span class="param-preview">{side.strokeLineWidth}px</span>
                </label>
                <input
                    type="range"
                    id="handout-{id}-{sideName}-text-box-line-width"
                    min="1"
                    max="6"
                    step="1"
                    bind:value={side.strokeLineWidth} />
            </div>

            <!-- ハンドアウト背景 -->
            <div class="ex-menu-row">
                <h3>背景色設定</h3>
                <label for="handout-{id}-{sideName}-background-color">背景色</label>
                <input type="color" id="handout-{id}-{sideName}-background-color" bind:value={side.backgroundColor} />
            </div>
            <div class="ex-menu-row">
                <h3>背景文字設定</h3>
                <label for="handout-{id}-{sideName}-background-text">背景文字</label>
                <input
                    type="text"
                    id="handout-{id}-{sideName}-background-text"
                    maxlength={FORM_TEXT_MAX_LENGTH.BACKGROUND_TEXT}
                    bind:value={side.backgroundText}
                    placeholder="{FORM_TEXT_MAX_LENGTH.BACKGROUND_TEXT}文字まで入力可能" />

                <label for="handout-{id}-{sideName}-background-text-size">
                    背景文字フォントサイズ
                    <span class="param-preview">{side.backgroundTextSize}px</span>
                </label>
                <input
                    type="range"
                    id="handout-{id}-{sideName}-background-text-size-range"
                    min="6"
                    max="630"
                    bind:value={side.backgroundTextSize} />

                <label for="handout-{id}-{sideName}-background-text-color"> 背景文字色 </label>
                <input
                    type="color"
                    id="handout-{id}-{sideName}-background-text-color"
                    bind:value={side.backgroundTextColor} />

                <label for="handout-{id}-{sideName}-background-text-opacity">
                    背景文字不透明度<span class="param-preview">{side.backgroundTextOpacity * 100}%</span>
                </label>
                <input
                    type="range"
                    id="handout-{id}-{sideName}-background-text-opacity"
                    min="0"
                    max="1"
                    step="0.1"
                    bind:value={side.backgroundTextOpacity} />

                <label for="handout-{id}-{sideName}-background-text-rotation">
                    背景文字アングル<span class="param-preview">{side.backgroundTextRotation}°</span>
                </label>
                <input
                    type="range"
                    id="handout-{id}-{sideName}-background-text-rotation"
                    min="0"
                    max="360"
                    step="1"
                    bind:value={side.backgroundTextRotation} />
            </div>

            <div class="ex-menu-row">
                <h3>背景模様設定</h3>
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

                <label for="handout-{id}-{sideName}-background-pattern-opacity">
                    背景模様不透明度
                    <span class="param-preview">{side.backgroundPatternOpacity * 100}%</span>
                </label>
                <input
                    type="range"
                    id="handout-{id}-{sideName}-background-pattern-opacity"
                    min="0"
                    max="1"
                    step="0.1"
                    bind:value={side.backgroundPatternOpacity} />
            </div>
            <!-- タイトル拡張設定 -->
            <div class="ex-menu-row">
                <h3>書式設定：タイトル</h3>
                <div>
                    <label for="handout-{id}-{sideName}-title-color">文字色</label>
                    <input type="color" id="handout-{id}-{sideName}-title-color" bind:value={side.title.color} />
                </div>
            </div>

            <!-- 見出し拡張設定 -->
            <div class="ex-menu-row">
                <h3>書式設定：見出し</h3>
                <label for="handout-{id}-{sideName}-heading-font-size">
                    見出しフォントサイズ
                    <span class="param-preview">{side.heading.fontSize}px</span>
                </label>
                <input
                    type="range"
                    id="handout-{id}-{sideName}-heading-font-size-range"
                    min="6"
                    max="128"
                    bind:value={side.heading.fontSize} />
            </div>

            <!-- 名称拡張設定 -->
            <div class="ex-menu-row">
                <h3>書式設定：名称</h3>
                <label for="handout-{id}-{sideName}-name-font-size">
                    名称フォントサイズ
                    <span class="param-preview">{side.name.fontSize}px</span>
                </label>
                <input
                    type="range"
                    id="handout-{id}-{sideName}-name-font-size-range"
                    min="6"
                    max="128"
                    bind:value={side.name.fontSize} />
            </div>

            <!-- 注釈拡張設定 -->
            <div class="ex-menu-row">
                <h3>書式設定：注釈</h3>
                <label for="handout-{id}-{sideName}-notice-font-size">
                    注釈フォントサイズ
                    <span class="param-preview">{side.notice.fontSize}px</span>
                </label>
                <input
                    type="range"
                    id="handout-{id}-{sideName}-notice-font-size-range"
                    min="6"
                    max="128"
                    bind:value={side.notice.fontSize} />
                <div>
                    <label for="handout-{id}-{sideName}-notice-background-color">注釈背景色</label>
                    <input
                        type="color"
                        id="handout-{id}-{sideName}-notice-background-color"
                        bind:value={side.noticeBackgroundColor} />
                </div>
            </div>

            <!-- 本文拡張設定 -->
            <div class="ex-menu-row">
                <h3>書式設定：本文</h3>
                <label for="handout-{id}-{sideName}-body-font-size">
                    本文フォントサイズ
                    <span class="param-preview">{side.body.fontSize}px</span>
                </label>
                <input
                    type="range"
                    id="handout-{id}-{sideName}-body-font-size-range"
                    min="6"
                    max="128"
                    bind:value={side.body.fontSize} />
            </div>
        {/if}
    </div>
</div>

<style>
    .input-forms {
        display: flex;
        flex-direction: column;
        padding: 1em;
        padding-top: 0;
        border-top: 1px solid #ccc;
        border-bottom: 1px solid #ccc;

        textarea {
            resize: vertical;
        }

        .body-textarea {
            height: 20em;
        }
    }
    .ex-menu-container {
        padding: 3px;
        margin-top: 0.5em;
        border-radius: 5px;

        background-color: #ddd;
        color: #222;
    }

    .ex-menu-row {
        display: flex;
        flex-direction: column;
        background-color: #fff;
        margin: 0.5em;
        padding: 0.5em;
        border-radius: 5px;
        font-size: 0.9em;
        color: #444;

        h3 {
            font-size: medium;
            font-weight: normal;
            color: #222;
            margin: 0;
            padding-bottom: 5px;
            margin-bottom: 5px;
            border-bottom: 1px solid #ccc;
        }

        input,
        select {
            margin-bottom: 0.5em;
        }
    }

    .param-preview {
        background-color: #eee;
        color: #222;
        padding: 0 0.5em 0 0.5em;
        margin-left: 5px;
        border-radius: 5px;
    }
</style>
