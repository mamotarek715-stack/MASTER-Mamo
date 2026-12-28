"use strict";

// عناصر الصفحة
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const shortcutsGrid = document.getElementById("shortcutsGrid");

const playerArea = document.getElementById("playerArea");
const videoFrame = document.getElementById("videoFrame");
const closePlayer = document.getElementById("closePlayer");

const browserFrame = document.getElementById("browserFrame");
const mainFrame = document.getElementById("mainFrame");

const hint = document.getElementById("hint");

// الاختصارات الرسمية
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
    },
    {
        name: "Bing",
        url: "https://www.bing.com",
        icon: "fa-solid fa-magnifying-glass"
    }
];

// تحديث رسالة الصفحة
function showMessage(message) {
    if (hint) {
        hint.textContent = message;
    }
}

// إنشاء الاختصارات
function loadShortcuts() {
    if (!shortcutsGrid) return;

    shortcutsGrid.innerHTML = "";

    shortcuts.forEach(item => {
        const link = document.createElement("a");

        link.className = "shortcut";
        link.href = item.url;
        link.target = "_self";
        link.setAttribute("aria-label", item.name);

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
    if (!searchInput) return;

    const query = searchInput.value.trim();

    if (!query) {
        showMessage("اكتب كلمة بحث أولاً.");
        searchInput.focus();
        return;
    }

    const searchUrl =
        "https://www.google.com/search?q=" +
        encodeURIComponent(query);

    window.location.href = searchUrl;
}

// تشغيل البحث
if (searchBtn) {
    searchBtn.addEventListener("click", searchWeb);
}

if (searchInput) {
    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            searchWeb();
        }
    });
}

// إغلاق مشغل الفيديو
if (closePlayer && videoFrame && playerArea) {
    closePlayer.addEventListener("click", () => {
        videoFrame.src = "";
        playerArea.style.display = "none";
    });
}

// فتح موقع مسموح في نفس التبويب
function openWebsite(address) {
    try {
        const destination = new URL(address);

        if (
            destination.protocol !== "https:" &&
            destination.protocol !== "http:"
        ) {
            showMessage("نوع الرابط غير مدعوم.");
            return;
        }

        window.location.href = destination.href;

    } catch {
        showMessage("الرابط غير صحيح.");
    }
}

// بدء تشغيل الواجهة
loadShortcuts();

console.log("MASTER PLEASE is ready.");
