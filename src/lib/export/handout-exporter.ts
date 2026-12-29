import type { Handout, SideName } from "../handout";
import JSZip from "jszip";
import { createCardXml } from "./card.xml";
import { createDeckXml } from "./deck.xml";
import { exportState, startExportProgress, endExportProgress, incrementProgressCount } from "./export-state.svelte";

type ExportHandoutInfo = {
    frontImageId: string;
    frontImageData: Blob;
    backImageId: string;
    backImageData: Blob;
    handoutXml: string;
};

async function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
            if (blob) {
                resolve(blob);
            } else {
                reject(new Error("キャンバスの画像取得に失敗しました。"))
            }
        }, "image/png");
    });
}

async function getImageIdAndBlob(handout: Handout, sideName: SideName): Promise<{ id: string, blob: Blob }> {
    // canvasの取得
    const handoutCanvas: HTMLCanvasElement = document.querySelector(`[data-handout-id="${handout.id}"][data-handout-side="${sideName}"]`) as HTMLCanvasElement;
    if (!handoutCanvas) throw new Error(`対応するキャンバスが見つかりません: ${handout.id}`);

    // canvasからblobへの変換
    const imageBlob = await canvasToBlob(handoutCanvas);
    if (!imageBlob) throw new Error(`キャンバスの画像の取得に失敗しました: ${handout.id}`);

    // 画像ID（ファイル名）の生成
    const arrayBuffer = await imageBlob.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest("SHA-256", arrayBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");

    return {
        id: hashHex,
        blob: imageBlob
    };
}

async function createZipObjectFromHandout(handout: Handout): Promise<ExportHandoutInfo> {
    /* 画像の取得 */
    const frontImageInfo = await getImageIdAndBlob(handout, "front");
    const backImageInfo = await getImageIdAndBlob(handout, "back");

    /* xmlデータの作成 */
    const handoutXml = createCardXml(
        frontImageInfo.id,
        backImageInfo.id,
        handout.front.name.value,
        handout.back.name.value,
        `${handout.back.notice.value}${handout.back.notice.value ? "\n\n" : ""}${handout.back.body.value}`
    );

    const info: ExportHandoutInfo = {
        frontImageId: frontImageInfo.id,
        frontImageData: frontImageInfo.blob,
        backImageId: backImageInfo.id,
        backImageData: backImageInfo.blob,
        handoutXml: handoutXml
    };

    incrementProgressCount();

    return info;
}

function getDate(): string {
    const date = new Date();
    const formattedDate =
        "" +
        date.getFullYear() +
        ("0" + (date.getMonth() + 1.0)).slice(-2) +
        date.getDate() +
        date.getHours() +
        date.getMinutes() +
        date.getSeconds();

    return formattedDate;
}

/**
 * 疑似リンクを作成してファイルダウンロードをする
 * @param content 
 * @param filename 
 */
function saveAs(content: Blob, filename: string) {
    const url = URL.createObjectURL(content);

    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/**
 * Udonarium用にカードデッキのzipを作成してダウンロードする
 * @param handouts 
 */
export async function exportHandoutForUdonarium(handouts: Handout[]) {
    if (handouts.length === 0) {
        console.warn("エクスポート対象がありません。");
        return;
    }

    startExportProgress(handouts.length, "ハンドアウトを画像化しています。");

    try {

        const zip = new JSZip();
        let deckXml: string;
        let cardXmlList: string[] = [];
        let promises: Promise<ExportHandoutInfo>[] = [];

        // 各ハンドアウトごとにzip情報生成開始
        handouts.forEach((handout) => {
            promises.push(createZipObjectFromHandout(handout));
        });

        // 各ハンドアウトのzip情報生成完了まで待って取得
        const settledPromises = await Promise.allSettled(promises);
        const handoutInfoList: ExportHandoutInfo[] = settledPromises.filter(result => result.status === "fulfilled").map(result => result.value);
        if (handoutInfoList.length === 0) {
            alert("エクスポート対象がありません。");
            endExportProgress();
            return;
        }
        // TODO: 今は失敗したものは警告するだけで継続させるが、後でちゃんとハンドリングする
        const rejectedResults = settledPromises.filter(result => result.status === "rejected").map(result => result.reason);
        if (rejectedResults.length > 0) {
            alert("一部のハンドアウトが正常にエクスポートできませんでした。");
            console.warn(rejectedResults);
        }

        // 各ハンドアウトの画像をzipに詰め、デッキXMLにも追加する
        handoutInfoList.forEach(handoutInfo => {
            zip.file(`${handoutInfo.frontImageId}.png`, handoutInfo.frontImageData);
            zip.file(`${handoutInfo.backImageId}.png`, handoutInfo.backImageData);
            cardXmlList.push(handoutInfo.handoutXml);
        });

        deckXml = createDeckXml(cardXmlList);
        zip.file("data.xml", deckXml);

        startExportProgress(100, "ZIPファイルに圧縮しています。");
        const content: Blob = await zip.generateAsync({ type: "blob" }, (metadata) => {
            exportState.progress = metadata.percent;
        });

        saveAs(content, `xml_${getDate()}_handout_udonarium.zip`);

    } finally {
        endExportProgress();
    }
}