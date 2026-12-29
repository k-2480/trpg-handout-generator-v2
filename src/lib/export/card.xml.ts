export function escapeXml(value: string): string {
    const entities: Record<string, string> = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
    };

    return value.replace(/[&<>"']/g, (char) => entities[char])
        .replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, "");
}

export function createCardXml(frontImageFileName: string, backImageFileName: string, frontName: string, backName: string, backDetail: string) {
    return `<card location.name="table" location.x="500" location.y="500" posZ="0" state="1" rotate="0" owner="" zindex="0">
  <data name="card">
    <data name="image">
      <data type="image" name="imageIdentifier"></data>
      <data type="image" name="front">${escapeXml(backImageFileName)}</data>
      <data type="image" name="back">${escapeXml(frontImageFileName)}</data>
    </data>
    <data name="common">
      <data name="name">${escapeXml(frontName)}</data>
      <data name="size">2</data>
    </data>
    <data name="detail">
      <data name="${escapeXml(backName)}">
        <data name="" type="note">${escapeXml(backDetail)}</data>
      </data>
    </data>
  </data>
</card>`;
}
