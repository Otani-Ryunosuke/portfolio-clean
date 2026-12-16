const themeButton = document.getElementById("theme-button");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    // bodyにdark-modeクラスを追加する
    document.body.classList.add("dark-mode");
    // ボタンの文字をライトモードに変更する
    themeButton.textContent = "ライトモード";
} else {
    // bodyからdark-modeクラスを削除する
    document.body.classList.remove("dark-mode");
    // ボタンの文字をダークモードに変更する
    themeButton.textContent = "ダークモード";
}

const navLinks = document.getElementById("nav-links");
const menuButton = document.getElementById("menu-button");

menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

const navItems = document.querySelectorAll(".nav-links a");

for (const item of navItems) {
    item.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
}