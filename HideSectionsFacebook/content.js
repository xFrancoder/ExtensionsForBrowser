const wordsToHide = [
    "Reels",
    "People you may know",
    "Suggestions",
    "Home"
];

function hideSections() {

    const elements = document.querySelectorAll("div, span, a, h2, h3");

    elements.forEach(el => {

        const text = el.textContent?.trim();

        if (!text) return;

        if (wordsToHide.includes(text)) {

            let container = el;

            // Find a large parent section
            for (let i = 0; i < 6; i++) {
                if (!container.parentElement) break;
                container = container.parentElement;
            }

            container.classList.add("fb-cleaner-hidden");
        }

    });

}

hideSections();

new MutationObserver(hide).observe(document.body, {
    childList: true,
    subtree: true
});


const observer = new MutationObserver(() => {
    hideSections();
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});