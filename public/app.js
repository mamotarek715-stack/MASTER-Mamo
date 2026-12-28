"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const shortcutsGrid = document.getElementById("shortcutsGrid");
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
        },
        {
            name: "Bing",
            url: "https://www.bing.com",
            icon: "fa-solid fa-magnifying-glass"
        }
    ];

    function showMessage(message) {
        if (hint) hint.textContent = message;
    }

    function loadShortcuts() {
        if (!shortcutsGrid) return;

        shortcutsGrid.innerHTML = "";

        shortcuts.forEach(item => {
            const link = document.createElement("a");
            link.className = "shortcut";
            link.href = item.url;
            link.target = "_self";
            link.rel = "noopener";
            link.setAttribute("aria-label", item.name);

            const icon = document.createElement("i");
            icon.className = item.icon;

            const name = document.createElement("span");
            name.textContent = item.name;

            link.append(icon, name);
            shortcutsGrid.appendChild(link);
        });
    }

    function searchWeb() {
        const query = searchInput?.value.trim();

        if (!query) {
            showMessage("اكتب كلمة البحث أولاً.");
            searchInput?.focus();
            return;
        }

        const url =
            "https://www.google.com/search?q=" +
            encodeURIComponent(query);

        window.location.assign(url);
    }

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

    loadShortcuts();
    showMessage("الموقع جاهز للبحث.");

    console.log("MASTER-Mamo loaded successfully.");
});
