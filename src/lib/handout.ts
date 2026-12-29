/**
 * ハンドアウト各項目のテキスト
 */
export type HandoutText = {
    value: string;
    isVisible: boolean;
    color: string;
    fontSize: number;
};

/**
 * ハンドアウトの片面がどちら面かを表す情報
 */
export type SideName = "front" | "back";

export enum BackgroundPattern {
    None = "なし",
    SunBurst = "放射",
    CyberGrid = "サイバー空間",
    CheckerBoard = "市松模様",
    Chaos = "カオス",
    FractalBox = "フラクタル矩形",
}

export function isBackgroundPattern(pattern: string): pattern is BackgroundPattern {
    return (Object.values(BackgroundPattern) as string[]).includes(pattern);
}

/**
 * ハンドアウトの片面情報
 */
export type HandoutSide = {
    title: HandoutText;
    heading: HandoutText;
    name: HandoutText;
    notice: HandoutText;
    body: HandoutText;
    backgroundText: string;
    backgroundTextSize: number;
    backgroundTextRotation: number;
    backgroundTextOpacity: number;
    backgroundTextColor: string;
    backgroundColor: string;
    backgroundPattern: BackgroundPattern;
    backgroundPatternColor: string;
    backgroundPatternOpacity: number;
    textBoxOpacity: number;
    strokeColor: string;
    strokeLineWidth: number;
    noticeBackgroundColor: string;
    fontFamily: string;
};

/**
 * ハンドアウトの表裏含めた情報
 */
export type Handout = {
    id: string;
    front: HandoutSide;
    back: HandoutSide;
};
