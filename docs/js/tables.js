/* A rolagem horizontal fica restrita a cada tabela, inclusive por teclado. */
(function () {
    "use strict";
    function init() {
        const content = document.querySelector('.rst-content .section[itemprop="articleBody"]');
        if (!content) return;
        const observer = typeof ResizeObserver === "function"
            ? new ResizeObserver(entries => entries.forEach(entry => {
                const region = entry.target.closest(".wy-table-responsive, .guide-table-scroll");
                if (region) update(region);
            }))
            : null;

        function update(region) {
            const overflowing = region.scrollWidth > region.clientWidth + 1;
            if (overflowing) {
                region.tabIndex = 0;
                region.setAttribute("role", "region");
                region.setAttribute("aria-label", "Tabela com rolagem horizontal");
            } else {
                region.removeAttribute("tabindex");
                region.removeAttribute("role");
                region.removeAttribute("aria-label");
            }
        }

        content.querySelectorAll("table").forEach(table => {
            // The Read the Docs theme already wraps its docutils tables.
            let region = table.closest(".wy-table-responsive, .guide-table-scroll");
            if (!region) {
                region = document.createElement("div");
                region.className = "guide-table-scroll";
                table.before(region);
                region.appendChild(table);
            }
            update(region);
            if (observer) { observer.observe(region); observer.observe(table); }
            else window.addEventListener("resize", () => update(region));
        });
    }
    // Run after the theme's own table setup.
    if (document.readyState === "complete") init();
    else window.addEventListener("load", init, { once: true });
})();
