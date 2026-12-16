// Administration : menu mobile, notifications, onglets et filtres de listes (délégation d'événements).
(() => {
    const adm = document.getElementById('adm');

    // Menu latéral sur mobile
    document.addEventListener('click', (e) => {
        if (e.target.closest('[data-adm-nav]')) adm.classList.toggle('is-nav-open');
        const close = e.target.closest('[data-toast-close]');
        if (close) close.closest('[data-toast]').remove();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') adm.classList.remove('is-nav-open');
    });

    // Les notifications se ferment seules
    document.querySelectorAll('[data-toast]').forEach((t) => setTimeout(() => t.remove(), 6000));

    // Onglets : [data-tabs] > [data-tab=x] montre [data-panel=x] ; l'onglet est gardé dans l'URL (#x)
    const showTab = (tabs, name) => {
        const btn = tabs.querySelector(`[data-tab="${name}"]`);
        if (!btn) return;
        tabs.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', b === btn));
        document.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== name; });
    };
    document.querySelectorAll('[data-tabs]').forEach((tabs) => {
        showTab(tabs, location.hash.slice(1) || tabs.querySelector('[data-tab]').dataset.tab);
        tabs.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-tab]');
            if (!btn) return;
            showTab(tabs, btn.dataset.tab);
            history.replaceState(null, '', '#' + btn.dataset.tab);
        });
    });

    // Listes : [data-list] contient une recherche, des filtres et des lignes [data-list-item]
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const apply = (list) => {
        const q = norm(list.querySelector('[data-list-search]')?.value || '');
        const f = list.querySelector('[data-list-filter][aria-selected="true"]')?.dataset.listFilter || '';
        list.querySelectorAll('[data-list-item]').forEach((row) => {
            const okText = !q || norm(row.textContent).includes(q);
            const okFilter = !f || (row.dataset.status || '').split(' ').includes(f);
            row.hidden = !(okText && okFilter);
        });
        list.querySelectorAll('[data-list-empty]').forEach((empty) => {
            const scope = empty.closest('[data-panel]') || list;
            empty.hidden = !!scope.querySelector('[data-list-item]:not([hidden])') || !scope.querySelector('[data-list-item]');
        });
    };
    window.admApplyList = (el) => apply(el.closest('[data-list]') || el);
    document.addEventListener('input', (e) => {
        if (e.target.matches('[data-list-search]')) apply(e.target.closest('[data-list]'));
    });
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-list-filter]');
        if (!btn) return;
        btn.parentElement.querySelectorAll('[data-list-filter]').forEach((b) => b.setAttribute('aria-selected', b === btn));
        apply(btn.closest('[data-list]'));
    });
})();
