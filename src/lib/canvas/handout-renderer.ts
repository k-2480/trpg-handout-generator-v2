import { type HandoutText, type HandoutSide, BackgroundPattern } from '../handout';
import type { Position } from './box-layout';
import { BoxLayout } from './box-layout';
import * as TextDrawing from "./text-drawing";
import { loadFont } from '../fonts';

type BackgroundPatternCanvasBuffer = {
    cachedPattern: BackgroundPattern,
    canvas: HTMLCanvasElement
};

/** 背景模様用キャンバスのキャッシュ（描画が重たいため用意） */
let buffers: BackgroundPatternCanvasBuffer[] = [];

/** 染色用キャンバス */
const tintedCanvas = document.createElement("canvas");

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

function drawPatternChaos(context: CanvasRenderingContext2D) {
    const size = 4;
    const threshold = 10;
    const mod = 20;

    for (let y = 0; y < context.canvas.height; y += size) {
        for (let x = 0; x < context.canvas.width; x += size) {
            let result = ((x * y) & (x ^ y)) % mod;
            if (result < threshold) context.fillRect(x, y, size, size);
        }
    }
}

function divideRect(ctx: CanvasRenderingContext2D, offsetX: number, offsetY: number, width: number, height: number, depth: number) {
    if (depth > 10) return;
    if (width < 5 || height < 5) return;

    const isVertical = (depth % 2 !== 0);
    const ratio = 0.25 + 0.57 * Math.abs(
        Math.sin(offsetX * 0.017 + offsetY * 0.011 + depth)
    );

    let startX, startY, endX, endY;

    if (isVertical) {
        const leftWidth = width * ratio;
        const rightWidth = width - leftWidth;

        startX = offsetX + leftWidth;
        startY = offsetY;

        endX = startX;
        endY = startY + height;

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        divideRect(ctx, offsetX, offsetY, leftWidth, height, depth + 1);
        divideRect(ctx, offsetX + leftWidth, offsetY, rightWidth, height, depth + 1);
    } else {
        const topHeight = height * ratio;
        const bottomHeight = height - topHeight;

        startX = offsetX;
        startY = offsetY + topHeight;

        endX = startX + width;
        endY = startY;

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        divideRect(ctx, offsetX, offsetY, width, topHeight, depth + 1);
        divideRect(ctx, offsetX, offsetY + topHeight, width, bottomHeight, depth + 1);
    }
}

function drawPatternFractalBox(context: CanvasRenderingContext2D) {
    divideRect(context, 0, 0, context.canvas.width, context.canvas.height, 0);
}

function drawTintedPattern(
    context: CanvasRenderingContext2D,
    patternCanvas: HTMLCanvasElement,
    color: string,
    opacity: number
) {
    // 最初のみ染色用キャンバスのサイズを合わせる
    if (tintedCanvas.width !== patternCanvas.width || tintedCanvas.height !== patternCanvas.height) {
        tintedCanvas.width = patternCanvas.width;
        tintedCanvas.height = patternCanvas.height;
    }

    const ctx = tintedCanvas.getContext("2d");
    if (!ctx) return;

    // 前回分削除
    ctx.clearRect(0, 0, tintedCanvas.width, tintedCanvas.height);

    ctx.save();

    // 染色用に単色で塗りつぶす
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, tintedCanvas.width, tintedCanvas.height);

    // 背景模様キャッシュキャンバスに、既存のものを残しつつ色だけ反映
    ctx.globalCompositeOperation = "destination-in";
    ctx.drawImage(patternCanvas, 0, 0);

    ctx.restore();

    context.save();

    // 本来反映すべきキャンバスに透明度を考慮しつつ
    // 背景模様キャンバスキャッシュから復元
    context.globalAlpha = opacity;
    context.drawImage(tintedCanvas, 0, 0);

    context.restore();
}

/**
 * 背景模様の描画
 * @param context 
 */
function drawBackgroundPattern(context: CanvasRenderingContext2D, side: HandoutSide) {
    context.save();
    const existsBuffer = buffers.some(element => element.cachedPattern === side.backgroundPattern);

    if (existsBuffer) {
        console.log(`背景模様キャンバスのキャッシュが見つかりました: ${side.backgroundPattern}`);
        const bufferedCanvas = buffers.filter(element => element.cachedPattern === side.backgroundPattern)
            .map(element => element.canvas)[0];
        const bufferedContext = bufferedCanvas.getContext("2d");
        if (!bufferedContext) throw new Error("バッファキャンバスのコンテキストが取得できませんでした。");

        drawTintedPattern(context, bufferedCanvas, side.backgroundPatternColor, side.backgroundPatternOpacity);

        return;
    }

    console.log(`背景模様キャッシュがないので作成します: ${side.backgroundPattern}`);

    let patternCanvas = document.createElement("canvas");
    patternCanvas.width = context.canvas.width;
    patternCanvas.height = context.canvas.height;
    let patternContext = patternCanvas.getContext("2d");
    if (!patternContext) throw new Error("バッファキャンバスのコンテキストが取得できませんでした。");

    patternContext.fillStyle = "#FFF";
    patternContext.strokeStyle = "#FFF";
    patternContext.globalAlpha = 1;

    switch (side.backgroundPattern) {
        case BackgroundPattern.SunBurst:
            drawPatternSunburst(patternContext);
            break;
        case BackgroundPattern.CheckerBoard:
            drawPatternCheckerBoard(patternContext);
            break;
        case BackgroundPattern.CyberGrid:
            drawPatternCyberGrid(patternContext);
            break;
        case BackgroundPattern.Chaos:
            drawPatternChaos(patternContext);
            break;
        case BackgroundPattern.FractalBox:
            drawPatternFractalBox(patternContext);
            break;
    }

    drawTintedPattern(context, patternCanvas, side.backgroundPatternColor, side.backgroundPatternOpacity);

    context.restore();

    if (!buffers.some(element => element.cachedPattern === side.backgroundPattern)) {
        buffers.push({
            cachedPattern: side.backgroundPattern,
            canvas: patternCanvas
        });
    }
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

    await loadFont(side.fontFamily, [
        side.title.value,
        side.heading.value,
        side.name.value,
        side.notice.value,
        side.body.value,
        side.backgroundText
    ].join());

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
