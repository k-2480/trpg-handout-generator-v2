
type Align = "left" | "right" | "center";
type Spacing = {
    top: number;
    left: number;
    right: number;
    bottom: number;
};

export type Position = {
    x: number;
    y: number;
};

export class BoxLayout {
    readonly width: number;
    readonly textAlign: Align;
    readonly lineSpace: number;
    readonly padding: Spacing;
    readonly margin: Spacing;

    constructor(width: number, textAlign: Align, lineSpace: number, padding: Spacing, margin: Spacing) {
        this.width = width;
        this.textAlign = textAlign;
        this.lineSpace = lineSpace;
        this.padding = padding;
        this.margin = margin;
    }

    get contentInnerWidth(): number {
        return Math.max(
            0,
            this.width - this.padding.left - this.padding.right - this.margin.left - this.margin.right,
        );
    }
    get contentOuterWidth(): number {
        return Math.max(0, this.width - this.margin.left - this.margin.right);
    }
    getContentStartX(offsetX: number): number {
        return offsetX + this.margin.left + this.padding.left;
    }
    getContentStartY(offsetY: number): number {
        return offsetY + this.margin.top + this.padding.top;
    }
}
