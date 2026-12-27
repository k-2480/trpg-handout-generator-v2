import type { HandoutText } from "../handout";
import type { BoxLayout, Position } from "./box-layout"

/**
 * テキストボックスの描画
 * @param context
 * @param layout
 * @param text
 * @param currentX
 * @param currentY
 */
export function drawText(
    context: CanvasRenderingContext2D,
    layout: BoxLayout,
    text: HandoutText,
    fontFamily: string,
    x: number,
    y: number,
): Position {
    context.save();

    context.fillStyle = text.color;
    context.font = `${text.fontSize}px ${fontFamily}`;

    const textStartX =
        layout.textAlign === "center"
            ? layout.getContentStartX(x) + layout.contentInnerWidth / 2
            : layout.getContentStartX(x);
    const textStartY = layout.getContentStartY(y);

    context.textAlign = layout.textAlign;
    context.fillText(text.value, textStartX, textStartY, layout.contentInnerWidth);

    context.restore();

    return {
        x: x + layout.width,
        y:
            y +
            layout.margin.top +
            layout.padding.top +
            text.fontSize +
            layout.padding.bottom +
            layout.margin.bottom,
    };
}

/**
 * FIXME: 禁則処理によって文字が枠をはみ出す場合がある
 *
 * 1文字ずつ確認し、横幅に到達したら改行する
 * その際、禁則文字を考慮し、【（「〈《〔≪＜｛ が右端にくると直前に改行文字を入れ
 * 】）」〉》〕≫＞｝が左端に来ると前の文字の直前に改行文字を入れる
 *
 * @param context
 * @param layout
 * @param text
 */
export function wrapTextToCanvasWidth(context: CanvasRenderingContext2D, layout: BoxLayout, text: string): string[] {
    const maxDrawAreaWidth: number = layout.contentInnerWidth;

    let lines = [];
    let line = "";
    const chars = Array.from(text);

    const openBreakingCharacterRegex = new RegExp("[「（｛【〈《『［〔]");
    const closeBreakingCharacterRegex = new RegExp("[」）｝】〉》』］〕、。！？～ー]");

    for (let i = 0; i < chars.length; i++) {
        const isBreakChar: boolean = chars[i] === "\n";
        // テキストが幅を超えているか、改行文字の場合は次の行へ
        if (context.measureText(line + chars[i]).width > maxDrawAreaWidth || isBreakChar) {
            const lineChars = Array.from(line);
            let nextLine = "";
            let currentLine = line;
            const tailChar = lineChars.pop() ?? "";

            if (openBreakingCharacterRegex.test(tailChar) && !isBreakChar) {
                console.log(`openBreakingCharacterRegex: ${tailChar}`);
                nextLine = tailChar;
                currentLine = lineChars.join("");
            }

            if (closeBreakingCharacterRegex.test(chars[i])) {
                console.log(`closeBreakingCharacterRegex: ${chars[i]}`);
                nextLine = tailChar;
                currentLine = lineChars.join("");
            }

            lines.push(currentLine);
            line = nextLine;
        }

        line += isBreakChar ? "" : chars[i];
    }
    lines.push(line);
    console.log(lines);

    return lines;
}


/**
 * 本文の描画
 * @param context
 * @param layout
 * @param text
 * @param currentX
 * @param currentY
 */
export function drawBody(
    context: CanvasRenderingContext2D,
    layout: BoxLayout,
    text: HandoutText,
    fontFamily: string,
    currentX: number,
    currentY: number,
): Position {
    context.save();

    const lineSpace = layout.lineSpace;
    const handoutText = text.value;
    let fontSize = text.fontSize;

    context.font = `${fontSize}px ${fontFamily}`;

    let lines = wrapTextToCanvasWidth(context, layout, handoutText);

    const bodyHeight = context.canvas.height
        - layout.margin.top
        - layout.padding.top
        - layout.padding.bottom
        - layout.margin.bottom
        - currentY;

    while (
        (lines.length + 1) * (fontSize + lineSpace) >= bodyHeight &&
        fontSize > 6
    ) {
        fontSize -= 0.5;
        context.font = `${fontSize}px ${fontFamily}`;
        lines = wrapTextToCanvasWidth(context, layout, handoutText);
        console.log(fontSize);
    }

    // 描画の開始

    context.fillStyle = text.color;
    context.font = `${fontSize}px ${fontFamily}`;

    const startX = currentX ?? 0;

    const x =
        layout.textAlign === "center"
            ? layout.getContentStartX(startX) + layout.contentInnerWidth / 2
            : layout.getContentStartX(startX);
    let y = layout.getContentStartY(currentY);

    context.textAlign = layout.textAlign;

    lines.forEach((line) => {
        context.fillText(line, x, y, layout.contentInnerWidth);
        y += fontSize + lineSpace;
    });

    context.restore();

    return {
        x: startX + layout.width,
        y: y + layout.padding.bottom + layout.margin.bottom,
    };
}
