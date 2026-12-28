export const googleFontApiBaseUrl = "https://fonts.googleapis.com/css?family=";
export const fonts: string[] = [
    "serif",
    "sans-serif",
    "BIZ UDPGothic",
    "Dela Gothic One",
    "DotGothic16",
    "Hachi Maru Pop",
    "Kaisei Decol",
    "Kosugi Maru",
    "Mochiy Pop One",
    "New Tegomin",
    "Noto Sans JP",
    "Potta One",
    "Rampart One",
    "Reggae One",
    "RocknRoll One",
    "Shippori Mincho",
    "Stick",
    "WDXL Lubrifont JP N",
    "Yuji Boku",
    "Yusei Magic",
    "Zen Antique",
    "Zen Old Mincho",
];

/** ロード済みフォント一覧 */
let loadedFonts: string[] = [];

/**
 * フォントをロードする
 * @param side 
 * @returns 
 */
export async function loadFont(fontFamily: string, text: string) {
    // フォント未指定か、デフォルトフォントはロードする必要なし
    if (["serif", "sans-serif"].includes(fontFamily)) {
        return;
    }
    if (!fonts.includes(fontFamily)) {
        console.warn("指定できないフォントです。");
        return;
    }

    // ロードされていなければロードする
    const googleFontApiUrl = googleFontApiBaseUrl + fontFamily.replace(/ /g, "+");
    if (!loadedFonts.includes(fontFamily)) {
        console.log(`フォントロード開始: ${fontFamily}`);
        const fontCssLink = document.createElement("link");
        fontCssLink.rel = "stylesheet";
        fontCssLink.href = googleFontApiUrl;

        await new Promise<void>((resolve, reject) => {
            fontCssLink.onload = () => resolve();
            fontCssLink.onerror = () => reject(new Error("CSSの読み込みに失敗しました。"));
            document.head.appendChild(fontCssLink);
        });

        await document.fonts.load(`16px "${fontFamily}"`);
        loadedFonts.push(fontFamily);

        console.log(`ロード完了：${fontFamily}`);
    }

    await document.fonts.load(`16px "${fontFamily}"`, text);
}

/**
 * フォントをすべて読み込む
 */
export async function loadAllFonts() {
    await Promise.all(
        fonts.map(font => loadFont(font, font))
    );
}