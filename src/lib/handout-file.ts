import type { Handout } from './handout';
import { createDefaultHandoutFromParsedJSON } from './handout-factory';

export function saveHandout(handouts: Handout[]) {
    let jsonData = JSON.stringify(handouts);

    const fileName = 'handouts.json';
    const data = new Blob([jsonData], { type: 'application/json' });
    const jsonURL = window.URL.createObjectURL(data);
    const link = document.createElement('a');
    link.href = jsonURL;
    link.setAttribute('download', fileName);

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(jsonURL), 1000);
}

export async function openHandout(file: File): Promise<Handout[]> {
    const jsonString = await file.text();

    return loadHandout(jsonString);
}

function loadHandout(jsonString: string): Handout[] {
    const parsedJson: unknown = JSON.parse(jsonString);

    if (!Array.isArray(parsedJson)) {
        throw new Error("読み込んだファイルが配列形式ではありません。");
    }
    if (parsedJson.length > 100 && !confirm("100枚を超えるハンドアウトの復元は動作が重たくなるため推奨されません。読み込んでもよろしいですか？")) {
        return [];
    }

    let loadedHandouts: Handout[] = [];

    parsedJson.forEach(handout => {
        loadedHandouts.push(createDefaultHandoutFromParsedJSON(handout));
    });

    return loadedHandouts;
}