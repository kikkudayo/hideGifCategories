import definePlugin from "@utils/types";

let observer: MutationObserver | null = null;


function processAll() {
    const categories = document.querySelectorAll<HTMLElement>('div[role="button"]:has(span[class*="categoryName"]');
    let favorites: HTMLElement | null = null;

    for (const el of categories) {
        const label = el.querySelector('span[class*="categoryName"]');
        const text = label?.textContent?.trim();

        if (text === "Favorites") {
            favorites = el;
            favorites.style.removeProperty("left");
            favorites.style.setProperty("position", "relative", "important");
            favorites.style.setProperty("margin-left", "12px", "important");
            favorites.style.setProperty("margin-right", "12px", "important");
            favorites.style.setProperty("width", "auto", "important");
        } else {
            el.style.setProperty("display", "none", "important");
        }
    }

    if (!favorites) return;


    const scroller = favorites.closest('[class*="scroller"]') as HTMLElement | null;
    if (scroller) {
        scroller.style.setProperty("overflow", "hidden", "important");
    }
}

export default definePlugin({
    name: "hideGifCategories",
    description: "Hide GIF categories (excluding 'Favorites') in the GIF picker tab.",
    authors: [],

    start() {
        processAll();

        observer = new MutationObserver(() => {
            processAll();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true
        });
    },

    stop() {
        observer?.disconnect();
    }
});