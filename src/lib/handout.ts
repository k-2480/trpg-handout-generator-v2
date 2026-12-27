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
 * ハンドアウト内で扱う画像情報
 */
export type Image = {
    src: string;
    alt: string;
};

/**
 * ハンドアウトの片面がどちら面かを表す情報
 */
export type SideName = "front" | "back";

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
    backgroundImage: Image;
    backgroundColor: string;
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
