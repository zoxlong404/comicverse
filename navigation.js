(() => {
    const NAV_STATE_KEY = 'cv_nav_state';
    const HOME_TYPE_KEY = 'cv_home_type';
    const HOME_SCROLL_KEY = 'cv_home_scroll';

    const homeUrl = window.location.protocol === 'file:'
        ? new URL('index.html', window.location.href).href
        : new URL('/', window.location.href).href;

    const isEpisodePage = Boolean(document.querySelector('.episode-navigation'));

    const isHomeLink = (urlString) => {
        try {
            const url = new URL(urlString, window.location.href);
            return url.pathname === '/' || url.pathname.endsWith('/index.html');
        } catch (_) {
            return false;
        }
    };

    const prefetched = new Set();
    const prefetchUrl = (urlString) => {
        if (!urlString || prefetched.has(urlString)) return;
        if (window.location.protocol === 'file:') return;
        if (navigator.connection && navigator.connection.saveData) return;

        prefetched.add(urlString);
        const linkEl = document.createElement('link');
        linkEl.rel = 'prefetch';
        linkEl.href = urlString;
        document.head.appendChild(linkEl);
    };

    if (!isEpisodePage) {
        const markHome = () => {
            try {
                sessionStorage.setItem(NAV_STATE_KEY, 'home');
                sessionStorage.removeItem(HOME_TYPE_KEY);
                const savedScroll = sessionStorage.getItem(HOME_SCROLL_KEY);
                if (savedScroll !== null) {
                    sessionStorage.removeItem(HOME_SCROLL_KEY);
                    const y = Number(savedScroll);
                    if (Number.isFinite(y) && window.scrollY === 0 && y > 0) {
                        window.scrollTo(0, y);
                    }
                }
            } catch (_) {}
        };

        markHome();
        window.addEventListener('pageshow', markHome);

        // Save homepage scroll position before entering an episode
        document.addEventListener('click', (event) => {
            if (!(event.target instanceof Element)) return;
            const cardLink = event.target.closest('a.comic-link');
            if (!cardLink) return;
            try {
                sessionStorage.setItem(HOME_SCROLL_KEY, String(window.scrollY));
            } catch (_) {}
        });

        document.addEventListener('pointerenter', (event) => {
            if (!(event.target instanceof Element)) return;
            const cardLink = event.target.closest('a.comic-link');
            if (cardLink) prefetchUrl(cardLink.href);
        }, true);

        return;
    }

    let prevState = null;
    let homeType = null;
    try {
        prevState = sessionStorage.getItem(NAV_STATE_KEY);
        homeType = sessionStorage.getItem(HOME_TYPE_KEY);
        sessionStorage.setItem(NAV_STATE_KEY, 'episode');
    } catch (_) {}

    if (prevState === 'home') {
        homeType = 'real';
        try {
            sessionStorage.setItem(HOME_TYPE_KEY, 'real');
        } catch (_) {}
    } else if (prevState !== 'episode') {
        // Direct entry (e.g. from Google or shared link): place homepage behind in history
        homeType = 'synthetic';
        try {
            sessionStorage.setItem(HOME_TYPE_KEY, 'synthetic');
        } catch (_) {}

        const episodeUrl = window.location.href;
        try {
            history.replaceState({ cvSyntheticHome: true }, '', homeUrl);
            history.pushState({ cvEpisode: true }, '', episodeUrl);
        } catch (_) {}
    }

    window.addEventListener('popstate', (event) => {
        if (event.state && event.state.cvSyntheticHome) {
            window.location.replace(homeUrl);
        }
    });

    const goHome = () => {
        if (homeType === 'real') {
            history.back();
        } else {
            window.location.replace(homeUrl);
        }
    };

    const navigateEpisode = (href) => {
        if (isHomeLink(href)) {
            goHome();
            return;
        }
        window.location.replace(href);
    };

    document.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) return;
        const link = event.target.closest('a.back-btn, .episode-navigation a.nav-btn');
        if (!link) return;

        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
            return;
        }

        event.preventDefault();
        navigateEpisode(link.href);
    });

    document.addEventListener('pointerenter', (event) => {
        if (!(event.target instanceof Element)) return;
        const navLink = event.target.closest('a.back-btn, .episode-navigation a.nav-btn');
        if (navLink) prefetchUrl(navLink.href);
    }, true);

    // Keyboard shortcuts on episode pages: Left/Right arrows for episodes, Esc for Home
    document.addEventListener('keydown', (event) => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        const activeTag = document.activeElement && document.activeElement.tagName;
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;

        if (event.key === 'Escape') {
            event.preventDefault();
            goHome();
            return;
        }

        const navLinks = Array.from(document.querySelectorAll('.episode-navigation a.nav-btn'));
        if (event.key === 'ArrowLeft') {
            const prevLink = navLinks.find((a) => a.textContent.includes('Previous'));
            if (prevLink) {
                event.preventDefault();
                navigateEpisode(prevLink.href);
            }
        } else if (event.key === 'ArrowRight') {
            const nextLink = navLinks.find((a) => a.textContent.includes('Next'));
            if (nextLink) {
                event.preventDefault();
                navigateEpisode(nextLink.href);
            }
        }
    });
})();
