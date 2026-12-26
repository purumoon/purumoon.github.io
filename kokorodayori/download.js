// 直接配布用のアプリがある場合に限り、ダウンロードのボタンを表示する。バージョンの情報はアプリの更新の確認と共通
const versionUrl = new URL("version.json", document.currentScript.src);
fetch(versionUrl, { cache: "no-store" })
  .then(response => response.json())
  .then(info => {
    const download = document.getElementById("download");
    download.href = new URL(info.apk, versionUrl);
    download.textContent = `ダウンロード（v${info.versionName}）`;
    download.hidden = false;
    if (!document.getElementById("open")) document.getElementById("status").hidden = true;
  })
  .catch(() => {});
