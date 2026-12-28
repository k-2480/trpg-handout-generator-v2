import { type HandoutText, type HandoutSide, BackgroundPattern } from '../handout';
import type { Position } from './box-layout';
import { BoxLayout } from './box-layout';
import * as TextDrawing from "./text-drawing";
import { googleFontApiBaseUrl, fonts } from "../fonts";

let loadedFonts: string[] = [];

async function loadFont(side: HandoutSide) {
    console.log(`フォントロード開始: ${side.fontFamily}`);
    // フォント未指定か、デフォルトフォントはロードする必要なし
    if (["serif", "sans-serif"].includes(side.fontFamily) || !fonts.includes(side.fontFamily)) {
        console.warn("指定できないフォントです。");
        return;
    }

    // ロードされていなければロードする
    const googleFontApiUrl = googleFontApiBaseUrl + side.fontFamily.replace(/ /g, "+");
    if (!loadedFonts.includes(side.fontFamily)) {
        const fontCssLink = document.createElement("link");
        fontCssLink.rel = "stylesheet";
        fontCssLink.href = googleFontApiUrl;

        await new Promise<void>((resolve, reject) => {
            fontCssLink.onload = () => resolve();
            fontCssLink.onerror = () => reject(new Error("CSSの読み込みに失敗しました。"));
            document.head.appendChild(fontCssLink);
        });

        await document.fonts.load(`16px "${side.fontFamily}"`);
        loadedFonts.push(side.fontFamily);

        console.log(`ロード完了：${side.fontFamily}`);
    }

    const text = side.title.value + side.heading.value + side.name.value + side.notice.value + side.body.value + side.backgroundText;

    await document.fonts.load(`16px "${side.fontFamily}"`, text);
}

/**
 * 改行なしのLayoutとHandoutTextから高さを求める
 * @param layout
 * @param text
 */
function calcHeightOnelineTextArea(layout: BoxLayout, text: HandoutText): number {
    return layout.padding.top + text.fontSize + layout.lineSpace + layout.padding.bottom;
}

function fillTextBox(context: CanvasRenderingContext2D, side: HandoutSide, startX: number, startY: number, width: number, height: number) {
    context.save();

    context.fillStyle = "#FFF";
    context.globalAlpha = side.textBoxOpacity;
    context.fillRect(startX, startY, width, height);
    context.strokeStyle = side.strokeColor;
    context.lineWidth = side.strokeLineWidth;
    context.strokeRect(startX, startY, width, height);

    context.restore();
}

function fillRoundTextBox(context: CanvasRenderingContext2D, side: HandoutSide, startX: number, startY: number, width: number, height: number) {
    context.save();

    context.globalAlpha = side.textBoxOpacity;
    context.fillStyle = side.noticeBackgroundColor;
    context.beginPath();
    context.roundRect(startX, startY, width, height, 5);
    context.fill();

    context.restore();
}

function fillBackgroundText(context: CanvasRenderingContext2D, side: HandoutSide) {
    context.save();

    context.globalAlpha = side.backgroundTextOpacity;
    context.fillStyle = side.backgroundTextColor;
    context.font = `${side.backgroundTextSize}px "${side.fontFamily}"`;
    context.textAlign = "center";

    const centerX = context.canvas.width / 2;
    const centerY = context.canvas.height / 2;
    const angle = Math.PI * side.backgroundTextRotation / 180;

    context.translate(centerX, centerY);
    context.rotate(angle);
    const texts = Array.from(side.backgroundText);
    for (let i = 0; i < texts.length; i++) {
        const charY = (-1 * texts.length * side.backgroundTextSize / 2)
            + (i * side.backgroundTextSize);

        context.fillText(texts[i], 0, charY, context.canvas.width);
    }
    context.rotate(-1 * angle);
    context.translate(-1 * centerX, -1 * centerY);

    context.restore();
}

function drawPatternSunburst(context: CanvasRenderingContext2D) {
    const centerX = context.canvas.width / 2;
    const centerY = context.canvas.height / 2;

    context.translate(centerX, centerY);

    let trials = 180;
    let angle = 0;

    let startPointX, startPointY, endPointX, endPointY;

    context.lineWidth = 5;
    context.beginPath();
    for (let count = 1; count <= trials; count++) {
        angle = Math.PI * (count * 2) / 180;
        startPointX = 0;
        startPointY = 0;
        endPointX = context.canvas.height * Math.cos(angle);
        endPointY = context.canvas.height * Math.sin(angle);

        context.moveTo(startPointX, startPointY);
        context.lineTo(endPointX, endPointY);
    }
    context.closePath();
    context.stroke();
}

/**
 * aとbの最大公約数を求める
 * @param a 
 * @param b 
 * @returns 
 */
function gcd(a: number, b: number): number {
    if (b === 0) {
        return a;
    } else {
        return gcd(b, a % b);
    }
}

function drawPatternCheckerBoard(context: CanvasRenderingContext2D) {
    let width = context.canvas.width;
    let height = context.canvas.height;

    const size = gcd(width, height);
    const cols = width / size;
    const rows = height / size;

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if ((i + j) % 2 === 0) {
                context.fillRect(j * size, i * size, size, size);
            }
        }
    }
}

