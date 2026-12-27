/* ==========================================================================
   YEASIN.DEV — Backend & Full-Stack Portfolio Engine (jQuery 3.7 + ES6)
   Focus: PHP & Laravel • C# & ASP.NET Core • Multi-Theme & Live Color Engine
   ========================================================================== */

$(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. ACCESSIBLE 2-THEME ENGINE (Obsidian Dark & Daylight Clean — WCAG AA)
       ---------------------------------------------------------------------- */
    const THEME_ORDER = ['dark', 'light'];
    const THEME_ICONS = {
        dark: 'bi-moon-stars-fill',
        light: 'bi-sun-fill'
    };
    const THEME_NAMES = {
        dark: 'Obsidian Dark',
        light: 'Daylight Clean'
    };

    function applySurfaceTheme(themeKey, showNotification = false) {
        if (!THEME_ORDER.includes(themeKey)) {
            themeKey = 'dark';
        }
        $('html').attr('data-theme', themeKey);
        try {
            localStorage.setItem('yeasin_portfolio_theme', themeKey);
        } catch (e) {}

        // Update Quick Toggle Icon & ARIA state in Navbar
        const iconClass = THEME_ICONS[themeKey] || 'bi-moon-stars-fill';
        const nextTheme = themeKey === 'dark' ? 'Daylight Clean' : 'Obsidian Dark';
        $('#quickThemeIcon').attr('class', `bi ${iconClass}`);
        $('#quickThemeToggleBtn')
            .attr('aria-pressed', String(themeKey === 'light'))
            .attr('aria-label', `Switch to ${nextTheme} mode`)
            .attr('title', `Switch to ${nextTheme} mode`);

        // Update Active Buttons in Mobile Drawer
        $('[data-set-theme]').removeClass('active').attr('aria-pressed', 'false');
        $(`[data-set-theme="${themeKey}"]`).addClass('active').attr('aria-pressed', 'true');

        // Sync Three.js Contact Network 3D scene palette if initialized
        if (typeof window.__syncContactNetworkTheme === 'function') {
            window.__syncContactNetworkTheme(themeKey);
        }

        if (showNotification) {
            showToast('Theme Updated', `Switched to ${THEME_NAMES[themeKey]} mode`, iconClass);
        }
    }

    // Boot theme safely from pre-paint html attribute or localStorage
    let savedTheme = null;
    try {
        savedTheme = localStorage.getItem('yeasin_portfolio_theme');
    } catch (e) {}
    const initialTheme = $('html').attr('data-theme') || savedTheme || 'dark';
    applySurfaceTheme(initialTheme, false);

    // Event: Click Surface Theme Button (Mobile Drawer)
    $(document).on('click', '[data-set-theme]', function () {
        const selectedTheme = $(this).data('set-theme');
        applySurfaceTheme(selectedTheme, true);
    });

    // Event: Quick Dark / Light Toggle Button in Top Navbar
    $('#quickThemeToggleBtn').on('click', function () {
        const currentTheme = $('html').attr('data-theme') || 'dark';
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applySurfaceTheme(nextTheme, true);
    });

    /* ----------------------------------------------------------------------
       2. HERO ROLE TYPEWRITER (ZERO-CLS) & BACKEND IDE (Developer.cs | Engineer.php | QueryTuning.sql)
       ---------------------------------------------------------------------- */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Track Hero viewport visibility once (shared by Role Typewriter & 3D Tilt/Spotlight)
    const heroSectionEl = document.getElementById('home');
    let isHeroVisible = true;
    const heroVisibilityCallbacks = [];

    if (heroSectionEl && 'IntersectionObserver' in window) {
        const heroObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                isHeroVisible = entry.isIntersecting;
                heroVisibilityCallbacks.forEach(fn => fn(isHeroVisible));
            });
        }, { threshold: 0.05 });
        heroObserver.observe(heroSectionEl);
    }

    // Smooth, zero-CLS typewriter repeating only "Backend & Full-Stack Engineer"
    // Automatically pauses when #home is scrolled off-screen or tab is hidden
    const HERO_ROLE_TEXT = 'Backend & Full-Stack Engineer';

    function initHeroRoleTypewriter() {
        const $el = $('#heroRoleTypewriter');
        if (!$el.length) return;
        if (prefersReducedMotion) {
            $el.text(HERO_ROLE_TEXT);
            return;
        }

        let charIdx = HERO_ROLE_TEXT.length;
        let isDeleting = true;
        let timerId = null;

        function scheduleNext(delay) {
            if (timerId) clearTimeout(timerId);
            if (!isHeroVisible || document.hidden) {
                timerId = null;
                return;
            }
            timerId = setTimeout(tick, delay);
        }

        function tick() {
            timerId = null;
            if (!isHeroVisible || document.hidden) return;

            if (isDeleting) {
                charIdx = Math.max(0, charIdx - 1);
            } else {
                charIdx = Math.min(HERO_ROLE_TEXT.length, charIdx + 1);
            }
            $el.text(HERO_ROLE_TEXT.slice(0, charIdx));

            let delay = isDeleting ? 36 : 65;
            if (!isDeleting && charIdx === HERO_ROLE_TEXT.length) {
                delay = 2600;
                isDeleting = true;
            } else if (isDeleting && charIdx === 0) {
                isDeleting = false;
                delay = 360;
            }
            scheduleNext(delay);
        }

        function syncPlayState() {
            if (isHeroVisible && !document.hidden) {
                if (!timerId) scheduleNext(650);
            } else if (timerId) {
                clearTimeout(timerId);
                timerId = null;
            }
        }

        heroVisibilityCallbacks.push(syncPlayState);
        document.addEventListener('visibilitychange', syncPlayState);
        scheduleNext(2400);
    }

    initHeroRoleTypewriter();

    // Live Auto-Typing Backend Hero IDE (Developer.cs | Engineer.php | QueryTuning.sql)
    const IDE_TAB_FILES = {
        cs: {
            tabId: 'ideTabCs',
            filename: 'Developer.cs',
            langShort: 'C#',
            langFull: 'C# (.NET 8)',
            console: {
                badge: '200 OK',
                cmd: '$ dotnet run --configuration Release',
                line1: 'ASP.NET Core 8 Minimal API ready • DI & EF Core initialized',
                line2: 'BuildApi() => "Clean, Fast & Scalable Systems" (11ms)'
            },
            lines: [
                { num: 1, plain: '// ASP.NET Core 8 Minimal API Profile', html: '<span class="tok-cm">// ASP.NET Core 8 Minimal API Profile</span>' },
                { num: 2, plain: 'namespace Yeasin.Portfolio.Core;', html: '<span class="tok-kw">namespace</span> <span class="tok-num">Yeasin.Portfolio.Core</span>;' },
                { num: 3, plain: '', html: '&nbsp;' },
                { num: 4, plain: 'public sealed record DeveloperProfile(', html: '<span class="tok-kw">public sealed record</span> <span class="tok-num">DeveloperProfile</span>(' },
                { num: 5, plain: '    string Name = "Yeasin Arafat",', html: '    <span class="tok-key">string</span> Name = <span class="tok-str">"Yeasin Arafat"</span>,' },
                { num: 6, plain: '    string Role = "Backend & Full-Stack",', html: '    <span class="tok-key">string</span> Role = <span class="tok-str">"Backend &amp; Full-Stack"</span>,' },
                { num: 7, plain: '    string Framework = "ASP.NET Core 8",', html: '    <span class="tok-key">string</span> Framework = <span class="tok-str">"ASP.NET Core 8"</span>,' },
                { num: 8, plain: '    string Database = "SQL Server + EF Core"', html: '    <span class="tok-key">string</span> Database = <span class="tok-str">"SQL Server + EF Core"</span>' },
                { num: 9, plain: ') {', html: ') {' },
                { num: 10, plain: '    public string BuildApi() =>', html: '    <span class="tok-kw">public</span> <span class="tok-key">string</span> <span class="tok-num">BuildApi</span>() =&gt;' },
                { num: 11, plain: '        "Clean, Fast & Scalable Systems";', html: '        <span class="tok-str">"Clean, Fast &amp; Scalable Systems"</span>;' },
                { num: 12, plain: '}', html: '}' }
            ]
        },
        php: {
            tabId: 'ideTabPhp',
            filename: 'Engineer.php',
            langShort: 'PHP',
            langFull: 'PHP 8.3 (Laravel)',
            console: {
                badge: 'ONLINE',
                cmd: '$ php artisan engineer:profile --env=production',
                line1: 'Laravel 11 + PHP 8.3 booted • Redis cache HIT (3ms)',
                line2: 'architecture() => "Clean APIs & Queue-Driven Jobs"'
            },
            lines: [
                { num: 1, plain: '<?php // Laravel 11 Service Profile', html: '<span class="tok-kw">&lt;?php</span> <span class="tok-cm">// Laravel 11 Service Profile</span>' },
                { num: 2, plain: 'namespace App\\Services;', html: '<span class="tok-kw">namespace</span> <span class="tok-num">App\\Services</span>;' },
                { num: 3, plain: '', html: '&nbsp;' },
                { num: 4, plain: 'final class EngineerProfile {', html: '<span class="tok-kw">final class</span> <span class="tok-num">EngineerProfile</span> {' },
                { num: 5, plain: "    public string $name = 'Yeasin Arafat';", html: '    <span class="tok-kw">public</span> <span class="tok-key">string</span> $name = <span class="tok-str">\'Yeasin Arafat\'</span>;' },
                { num: 6, plain: "    public array $stack = [", html: '    <span class="tok-kw">public</span> <span class="tok-key">array</span> $stack = [' },
                { num: 7, plain: "        'PHP 8.3', 'Laravel 11', 'MySQL', 'Redis'", html: '        <span class="tok-str">\'PHP 8.3\'</span>, <span class="tok-str">\'Laravel 11\'</span>, <span class="tok-str">\'MySQL\'</span>, <span class="tok-str">\'Redis\'</span>' },
                { num: 8, plain: '    ];', html: '    ];' },
                { num: 9, plain: '', html: '&nbsp;' },
                { num: 10, plain: '    public function architecture(): string {', html: '    <span class="tok-kw">public function</span> <span class="tok-num">architecture</span>(): <span class="tok-key">string</span> {' },
                { num: 11, plain: "        return 'Clean APIs & Queue-Driven Jobs';", html: '        <span class="tok-kw">return</span> <span class="tok-str">\'Clean APIs &amp; Queue-Driven Jobs\'</span>;' },
                { num: 12, plain: '    }', html: '    }' },
                { num: 13, plain: '}', html: '}' }
            ]
        },
        sql: {
            tabId: 'ideTabSql',
            filename: 'Profile.sql',
            langShort: 'SQL',
            langFull: 'SQL Server (T-SQL)',
            console: {
                badge: '1 ROW',
                cmd: '$ sqlcmd -Q "SELECT * FROM dbo.SoftwareEngineers WHERE Handle=\'yeasin.dev\'"',
                line1: 'Yeasin Arafat | Backend & Full-Stack | Laravel 11 · .NET 8 · SQL',
                line2: '(1 row affected) • Execution time: 2ms'
            },
            lines: [
                { num: 1, plain: '-- Backend & Full-Stack Engineer Profile', html: '<span class="tok-cm">-- Backend &amp; Full-Stack Engineer Profile</span>' },
                { num: 2, plain: 'SELECT', html: '<span class="tok-kw">SELECT</span>' },
                { num: 3, plain: "    FullName  = 'Yeasin Arafat',", html: '    <span class="tok-key">FullName</span>  = <span class="tok-str">\'Yeasin Arafat\'</span>,' },
                { num: 4, plain: "    Role      = 'Backend & Full-Stack Engineer',", html: '    <span class="tok-key">Role</span>      = <span class="tok-str">\'Backend &amp; Full-Stack Engineer\'</span>,' },
                { num: 5, plain: "    Backend   = 'PHP 8+, Laravel 11, C#, .NET 8',", html: '    <span class="tok-key">Backend</span>   = <span class="tok-str">\'PHP 8+, Laravel 11, C#, .NET 8\'</span>,' },
                { num: 6, plain: "    Databases = 'SQL Server, MySQL, PostgreSQL, Redis',", html: '    <span class="tok-key">Databases</span> = <span class="tok-str">\'SQL Server, MySQL, PostgreSQL, Redis\'</span>,' },
                { num: 7, plain: "    Frontend  = 'Bootstrap 5, JavaScript (ES6+), jQuery',", html: '    <span class="tok-key">Frontend</span>  = <span class="tok-str">\'Bootstrap 5, JavaScript (ES6+), jQuery\'</span>,' },
                { num: 8, plain: "    DevOps    = 'Git, Docker, IIS, Nginx, CI/CD',", html: '    <span class="tok-key">DevOps</span>    = <span class="tok-str">\'Git, Docker, IIS, Nginx, CI/CD\'</span>,' },
                { num: 9, plain: "    Location  = 'Dhaka, Bangladesh (UTC+6)'", html: '    <span class="tok-key">Location</span>  = <span class="tok-str">\'Dhaka, Bangladesh (UTC+6)\'</span>' },
                { num: 10, plain: 'FROM dbo.SoftwareEngineers', html: '<span class="tok-kw">FROM</span> dbo.<span class="tok-num">SoftwareEngineers</span>' },
                { num: 11, plain: "WHERE Handle = 'yeasin.dev';", html: '<span class="tok-kw">WHERE</span> <span class="tok-key">Handle</span> = <span class="tok-str">\'yeasin.dev\'</span>;' }
            ]
        }
    };

    let activeIdeTabKey = 'cs';

    function escapeHtmlStr(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    let autoTypeRaf = null;
    function startPortfolioAutoType(tabKey) {
        if (tabKey && IDE_TAB_FILES[tabKey]) {
            activeIdeTabKey = tabKey;
        }
        const activeFile = IDE_TAB_FILES[activeIdeTabKey] || IDE_TAB_FILES.cs;
        const codeLines = activeFile.lines;

        // Sync IDE header, tabpanel ARIA & status bar metadata
        $('#akIdeLangShort').text(activeFile.langShort);
        $('#akIdeLangFull').text(activeFile.langFull);
        $('#akIdePanel').attr('aria-labelledby', activeFile.tabId);

        const $container = $('#akAutoTypeContainer');
        if (!$container.length) {
            return;
        }
        if (autoTypeRaf) {
            cancelAnimationFrame(autoTypeRaf);
        }

        // Precompute character offsets per line
        const offsets = [];
        let totalChars = 0;
        codeLines.forEach((line) => {
            offsets.push(totalChars);
            totalChars += line.plain.length + 1;
        });

        if (prefersReducedMotion) {
            const fullHtml = codeLines.map(
                (line) => `<div class="ak-code-line"><span class="ak-ln">${line.num}</span><span>${line.html}</span></div>`
            ).join('') + `<div class="ak-code-line mt-1"><span class="ak-ln">${codeLines.length + 1}</span><span class="ak-code-cursor"></span></div>`;
            $container.html(fullHtml);
            return;
        }

        let startTime = null;
        const duration = 1250; // Crisp typing speed

        function renderFrame(timestamp) {
            if (!startTime) {
                startTime = timestamp;
            }
            const elapsed = Math.max(0, timestamp - startTime - 120);
            const currentChars = Math.min(totalChars, Math.floor((elapsed / duration) * totalChars));

            let htmlOut = '';
            codeLines.forEach((line, idx) => {
                const lineStart = offsets[idx];
                const lineEnd = lineStart + line.plain.length;

                if (currentChars <= lineStart) {
                    return;
                } else if (currentChars >= lineEnd) {
                    htmlOut += `<div class="ak-code-line"><span class="ak-ln">${line.num}</span><span>${line.html}</span></div>`;
                } else {
                    const subCount = currentChars - lineStart;
                    const subText = escapeHtmlStr(line.plain.substring(0, subCount));
                    htmlOut += `<div class="ak-code-line"><span class="ak-ln">${line.num}</span><span>${subText}<span class="ak-code-cursor"></span></span></div>`;
                }
            });

            if (currentChars >= totalChars) {
                htmlOut += `<div class="ak-code-line mt-1"><span class="ak-ln">${codeLines.length + 1}</span><span class="ak-code-cursor"></span></div>`;
            }

            $container.html(htmlOut);

            if (currentChars < totalChars) {
                autoTypeRaf = requestAnimationFrame(renderFrame);
            }
        }

        autoTypeRaf = requestAnimationFrame(renderFrame);
    }

    startPortfolioAutoType('cs');

    function selectIdeTab($tab, moveFocus = false) {
        const selectedTab = $tab.data('ide-tab');
        if (!selectedTab || !IDE_TAB_FILES[selectedTab]) return;

        $('.ak-file-tab[data-ide-tab]')
            .removeClass('active')
            .attr('aria-selected', 'false')
            .attr('tabindex', '-1');
        $tab.addClass('active')
            .attr('aria-selected', 'true')
            .attr('tabindex', '0');

        if (moveFocus) {
            $tab.trigger('focus');
        }
        startPortfolioAutoType(selectedTab);
        const $console = $('#akIdeConsole');
        if ($console.length && !$console.prop('hidden')) {
            renderIdeConsole(selectedTab, false);
        }
    }

    let consoleRunTimer = null;
    function renderIdeConsole(tabKey, animateRun = true) {
        const activeFile = IDE_TAB_FILES[tabKey] || IDE_TAB_FILES.cs;
        const out = activeFile.console;
        const $console = $('#akIdeConsole');
        if (!$console.length || !out) return;

        if (consoleRunTimer) {
            clearTimeout(consoleRunTimer);
            consoleRunTimer = null;
        }

        $console.prop('hidden', false).addClass('is-open');
        $('#akConsoleCmd').text(out.cmd);

        if (animateRun && !prefersReducedMotion) {
            $('#akConsoleBadge').text('RUN').addClass('is-running');
            $('#akConsoleLine1').text(`Executing ${activeFile.filename}...`);
            $('#akConsoleLine2').text('');
            consoleRunTimer = setTimeout(function () {
                $('#akConsoleBadge').text(out.badge).removeClass('is-running');
                $('#akConsoleLine1').text(out.line1);
                $('#akConsoleLine2').text(out.line2);
            }, 380);
        } else {
            $('#akConsoleBadge').text(out.badge).removeClass('is-running');
            $('#akConsoleLine1').text(out.line1);
            $('#akConsoleLine2').text(out.line2);
        }
    }

    $('#akConsoleCloseBtn').on('click', function () {
        $('#akIdeConsole').removeClass('is-open').prop('hidden', true);
    });

    // Interactive Hero IDE Tab Switching (Developer.cs | Engineer.php | QueryTuning.sql)
    $(document).on('click', '.ak-file-tab[data-ide-tab]', function () {
        selectIdeTab($(this), false);
    });

    // WAI-ARIA Tablist Keyboard Navigation (ArrowLeft / ArrowRight / Home / End)
    $(document).on('keydown', '.ak-file-tab[data-ide-tab]', function (e) {
        const $tabs = $('.ak-file-tab[data-ide-tab]');
        const idx = $tabs.index(this);
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            selectIdeTab($tabs.eq((idx + 1) % $tabs.length), true);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            selectIdeTab($tabs.eq((idx - 1 + $tabs.length) % $tabs.length), true);
        } else if (e.key === 'Home') {
            e.preventDefault();
            selectIdeTab($tabs.first(), true);
        } else if (e.key === 'End') {
            e.preventDefault();
            selectIdeTab($tabs.last(), true);
        }
    });

    // Run Profile Button -> Replay active IDE tab + reveal live execution console output
    $('#akReplayCodeBtn').on('click', function () {
        const activeFile = IDE_TAB_FILES[activeIdeTabKey] || IDE_TAB_FILES.cs;
        startPortfolioAutoType(activeIdeTabKey);
        renderIdeConsole(activeIdeTabKey, true);
        showToast(`Executed ${activeFile.filename}`, activeFile.console ? activeFile.console.line1 : `Running ${activeFile.langFull}`, 'bi-terminal-fill');
    });

    /* ----------------------------------------------------------------------
       2B. HERO TERMINAL RESUME DOWNLOAD & GIT LOG PROJECTS HOVER POPUP
       ---------------------------------------------------------------------- */
    // Easy-to-edit array for View Projects -> `git log --oneline -3` hover popup
    const HERO_GIT_LOG_PROJECTS = [
        { hash: 'a3f9c1', message: 'feat: E-commerce REST API' },
        { hash: '7be204', message: 'feat: HR & Payroll System' },
        { hash: '1c88de', message: 'fix: Inventory query 4× faster' }
    ];

    function renderHeroGitLogPopup() {
        const $list = $('#heroGitLogList');
        if (!$list.length) return;
        const html = HERO_GIT_LOG_PROJECTS.map(function (item) {
            return (
                '<div class="yd-gitlog-item">' +
                    '<span class="yd-gitlog-hash">' + $('<div>').text(item.hash).html() + '</span>' +
                    '<span class="yd-gitlog-msg">' + $('<div>').text(item.message).html() + '</span>' +
                '</div>'
            );
        }).join('');
        $list.html(html);
    }
    renderHeroGitLogPopup();

    // View Projects button smooth scroll to #projects
    $('#heroViewProjectsBtn').on('click', function (e) {
        const target = document.querySelector('#projects');
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });

    // Unified Resume Download Handler (Honest availability check, no fake progress or fabricated file sizes)
    async function triggerResumeDownload(resumePath) {
        const path = resumePath || 'assets/Yeasin_CV.pdf';
        const triggerNativeDownload = function () {
            const tempLink = document.createElement('a');
            tempLink.href = path;
            tempLink.setAttribute('download', 'Yeasin_CV.pdf');
            document.body.appendChild(tempLink);
            tempLink.click();
            document.body.removeChild(tempLink);
        };

        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
            try {
                const response = await fetch(path, { method: 'HEAD', cache: 'no-store' });
                if (!response.ok) {
                    showToast(
                        'Resume PDF Unavailable',
                        'Yeasin_CV.pdf has not been uploaded yet. You can reach out via hello@yeasin.dev.',
                        'bi-info-circle-fill'
                    );
                    return;
                }
                triggerNativeDownload();
                showToast('Downloading Resume', 'Starting download for Yeasin_CV.pdf', 'bi-file-earmark-arrow-down-fill');
            } catch (err) {
                showToast(
                    'Resume PDF Unavailable',
                    'Could not verify Yeasin_CV.pdf right now. Contact hello@yeasin.dev for a direct copy.',
                    'bi-exclamation-circle-fill'
                );
            }
            return;
        }

        // Local file:// preview fallback
        triggerNativeDownload();
        showToast(
            'Opening Resume PDF',
            'If download does not start, ensure Yeasin_CV.pdf is placed in assets/.',
            'bi-file-earmark-arrow-down-fill'
        );
    }

    $(document).on('click', '.download-cv-btn', function (e) {
        e.preventDefault();
        const resumePath = $(this).attr('data-resume-path') || $(this).attr('href') || 'assets/Yeasin_CV.pdf';
        triggerResumeDownload(resumePath);
    });

    // 3D Perspective Tilt on Hero Code Terminal + Interactive Ambient Spotlight (Hero-scoped & passive)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const tiltCard = document.getElementById('akHeroTiltCard');
    if (tiltCard && heroSectionEl && !isTouchDevice && !prefersReducedMotion) {
        let tiltRaf = 0;
        let lastClientX = 0;
        let lastClientY = 0;
        let cachedHeroRect = heroSectionEl.getBoundingClientRect();

        window.addEventListener('resize', function () {
            cachedHeroRect = heroSectionEl.getBoundingClientRect();
        }, { passive: true });

        heroSectionEl.addEventListener('mousemove', function (e) {
            if (!isHeroVisible || document.hidden) return;
            lastClientX = e.clientX;
            lastClientY = e.clientY;
            if (tiltRaf) return;
            tiltRaf = requestAnimationFrame(function () {
                tiltRaf = 0;
                const nx = (lastClientX / window.innerWidth - 0.5) * 16;
                const ny = (lastClientY / window.innerHeight - 0.5) * 16;
                tiltCard.style.transform = `perspective(1000px) rotateY(${(nx * 0.45).toFixed(2)}deg) rotateX(${(-ny * 0.45).toFixed(2)}deg)`;

                if (cachedHeroRect.width > 0 && cachedHeroRect.height > 0) {
                    const relX = ((lastClientX - cachedHeroRect.left) / cachedHeroRect.width) * 100;
                    const relY = ((lastClientY - cachedHeroRect.top) / cachedHeroRect.height) * 100;
                    heroSectionEl.style.setProperty('--hero-mx', `${Math.max(0, Math.min(100, relX)).toFixed(1)}%`);
                    heroSectionEl.style.setProperty('--hero-my', `${Math.max(0, Math.min(100, relY)).toFixed(1)}%`);
                }
            });
        }, { passive: true });

        heroSectionEl.addEventListener('mouseleave', function () {
            tiltCard.style.transform = '';
        }, { passive: true });
    }

    /* ----------------------------------------------------------------------
       3. DYNAMIC FOOTER COPYRIGHT YEAR
       ---------------------------------------------------------------------- */
    $('#currentYear').text(new Date().getFullYear());

    /* ----------------------------------------------------------------------
       4. INTERACTIVE 3D SKILLS UNIVERSE GLOBE & JQUERY FILTERABLE SKILLS
       ---------------------------------------------------------------------- */
    const GLOBE_SKILLS = [
        { label: 'PHP 8+', icon: 'bi-code-slash', cat: 'backend' },
        { label: 'Laravel', icon: 'bi-layers-fill', cat: 'backend' },
        { label: 'C#', icon: 'bi-braces', cat: 'backend' },
        { label: 'ASP.NET Core', icon: 'bi-hdd-rack-fill', cat: 'backend' },
        { label: 'Web API', icon: 'bi-cloud-check-fill', cat: 'backend' },
        { label: 'EF Core', icon: 'bi-boxes', cat: 'backend' },
        { label: 'Eloquent', icon: 'bi-database-gear', cat: 'backend' },
        { label: 'REST APIs', icon: 'bi-arrow-left-right', cat: 'backend' },
        { label: 'JWT / OAuth2', icon: 'bi-shield-lock-fill', cat: 'backend' },
        { label: 'SQL Server', icon: 'bi-server', cat: 'database' },
        { label: 'MySQL', icon: 'bi-database-fill', cat: 'database' },
        { label: 'PostgreSQL', icon: 'bi-hdd-stack-fill', cat: 'database' },
        { label: 'Redis', icon: 'bi-lightning-charge-fill', cat: 'database' },
        { label: 'HTML5', icon: 'bi-filetype-html', cat: 'frontend' },
        { label: 'CSS3', icon: 'bi-filetype-css', cat: 'frontend' },
        { label: 'Bootstrap 5', icon: 'bi-bootstrap-fill', cat: 'frontend' },
        { label: 'JavaScript', icon: 'bi-filetype-js', cat: 'frontend' },
        { label: 'jQuery & AJAX', icon: 'bi-lightning-fill', cat: 'frontend' },
        { label: 'Git & GitHub', icon: 'bi-git', cat: 'devops' },
        { label: 'Docker', icon: 'bi-box-seam-fill', cat: 'devops' },
        { label: 'Clean Arch', icon: 'bi-layers-half', cat: 'devops' }
    ];

    function initSkillsGlobe() {
        const container = document.getElementById('skillsGlobeContainer');
        const scene = document.getElementById('skillsGlobeScene');
        if (!container || !scene) {
            return;
        }

        const N = GLOBE_SKILLS.length;
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        const nodes = [];

        scene.innerHTML = '';

        // Distribute nodes uniformly on a 3D Fibonacci sphere
        GLOBE_SKILLS.forEach((item, i) => {
            const y = 1 - (i / (N - 1)) * 2; // y from 1 to -1
            const radiusAtY = Math.sqrt(1 - y * y);
            const theta = goldenAngle * i;
            const x = Math.cos(theta) * radiusAtY;
            const z = Math.sin(theta) * radiusAtY;

            const el = document.createElement('div');
            el.className = 'ak-globe-node';
            el.setAttribute('data-skill-label', item.label);
            el.setAttribute('data-skill-cat', item.cat);
            el.innerHTML = `<i class="bi ${item.icon}"></i><span>${item.label}</span>`;
            scene.appendChild(el);

            nodes.push({ x, y, z, el, label: item.label, cat: item.cat });
        });

        let velX = 0.0035;
        let velY = 0.0055;
        let isDragging = false;
        let lastX = 0;
        let lastY = 0;

        function rotatePoints(ax, ay) {
            const cosX = Math.cos(ax);
            const sinX = Math.sin(ax);
            const cosY = Math.cos(ay);
            const sinY = Math.sin(ay);

            nodes.forEach((node) => {
                // Rotate around Y axis
                const x1 = node.x * cosY - node.z * sinY;
                const z1 = node.z * cosY + node.x * sinY;
                // Rotate around X axis
                const y2 = node.y * cosX - z1 * sinX;
                const z2 = z1 * cosX + node.y * sinX;

                node.x = x1;
                node.y = y2;
                node.z = z2;
            });
        }

        let globeRafId = null;
        let isGlobeVisible = true;

        function paintGlobeFrame() {
            const w = container.clientWidth;
            const h = container.clientHeight;
            if (!w || !h) return;

            const radius = Math.min(w, h) * 0.39;
            if (!isDragging && !prefersReducedMotion) {
                rotatePoints(velX, velY);
                velX += (0.0028 - velX) * 0.03;
                velY += (0.005 - velY) * 0.03;
            }

            nodes.forEach((node) => {
                const scale = 0.65 + (node.z + 1) * 0.28; // 0.65 (back) to 1.21 (front)
                const opacity = Math.max(0.22, Math.min(1, 0.3 + (node.z + 1) * 0.38));
                const px = node.x * radius;
                const py = node.y * radius;
                const zIdx = Math.round((node.z + 1) * 20);

                node.el.style.transform = `translate3d(calc(-50% + ${px.toFixed(1)}px), calc(-50% + ${py.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
                node.el.style.opacity = opacity.toFixed(2);
                node.el.style.zIndex = zIdx;
            });
        }

        function renderGlobe() {
            globeRafId = null;
            if (!isGlobeVisible || document.hidden || container.offsetParent === null) {
                return;
            }
            paintGlobeFrame();
            if (!prefersReducedMotion) {
                globeRafId = requestAnimationFrame(renderGlobe);
            }
        }

        function startGlobeLoop() {
            if (globeRafId) return;
            paintGlobeFrame();
            if (!prefersReducedMotion && isGlobeVisible && !document.hidden && container.offsetParent !== null) {
                globeRafId = requestAnimationFrame(renderGlobe);
            }
        }

        function stopGlobeLoop() {
            if (globeRafId) {
                cancelAnimationFrame(globeRafId);
                globeRafId = null;
            }
        }

        // Pause RAF loop when #skills globe is scrolled off-screen or hidden
        if ('IntersectionObserver' in window) {
            const globeObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    isGlobeVisible = entry.isIntersecting;
                    if (isGlobeVisible) {
                        startGlobeLoop();
                    } else {
                        stopGlobeLoop();
                    }
                });
            }, { threshold: 0.05 });
            globeObserver.observe(container);
        }

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                stopGlobeLoop();
            } else if (isGlobeVisible) {
                startGlobeLoop();
            }
        });

        // Repaint cleanly on viewport resize / mobile orientation change
        window.addEventListener('resize', function () {
            if (isGlobeVisible) {
                paintGlobeFrame();
            }
        });

        // Pointer drag interaction (scroll-safe on touch devices: never hijacks vertical scroll)
        container.addEventListener('pointerdown', function (e) {
            isDragging = true;
            lastX = e.clientX;
            lastY = e.clientY;
            if (e.pointerType !== 'touch' && container.setPointerCapture) {
                container.setPointerCapture(e.pointerId);
            }
        });

        container.addEventListener('pointermove', function (e) {
            if (!isDragging) {
                return;
            }
            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;
            lastX = e.clientX;
            lastY = e.clientY;

            // On touch screens, spin horizontally on swipe without fighting vertical page scroll
            if (e.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx) * 1.2) {
                return;
            }

            const ay = dx * 0.0075;
            const ax = e.pointerType === 'touch' ? 0 : -dy * 0.0075;
            rotatePoints(ax, ay);
            velX = ax * 0.45;
            velY = ay * 0.45;
            paintGlobeFrame();
        });

        function endDrag() {
            isDragging = false;
        }
        container.addEventListener('pointerup', endDrag);
        container.addEventListener('pointercancel', endDrag);
        container.addEventListener('lostpointercapture', endDrag);
        window.addEventListener('pointerup', endDrag, { passive: true });
        window.addEventListener('pointercancel', endDrag, { passive: true });
        window.addEventListener('blur', endDrag);

        // Helper: highlight matching globe node, or fall back to its domain nodes
        function highlightSkillOnGlobe($btn) {
            const nodeName = $btn.attr('data-skill-node');
            const category = $btn.closest('.skill-item').attr('data-category');
            $('.ak-globe-node').removeClass('node-active');
            const $exact = nodeName ? $(`.ak-globe-node[data-skill-label="${nodeName}"]`) : $();
            if ($exact.length) {
                $exact.addClass('node-active');
            } else if (category) {
                $(`.ak-globe-node[data-skill-cat="${category}"]`).addClass('node-active');
            }
        }

        // Hover / focus on a skill button previews its node/domain on the globe
        $(document).on('mouseenter focus', '.skill-tech-btn', function () {
            highlightSkillOnGlobe($(this));
        }).on('mouseleave blur', '.skill-tech-btn', function () {
            const $selected = $('.skill-tech-btn.is-selected');
            if ($selected.length) {
                highlightSkillOnGlobe($selected.first());
            } else {
                const activeFilter = $('#skillsFilterNav .filter-tab-btn.active').data('skill-filter');
                $('.ak-globe-node').removeClass('node-active');
                if (activeFilter && activeFilter !== 'all') {
                    $(`.ak-globe-node[data-skill-cat="${activeFilter}"]`).addClass('node-active');
                }
            }
        });

        // Clicking any of the 40 semantic skill buttons selects it & updates live terminal readout
        $(document).on('click', '.skill-tech-btn', function () {
            const $btn = $(this);
            const wasSelected = $btn.hasClass('is-selected');
            $('.skill-tech-btn').removeClass('is-selected').attr('aria-pressed', 'false');

            const activeFilter = $('#skillsFilterNav .filter-tab-btn.active').data('skill-filter') || 'all';
            if (wasSelected) {
                $('#akSkillCmdText').text(FILTER_CMD_NAMES[activeFilter] || 'cat full_stack_skills.json');
                $('.ak-globe-node').removeClass('node-active');
                if (activeFilter !== 'all') {
                    $(`.ak-globe-node[data-skill-cat="${activeFilter}"]`).addClass('node-active');
                }
                return;
            }

            $btn.addClass('is-selected').attr('aria-pressed', 'true');
            const label = $btn.text().trim();
            const category = $btn.closest('.skill-item').attr('data-category') || 'stack';
            const tier = $btn.attr('data-skill-tier') === 'Core' ? ' [Core]' : '';
            $('#akSkillCmdText').text(`inspect --${category} "${label}"${tier}`);
            highlightSkillOnGlobe($btn);
        });

        // Hovering a 3D globe node highlights the corresponding skill button in skill_tree.json
        $(document).on('mouseenter', '.ak-globe-node', function () {
            const label = $(this).attr('data-skill-label');
            $(`.skill-tech-btn[data-skill-node="${label}"]`).addClass('btn-pulse-active');
        }).on('mouseleave', '.ak-globe-node', function () {
            $('.skill-tech-btn').removeClass('btn-pulse-active');
        });

        startGlobeLoop();
    }

    initSkillsGlobe();

    // Skills Category Filter Tabs (All | Backend | Frontend | Database | DevOps)
    const FILTER_CMD_NAMES = {
        all: 'cat full_stack_skills.json',
        backend: 'cat backend_laravel_dotnet.json',
        frontend: 'cat frontend_ui_stack.json',
        database: 'cat relational_databases.json',
        devops: 'cat devops_architecture.json'
    };

    $('#skillsFilterNav .filter-tab-btn').on('click', function () {
        const filterValue = $(this).data('skill-filter');
        $('#skillsFilterNav .filter-tab-btn').removeClass('active').attr('aria-pressed', 'false');
        $(this).addClass('active').attr('aria-pressed', 'true');
        $('.skill-tech-btn').removeClass('is-selected').attr('aria-pressed', 'false');
        $('#akSkillCmdText').text(FILTER_CMD_NAMES[filterValue] || 'cat full_stack_skills.json');

        if (filterValue === 'all') {
            $('#skillsGrid .skill-item').stop(true, true).slideDown(260, function () {
                if (typeof refreshScrollMetrics === 'function') refreshScrollMetrics();
            });
            $('.ak-globe-node').removeClass('node-active');
        } else {
            $('#skillsGrid .skill-item').each(function () {
                const itemCategory = $(this).data('category');
                if (itemCategory === filterValue) {
                    $(this).stop(true, true).slideDown(260, function () {
                        if (typeof refreshScrollMetrics === 'function') refreshScrollMetrics();
                    });
                } else {
                    $(this).stop(true, true).slideUp(180, function () {
                        if (typeof refreshScrollMetrics === 'function') refreshScrollMetrics();
                    });
                }
            });
            // Highlight matching category nodes on the 3D globe
            $('.ak-globe-node').removeClass('node-active');
            $(`.ak-globe-node[data-skill-cat="${filterValue}"]`).addClass('node-active');
        }
    });

    /* ----------------------------------------------------------------------
       5. GET IN TOUCH — THREE.JS NETWORK 3D & GLASSMORPHIC UBUNTU TERMINAL
       ---------------------------------------------------------------------- */
    // Safe Clipboard Helper with navigator.clipboard + execCommand('copy') fallback
    function copyTextToClipboard(text) {
        return new Promise(function (resolve, reject) {
            const fallbackCopy = function () {
                try {
                    const ta = document.createElement('textarea');
                    ta.value = text;
                    ta.setAttribute('readonly', '');
                    ta.style.position = 'fixed';
                    ta.style.top = '-9999px';
                    ta.style.left = '-9999px';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    ta.setSelectionRange(0, text.length);
                    const ok = document.execCommand('copy');
                    document.body.removeChild(ta);
                    if (ok) resolve();
                    else reject(new Error('execCommand copy failed'));
                } catch (err) {
                    reject(err);
                }
            };

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(resolve).catch(fallbackCopy);
            } else {
                fallbackCopy();
            }
        });
    }

    // Bottom-Center Terminal Toast Helper
    let ctToastTimer = null;
    function showContactToast(message) {
        const toastEl = document.getElementById('ctToast');
        const textEl = document.getElementById('ctToastText');
        if (!toastEl || !textEl) {
            showToast('Terminal', message, 'bi-check-circle-fill');
            return;
        }
        textEl.textContent = message;
        toastEl.classList.add('show');
        if (ctToastTimer) clearTimeout(ctToastTimer);
        ctToastTimer = setTimeout(function () {
            toastEl.classList.remove('show');
        }, 2800);
    }

    // Three.js "Network 3D" WebGL Background Scene (Dual-Theme Aware: Dark & Daylight Clean)
    function initContactNetwork3D() {
        const sectionEl = document.getElementById('contact');
        const canvasEl = document.getElementById('contactNetworkCanvas');
        const tiltBorderEl = document.getElementById('ctTerminalTilt');
        const noop = { triggerPulse: function () {}, setTheme: function () {} };

        if (!sectionEl || !canvasEl || typeof window.THREE === 'undefined') {
            return noop;
        }

        const THREE_REF = window.THREE;
        let renderer;
        try {
            renderer = new THREE_REF.WebGLRenderer({
                canvas: canvasEl,
                antialias: true,
                alpha: false,
                powerPreference: 'high-performance'
            });
        } catch (err) {
            return noop;
        }

        const THEME_PALETTES = {
            dark: {
                bg: 0x060b16,
                fogDensity: 0.018,
                nodes: [0x60a5fa, 0x818cf8, 0x34d399, 0xa78bfa],
                nodeOpacity: 0.9,
                lineColor: 0x6366f1,
                lineOpacity: 0.24,
                coreColor: 0x38bdf8,
                coreOpacity: 0.14,
                ring1Color: 0x818cf8,
                ring1Opacity: 0.34,
                ring2Color: 0x34d399,
                ring2Opacity: 0.22,
                blending: THREE_REF.AdditiveBlending
            },
            light: {
                bg: 0xeef2f9,
                fogDensity: 0.017,
                nodes: [0x2563eb, 0x4f46e5, 0x059669, 0x7c3aed],
                nodeOpacity: 0.85,
                lineColor: 0x4f46e5,
                lineOpacity: 0.22,
                coreColor: 0x0284c7,
                coreOpacity: 0.16,
                ring1Color: 0x4f46e5,
                ring1Opacity: 0.28,
                ring2Color: 0x059669,
                ring2Opacity: 0.24,
                blending: THREE_REF.NormalBlending
            }
        };

        let activeThemeKey = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        let activePalette = THEME_PALETTES[activeThemeKey];

        renderer.setClearColor(activePalette.bg, 1);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

        const scene = new THREE_REF.Scene();
        scene.background = new THREE_REF.Color(activePalette.bg);
        scene.fog = new THREE_REF.FogExp2(activePalette.bg, activePalette.fogDensity);

        const initialW = sectionEl.clientWidth || window.innerWidth;
        const initialH = sectionEl.clientHeight || window.innerHeight;
        const camera = new THREE_REF.PerspectiveCamera(58, initialW / Math.max(1, initialH), 0.1, 200);
        camera.position.set(0, 2, 28);
        renderer.setSize(initialW, initialH, false);

        // Soft glowing circular sprite texture for Constellation Points
        const spriteCanvas = document.createElement('canvas');
        spriteCanvas.width = 64;
        spriteCanvas.height = 64;
        const sCtx = spriteCanvas.getContext('2d');
        if (sCtx) {
            const grad = sCtx.createRadialGradient(32, 32, 2, 32, 32, 30);
            grad.addColorStop(0, 'rgba(255,255,255,1)');
            grad.addColorStop(0.5, 'rgba(255,255,255,0.88)');
            grad.addColorStop(1, 'rgba(255,255,255,0)');
            sCtx.fillStyle = grad;
            sCtx.fillRect(0, 0, 64, 64);
        }
        const pointTexture = new THREE_REF.CanvasTexture(spriteCanvas);

        // 1. Constellation Nodes (110 drifting THREE.Points)
        const NODE_COUNT = 110;
        const BOUNDS = { x: 23, yMin: -9.5, yMax: 13.5, zMin: -21, zMax: 9 };

        const nodePositions = new Float32Array(NODE_COUNT * 3);
        const nodeColors = new Float32Array(NODE_COUNT * 3);
        const nodeVelocities = new Float32Array(NODE_COUNT * 3);
        const tmpColor = new THREE_REF.Color();

        for (let i = 0; i < NODE_COUNT; i++) {
            const idx = i * 3;
            nodePositions[idx] = (Math.random() * 2 - 1) * BOUNDS.x;
            nodePositions[idx + 1] = BOUNDS.yMin + Math.random() * (BOUNDS.yMax - BOUNDS.yMin);
            nodePositions[idx + 2] = BOUNDS.zMin + Math.random() * (BOUNDS.zMax - BOUNDS.zMin);

            nodeVelocities[idx] = (Math.random() - 0.5) * 0.032;
            nodeVelocities[idx + 1] = (Math.random() - 0.5) * 0.024;
            nodeVelocities[idx + 2] = (Math.random() - 0.5) * 0.028;

            tmpColor.setHex(activePalette.nodes[i % activePalette.nodes.length]);
            nodeColors[idx] = tmpColor.r;
            nodeColors[idx + 1] = tmpColor.g;
            nodeColors[idx + 2] = tmpColor.b;
        }

        const pointsGeo = new THREE_REF.BufferGeometry();
        const pointsPosAttr = new THREE_REF.BufferAttribute(nodePositions, 3);
        const pointsColAttr = new THREE_REF.BufferAttribute(nodeColors, 3);
        pointsGeo.setAttribute('position', pointsPosAttr);
        pointsGeo.setAttribute('color', pointsColAttr);

        const pointsMat = new THREE_REF.PointsMaterial({
            size: 0.42,
            map: pointTexture,
            vertexColors: true,
            transparent: true,
            opacity: activePalette.nodeOpacity,
            blending: activePalette.blending,
            depthWrite: false,
            sizeAttenuation: true
        });
        const constellationPoints = new THREE_REF.Points(pointsGeo, pointsMat);
        scene.add(constellationPoints);

        // 2. Dynamic Connecting Lines (max 500 segments)
        const MAX_SEGMENTS = 500;
        const linePositions = new Float32Array(MAX_SEGMENTS * 2 * 3);
        const lineGeo = new THREE_REF.BufferGeometry();
        const linePosAttr = new THREE_REF.BufferAttribute(linePositions, 3);
        lineGeo.setAttribute('position', linePosAttr);
        lineGeo.setDrawRange(0, 0);

        const lineMat = new THREE_REF.LineBasicMaterial({
            color: activePalette.lineColor,
            transparent: true,
            opacity: activePalette.lineOpacity,
            blending: activePalette.blending,
            depthWrite: false
        });
        const connectionLines = new THREE_REF.LineSegments(lineGeo, lineMat);
        scene.add(connectionLines);

        // 3. Center Wireframe Core: IcosahedronGeometry(9.5, 1) at (0, 0, -9)
        const coreGeo = new THREE_REF.IcosahedronGeometry(9.5, 1);
        const coreMat = new THREE_REF.MeshBasicMaterial({
            color: activePalette.coreColor,
            wireframe: true,
            transparent: true,
            opacity: activePalette.coreOpacity
        });
        const coreMesh = new THREE_REF.Mesh(coreGeo, coreMat);
        coreMesh.position.set(0, 0, -9);
        scene.add(coreMesh);

        // 4. Two Orbital Rings at (0, 0, -9)
        const ring1Geo = new THREE_REF.TorusGeometry(13.5, 0.045, 12, 100);
        const ring1Mat = new THREE_REF.MeshBasicMaterial({
            color: activePalette.ring1Color,
            transparent: true,
            opacity: activePalette.ring1Opacity
        });
        const ring1 = new THREE_REF.Mesh(ring1Geo, ring1Mat);
        ring1.position.set(0, 0, -9);
        ring1.rotation.x = Math.PI * 0.36;
        scene.add(ring1);

        const ring2Geo = new THREE_REF.TorusGeometry(16.2, 0.035, 12, 100);
        const ring2Mat = new THREE_REF.MeshBasicMaterial({
            color: activePalette.ring2Color,
            transparent: true,
            opacity: activePalette.ring2Opacity
        });
        const ring2 = new THREE_REF.Mesh(ring2Geo, ring2Mat);
        ring2.position.set(0, 0, -9);
        ring2.rotation.x = -Math.PI * 0.3;
        ring2.rotation.y = Math.PI * 0.2;
        scene.add(ring2);

        // 5. Receding Floor Grids at y = -11 (Dark & Light pre-built for zero-lag switching)
        function styleGrid(grid, opacity) {
            grid.position.y = -11;
            if (Array.isArray(grid.material)) {
                grid.material.forEach(function (m) {
                    m.transparent = true;
                    m.opacity = opacity;
                });
            } else if (grid.material) {
                grid.material.transparent = true;
                grid.material.opacity = opacity;
            }
            return grid;
        }

        const darkFloorGrid = styleGrid(new THREE_REF.GridHelper(90, 42, 0x38bdf8, 0x1e293b), 0.26);
        const lightFloorGrid = styleGrid(new THREE_REF.GridHelper(90, 42, 0x6366f1, 0xcbd5e1), 0.34);
        darkFloorGrid.visible = activeThemeKey === 'dark';
        lightFloorGrid.visible = activeThemeKey === 'light';
        scene.add(darkFloorGrid);
        scene.add(lightFloorGrid);

        function applyThreeTheme(themeKey) {
            activeThemeKey = themeKey === 'light' ? 'light' : 'dark';
            activePalette = THEME_PALETTES[activeThemeKey];

            renderer.setClearColor(activePalette.bg, 1);
            scene.background.setHex(activePalette.bg);
            scene.fog.color.setHex(activePalette.bg);
            scene.fog.density = activePalette.fogDensity;

            for (let i = 0; i < NODE_COUNT; i++) {
                const idx = i * 3;
                tmpColor.setHex(activePalette.nodes[i % activePalette.nodes.length]);
                nodeColors[idx] = tmpColor.r;
                nodeColors[idx + 1] = tmpColor.g;
                nodeColors[idx + 2] = tmpColor.b;
            }
            pointsColAttr.needsUpdate = true;

            pointsMat.opacity = activePalette.nodeOpacity;
            pointsMat.blending = activePalette.blending;
            pointsMat.needsUpdate = true;

            lineMat.color.setHex(activePalette.lineColor);
            lineMat.opacity = activePalette.lineOpacity;
            lineMat.blending = activePalette.blending;
            lineMat.needsUpdate = true;

            coreMat.color.setHex(activePalette.coreColor);
            coreMat.opacity = activePalette.coreOpacity;

            ring1Mat.color.setHex(activePalette.ring1Color);
            ring1Mat.opacity = activePalette.ring1Opacity;

            ring2Mat.color.setHex(activePalette.ring2Color);
            ring2Mat.opacity = activePalette.ring2Opacity;

            darkFloorGrid.visible = activeThemeKey === 'dark';
            lightFloorGrid.visible = activeThemeKey === 'light';

            if (prefersReducedMotion || !rafId) {
                renderFrame(false);
            }
        }

        // Mouse Parallax & Pulse State
        let targetMouseX = 0;
        let targetMouseY = 0;
        let smoothMouseX = 0;
        let smoothMouseY = 0;
        let pulseStrength = 0;
        let pulseBorderTimer = null;
        let isSectionVisible = true;
        let rafId = null;

        function updateConnections(connectThreshold) {
            const thresholdSq = connectThreshold * connectThreshold;
            let segCount = 0;

            for (let i = 0; i < NODE_COUNT && segCount < MAX_SEGMENTS; i++) {
                const i3 = i * 3;
                const ax = nodePositions[i3];
                const ay = nodePositions[i3 + 1];
                const az = nodePositions[i3 + 2];

                for (let j = i + 1; j < NODE_COUNT && segCount < MAX_SEGMENTS; j++) {
                    const j3 = j * 3;
                    const dx = ax - nodePositions[j3];
                    const dy = ay - nodePositions[j3 + 1];
                    const dz = az - nodePositions[j3 + 2];
                    const distSq = dx * dx + dy * dy + dz * dz;

                    if (distSq <= thresholdSq) {
                        const outIdx = segCount * 6;
                        linePositions[outIdx] = ax;
                        linePositions[outIdx + 1] = ay;
                        linePositions[outIdx + 2] = az;
                        linePositions[outIdx + 3] = nodePositions[j3];
                        linePositions[outIdx + 4] = nodePositions[j3 + 1];
                        linePositions[outIdx + 5] = nodePositions[j3 + 2];
                        segCount++;
                    }
                }
            }

            lineGeo.setDrawRange(0, segCount * 2);
            linePosAttr.needsUpdate = true;
        }

        function renderFrame(stepMotion) {
            if (stepMotion) {
                const speedBoost = 1 + pulseStrength * 1.4;
                for (let i = 0; i < NODE_COUNT; i++) {
                    const idx = i * 3;
                    let nx = nodePositions[idx] + nodeVelocities[idx] * speedBoost;
                    let ny = nodePositions[idx + 1] + nodeVelocities[idx + 1] * speedBoost;
                    let nz = nodePositions[idx + 2] + nodeVelocities[idx + 2] * speedBoost;

                    if (nx > BOUNDS.x || nx < -BOUNDS.x) {
                        nodeVelocities[idx] *= -1;
                        nx = Math.max(-BOUNDS.x, Math.min(BOUNDS.x, nx));
                    }
                    if (ny > BOUNDS.yMax || ny < BOUNDS.yMin) {
                        nodeVelocities[idx + 1] *= -1;
                        ny = Math.max(BOUNDS.yMin, Math.min(BOUNDS.yMax, ny));
                    }
                    if (nz > BOUNDS.zMax || nz < BOUNDS.zMin) {
                        nodeVelocities[idx + 2] *= -1;
                        nz = Math.max(BOUNDS.zMin, Math.min(BOUNDS.zMax, nz));
                    }

                    nodePositions[idx] = nx;
                    nodePositions[idx + 1] = ny;
                    nodePositions[idx + 2] = nz;
                }
                pointsPosAttr.needsUpdate = true;

                // Rotate core & orbital rings
                coreMesh.rotation.y += 0.0028 + pulseStrength * 0.009;
                coreMesh.rotation.x += 0.0014 + pulseStrength * 0.004;
                ring1.rotation.z += 0.0036 + pulseStrength * 0.011;
                ring2.rotation.z -= 0.0026 + pulseStrength * 0.008;

                // Subtle pulse expansion & glow decay (relative to active theme opacity)
                const coreScale = 1 + pulseStrength * 0.1;
                coreMesh.scale.set(coreScale, coreScale, coreScale);
                coreMat.opacity = activePalette.coreOpacity + pulseStrength * 0.24;
                lineMat.opacity = activePalette.lineOpacity + pulseStrength * 0.24;
                ring1Mat.opacity = activePalette.ring1Opacity + pulseStrength * 0.28;
                ring2Mat.opacity = activePalette.ring2Opacity + pulseStrength * 0.24;

                pulseStrength *= 0.94;
                if (pulseStrength < 0.003) pulseStrength = 0;
            }

            const connectDist = 7.4 + pulseStrength * 2.4;
            updateConnections(connectDist);

            // Smooth mouse camera parallax
            smoothMouseX += (targetMouseX - smoothMouseX) * 0.06;
            smoothMouseY += (targetMouseY - smoothMouseY) * 0.06;
            camera.position.x = smoothMouseX * 3.4;
            camera.position.y = 2 + smoothMouseY * -2.1;
            camera.lookAt(0, 0, -4);

            renderer.render(scene, camera);
        }

        function animateLoop() {
            if (!isSectionVisible || document.hidden || prefersReducedMotion) {
                rafId = null;
                return;
            }
            rafId = requestAnimationFrame(animateLoop);
            renderFrame(true);
        }

        function startLoop() {
            if (prefersReducedMotion) {
                renderFrame(false);
                return;
            }
            if (!rafId && isSectionVisible && !document.hidden) {
                rafId = requestAnimationFrame(animateLoop);
            }
        }

        function stopLoop() {
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        function handleResize() {
            const w = sectionEl.clientWidth || window.innerWidth;
            const h = sectionEl.clientHeight || window.innerHeight;
            camera.aspect = w / Math.max(1, h);
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
            if (prefersReducedMotion || !rafId) {
                renderFrame(false);
            }
        }

        window.addEventListener('resize', handleResize, { passive: true });
        if ('ResizeObserver' in window) {
            const ro = new ResizeObserver(handleResize);
            ro.observe(sectionEl);
        }

        sectionEl.addEventListener('mousemove', function (e) {
            const rect = sectionEl.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        }, { passive: true });

        sectionEl.addEventListener('mouseleave', function () {
            targetMouseX = 0;
            targetMouseY = 0;
        }, { passive: true });

        if ('IntersectionObserver' in window) {
            const visObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    isSectionVisible = entry.isIntersecting;
                    if (isSectionVisible) {
                        startLoop();
                    } else {
                        stopLoop();
                    }
                });
            }, { rootMargin: '220px 0px' });
            visObserver.observe(sectionEl);
        }

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                stopLoop();
            } else {
                startLoop();
            }
        });

        // Initial frame + kick off loop
        renderFrame(false);
        startLoop();

        return {
            setTheme: applyThreeTheme,
            triggerPulse: function (intensity) {
                const power = typeof intensity === 'number' ? intensity : 0.85;
                pulseStrength = Math.min(1.4, Math.max(pulseStrength, power));
                if (tiltBorderEl) {
                    tiltBorderEl.classList.add('is-pulsing');
                    if (pulseBorderTimer) clearTimeout(pulseBorderTimer);
                    pulseBorderTimer = setTimeout(function () {
                        tiltBorderEl.classList.remove('is-pulsing');
                    }, 520);
                }
                if (prefersReducedMotion) {
                    renderFrame(false);
                }
            }
        };
    }

    const contactNetwork3D = initContactNetwork3D();
    window.__syncContactNetworkTheme = function (themeKey) {
        contactNetwork3D.setTheme(themeKey);
    };

    // Live Ticking Dhaka Time (DHAKA HH:MM:SS UTC+6)
    function initDhakaClock() {
        const clockEl = document.getElementById('ctDhakaClock');
        if (!clockEl) return;

        let formatter = null;
        try {
            formatter = new Intl.DateTimeFormat('en-GB', {
                timeZone: 'Asia/Dhaka',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            });
        } catch (err) {
            formatter = null;
        }

        function updateClock() {
            let timeStr = '';
            if (formatter) {
                timeStr = formatter.format(new Date());
            } else {
                const now = new Date();
                const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
                const dhaka = new Date(utcMs + 6 * 3600000);
                const pad = function (n) { return String(n).padStart(2, '0'); };
                timeStr = `${pad(dhaka.getHours())}:${pad(dhaka.getMinutes())}:${pad(dhaka.getSeconds())}`;
            }
            clockEl.textContent = `DHAKA ${timeStr} UTC+6`;
        }

        updateClock();
        setInterval(updateClock, 1000);
    }

    initDhakaClock();

    // Sequential Typing Boot Animation (24-44ms/char + blinking cyan cursor + output reveal + 3D pulse)
    function initContactTerminalBoot() {
        const terminalCard = document.getElementById('ctTerminalCard');
        const rowEls = Array.from(document.querySelectorAll('#ctTerminalBody .ct-cmd-row'));
        if (!terminalCard || !rowEls.length) {
            return { replay: function () {} };
        }

        const rows = rowEls.map(function (rowEl) {
            const cmdEl = rowEl.querySelector('.ct-p-cmd');
            const outEl = rowEl.querySelector('.ct-output-line');
            const fullCmd = cmdEl ? (cmdEl.getAttribute('data-full-cmd') || cmdEl.textContent.trim()) : '';
            if (cmdEl) cmdEl.setAttribute('data-full-cmd', fullCmd);
            return { rowEl, cmdEl, outEl, fullCmd };
        });

        let bootRunId = 0;
        let hasAutoPlayed = false;
        let activeTimers = [];

        function clearActiveTimers() {
            activeTimers.forEach(function (id) { clearTimeout(id); });
            activeTimers = [];
            terminalCard.querySelectorAll('.ct-cursor').forEach(function (c) { c.remove(); });
        }

        function showAllInstant() {
            clearActiveTimers();
            rows.forEach(function (r) {
                r.rowEl.classList.remove('ct-row-pending', 'ct-row-typing');
                r.rowEl.classList.add('ct-row-done');
                if (r.cmdEl) r.cmdEl.textContent = r.fullCmd;
                if (r.outEl) {
                    r.outEl.classList.remove('ct-out-hidden');
                    r.outEl.classList.add('ct-out-visible');
                }
            });
        }

        function runBootSequence() {
            const myRunId = ++bootRunId;
            clearActiveTimers();

            // Expand terminal body if currently minimized
            if (terminalCard.classList.contains('is-minimized')) {
                terminalCard.classList.remove('is-minimized');
                const toggleBtn = document.getElementById('ctDotToggle');
                if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
            }

            if (prefersReducedMotion) {
                showAllInstant();
                contactNetwork3D.triggerPulse(0.5);
                return;
            }

            rows.forEach(function (r) {
                r.rowEl.classList.remove('ct-row-typing', 'ct-row-done');
                r.rowEl.classList.add('ct-row-pending');
                if (r.cmdEl) r.cmdEl.textContent = '';
                if (r.outEl) {
                    r.outEl.classList.remove('ct-out-visible');
                    r.outEl.classList.add('ct-out-hidden');
                }
            });

            let rowIdx = 0;

            function typeNextRow() {
                if (myRunId !== bootRunId) return;
                if (rowIdx >= rows.length) {
                    terminalCard.querySelectorAll('.ct-cursor').forEach(function (c) { c.remove(); });
                    return;
                }

                const item = rows[rowIdx];
                item.rowEl.classList.remove('ct-row-pending');
                item.rowEl.classList.add('ct-row-typing');

                terminalCard.querySelectorAll('.ct-cursor').forEach(function (c) { c.remove(); });
                const cursorEl = document.createElement('span');
                cursorEl.className = 'ct-cursor';
                cursorEl.setAttribute('aria-hidden', 'true');
                if (item.cmdEl) {
                    item.cmdEl.after(cursorEl);
                }

                let charIdx = 0;
                const fullText = item.fullCmd;

                function typeNextChar() {
                    if (myRunId !== bootRunId) return;
                    charIdx++;
                    if (item.cmdEl) {
                        item.cmdEl.textContent = fullText.slice(0, charIdx);
                    }

                    if (charIdx < fullText.length) {
                        const delay = 24 + Math.floor(Math.random() * 21); // 24-44ms/char
                        activeTimers.push(setTimeout(typeNextChar, delay));
                    } else {
                        // Command finished -> reveal output row & trigger subtle 3D pulse
                        const revealTimer = setTimeout(function () {
                            if (myRunId !== bootRunId) return;
                            item.rowEl.classList.remove('ct-row-typing');
                            item.rowEl.classList.add('ct-row-done');
                            if (item.outEl) {
                                item.outEl.classList.remove('ct-out-hidden');
                                item.outEl.classList.add('ct-out-visible');
                            }
                            contactNetwork3D.triggerPulse(0.42);
                            rowIdx++;
                            activeTimers.push(setTimeout(typeNextRow, 150));
                        }, 110);
                        activeTimers.push(revealTimer);
                    }
                }

                activeTimers.push(setTimeout(typeNextChar, 45));
            }

            activeTimers.push(setTimeout(typeNextRow, 120));
        }

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            showAllInstant();
        } else {
            // Pre-arm rows so scrolling into #contact boots cleanly with zero flash
            rows.forEach(function (r) {
                r.rowEl.classList.add('ct-row-pending');
                if (r.cmdEl) r.cmdEl.textContent = '';
                if (r.outEl) r.outEl.classList.add('ct-out-hidden');
            });

            const bootObserver = new IntersectionObserver(function (entries, obs) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting && !hasAutoPlayed) {
                        hasAutoPlayed = true;
                        obs.unobserve(entry.target);
                        runBootSequence();
                    }
                });
            }, { threshold: 0.15 });
            bootObserver.observe(terminalCard);
        }

        return {
            replay: function () {
                hasAutoPlayed = true;
                runBootSequence();
            }
        };
    }

    const contactTerminalBoot = initContactTerminalBoot();

    // Desktop 3D Card Tilt (up to ~4deg) & Soft Radial Cursor Glare
    function initContactCardTilt() {
        const stageEl = document.getElementById('ctTerminalStage');
        const tiltEl = document.getElementById('ctTerminalTilt');
        const cardEl = document.getElementById('ctTerminalCard');
        if (!stageEl || !tiltEl || !cardEl) return;

        const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        if (!canHover || prefersReducedMotion) return;

        stageEl.addEventListener('mousemove', function (e) {
            const rect = tiltEl.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;

            const rotateY = ((px - 0.5) * 8).toFixed(2);   // -4deg to +4deg
            const rotateX = ((0.5 - py) * 8).toFixed(2);   // -4deg to +4deg
            tiltEl.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

            cardEl.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
            cardEl.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
            cardEl.classList.add('has-glare');
        }, { passive: true });

        stageEl.addEventListener('mouseleave', function () {
            tiltEl.style.transform = 'rotateX(0deg) rotateY(0deg)';
            cardEl.classList.remove('has-glare');
        }, { passive: true });
    }

    initContactCardTilt();

    // Interactive Window Dots: Red (replay), Yellow (minimize/expand), Green (3D pulse + toast)
    $('#ctDotReplay').on('click', function () {
        contactTerminalBoot.replay();
        contactNetwork3D.triggerPulse(0.65);
        showContactToast('Replaying terminal boot sequence');
    });

    $('#ctDotToggle').on('click', function () {
        const cardEl = document.getElementById('ctTerminalCard');
        if (!cardEl) return;
        const minimized = cardEl.classList.toggle('is-minimized');
        $(this).attr('aria-expanded', String(!minimized));
        setTimeout(function () {
            if (typeof refreshScrollMetrics === 'function') refreshScrollMetrics();
        }, 360);
    });

    $('#ctDotPulse').on('click', function () {
        contactNetwork3D.triggerPulse(1.15);
        showContactToast('3D network pulse transmitted');
    });

    // One-Click Copy Email (`copy` -> `✓ copied` + toast + 3D pulse)
    let copyBtnResetTimer = null;
    $(document).on('click', '.copy-email-btn', function () {
        const $btn = $(this);
        const email = $btn.data('email') || 'yeasinshuvo76@gmail.com';

        copyTextToClipboard(email).then(function () {
            if ($btn.hasClass('ct-action-btn')) {
                if (!$btn.data('orig-html')) {
                    $btn.data('orig-html', $btn.html());
                }
                $btn.addClass('is-copied').html('<span aria-hidden="true">✓</span><span class="ct-btn-label">copied</span>');
                if (copyBtnResetTimer) clearTimeout(copyBtnResetTimer);
                copyBtnResetTimer = setTimeout(function () {
                    $btn.removeClass('is-copied').html($btn.data('orig-html'));
                }, 2200);
            }
            contactNetwork3D.triggerPulse(0.95);
            showContactToast(`Copied ${email} to clipboard`);
        }).catch(function () {
            showContactToast(`Email: ${email}`);
        });
    });

    /* ----------------------------------------------------------------------
       6. PASSIVE RAF-THROTTLED SCROLL-SPY, MOBILE DRAWER & BACK TO TOP
       ---------------------------------------------------------------------- */
    const mainNavbarEl = document.getElementById('mainNavbar');
    const backToTopEl = document.getElementById('backToTopBtn');
    const progressBarEl = document.getElementById('scrollProgressBar');
    const sectionEls = Array.from(document.querySelectorAll('main section[id]'));
    const $navLinks = $('#mainNavLinks .nav-link, .mobile-nav-list .mobile-nav-link');

    let sectionMetrics = [];
    let maxScrollable = 0;
    let lastScrolledState = null;
    let lastBackToTopState = null;
    let lastActiveSectionId = null;
    let scrollTicking = false;

    function refreshScrollMetrics() {
        const scrollY = window.scrollY || window.pageYOffset || 0;
        maxScrollable = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        sectionMetrics = sectionEls.map(function (sec) {
            return {
                id: sec.id,
                top: sec.getBoundingClientRect().top + scrollY - 140
            };
        });
    }

    function applyScrollUpdates() {
        scrollTicking = false;
        const scrollPos = window.scrollY || window.pageYOffset || 0;

        // Sticky Navbar Shadow (write only on state change)
        const isScrolled = scrollPos > 30;
        if (mainNavbarEl && isScrolled !== lastScrolledState) {
            lastScrolledState = isScrolled;
            mainNavbarEl.classList.toggle('navbar-scrolled', isScrolled);
        }

        // Back to Top visibility (write only on state change)
        const showBackToTop = scrollPos > 420;
        if (backToTopEl && showBackToTop !== lastBackToTopState) {
            lastBackToTopState = showBackToTop;
            backToTopEl.classList.toggle('visible', showBackToTop);
        }

        // Top Hairline Scroll Progress Bar (GPU-only transform, zero layout read)
        if (progressBarEl) {
            const ratio = maxScrollable > 0 ? Math.min(1, Math.max(0, scrollPos / maxScrollable)) : 0;
            progressBarEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }

        // Active Section Scroll-Spy (uses cached offsets — zero layout thrashing)
        let currentSectionId = 'home';
        for (let i = 0; i < sectionMetrics.length; i++) {
            if (scrollPos >= sectionMetrics[i].top) {
                currentSectionId = sectionMetrics[i].id;
            }
        }

        if (currentSectionId !== lastActiveSectionId) {
            lastActiveSectionId = currentSectionId;
            $navLinks.removeClass('active').removeAttr('aria-current');
            $navLinks.filter(`[href="#${currentSectionId}"]`).addClass('active').attr('aria-current', 'location');
        }
    }

    function onPassiveScroll() {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(applyScrollUpdates);
        }
    }

    let resizeMetricsTimer = null;
    window.addEventListener('resize', function () {
        if (resizeMetricsTimer) clearTimeout(resizeMetricsTimer);
        resizeMetricsTimer = setTimeout(function () {
            refreshScrollMetrics();
            applyScrollUpdates();
        }, 120);
    }, { passive: true });

    window.addEventListener('load', function () {
        refreshScrollMetrics();
        applyScrollUpdates();
    }, { passive: true });

    window.addEventListener('scroll', onPassiveScroll, { passive: true });
    refreshScrollMetrics();
    applyScrollUpdates();

    /* ----------------------------------------------------------------------
       6B. MODERN SCROLL-TRIGGERED REVEAL CHOREOGRAPHY (IntersectionObserver)
       ---------------------------------------------------------------------- */
    function initScrollRevealEngine() {
        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            return;
        }

        const revealGroups = [
            // Section 2: Skills (#skills)
            { selector: '#skills .ak-section-header', anim: 'sr-up', stagger: 0 },
            { selector: '#skills .ak-globe-stage', anim: 'sr-left', stagger: 0, baseDelay: 80 },
            { selector: '#skills .ak-skill-tree-card', anim: 'sr-right', stagger: 0, baseDelay: 140 },

            // Section 3: Experience & Education (#resume)
            { selector: '#resume .text-center.mb-5', anim: 'sr-up', stagger: 0 },
            { selector: '#resume .col-lg-6 > .d-flex', anim: 'sr-up', stagger: 90 },
            { selector: '#resume .timeline-card', anim: 'sr-up', stagger: 100, resetPerParent: true },

            // Section 4: Featured Projects (#projects)
            { selector: '#projects .text-center.mb-5', anim: 'sr-up', stagger: 0 },
            { selector: '#projectsGrid > [class*="col-"]', anim: 'sr-scale', stagger: 95, mod: 3 },

            // Section 5: Testimonials / Reviews (#testimonials)
            { selector: '#testimonials .text-center.mb-5', anim: 'sr-up', stagger: 0 },
            { selector: '#testimonials .row > [class*="col-"]', anim: 'sr-scale', stagger: 105, mod: 3 },

            // Section 6: Direct Contact (#contact) — terminal uses its own sequential boot animation
            { selector: '#contact .ct-header-block', anim: 'sr-up', stagger: 0 },

            // Footer
            { selector: '.ashik-footer .ashik-footer-col', anim: 'sr-up', stagger: 95 },
            { selector: '.ashik-footer .ashik-footer-bottom', anim: 'sr-up', stagger: 0, baseDelay: 120 }
        ];

        const targets = [];

        revealGroups.forEach(function (group) {
            const nodes = document.querySelectorAll(group.selector);
            const parentCounters = new Map();

            nodes.forEach(function (el, idx) {
                if (el.classList.contains('sr-item')) return;

                let stepIdx = idx;
                if (group.resetPerParent && el.parentElement) {
                    const count = parentCounters.get(el.parentElement) || 0;
                    stepIdx = count;
                    parentCounters.set(el.parentElement, count + 1);
                }
                if (group.mod) {
                    stepIdx = stepIdx % group.mod;
                }

                const delayMs = (group.baseDelay || 0) + stepIdx * (group.stagger || 0);
                el.classList.add('sr-item', group.anim);
                el.style.setProperty('--sr-delay', `${delayMs}ms`);
                targets.push(el);
            });
        });

        if (!targets.length) return;

        // Enable hidden initial states only after elements are registered
        document.documentElement.classList.add('sr-ready');

        const observer = new IntersectionObserver(
            function (entries, obs) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('sr-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.08,
                rootMargin: '0px 0px -45px 0px'
            }
        );

        targets.forEach(function (el) {
            const rect = el.getBoundingClientRect();
            // Immediately reveal anything already above or inside the initial viewport
            if (rect.top < window.innerHeight * 0.94) {
                el.classList.add('sr-visible');
            } else {
                observer.observe(el);
            }
        });
    }

    initScrollRevealEngine();

    /* ----------------------------------------------------------------------
       6C. DEVELOPER COMMAND PALETTE (Ctrl+K / ⌘K — Full ARIA Combobox & Focus Trap)
       ---------------------------------------------------------------------- */
    function initCommandPalette() {
        const $backdrop = $('#cmdPaletteBackdrop');
        const $input = $('#cmdPaletteInput');
        const $list = $('#cmdPaletteList');
        if (!$backdrop.length || !$input.length || !$list.length) return;

        const COMMANDS = [
            { group: 'Navigation', label: 'Go to Home', hint: '#home', icon: 'bi-house-door', keywords: 'hero top start', run: () => document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' }) },
            { group: 'Navigation', label: 'Explore Skills & Tech Stack', hint: '#skills', icon: 'bi-cpu', keywords: 'stack laravel dotnet sql', run: () => document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' }) },
            { group: 'Navigation', label: 'View Experience & Education', hint: '#resume', icon: 'bi-briefcase', keywords: 'career timeline work', run: () => document.querySelector('#resume')?.scrollIntoView({ behavior: 'smooth' }) },
            { group: 'Navigation', label: 'Featured Engineering Work', hint: '#projects', icon: 'bi-code-square', keywords: 'portfolio apps github', run: () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) },
            { group: 'Navigation', label: 'Reviews & Recommendations', hint: '#testimonials', icon: 'bi-chat-quote', keywords: 'feedback endorsements', run: () => document.querySelector('#testimonials')?.scrollIntoView({ behavior: 'smooth' }) },
            { group: 'Navigation', label: 'Get In Touch', hint: '#contact', icon: 'bi-terminal', keywords: 'email message ubuntu', run: () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) },

            { group: 'Quick Actions', label: 'Download Resume (PDF)', hint: 'Yeasin_CV.pdf', icon: 'bi-file-earmark-arrow-down', keywords: 'cv pdf', run: () => triggerResumeDownload('assets/Yeasin_CV.pdf') },
            { group: 'Quick Actions', label: 'Copy Email Address', hint: 'yeasinshuvo76@gmail.com', icon: 'bi-clipboard-check', keywords: 'mail clipboard', run: () => $('.copy-email-btn').first().trigger('click') },
            { group: 'Quick Actions', label: 'Open GitHub Profile', hint: 'github.com/Yeasinarafatshuvo', icon: 'bi-github', keywords: 'code repos', run: () => window.open('https://github.com/Yeasinarafatshuvo', '_blank', 'noopener,noreferrer') },
            { group: 'Quick Actions', label: 'Open LinkedIn Profile', hint: 'linkedin.com', icon: 'bi-linkedin', keywords: 'social profile', run: () => window.open('https://www.linkedin.com/in/yeasin-arafat-93b34919a/', '_blank', 'noopener,noreferrer') },
            { group: 'Quick Actions', label: 'Hero IDE: C# (.NET 8)', hint: 'Developer.cs', icon: 'bi-filetype-cs', keywords: 'csharp dotnet code', run: () => { $('.ak-file-tab[data-ide-tab="cs"]').trigger('click'); document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' }); } },
            { group: 'Quick Actions', label: 'Hero IDE: PHP Laravel', hint: 'Engineer.php', icon: 'bi-filetype-php', keywords: 'php laravel code', run: () => { $('.ak-file-tab[data-ide-tab="php"]').trigger('click'); document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' }); } },
            { group: 'Quick Actions', label: 'Hero IDE: SQL Profile Query', hint: 'Profile.sql', icon: 'bi-filetype-sql', keywords: 'sql database profile skills select', run: () => { $('.ak-file-tab[data-ide-tab="sql"]').trigger('click'); document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' }); } },

            { group: 'Appearance', label: 'Theme: Obsidian Dark', hint: 'dark', icon: 'bi-moon-stars-fill', keywords: 'surface color mode night', run: () => applySurfaceTheme('dark', true) },
            { group: 'Appearance', label: 'Theme: Daylight Clean', hint: 'light', icon: 'bi-sun-fill', keywords: 'white surface mode day', run: () => applySurfaceTheme('light', true) }
        ];

        let filtered = COMMANDS.slice();
        let activeIndex = 0;
        let previouslyFocusedEl = null;

        function syncAriaActive() {
            const $btns = $list.find('.cmd-item-btn');
            $btns.removeClass('active').attr('aria-selected', 'false');
            if (!filtered.length) {
                $input.removeAttr('aria-activedescendant');
                return;
            }
            const $active = $btns.eq(activeIndex).addClass('active').attr('aria-selected', 'true');
            if ($active.length) {
                $input.attr('aria-activedescendant', $active.attr('id'));
                $active[0].scrollIntoView({ block: 'nearest' });
            }
        }

        function renderList(query) {
            const q = (query || '').trim().toLowerCase();
            filtered = COMMANDS.filter((c) => {
                if (!q) return true;
                return `${c.group} ${c.label} ${c.hint} ${c.keywords}`.toLowerCase().includes(q);
            });
            activeIndex = 0;

            if (!filtered.length) {
                $list.html('<div class="cmd-empty-state font-mono" role="status">No matching command found.</div>');
                $input.removeAttr('aria-activedescendant');
                return;
            }

            let html = '';
            let lastGroup = '';
            filtered.forEach((item, idx) => {
                if (item.group !== lastGroup) {
                    html += `<div class="cmd-group-label" aria-hidden="true">${item.group}</div>`;
                    lastGroup = item.group;
                }
                const isFirst = idx === 0;
                html += `<button type="button" id="cmd-opt-${idx}" class="cmd-item-btn${isFirst ? ' active' : ''}" data-cmd-idx="${idx}" role="option" aria-selected="${isFirst}" tabindex="-1">` +
                    `<span class="cmd-item-left"><i class="bi ${item.icon}" aria-hidden="true"></i><span>${item.label}</span></span>` +
                    `<span class="cmd-item-hint">${item.hint}</span>` +
                    `</button>`;
            });
            $list.html(html);
            syncAriaActive();
        }

        function openPalette() {
            previouslyFocusedEl = document.activeElement;
            $backdrop.addClass('open').attr('aria-hidden', 'false');
            $input.attr('aria-expanded', 'true').val('');
            renderList('');
            setTimeout(() => $input.trigger('focus'), 30);
        }

        function closePalette(restoreFocus = true) {
            $backdrop.removeClass('open').attr('aria-hidden', 'true');
            $input.attr('aria-expanded', 'false').removeAttr('aria-activedescendant');
            if (restoreFocus && previouslyFocusedEl && typeof previouslyFocusedEl.focus === 'function') {
                previouslyFocusedEl.focus();
            }
            previouslyFocusedEl = null;
        }

        function executeIndex(idx) {
            const cmd = filtered[idx];
            if (!cmd) return;
            closePalette(false);
            cmd.run();
        }

        function updateActive(newIdx) {
            if (!filtered.length) return;
            activeIndex = (newIdx + filtered.length) % filtered.length;
            syncAriaActive();
        }

        $('#navCmdPaletteBtn').on('click', openPalette);

        $backdrop.on('click', function (e) {
            if (e.target === $backdrop[0]) {
                closePalette(true);
            }
        });

        $input.on('input', function () {
            renderList($(this).val());
        });

        $list.on('click', '.cmd-item-btn', function () {
            executeIndex(parseInt($(this).attr('data-cmd-idx'), 10));
        });

        $list.on('mouseenter', '.cmd-item-btn', function () {
            activeIndex = parseInt($(this).attr('data-cmd-idx'), 10);
            syncAriaActive();
        });

        $(document).on('keydown', function (e) {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if ($backdrop.hasClass('open')) {
                    closePalette(true);
                } else {
                    openPalette();
                }
                return;
            }
            if (!$backdrop.hasClass('open')) return;

            if (e.key === 'Escape') {
                e.preventDefault();
                closePalette(true);
            } else if (e.key === 'Tab') {
                // Focus trap inside modal: keep focus on search input
                e.preventDefault();
                $input.trigger('focus');
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                updateActive(activeIndex + 1);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                updateActive(activeIndex - 1);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                executeIndex(activeIndex);
            }
        });
    }

    initCommandPalette();

    // Back to Top Click
    $('#backToTopBtn').on('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Mobile Offcanvas Navigation: close drawer first so Bootstrap unlocks body scroll & focus, then scroll cleanly to exact target
    let pendingDrawerTarget = null;
    let pendingDrawerFocus = null;

    const mobileDrawerEl = document.getElementById('mobileNavDrawer');
    if (mobileDrawerEl) {
        mobileDrawerEl.addEventListener('hidden.bs.offcanvas', function () {
            if (!pendingDrawerTarget) return;
            const selector = pendingDrawerTarget;
            const focusSelector = pendingDrawerFocus;
            pendingDrawerTarget = null;
            pendingDrawerFocus = null;

            const targetEl = document.querySelector(selector);
            if (!targetEl) return;

            // Wait one frame after Bootstrap finishes focus-return & overflow unlock
            requestAnimationFrame(function () {
                const navHeight = mainNavbarEl ? mainNavbarEl.offsetHeight : 68;
                const targetTop = Math.max(0, targetEl.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - navHeight - 14);
                window.scrollTo({
                    top: targetTop,
                    behavior: prefersReducedMotion ? 'auto' : 'smooth'
                });
                if (history.replaceState) {
                    history.replaceState(null, '', selector);
                }
                if (focusSelector) {
                    const focusEl = document.querySelector(focusSelector);
                    if (focusEl) {
                        setTimeout(function () {
                            try {
                                focusEl.focus({ preventScroll: true });
                            } catch (err) {
                                focusEl.focus();
                            }
                        }, prefersReducedMotion ? 20 : 420);
                    }
                }
            });
        });
    }

    $('.mobile-nav-link, .mobile-close-trigger, #mobileNavDrawer .navbar-brand-box').on('click', function (e) {
        const href = $(this).attr('href');
        if (!href || !href.startsWith('#')) return;

        e.preventDefault();
        pendingDrawerTarget = href;
        pendingDrawerFocus = $(this).attr('data-focus-target') || null;

        if (mobileDrawerEl) {
            const instance = bootstrap.Offcanvas.getOrCreateInstance(mobileDrawerEl);
            instance.hide();
        }
    });

    /* ----------------------------------------------------------------------
       7. GLOBAL TOAST HELPER
       ---------------------------------------------------------------------- */
    let toastTimer = null;
    function showToast(title, message, iconClass = 'bi-check-circle-fill') {
        $('#globalToastTitle').text(title);
        $('#globalToastMsg').text(message);
        $('#globalToastIcon').attr('class', `bi ${iconClass} text-accent fs-5`);
        $('#globalToast').addClass('show');

        if (toastTimer) {
            clearTimeout(toastTimer);
        }
        toastTimer = setTimeout(function () {
            $('#globalToast').removeClass('show');
        }, 3400);
    }
});
