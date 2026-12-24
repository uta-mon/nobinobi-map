# テイワットナビゲーション Windows v0.9.37-preview.1

Windows 11 x64 推奨の**未署名の試作版**です。地図は Web 版 0.9.36 β を同梱しています。ミニナビを最前面に置き、敵の HP バーが映ると小さく、消えると元の大きさに戻す機能を試せます。

### ダウンロード前に
**動作確認用です。利用は自己責任でお願いします。** Microsoft Store の審査、Windows 実機での起動確認、Defender による検査は済んでいません。SmartScreen の警告、脅威の検出、ハッシュの不一致があった場合は、実行を中止してください。保護機能の無効化や除外設定はしないでください。

- Windows x64 用の ZIP は約 61.2 MB です。
- Microsoft Edge [WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/) と .NET Framework 4.8 以降が必要です。
- ZIP の SHA-256 は `ddab49f958ca5b29a72dadce0666bf4179cdd0820d4d75752857e61bf3897171` です。照合後、Windows セキュリティで検査してください。照合は安全性を保証しません。

**[Windows 試作版の ZIP をダウンロード](https://raw.githubusercontent.com/uta-mon/nobinobi-map/windows-v0.9.37-preview.1/Teyvat-Windows-x64-0937-preview1.zip)**　｜　[SHA-256 照合用ファイル](https://raw.githubusercontent.com/uta-mon/nobinobi-map/windows-v0.9.37-preview.1/SHA256SUMS.txt)

### 使い方
1. ZIP を「すべて展開」して README.txt を確認し、同じフォルダーの TeyvatNavigator.exe を通常の権限で起動します。
2. 原神をボーダーレスまたはウィンドウ表示にし、ナビの「画面共有」で原神のウィンドウだけを選びます。
3. 現在地の追従が始まったら「ミニナビ」を開き、ゲーム左上のミニマップに重ならない位置へ移動します。
4. 小窓の歯車から「戦闘中に自動縮小（試験）」を切り替えます。初期設定はオン、復元まで5秒です。3秒・8秒も選べます。すぐ戻したいときは「地図に戻す」を押してください。
5. 終わったら「共有を停止」を押し、ナビを閉じます。

画面内の敵の HP バーから推定するため、演出や敵の位置によって誤判定があります。ゲームの操作はすべて手動です。Web 版の記録の自動移行やアプリの自動更新はありません。マイルートは共有用 JSON で移せます。
