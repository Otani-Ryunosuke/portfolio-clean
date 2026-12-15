
# Portfolio Ver.2.0 デザイン設計書

## 1. デザインコンセプト

- デザイン名：Dark Developer
- 黒に近いネイビーを基調とする
- 青緑色をアクセントカラーとする
- シンプルで技術者らしいデザイン
- 研究内容と開発実績の見やすさを重視する
- ダークモードを初期表示とする
- ライトモードへの切り替えにも対応する

## 2. サイトマップ

- index.html
    - Home
    - About
    - Skills
    - Projects
    - Research
    - Currently Learning
    - Career
    - Contact
- projects/portfolio.html
- research/hcc.html

## 3. カラーパレット

### ダークモード

| 用途 | カラーコード |
| --- | --- |
| Background | #090e17 |
| Surface | #111827 |
| Accent | #2dd4bf |
| Text Primary | #f1f5f9 |
| Text Secondary | #94a3b8 |
| Border | #253247 |

### ライトモード

| 用途 | カラーコード |
| --- | --- |
| Background | #f8fafc |
| Surface | #ffffff |
| Accent | #0f766e |
| Text Primary | #0f172a |
| Text Secondary | #475569 |
| Border | #cbd5e1 |

## 4. タイポグラフィ

- フォント：system-ui, sans-serif
- H1：32〜48px
- H2：26〜32px
- H3：20〜22px
- 本文：16px
- 補足説明：14px
- 技術タグ：13px
- 行間：1.8
- clamp()を使用した文字サイズの調整

## 5. 余白設計

- XS：4px
- S：8px
- M：16px
- L：24px
- XL：32px
- XXL：48px
- セクション間：80px
- スマートフォンのセクション間：48px

## 6. レイアウト設計

- コンテンツの最大横幅：1200px
- コンテンツは中央揃え
- 左右の余白：24px
- カードの角丸：12px
- FlexboxとGridを使用する

## 7. レスポンシブデザイン

### PC：1024px以上

- Skills：3カラム
- Projects：2カラム
- 通常のナビゲーションメニュー

### タブレット：768〜1023px

- Skills：2カラム
- Projects：2カラム
- ハンバーガーメニュー

### スマートフォン：767px以下

- Skills：1カラム
- Projects：1カラム
- ハンバーガーメニュー
- プロフィールと写真を縦方向に配置

## 8. UIコンポーネント

- ヘッダー
- ナビゲーション
- プライマリボタン
- セカンダリボタン
- プロフィール画像
- 技術タグ
- 開発実績カード
- 研究紹介カード
- 経歴タイムライン
- テーマ切り替えボタン
- フッター

## 9. アニメーション

- ボタンのホバーエフェクト
- カードのホバーエフェクト
- スムーズスクロール
- スクロール時のフェードイン
- テーマ切り替え時のトランジション
- prefers-reduced-motionへの配慮

## 10. 実装方針

- CSS変数で配色と余白を管理する
- 共通クラスを使用してコードの重複を減らす
- HTML・CSS・JavaScriptの役割を分離する
- アクセシビリティに配慮する
- 今後の開発実績を追加しやすい構造にする
