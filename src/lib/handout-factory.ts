import { BackgroundPattern, isBackgroundPattern, type Handout, type HandoutSide, type HandoutText, type SideName } from './handout';
import { FORM_TEXT_MAX_LENGTH } from './form-settings';
import { fonts } from './fonts';

const defaultValue = {
    front: {
        title: "HANDOUT",
        heading: "使命",
        name: "名称",
        notice: "注釈",
        body: "本文",
        titleTextColor: "#000000",
        textColor: "#000000",
        backgroundColor: "#FFFFFF"
    },
    back: {
        title: "HANDOUT",
        heading: "秘密",
        name: "名称",
        notice: "注釈",
        body: "本文",
        titleTextColor: "#FFFFFF",
        textColor: "#000000",
        backgroundColor: "#000000"
    }
};

function normalizeColor(value: string, defaultColor: string) {
    if (!value || typeof value !== "string" || !CSS.supports("color", value)) return defaultColor;

    return value;
}

function normalizeNumber(value: number, min: number, max: number, defaultNum: number) {
    if (!Number.isFinite(value) || value < min || max < value) return defaultNum;

    return value;
}

function normalizeText(value: string, max: number, defaultText: string) {
    if (!value || typeof value !== "string" || value.length > max) return defaultText;

    return value;
}

function normalizePattern(value: string, defaultPattern: BackgroundPattern) {
    if (!value || !isBackgroundPattern(value)) return defaultPattern;

    return value;
}

function normalizeFont(value: string, defaultFont: string) {
    if (!value || !fonts.includes(value)) return defaultFont;

    return value;
}

function createDefaultHandoutText(value: string, color: string): HandoutText {
    let newHandoutText: HandoutText = {
        value: value,
        isVisible: true,
        color: color,
        fontSize: 32,
    };

    return newHandoutText;
}

function createDefaultHandoutSide(sideName: SideName): HandoutSide {
    const def = defaultValue[sideName];

    let newHandoutSide: HandoutSide = {
        title: createDefaultHandoutText(def.title, def.titleTextColor),
        heading: createDefaultHandoutText(def.heading, def.textColor),
        name: createDefaultHandoutText(def.name, def.textColor),
        notice: createDefaultHandoutText(def.notice, def.textColor),
        body: createDefaultHandoutText(def.body, def.textColor),
        backgroundText: "",
        backgroundTextSize: 64,
        backgroundTextRotation: 0,
        backgroundTextOpacity: 0.2,
        backgroundTextColor: "#777",
        backgroundColor: def.backgroundColor,
        backgroundPattern: BackgroundPattern.None,
        backgroundPatternColor: "#777",
        backgroundPatternOpacity: 0.2,
        textBoxOpacity: 1,
        strokeColor: "#000000",
        strokeLineWidth: 1,
        noticeBackgroundColor: "#EEE",
        fontFamily: "serif"
    };

    return newHandoutSide;
}

export function createDefaultHandout(): Handout {
    let newHandout: Handout = {
        id: crypto.randomUUID(),
        front: createDefaultHandoutSide("front"),
        back: createDefaultHandoutSide("back"),
    };

    return newHandout;
}

/* --- JSONからの復元 ---- */

export function createDefaultHandoutFromParsedJSON(handout: Handout): Handout {
    let newHandout: Handout = {
        id: crypto.randomUUID(),
        front: handout && handout.front
            ? createDefaultHandoutSideFromParsedJSON(handout.front, "front")
            : createDefaultHandoutSide("front"),
        back: handout && handout.back
            ? createDefaultHandoutSideFromParsedJSON(handout.back, "back")
            : createDefaultHandoutSide("back"),
    };

    return newHandout;
}


function createDefaultHandoutSideFromParsedJSON(side: HandoutSide, sideName: SideName): HandoutSide {
    let sideTitle = side.title;
    const def = defaultValue[sideName];

    if (!sideTitle || typeof sideTitle !== "object" || Array.isArray(sideTitle)) {
        sideTitle = createDefaultHandoutText("HANDOUT", def.titleTextColor);
    }

    sideTitle.color = normalizeColor(sideTitle.color, def.titleTextColor);

    let newHandoutSide: HandoutSide = {
        title:
            createDefaultHandoutTextFromParsedJSON(sideTitle, FORM_TEXT_MAX_LENGTH.TITLE),
        heading:
            side.heading
                ? createDefaultHandoutTextFromParsedJSON(side.heading, FORM_TEXT_MAX_LENGTH.HEADING)
                : createDefaultHandoutText(def.heading, def.textColor),
        name:
            side.name
                ? createDefaultHandoutTextFromParsedJSON(side.name, FORM_TEXT_MAX_LENGTH.NAME)
                : createDefaultHandoutText(def.name, def.textColor),
        notice:
            side.notice
                ? createDefaultHandoutTextFromParsedJSON(side.notice, FORM_TEXT_MAX_LENGTH.NOTICE)
                : createDefaultHandoutText(def.notice, def.textColor),
        body:
            side.body
                ? createDefaultHandoutTextFromParsedJSON(side.body, FORM_TEXT_MAX_LENGTH.BODY)
                : createDefaultHandoutText(def.body, def.textColor),
        backgroundText: normalizeText(side.backgroundText, FORM_TEXT_MAX_LENGTH.BACKGROUND_TEXT, ""),
        backgroundTextSize: normalizeNumber(side.backgroundTextSize, 6, 630, 64),
        backgroundTextRotation: normalizeNumber(side.backgroundTextRotation, 0, 360, 0),
        backgroundTextOpacity: normalizeNumber(side.backgroundTextOpacity, 0, 1, 0.2),
        backgroundTextColor: normalizeColor(side.backgroundTextColor, "#777"),
        backgroundPattern: normalizePattern(side.backgroundPattern, BackgroundPattern.None),
        backgroundPatternColor: normalizeColor(side.backgroundPatternColor, "#777"),
        backgroundPatternOpacity: normalizeNumber(side.backgroundPatternOpacity, 0, 1, 0.2),
        backgroundColor: normalizeColor(side.backgroundColor, def.backgroundColor),
        textBoxOpacity: normalizeNumber(side.textBoxOpacity, 0, 1, 1),
        strokeColor: normalizeColor(side.strokeColor, "#000"),
        strokeLineWidth: normalizeNumber(side.strokeLineWidth, 1, 6, 1),
        noticeBackgroundColor: normalizeColor(side.noticeBackgroundColor, "#EEE"),
        fontFamily: normalizeFont(side.fontFamily, "serif")
    };

    return newHandoutSide;
}

function createDefaultHandoutTextFromParsedJSON(text: HandoutText, max: number): HandoutText {
    let newHandoutText: HandoutText = {
        value: normalizeText(text.value, max, ""),
        isVisible: text.isVisible ?? true,
        color: normalizeColor(text.color, "#000"),
        fontSize: normalizeNumber(text.fontSize, 6, 128, 32),
    };

    return newHandoutText;
}