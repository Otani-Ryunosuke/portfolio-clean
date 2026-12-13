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

countButton.addEventListener("click", () => {
    count++;
    clickDisplay.textContent = `${count}回`;
});

resetButton.addEventListener("click", () => {
    count = 0;
    clickDisplay.textContent = `${count}回`;
});