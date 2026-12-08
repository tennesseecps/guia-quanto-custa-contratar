/* Escala proporcional apenas na área de leitura; a preferência é compartilhada entre capítulos. */
(function () {
    "use strict";
    const key = "userFontSize";
    const sizes = [12, 14, 16, 18, 20, 22, 24];
    let size = 16;
    try {
        const stored = Number(localStorage.getItem(key));
        if (sizes.includes(stored)) size = stored;
    } catch (_) {}

    let content;
    let initialized = false;
    const textSelector = "h1,h2,h3,h4,h5,h6,p,li,td,th,dt,dd,blockquote,pre,code,a,span,strong,em,b,i,small,sup,sub,caption,div[class^='guide-'],ul[class^='guide-'],[style*='font-size']";

    function captureBaseSizes() {
        const elements = [content, ...content.querySelectorAll(textSelector)]
            .filter(el => !el.closest(".guide-toolbar, .guide-context-nav, mjx-container, .MathJax, script, style"));
        // Read all sizes before changing any element; nested text is not scaled twice.
        const original = elements.map(el => [el, getComputedStyle(el).fontSize]);
        original.forEach(([el, font]) => {
            if (/^\d+(\.\d+)?px$/.test(font)) {
                el.style.setProperty("--guide-base-font", font);
                el.setAttribute("data-guide-base-font", "");
            }
        });
    }

    function apply(announce) {
        if (!initialized) return;
        if (size === 16) {
            content.removeAttribute("data-guide-font-scaled");
            content.style.removeProperty("--guide-font-scale");
        } else {
            content.style.setProperty("--guide-font-scale", String(size / 16));
            content.setAttribute("data-guide-font-scaled", "");
        }
        try { localStorage.setItem(key, String(size)); } catch (_) {}
        const decrease = document.getElementById("guide-font-decrease");
        const increase = document.getElementById("guide-font-increase");
        if (decrease) decrease.setAttribute("aria-disabled", String(size === sizes[0]));
        if (increase) increase.setAttribute("aria-disabled", String(size === sizes[sizes.length - 1]));
        const status = document.getElementById("guide-font-status");
        if (announce && status) status.textContent = "Tamanho do texto: " + Math.round(size / 16 * 100) + "%";
    }

    window.diminuirFonte = function () {
        if (size > sizes[0]) { size -= 2; apply(true); }
    };
    window.aumentarFonte = function () {
        if (size < sizes[sizes.length - 1]) { size += 2; apply(true); }
    };
    window.resetarFonte = function () { size = 16; apply(true); };
    window.aplicarFonte = function () { apply(false); };

    function init() {
        content = document.querySelector('.rst-content .section[itemprop="articleBody"]');
        if (!content) return;
        captureBaseSizes();
        initialized = true;
        apply(false);
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else { init(); }
})();
