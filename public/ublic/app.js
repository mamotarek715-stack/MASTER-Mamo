const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const shortcutsGrid = document.getElementById("shortcutsGrid");
const playerArea = document.getElementById("playerArea");
const videoFrame = document.getElementById("videoFrame");
const closePlayer = document.getElementById("closePlayer");
const hint = document.getElementById("hint");

const shortcuts = [
    {
        name: "YouTube",
        url: "https://www.youtube.com",
        icon: "fa-brands fa-youtube"
    },
    {
        name: "Google",
        url: "https://www.google.com",
        icon: "fa-brands fa-google"
    },
    {
        name: "Khan Academy",
        url: "https://www.khanacademy.org",
        icon: "fa-solid fa-graduation-cap"
    },
    {
        name: "Wikipedia",
        url: "https://ar.wikipedia.org",
        icon: "fa-brands fa-wikipedia-w"
    }
];

// إنشاء الاختصارات
function loadShortcuts() {
    shortcutsGrid.innerHTML = "";

    shortcuts.forEach(item => {
        const link = document.createElement("a");

        link.className = "shortcut";
        link.href = item.url;
        link.target = "_self";

        const icon = document.createElement("i");
        icon.className = item.icon;

        const name = document.createElement("span");
        name.textContent = item.name;

        link.appendChild(icon);
        link.appendChild(name);

        shortcutsGrid.appendChild(link);
    });
}

// البحث في نفس التبويب
function searchWeb() {
    const query = searchInput.value.trim();

    if (!query) {
        hint.textContent = "اكتب كلمة البحث أولاً.";
        searchInput.focus();
        return;
    }

    const searchUrl =
        "https://www.google.com/search?q=" +
        encodeURIComponent(query);

    window.location.href = searchUrl;
}

// زر البحث
searchBtn.addEventListener("click", searchWeb);

// البحث عند الضغط على Enter
searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchWeb();
    }
});

// إغلاق مشغل الفيديو
closePlayer.addEventListener("click", () => {
    videoFrame.src = "";
    playerArea.style.display = "none";
});

// تحميل الاختصارات
loadShortcuts();
