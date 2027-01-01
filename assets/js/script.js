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
    //String()は真偽（true or false）を文字列に変換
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

//オブジェクト：複数の関連する情報を一つにまとめて管理する
//変数名＝{キー（情報の名前）：”値（実際の情報）”}←キーと値の組み合わせをプロパティという
//オブジェクト名.プロパティ名で値を取得＝ドット記法
const projects = [
    {
        title: "ポートフォリオサイト",
        description: "HTML・CSS・JavaScriptを使用した個人サイト。",
        technologies: ["HTML", "CSS", "JavaScript"],
        status: "制作中",
        github: "https://github.com/Otani-Ryunosuke/portfolio-clean"
    },
    {
        title: "タスク管理アプリ",
        description: "タスクの追加・削除・完了管理を行うアプリ。",
        technologies: ["TypeScript", "React"],
        status: "開発予定",
        github: null
    },
    {
        title: "収入管理アプリ",
        description: "収入・支出の記録と管理",
        technologies: ["TypeScript", "React", "SQL"],
        status: "開発予定",
        github: null
    },
    {
        title: "研究データ分析システム",
        description: "実験データの集計・分析の効率化",
        technologies: ["Python", "画像処理"],
        status: "開発予定",
        github: null
    }
];

//"project-grid"というIDを持つ要素を取得
const projectGrid = document.getElementById("project-grid");
// DOM：HTML文書をツリー構造のオブジェクトとして表現したもの
// DOM操作：JavaScriptからDOMの要素を取得・追加・変更・削除すること
function renderProjects(projectList){//カードの生成処理を関数にする
    //指定した要素の子要素を置き換える→引数無しだと全ての子要素を削除する
    projectGrid.replaceChildren();
    for (const project of projectList) {
        //新しいHTML要素を生成→JS上で<article></article>に対応
        const card = document.createElement("article");
        //今作った要素にクラスを追加
        // →<article class="project-card"></article>に対応
        // →クラスを追加することでCSSで指定しているデザインを適用
        card.classList.add("project-card");

        const heading = document.createElement("h3");
        heading.textContent = project.title;
        //生成した要素を別の要素の子要素として追加→cardの下にheadingを追加
        card.appendChild(heading);

        const description = document.createElement("p");
        description.textContent = project.description;
        card.appendChild(description);

        const status = document.createElement("span");
        status.classList.add("project-status");
        status.textContent = project.status;
        card.appendChild(status);

        const tags = document.createElement("div");
        tags.classList.add("project-tags");

        for (const technology of project.technologies){
            const tag = document.createElement("span");
            tag.classList.add("project-tag");
            tag.textContent = technology;
            tags.appendChild(tag);
        }

        card.appendChild(tags);

        if (project.github !== null) {
        // GitHubリンクが設定されていればリンク要素を生成する
        const githubLink = document.createElement("a");
        githubLink.classList.add("project-link");
        githubLink.href = project.github;
        //新しいタブで開く
        githubLink.target = "_blank";
        //リンク先から元のページへのアクセスを制限
        githubLink.rel = "noopener";
        githubLink.textContent = "GitHub ↗";
        card.appendChild(githubLink);
        }

        //表示領域の子要素としてカードを追加
        projectGrid.appendChild(card);
    }
}

renderProjects(projects);

//条件に一致する全ての要素を取得
const filterButtons = document.querySelectorAll(".filter-button")

for (const button of filterButtons) {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;

        for (const filterButton of filterButtons) {
            filterButton.classList.remove("active");
        }

        button.classList.add("active");

        if (selectedFilter === "all"){
            renderProjects(projects);
        } else {
            const filteredProjects = projects.filter(project => project.status === selectedFilter);
            renderProjects(filteredProjects);
        }
    });
}