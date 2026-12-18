// テーマボタンと保存されたテーマを取得する
const themeButton = document.getElementById("theme-button");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    // bodyにlight-modeクラスを追加する
    document.body.classList.add("light-mode");
    // 現在はライトモードなので切り替わり先のダークモードを書く
    themeButton.textContent = "ダークモード";
} else {
    // bodyからlight-modeクラスを削除する
    document.body.classList.remove("light-mode");
    themeButton.textContent = "ライトモード";
}

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    //isLightは、bodyにlight-modeクラスがついているかどうかを判定する変数。ついていればTrue、ついていなければFalse。
    const isLight = document.body.classList.contains("light-mode");

    // contains:指定したクラスが存在するかどうか。戻り値はTrueかFalse.クラス自体は変更しない。
    // 条件式　？　条件がTrueの時に実行する処理　：　条件がFalseの時に実行する処理
    localStorage.setItem("theme", isLight ? "light" : "dark");
    // ボタンの文字を切り替える.textContent：プロパティ（オブジェクトが持つ情報や要素を表す）
    themeButton.textContent = isLight ? "ダークモード" : "ライトモード";
});

const navLinks = document.getElementById("nav-links");
const menuButton = document.getElementById("menu-button");

menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    //要素.setAttribute("属性名", "値");=要素の属性を値に変更
    //Strig()は真偽（true or false）を文字列に変換
    menuButton.setAttribute("aria-expanded", String(isOpen))
    //Openクラスが追加されてる時は「閉じる」、存在しないときは「開く」
    menuButton.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く")
    //openクラスが追加されている時は「×」、存在しない時は「☰」をメニューボタンに表示
    menuButton.textContent = isOpen ? "✕" : "☰";
});

//nav-linksクラスを持つ要素の内側にある全てのaタグを取得
const navItems = document.querySelectorAll(".nav-links a");

//Aboutなどのリンクを押した時にメニューが閉じるようにする
for (const item of navItems) {
    item.addEventListener("click", () => {
        navLinks.classList.remove("open");//openクラスの削除
        menuButton.setAttribute("aria-expanded", "false")
        menuButton.setAttribute("aria-label", "メニューを開く")
        menuButton.textContent =  "☰";
    });
}