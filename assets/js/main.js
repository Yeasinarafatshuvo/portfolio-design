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

        // Sync Three.js Contact & Hero Network 3D scene palettes if initialized
        if (typeof window.__syncContactNetworkTheme === 'function') {
            window.__syncContactNetworkTheme(themeKey);
        }
        if (typeof window.__syncHeroNetworkTheme === 'function') {
            window.__syncHeroNetworkTheme(themeKey);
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

    /* ----------------------------------------------------------------------
       2B. HERO 3D HOLOGRAPHIC PORTRAIT: RIGHT-FACE CODE CANVAS, PARALLAX & 3D BG
       ---------------------------------------------------------------------- */
    function initHeroPortraitCodeCanvas() {
        const canvas = document.getElementById('hpCodeCanvas');
        const img = document.getElementById('hpPortraitImg');
        const wrap = document.getElementById('hpCircleInner');
        if (!canvas || !img || !wrap) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const CODE_SNIPPETS = [
            '<?php namespace App\\Core;',
            'Route::get("/api/v1", fn()',
            'return response()->json($ok);',
            'SELECT id,name FROM devs;',
            'public async Task<IResult>',
            'const api = await fetch(url);',
            'DB::transaction(fn() => {',
            'WHERE stack LIKE "%SQL%";',
            'app.MapGet("/health", () =>',
            'Cache::remember("k", 60, fn',
            'JOIN skills s ON s.id=d.id',
            'export async function run()',
            'services.AddDbContext<App>(',
            'Eloquent::query()->with($r);',
            'ORDER BY latency_ms ASC;',
            'jwt.verify(token, secret);',
            'public sealed record Dev(',
            'return Ok(new { ok = true });',
            'Schema::create("projects",',
            'await pool.query(sql, args);'
        ];

        const LINE_HEIGHT = 9.4;
        const CHAR_W = 4.9;
        const FONT_SPEC = '600 7.8px "JetBrains Mono", "Fira Code", Consolas, monospace';

        let size = 440;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        let cells = [];
        let typedFloat = 0;
        let lastTs = 0;
        let rafId = null;

        // Synthesize anatomical right-face fallback ONLY if local file:// blocks getImageData
        function sampleFallbackLuminance(u, v) {
            const dx = (u - 0.5) / 0.178;
            const dy = (v - 0.41) / 0.218;
            const d2 = dx * dx + dy * dy;
            if (d2 > 1.0) return null;
            // Subtle cheek/nose bridge highlight + soft jaw contour
            const cheekDx = (u - 0.575) / 0.11;
            const cheekDy = (v - 0.39) / 0.12;
            const highlight = Math.exp(-(cheekDx * cheekDx + cheekDy * cheekDy) * 1.4) * 0.34;
            const lum = Math.max(0.18, Math.min(0.84, 0.36 + (1 - d2) * 0.28 + highlight));
            return lum;
        }

        function buildFaceSkinCells() {
            const rect = wrap.getBoundingClientRect();
            size = Math.max(200, Math.round(rect.width || 440));
            dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = Math.round(size * dpr);
            canvas.height = Math.round(size * dpr);

            // Sample portrait pixels matching exact `object-fit: cover; object-position: center 22%`
            let pixelData = null;
            if (img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
                try {
                    const off = document.createElement('canvas');
                    off.width = size;
                    off.height = size;
                    const offCtx = off.getContext('2d', { willReadFrequently: true });
                    if (offCtx) {
                        const iw = img.naturalWidth;
                        const ih = img.naturalHeight;
                        const coverScale = Math.max(size / iw, size / ih);
                        const drawW = iw * coverScale;
                        const drawH = ih * coverScale;
                        const drawX = (size - drawW) * 0.5;
                        const drawY = (size - drawH) * 0.22;
                        offCtx.drawImage(img, drawX, drawY, drawW, drawH);
                        pixelData = offCtx.getImageData(0, 0, size, size).data;
                    }
                } catch (err) {
                    pixelData = null;
                }
            }

            const minX = size * 0.5;
            const maxX = size * 0.73;
            const minY = size * 0.16;
            const maxY = size * 0.65;

            const nextCells = [];
            let rowIdx = 0;

            for (let y = minY + LINE_HEIGHT * 0.6; y < maxY - 2; y += LINE_HEIGHT) {
                const snippet = CODE_SNIPPETS[rowIdx % CODE_SNIPPETS.length];
                let colIdx = 0;

                for (let x = minX + 1.5; x < maxX - CHAR_W; x += CHAR_W) {
                    const ch = snippet[colIdx % snippet.length];
                    colIdx++;
                    if (ch === ' ') continue;

                    const sx = Math.min(size - 1, Math.max(0, Math.round(x + CHAR_W * 0.45)));
                    const sy = Math.min(size - 1, Math.max(0, Math.round(y - LINE_HEIGHT * 0.3)));

                    let lum = null;
                    if (pixelData) {
                        const pIdx = (sy * size + sx) * 4;
                        const r = pixelData[pIdx];
                        const g = pixelData[pIdx + 1];
                        const b = pixelData[pIdx + 2];
                        const l = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
                        const isFaceSkin = (r > g * 1.05 && r > b * 1.1 && l > 0.16) || l > 0.42;
                        if (isFaceSkin) {
                            lum = l;
                        }
                    } else {
                        lum = sampleFallbackLuminance(sx / size, sy / size);
                    }

                    if (lum !== null) {
                        nextCells.push({ x, y, ch, lum });
                    }
                }
                rowIdx++;
            }

            cells = nextCells;
            if (cells.length > 0 && typedFloat >= cells.length) {
                typedFloat = 0;
            }
        }

        function drawFrame(nowTs) {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, size, size);

            if (!cells.length) return;

            ctx.save();
            // Strict right-half face region clip (no vertical seam, no tint box)
            ctx.beginPath();
            ctx.rect(size * 0.5, size * 0.16, size * 0.23, size * 0.49);
            ctx.clip();

            ctx.font = FONT_SPEC;
            ctx.textBaseline = 'alphabetic';

            const total = cells.length;
            const cursorIdx = prefersReducedMotion ? total - 1 : Math.floor(typedFloat) % (total + 28);
            const regionTop = size * 0.16;
            const regionH = size * 0.49;
            const waveY = regionTop + (((nowTs || 0) * 0.042) % regionH);

            for (let i = 0; i < total; i++) {
                const cell = cells[i];
                const lum = cell.lum;

                // Subtle vertical glow wave travelling down rows
                const distWave = Math.abs(cell.y - waveY);
                const waveBoost = distWave < 30 ? (1 - distWave / 30) * 0.24 : 0;

                if (!prefersReducedMotion && i === cursorIdx) {
                    // Active glowing emerald cursor
                    ctx.shadowColor = '#4ade80';
                    ctx.shadowBlur = 10;
                    ctx.fillStyle = '#4ade80';
                    ctx.fillText(cell.ch, cell.x, cell.y);
                    ctx.shadowBlur = 0;
                    continue;
                }

                if (!prefersReducedMotion && i < cursorIdx && i >= cursorIdx - 3) {
                    // 3-character fading emerald trail
                    const trailPos = cursorIdx - i; // 1, 2, or 3
                    const trailAlpha = Math.min(1, 0.96 - (trailPos - 1) * 0.22);
                    ctx.shadowColor = 'rgba(74, 222, 128, 0.7)';
                    ctx.shadowBlur = 6 - trailPos * 1.4;
                    ctx.fillStyle = `rgba(134, 239, 172, ${trailAlpha.toFixed(3)})`;
                    ctx.fillText(cell.ch, cell.x, cell.y);
                    ctx.shadowBlur = 0;
                    continue;
                }

                if (i < cursorIdx || prefersReducedMotion) {
                    // Typed character color mapped to facial brightness
                    const alpha = Math.min(0.96, 0.34 + lum * 0.56 + waveBoost);
                    if (lum > 0.62) {
                        ctx.shadowColor = 'rgba(56, 189, 248, 0.7)';
                        ctx.shadowBlur = 5;
                        ctx.fillStyle = `rgba(186, 230, 253, ${alpha.toFixed(3)})`;
                    } else if (lum > 0.42) {
                        ctx.shadowBlur = 0;
                        ctx.fillStyle = `rgba(125, 211, 252, ${alpha.toFixed(3)})`;
                    } else if (lum > 0.25) {
                        ctx.shadowBlur = 0;
                        ctx.fillStyle = `rgba(167, 139, 250, ${alpha.toFixed(3)})`;
                    } else {
                        ctx.shadowBlur = 0;
                        ctx.fillStyle = `rgba(74, 222, 128, ${alpha.toFixed(3)})`;
                    }
                    ctx.fillText(cell.ch, cell.x, cell.y);
                    if (lum > 0.62) ctx.shadowBlur = 0;
                } else {
                    // Faint untyped silhouette characters
                    const ghostAlpha = Math.min(0.32, lum * 0.22 + waveBoost * 0.22);
                    ctx.fillStyle = `rgba(56, 189, 248, ${ghostAlpha.toFixed(3)})`;
                    ctx.fillText(cell.ch, cell.x, cell.y);
                }
            }

            ctx.restore();
        }

        function tick(ts) {
            if (!isHeroVisible || document.hidden || prefersReducedMotion) {
                rafId = null;
                lastTs = 0;
                return;
            }
            if (!lastTs) lastTs = ts;
            const dt = Math.min(80, ts - lastTs);
            lastTs = ts;

            if (cells.length > 0) {
                // Smooth continuous typing (~28 chars/sec) with brief hold before cycling
                typedFloat += (dt / 1000) * 28;
                if (typedFloat >= cells.length + 28) {
                    typedFloat = 0;
                }
            }

            drawFrame(ts);
            rafId = requestAnimationFrame(tick);
        }

        function startOverlay() {
            if (prefersReducedMotion) {
                drawFrame(0);
                return;
            }
            if (!rafId && isHeroVisible && !document.hidden) {
                lastTs = 0;
                rafId = requestAnimationFrame(tick);
            }
        }

        function stopOverlay() {
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        function initAfterImage() {
            buildFaceSkinCells();
            drawFrame(0);
            startOverlay();
        }

        if (img.complete && img.naturalWidth > 0) {
            initAfterImage();
        } else {
            img.addEventListener('load', initAfterImage, { once: true });
            img.addEventListener('error', initAfterImage, { once: true });
        }

        if ('ResizeObserver' in window) {
            const ro = new ResizeObserver(function () {
                buildFaceSkinCells();
                if (prefersReducedMotion || !rafId) {
                    drawFrame(0);
                }
            });
            ro.observe(wrap);
        }

        heroVisibilityCallbacks.push(function (visible) {
            if (visible && !document.hidden) {
                startOverlay();
            } else {
                stopOverlay();
            }
        });

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                stopOverlay();
            } else {
                startOverlay();
            }
        });
    }

    initHeroPortraitCodeCanvas();

    // Lightweight Three.js r128 Network 3D Background behind Hero (~85 glowing nodes + subtle lines)
    function initHeroNetwork3D() {
        const canvasEl = document.getElementById('heroNetworkCanvas');
        const noop = { setTheme: function () {} };
        if (!heroSectionEl || !canvasEl || typeof window.THREE === 'undefined') {
            return noop;
        }

        const THREE_REF = window.THREE;
        let renderer;
        try {
            renderer = new THREE_REF.WebGLRenderer({
                canvas: canvasEl,
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance'
            });
        } catch (err) {
            return noop;
        }

        const HERO_PALETTES = {
            dark: {
                nodes: [0x38bdf8, 0x818cf8, 0x4ade80, 0xa78bfa],
                nodeOpacity: 0.88,
                lineColor: 0x6366f1,
                lineOpacity: 0.2,
                blending: THREE_REF.AdditiveBlending
            },
            light: {
                nodes: [0x0284c7, 0x4f46e5, 0x059669, 0x7c3aed],
                nodeOpacity: 0.72,
                lineColor: 0x4f46e5,
                lineOpacity: 0.16,
                blending: THREE_REF.NormalBlending
            }
        };

        let activeThemeKey = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        let activePalette = HERO_PALETTES[activeThemeKey];

        renderer.setClearColor(0x000000, 0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

        const scene = new THREE_REF.Scene();
        const w0 = heroSectionEl.clientWidth || window.innerWidth;
        const h0 = heroSectionEl.clientHeight || window.innerHeight;
        const camera = new THREE_REF.PerspectiveCamera(56, w0 / Math.max(1, h0), 0.1, 160);
        camera.position.set(0, 0, 26);
        renderer.setSize(w0, h0, false);

        // Glowing circular sprite for hero nodes
        const sprite = document.createElement('canvas');
        sprite.width = 48;
        sprite.height = 48;
        const sCtx = sprite.getContext('2d');
        if (sCtx) {
            const g = sCtx.createRadialGradient(24, 24, 1, 24, 24, 22);
            g.addColorStop(0, 'rgba(255,255,255,1)');
            g.addColorStop(0.5, 'rgba(255,255,255,0.85)');
            g.addColorStop(1, 'rgba(255,255,255,0)');
            sCtx.fillStyle = g;
            sCtx.fillRect(0, 0, 48, 48);
        }
        const nodeTexture = new THREE_REF.CanvasTexture(sprite);

        const NODE_COUNT = 85;
        const BOUNDS = { x: 24, y: 14, zMin: -16, zMax: 8 };
        const positions = new Float32Array(NODE_COUNT * 3);
        const colors = new Float32Array(NODE_COUNT * 3);
        const velocities = new Float32Array(NODE_COUNT * 3);
        const tmpColor = new THREE_REF.Color();

        for (let i = 0; i < NODE_COUNT; i++) {
            const idx = i * 3;
            positions[idx] = (Math.random() * 2 - 1) * BOUNDS.x;
            positions[idx + 1] = (Math.random() * 2 - 1) * BOUNDS.y;
            positions[idx + 2] = BOUNDS.zMin + Math.random() * (BOUNDS.zMax - BOUNDS.zMin);

            velocities[idx] = (Math.random() - 0.5) * 0.024;
            velocities[idx + 1] = (Math.random() - 0.5) * 0.02;
            velocities[idx + 2] = (Math.random() - 0.5) * 0.022;

            tmpColor.setHex(activePalette.nodes[i % activePalette.nodes.length]);
            colors[idx] = tmpColor.r;
            colors[idx + 1] = tmpColor.g;
            colors[idx + 2] = tmpColor.b;
        }

        const pGeo = new THREE_REF.BufferGeometry();
        const pPosAttr = new THREE_REF.BufferAttribute(positions, 3);
        const pColAttr = new THREE_REF.BufferAttribute(colors, 3);
        pGeo.setAttribute('position', pPosAttr);
        pGeo.setAttribute('color', pColAttr);

        const pMat = new THREE_REF.PointsMaterial({
            size: 0.4,
            map: nodeTexture,
            vertexColors: true,
            transparent: true,
            opacity: activePalette.nodeOpacity,
            blending: activePalette.blending,
            depthWrite: false,
            sizeAttenuation: true
        });
        scene.add(new THREE_REF.Points(pGeo, pMat));

        const MAX_SEGS = 280;
        const linePositions = new Float32Array(MAX_SEGS * 2 * 3);
        const lGeo = new THREE_REF.BufferGeometry();
        const lPosAttr = new THREE_REF.BufferAttribute(linePositions, 3);
        lGeo.setAttribute('position', lPosAttr);
        lGeo.setDrawRange(0, 0);

        const lMat = new THREE_REF.LineBasicMaterial({
            color: activePalette.lineColor,
            transparent: true,
            opacity: activePalette.lineOpacity,
            blending: activePalette.blending,
            depthWrite: false
        });
        scene.add(new THREE_REF.LineSegments(lGeo, lMat));

        let targetMx = 0;
        let targetMy = 0;
        let smoothMx = 0;
        let smoothMy = 0;
        let rafId = null;

        function renderHero3D(stepMotion) {
            if (stepMotion) {
                for (let i = 0; i < NODE_COUNT; i++) {
                    const idx = i * 3;
                    let nx = positions[idx] + velocities[idx];
                    let ny = positions[idx + 1] + velocities[idx + 1];
                    let nz = positions[idx + 2] + velocities[idx + 2];

                    if (nx > BOUNDS.x || nx < -BOUNDS.x) {
                        velocities[idx] *= -1;
                        nx = Math.max(-BOUNDS.x, Math.min(BOUNDS.x, nx));
                    }
                    if (ny > BOUNDS.y || ny < -BOUNDS.y) {
                        velocities[idx + 1] *= -1;
                        ny = Math.max(-BOUNDS.y, Math.min(BOUNDS.y, ny));
                    }
                    if (nz > BOUNDS.zMax || nz < BOUNDS.zMin) {
                        velocities[idx + 2] *= -1;
                        nz = Math.max(BOUNDS.zMin, Math.min(BOUNDS.zMax, nz));
                    }

                    positions[idx] = nx;
                    positions[idx + 1] = ny;
                    positions[idx + 2] = nz;
                }
                pPosAttr.needsUpdate = true;
            }

            const threshSq = 7.2 * 7.2;
            let segCount = 0;
            for (let i = 0; i < NODE_COUNT && segCount < MAX_SEGS; i++) {
                const i3 = i * 3;
                const ax = positions[i3];
                const ay = positions[i3 + 1];
                const az = positions[i3 + 2];
                for (let j = i + 1; j < NODE_COUNT && segCount < MAX_SEGS; j++) {
                    const j3 = j * 3;
                    const dx = ax - positions[j3];
                    const dy = ay - positions[j3 + 1];
                    const dz = az - positions[j3 + 2];
                    if (dx * dx + dy * dy + dz * dz <= threshSq) {
                        const o = segCount * 6;
                        linePositions[o] = ax;
                        linePositions[o + 1] = ay;
                        linePositions[o + 2] = az;
                        linePositions[o + 3] = positions[j3];
                        linePositions[o + 4] = positions[j3 + 1];
                        linePositions[o + 5] = positions[j3 + 2];
                        segCount++;
                    }
                }
            }
            lGeo.setDrawRange(0, segCount * 2);
            lPosAttr.needsUpdate = true;

            smoothMx += (targetMx - smoothMx) * 0.055;
            smoothMy += (targetMy - smoothMy) * 0.055;
            camera.position.x = smoothMx * 2.8;
            camera.position.y = smoothMy * -1.9;
            camera.lookAt(0, 0, -4);

            renderer.render(scene, camera);
        }

        function loop() {
            if (!isHeroVisible || document.hidden || prefersReducedMotion) {
                rafId = null;
                return;
            }
            rafId = requestAnimationFrame(loop);
            renderHero3D(true);
        }

        function start() {
            if (prefersReducedMotion) {
                renderHero3D(false);
                return;
            }
            if (!rafId && isHeroVisible && !document.hidden) {
                rafId = requestAnimationFrame(loop);
            }
        }

        function stop() {
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        function onResize() {
            const w = heroSectionEl.clientWidth || window.innerWidth;
            const h = heroSectionEl.clientHeight || window.innerHeight;
            camera.aspect = w / Math.max(1, h);
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
            if (prefersReducedMotion || !rafId) {
                renderHero3D(false);
            }
        }

        window.addEventListener('resize', onResize, { passive: true });
        if ('ResizeObserver' in window) {
            const ro = new ResizeObserver(onResize);
            ro.observe(heroSectionEl);
        }

        heroSectionEl.addEventListener('mousemove', function (e) {
            const rect = heroSectionEl.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            targetMx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            targetMy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        }, { passive: true });

        heroSectionEl.addEventListener('mouseleave', function () {
            targetMx = 0;
            targetMy = 0;
        }, { passive: true });

        heroVisibilityCallbacks.push(function (visible) {
            if (visible && !document.hidden) start();
            else stop();
        });

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) stop();
            else start();
        });

        renderHero3D(false);
        start();

        return {
            setTheme: function (themeKey) {
                activeThemeKey = themeKey === 'light' ? 'light' : 'dark';
                activePalette = HERO_PALETTES[activeThemeKey];
                for (let i = 0; i < NODE_COUNT; i++) {
                    const idx = i * 3;
                    tmpColor.setHex(activePalette.nodes[i % activePalette.nodes.length]);
                    colors[idx] = tmpColor.r;
                    colors[idx + 1] = tmpColor.g;
                    colors[idx + 2] = tmpColor.b;
                }
                pColAttr.needsUpdate = true;
                pMat.opacity = activePalette.nodeOpacity;
                pMat.blending = activePalette.blending;
                pMat.needsUpdate = true;

                lMat.color.setHex(activePalette.lineColor);
                lMat.opacity = activePalette.lineOpacity;
                lMat.blending = activePalette.blending;
                lMat.needsUpdate = true;

                if (prefersReducedMotion || !rafId) {
                    renderHero3D(false);
                }
            }
        };
    }

    const heroNetwork3D = initHeroNetwork3D();
    window.__syncHeroNetworkTheme = function (themeKey) {
        heroNetwork3D.setTheme(themeKey);
    };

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
                        'Yeasin_CV.pdf has not been uploaded yet. You can reach out via yeasinshuvo76@gmail.com.',
                        'bi-info-circle-fill'
                    );
                    return;
                }
                triggerNativeDownload();
                showToast('Downloading Resume', 'Starting download for Yeasin_CV.pdf', 'bi-file-earmark-arrow-down-fill');
            } catch (err) {
                showToast(
                    'Resume PDF Unavailable',
                    'Could not verify Yeasin_CV.pdf right now. Contact yeasinshuvo76@gmail.com for a direct copy.',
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

    // Desktop Mouse Parallax Tilt on 3D Holographic Portrait (rotateY ±10deg, rotateX ±8deg) + Hero Spotlight
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const portraitTiltEl = document.getElementById('hpPortraitTilt');
    if (portraitTiltEl && heroSectionEl && !isTouchDevice && !prefersReducedMotion) {
        let tiltRaf = 0;
        let lastClientX = 0;
        let lastClientY = 0;

        heroSectionEl.addEventListener('mousemove', function (e) {
            if (!isHeroVisible || document.hidden) return;
            lastClientX = e.clientX;
            lastClientY = e.clientY;
            if (tiltRaf) return;
            tiltRaf = requestAnimationFrame(function () {
                tiltRaf = 0;
                const rect = heroSectionEl.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const normX = Math.max(-1, Math.min(1, ((lastClientX - rect.left) / rect.width - 0.5) * 2));
                const normY = Math.max(-1, Math.min(1, ((lastClientY - rect.top) / rect.height - 0.5) * 2));

                const rotY = (normX * 10).toFixed(2);   // ±10deg
                const rotX = (-normY * 8).toFixed(2);   // ±8deg
                portraitTiltEl.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg)`;

                const relX = ((lastClientX - rect.left) / rect.width) * 100;
                const relY = ((lastClientY - rect.top) / rect.height) * 100;
                heroSectionEl.style.setProperty('--hero-mx', `${Math.max(0, Math.min(100, relX)).toFixed(1)}%`);
                heroSectionEl.style.setProperty('--hero-my', `${Math.max(0, Math.min(100, relY)).toFixed(1)}%`);
            });
        }, { passive: true });

        heroSectionEl.addEventListener('mouseleave', function () {
            portraitTiltEl.style.transform = 'rotateY(0deg) rotateX(0deg)';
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
