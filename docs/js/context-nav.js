/* Realça a seção em leitura, sem substituir a navegação nativa por âncoras. */
(function () {
    "use strict";

    function init() {
        const nav = document.querySelector(".guide-context-nav");
        if (!nav) return;
        const details = nav.querySelector("details");
        const wide = window.matchMedia("(min-width: 1280px)");
        if (details) {
            details.open = wide.matches;
            if (wide.addEventListener) wide.addEventListener("change", event => {
                details.open = event.matches;
            });
        }

        const entries = [...nav.querySelectorAll("a[href^='#']")].map(link => {
            const fragment = link.getAttribute("href").slice(1);
            let id = fragment;
            try { id = decodeURIComponent(fragment); } catch (_) {}
            return { link, target: document.getElementById(id) || document.getElementById(fragment) };
        }).filter(entry => entry.target);
        if (!entries.length) return;

        let current = null;
        let pending = false;
        function update() {
            pending = false;
            let active = null;
            for (const entry of entries) {
                if (entry.target.getBoundingClientRect().top <= 96) active = entry;
                else break;
            }
            if (active === current) return;
            if (current) current.link.removeAttribute("aria-current");
            current = active;
            if (current) current.link.setAttribute("aria-current", "location");
        }
        function schedule() {
            if (!pending) {
                pending = true;
                window.requestAnimationFrame(update);
            }
        }
        nav.addEventListener("click", event => {
            const link = event.target.closest("a[href^='#']");
            if (link && details && !wide.matches) details.open = false;
        });
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        window.addEventListener("hashchange", schedule);
        window.addEventListener("load", schedule, { once: true });
        update();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else init();
})();