function drawPatternCyberGrid(context: CanvasRenderingContext2D) {
    const centerX = context.canvas.width / 2;
    const centerY = context.canvas.height / 2;

    context.translate(centerX, centerY);

    const trials = 72;
    let angle = 0;

    let startPointX, startPointY, endPointX, endPointY;

    context.beginPath();
    for (let count = 1; count <= trials; count++) {
        angle = Math.PI * count * 5 / 180;
        startPointX = context.canvas.width / 10 * Math.cos(angle);
        startPointY = 0;
        endPointX = context.canvas.height * Math.cos(angle);
        endPointY = context.canvas.height * Math.sin(angle);

        context.moveTo(startPointX, startPointY);
        context.lineTo(endPointX, endPointY);
    }

    const horizontalNum = 100;

    for (let count = 0; count < horizontalNum; count += 0.5) {
        startPointX = -1 * context.canvas.width / 2;
        startPointY = (count * count * count) * 0.1;
        endPointX = context.canvas.width;
        endPointY = count * count * count * 0.1;

        context.moveTo(startPointX, startPointY);
        context.lineTo(endPointX, endPointY);
        context.moveTo(startPointX, -1 * startPointY);
        context.lineTo(endPointX, -1 * endPointY);
    }
    context.closePath();

    context.stroke();
}

/**
 * 背景模様の描画
 * @param context 
 */
function drawBackgroundPattern(context: CanvasRenderingContext2D, side: HandoutSide) {
    context.save();

    context.globalAlpha = side.backgroundPatternOpacity;
    context.strokeStyle = side.backgroundPatternColor;
    context.fillStyle = side.backgroundPatternColor;

    switch (side.backgroundPattern) {
        case BackgroundPattern.SunBurst:
            drawPatternSunburst(context);
            break;
        case BackgroundPattern.CheckerBoard:
            drawPatternCheckerBoard(context);
            break;
        case BackgroundPattern.CyberGrid:
            drawPatternCyberGrid(context);
            break;
    }

    context.restore();
}

/**
 * 
 * @returns 
 */
export async function renderHandout(
    canvas: HTMLCanvasElement,
    sideName: "front" | "back",
    side: HandoutSide,
    layouts: { title: BoxLayout, heading: BoxLayout, name: BoxLayout, notice: BoxLayout, body: BoxLayout }
) {

    console.log("redraw");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    await loadFont(side);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = side.backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawBackgroundPattern(ctx, side);

    ctx.textBaseline = "top";

    // ハンドアウトタイトルは上の余白は少なめで良い 文字は中央寄せ - 1行目
    let titlePosition: Position = TextDrawing.drawText(ctx, layouts.title, side.title, side.fontFamily, 0, 0);

    // 見出しと名称の最大縦幅を求める
    const maxHeightHeadingAndName = Math.max(
        calcHeightOnelineTextArea(layouts.heading, side.heading),
        calcHeightOnelineTextArea(layouts.name, side.name),
    );

    // 内容の共通色
    ctx.fillStyle = "#FFF";
    ctx.strokeStyle = side.strokeColor;
    ctx.lineWidth = side.strokeLineWidth;

    // 見出し - 2行目

    const headingStartX = layouts.heading.margin.left;
    const headingStartY = titlePosition.y + layouts.heading.margin.top;
    const headingWidth = layouts.heading.contentOuterWidth;
    const headingHeight = maxHeightHeadingAndName;

    fillTextBox(ctx, side, headingStartX, headingStartY, headingWidth, headingHeight);
    let headingPosition: Position = TextDrawing.drawText(ctx, layouts.heading, side.heading, side.fontFamily, 0, titlePosition.y);

    // 名称 - 2行目

    const nameStartX = headingPosition.x;
    const nameStartY = titlePosition.y;
    const nameWidth = layouts.name.contentOuterWidth;
    const nameHeight = maxHeightHeadingAndName;

    fillTextBox(ctx, side, nameStartX, nameStartY, nameWidth, nameHeight);
    let namePosition: Position = TextDrawing.drawText(
        ctx, layouts.name, side.name, side.fontFamily, headingPosition.x, titlePosition.y);

    // 本文の枠

    const bodyContainerStartX = layouts.body.margin.left;
    const bodyContainerStartY = Math.max(headingPosition.y, namePosition.y);
    const bodyContainerWidth = layouts.heading.contentOuterWidth + layouts.name.contentOuterWidth;
    const bodyContainerHeight =
        ctx.canvas.height -
        bodyContainerStartY -
        layouts.body.padding.top -
        layouts.body.padding.bottom -
        layouts.body.margin.top -
        layouts.body.margin.bottom;

    const noticeContainerStartX = layouts.notice.margin.left;
    const noticeContainerStartY = layouts.notice.margin.top + bodyContainerStartY;
    const noticeContainerWidth = layouts.notice.contentOuterWidth;
    const noticeContainerHeight = calcHeightOnelineTextArea(layouts.notice, side.notice);

    fillTextBox(ctx, side, bodyContainerStartX, bodyContainerStartY, bodyContainerWidth, bodyContainerHeight);
    if (side.notice.value) {
        fillRoundTextBox(ctx, side, noticeContainerStartX, noticeContainerStartY, noticeContainerWidth, noticeContainerHeight);
    }

    // 背景の透かし

    fillBackgroundText(ctx, side);

    let noticePosition: Position = side.notice.value
        ? TextDrawing.drawText(ctx, layouts.notice, side.notice, side.fontFamily, 0, bodyContainerStartY)
        : { x: 0, y: bodyContainerStartY };

    // 本文 - 4行目
    TextDrawing.drawBody(ctx, layouts.body, side.body, side.fontFamily, 0, noticePosition.y);
}
