/* Progressive enhancement: the Markdown links and theme search remain usable without JS. */
(function () {
    "use strict";
    const root = document.documentElement;
    const storageKey = "guideHighContrast";
    function init() {
        const contrast = document.getElementById("guide-contrast-toggle");
        if (contrast) {
            let enabled = false;
            try { enabled = localStorage.getItem(storageKey) === "true"; } catch (_) {}
            function apply(value) {
                root.classList.toggle("guide-contrast", value);
                contrast.setAttribute("aria-pressed", String(value));
                try { localStorage.setItem(storageKey, String(value)); } catch (_) {}
            }
            apply(enabled);
            contrast.hidden = false;
            contrast.addEventListener("click", () => apply(!root.classList.contains("guide-contrast")));
        }
        const filter = document.getElementById("guide-task-search");
        const grid = document.getElementById("guide-task-grid");
        const result = document.getElementById("guide-task-results");
        if (!filter || !grid || !result) return;
        const cards = [...grid.querySelectorAll(".guide-home-card")];
        const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        const entries = cards.map(card => ({card, text: normalize(card.textContent)}));
        filter.closest(".guide-task-filter").hidden = false;
        filter.addEventListener("input", () => {
            const query = normalize(filter.value.trim());
            let count = 0;
            for (const {card, text} of entries) {
                card.hidden = !text.includes(query);
                if (!card.hidden) count++;
            }
            result.hidden = !query;
            result.textContent = count === 1 ? "1 opção encontrada" : count + " opções encontradas";
        });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once: true});
    else init();
})();
