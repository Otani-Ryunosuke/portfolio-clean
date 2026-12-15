const userName = "大谷龍之介";
const university = "立命館大学";
const grade = "4回生";

console.log(`名前：${userName}`);
console.log(`大学：${university}`);
console.log(`学年：${grade}`);

const isStudent = true;
const languages = ["Python", "Java", "JavaScript"];

if (isStudent) {
    console.log(`私は現在大学生です。`);
} else {
    console.log(`私は現在大学生ではありません。`);
}

for (const language of languages) {
    console.log(`使用経験のある言語：${language}`);
}

function introduce(name, university) {
    return `私の名前は${name}です。${university}に所属しています。`;
}

const result = introduce(userName, university);
console.log(result);

const title = document.getElementById("title");
const changeButton = document.getElementById("change-button");

changeButton.addEventListener("click", () => {
    title.textContent = "ポートフォリオへようこそ！";
});

let count = 0;
const countButton = document.getElementById("count-button");
const resetButton = document.getElementById("reset-button");
const clickDisplay = document.getElementById("click-display");

function updateDisplay() {
    clickDisplay.textContent = `${count}回`;
}

countButton.addEventListener("click", () => {
    count++;
    updateDisplay();
});

resetButton.addEventListener("click", () => {
    count = 0;
    updateDisplay();
});

const themeButton = document.getElementById("theme-button");

themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");

    themeButton.textContent = isDark ? "ライトモード" : "ダークモード";

    // localStorageに現在のテーマを保存する
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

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