<script lang="ts">
    import type { HandoutSide } from "../lib/handout";
    import { BoxLayout } from "../lib/canvas/box-layout";
    import { renderHandout } from "../lib/canvas/handout-renderer";

    let {
        id,
        sideName,
        side,
    }: {
        id: string;
        sideName: "front" | "back";
        side: HandoutSide;
    } = $props();

    let canvas: HTMLCanvasElement;

    const caption = $derived(sideName === "front" ? "オモテ" : "ウラ");

    const canvasWidth = 630;
    const canvasHeight = 900;

    const titleLayout: BoxLayout = new BoxLayout(
        canvasWidth,
        "center",
        0,
        { top: 10, left: 40, right: 40, bottom: 10 },
        { top: 0, left: 0, right: 0, bottom: 0 },
    );
    const headingLayout: BoxLayout = new BoxLayout(
        canvasWidth * 0.3,
        "center",
        0,
        { top: 16, left: 5, right: 5, bottom: 16 },
        { top: 0, left: 40, right: 0, bottom: 0 },
    );
    const nameLayout: BoxLayout = new BoxLayout(
        canvasWidth * 0.7,
        "left",
        0,
        { top: 16, left: 5, right: 5, bottom: 16 },
        { top: 0, left: 0, right: 40, bottom: 0 },
    );
    const noticeLayout: BoxLayout = new BoxLayout(
        canvasWidth,
        "center",
        0,
        { top: 16, left: 5, right: 5, bottom: 16 },
        { top: 16, left: 60, right: 60, bottom: 0 },
    );
    const bodyLayout: BoxLayout = new BoxLayout(
        canvasWidth,
        "left",
        5,
        { top: 16, left: 16, right: 16, bottom: 5 },
        { top: 0, left: 40, right: 40, bottom: 20 },
    );

    // ハンドアウト情報（片面）にキャンバスを紐づけ

    /**
     * 描画処理
     */
    $effect(() => {
        const currentSide = $state.snapshot(side);
        renderHandout(canvas, currentSide, {
            title: titleLayout,
            heading: headingLayout,
            name: nameLayout,
            notice: noticeLayout,
            body: bodyLayout,
        });
    });
</script>

<div class="output-preview {sideName}">
    <h2>{caption}</h2>
    <!-- 実際は630x900くらいがハンドアウトとして文字が潰れないくらいで丁度いいかも CSSで大きさは整えるとして -->
    <canvas
        bind:this={canvas}
        width={canvasWidth}
        height={canvasHeight}
        data-handout-id={id}
        data-handout-side={sideName}></canvas>
</div>

<style>
    canvas {
        position: sticky;
        top: 80px;
        border: 1px solid gray;
        width: 100%;
    }

    h2 {
        margin-left: 1em;
        margin-right: 1em;
    }

    .output-preview {
        border-top: 1px solid #ccc;
        border-bottom: 1px solid #ccc;
    }
</style>
