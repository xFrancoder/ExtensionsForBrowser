function highlightEnglish() {
    const items = document.querySelectorAll(
        'tp-yt-paper-item, .ytp-menuitem'
    );

    items.forEach(item => {
        const text = item.textContent.trim().toLowerCase();

        if (
            text === "english" ||
            text === "english (auto-generated)" ||
            text.startsWith("english")
        ) {
            item.classList.add("highlight-english-language");
        }
    });
}

// YouTube constantly changes the page,
// so we observe DOM changes.
const observer = new MutationObserver(() => {
    highlightEnglish();
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});

highlightEnglish();