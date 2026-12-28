import { BackgroundPattern, type Handout, type HandoutSide, type HandoutText, type SideName } from './handout';

function createDefaultHandoutText(value: string, color: string): HandoutText {
    let newHandoutText: HandoutText = {
        value: value,
        isVisible: true,
        color: color,
        fontSize: 32,
    };

    return newHandoutText;
}

function createDefaultHandoutSide(defaultTitle: string, defaultHeading: string, sideName: SideName): HandoutSide {
    const defaultSideTextTitleColor = sideName === "front" ? "#000000" : "#FFFFFF";
    const defaultSideBackgroundColor = sideName === "front" ? "#FFFFFF" : "#000000";

    let newHandoutSide: HandoutSide = {
        title: createDefaultHandoutText(defaultTitle, defaultSideTextTitleColor),
        heading: createDefaultHandoutText(defaultHeading, "#000000"),
        name: createDefaultHandoutText("名称", "#000000"),
        notice: createDefaultHandoutText("注釈", "#000000"),
        body: createDefaultHandoutText("本文", "#000000"),
        backgroundText: "",
        backgroundTextSize: 64,
        backgroundTextRotation: 0,
        backgroundTextOpacity: 0.2,
        backgroundTextColor: "#777",
        backgroundImage: { src: "", alt: "" },
        backgroundColor: defaultSideBackgroundColor,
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
        front: createDefaultHandoutSide("HANDOUT", "使命", "front"),
        back: createDefaultHandoutSide("HANDOUT", "秘密", "back"),
    };

    return newHandout;
}

/* --- JSONからの復元 ---- */

export function createDefaultHandoutFromParsedJSON(handout: Handout): Handout {
    let newHandout: Handout = {
        id: handout.id ? handout.id : crypto.randomUUID(),
        front: createDefaultHandoutSideFromParsedJSON(handout.front, "front"),
        back: createDefaultHandoutSideFromParsedJSON(handout.back, "back"),
    };

    return newHandout;
}


function createDefaultHandoutSideFromParsedJSON(side: HandoutSide, sideName: SideName): HandoutSide {
    let sideTitle = side.title;
    sideTitle.color = side.title.color ?? (sideName === "front" ? "#000000" : "#FFFFFF");
    const defaultSideBackgroundColor = sideName === "front" ? "#FFFFFF" : "#000000";

    let newHandoutSide: HandoutSide = {
        title: createDefaultHandoutTextFromParsedJSON(sideTitle),
        heading: createDefaultHandoutTextFromParsedJSON(side.heading),
        name: createDefaultHandoutTextFromParsedJSON(side.name),
        notice: createDefaultHandoutTextFromParsedJSON(side.notice),
        body: createDefaultHandoutTextFromParsedJSON(side.body),
        backgroundText: side.backgroundText ?? "",
        backgroundTextSize: side.backgroundTextSize ?? 64,
        backgroundTextRotation: side.backgroundTextRotation ?? 0,
        backgroundTextOpacity: side.backgroundTextOpacity ?? 0.2,
        backgroundTextColor: side.backgroundTextColor ?? "#777",
        backgroundPattern: side.backgroundPattern ?? BackgroundPattern.None,
        backgroundPatternColor: side.backgroundPatternColor ?? "#777",
        backgroundPatternOpacity: side.backgroundPatternOpacity ?? 0.2,
        backgroundImage: {
            src: side.backgroundImage ? (side.backgroundImage.src ?? "") : "",
            alt: side.backgroundImage ? (side.backgroundImage.alt ?? "") : "",
        },
        backgroundColor: side.backgroundColor ?? defaultSideBackgroundColor,
        textBoxOpacity: side.textBoxOpacity ?? 1,
        strokeColor: side.strokeColor ?? "#000000",
        strokeLineWidth: side.strokeLineWidth ?? 1,
        noticeBackgroundColor: side.noticeBackgroundColor ?? "#EEE",
        fontFamily: side.fontFamily ?? "serif"
    };

    return newHandoutSide;
}

function createDefaultHandoutTextFromParsedJSON(text: HandoutText): HandoutText {
    let newHandoutText: HandoutText = {
        value: text.value ?? "",
        isVisible: text.isVisible ?? true,
        color: text.color ?? "#000000",
        fontSize: text.fontSize ?? 32,
    };

    return newHandoutText;
}