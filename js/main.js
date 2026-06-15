'use strict';

/* ============================================================
   FINTECH SOLORZANO — JS VERSIÓN MEJORADA
   Incluye: Preloader, Scroll Progress, Parallax Hero,
   Partículas Canvas, Contadores Animados, Modo Oscuro,
   Testimonios Slider, Tabs Regímenes, Animaciones Scroll,
   Magnetic Buttons, Formulario Validado, BD Local
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* ========================================================
       1. PRELOADER
    ======================================================== */
    const preloader     = document.getElementById('preloader');
    const preloaderFill = document.getElementById('preloaderFill');
    let   progress = 0;

    // Simula carga progresiva
    const fillInterval = setInterval(function () {
        progress += Math.random() * 18;
        if (progress > 100) progress = 100;
        if (preloaderFill) preloaderFill.style.width = progress + '%';
        if (progress >= 100) {
            clearInterval(fillInterval);
            setTimeout(function () {
                if (preloader) preloader.classList.add('hidden');
                // Lanzar contadores y reveal del título tras ocultar preloader
                initCounters();
                splitHeroTitle();
            }, 300);
        }
    }, 60);

    // Fallback: ocultar preloader máximo a los 3s
    setTimeout(function () {
        if (preloader && !preloader.classList.contains('hidden')) {
            clearInterval(fillInterval);
            preloader.classList.add('hidden');
            initCounters();
            splitHeroTitle();
        }
    }, 3000);


    /* ========================================================
       2. BARRA DE PROGRESO SCROLL
    ======================================================== */
    const scrollBar = document.getElementById('scrollProgress');

    function updateScrollBar() {
        if (!scrollBar) return;
        const scrollTop  = window.scrollY;
        const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
        const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollBar.style.width = pct + '%';
    }


    /* ========================================================
       3. HEADER + BACK TO TOP
    ======================================================== */
    const header  = document.getElementById('header');
    const backTop = document.getElementById('backTop');
    const heroEl  = document.querySelector('.hero');

    function onScroll() {
        const sy = window.scrollY;
        if (header)  header.classList.toggle('scrolled', sy > 50);
        if (backTop) backTop.classList.toggle('show', sy > 400);
        updateScrollBar();
        updateActiveLink();
        parallaxHero();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


    /* ========================================================
       4. NAV LINK ACTIVO
    ======================================================== */
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const links    = document.querySelectorAll('.nav__link');
        const offset   = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - offset - 10) current = sec.id;
        });
        links.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    }


    /* ========================================================
       5. HAMBURGER MENU
    ======================================================== */
    const hamburger = document.getElementById('hamburger');
    const nav       = document.getElementById('nav');

    if (hamburger && nav) {
        hamburger.addEventListener('click', function () {
            const open = nav.classList.toggle('open');
            hamburger.classList.toggle('active', open);
            hamburger.setAttribute('aria-expanded', open);
            document.body.style.overflow = open ? 'hidden' : '';
        });
        nav.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
        document.addEventListener('click', e => {
            if (nav.classList.contains('open') && !nav.contains(e.target) && !hamburger.contains(e.target)) {
                nav.classList.remove('open');
                hamburger.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }


    /* ========================================================
       6. SCROLL SUAVE
    ======================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const h = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
            window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - h, behavior: 'smooth' });
        });
    });


    /* ========================================================
       7. PARALLAX HERO
    ======================================================== */
    /* heroEl se declara arriba (sección 3) para evitar el error
       "Cannot access 'heroEl' before initialization" al llamar
       onScroll() durante la inicialización. */
    function parallaxHero() {
        if (!heroEl) return;
        const scrollY = window.scrollY;
        const maxPx   = window.innerHeight;
        if (scrollY <= maxPx) {
            // La imagen de fondo se mueve más lento que el scroll
            heroEl.style.backgroundPositionY = (scrollY * 0.35) + 'px';
        }
    }


    /* ========================================================
       8. PARTÍCULAS CANVAS (hero background)
    ======================================================== */
    const canvas = document.getElementById('particles');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let W, H, particles = [], animId;

        function resize() {
            W = canvas.width  = window.innerWidth;
            H = canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize, { passive: true });

        // Crear partículas
        function createParticles() {
            particles = [];
            const count = Math.min(Math.floor(W * H / 14000), 70);
            for (let i = 0; i < count; i++) {
                particles.push({
                    x:  Math.random() * W,
                    y:  Math.random() * H,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    r:  Math.random() * 2 + 1,
                    a:  Math.random() * 0.6 + 0.2
                });
            }
        }
        createParticles();
        window.addEventListener('resize', createParticles, { passive: true });

        function drawParticles() {
            ctx.clearRect(0, 0, W, H);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                // Mover
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
                if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

                // Dibujar punto
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${p.a})`;
                ctx.fill();

                // Líneas entre partículas cercanas
                for (let j = i + 1; j < particles.length; j++) {
                    const q    = particles[j];
                    const dist = Math.hypot(p.x - q.x, p.y - q.y);
                    if (dist < 130) {
                        const alpha = (1 - dist / 130) * 0.18;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
                        ctx.lineWidth   = 0.8;
                        ctx.stroke();
                    }
                }
            }
            animId = requestAnimationFrame(drawParticles);
        }
        drawParticles();
    }


    /* ========================================================
       9. ANIMACIONES DE ENTRADA — IntersectionObserver + Stagger
    ======================================================== */
    const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Calcula el retraso escalonado de cada [data-aos] según su posición
    // entre sus hermanos (mismo padre) → reveals en cascada.
    document.querySelectorAll('[data-aos]').forEach(el => {
        const siblings = Array.from(el.parentElement.children)
            .filter(c => c.hasAttribute('data-aos'));
        const idx = siblings.indexOf(el);
        if (idx > 0) el.style.setProperty('--aos-delay', (idx * 0.09) + 's');
    });

    // En los contenedores [data-stagger], cada hijo recibe un retraso creciente.
    document.querySelectorAll('[data-stagger]').forEach(box => {
        Array.from(box.children).forEach((child, i) => {
            child.style.setProperty('--stagger-delay', (i * 0.09) + 's');
        });
    });

    function revealNow(el) {
        el.classList.add('in-view');
    }

    let revealObserver = null;
    if ('IntersectionObserver' in window && !REDUCED_MOTION) {
        revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    revealNow(entry.target);
                    obs.unobserve(entry.target); // anima una sola vez
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    }

    function initReveals() {
        const targets = document.querySelectorAll('[data-aos], [data-stagger]');
        if (revealObserver) {
            targets.forEach(t => revealObserver.observe(t));
        } else {
            // Fallback: mostrar todo sin animación
            targets.forEach(revealNow);
        }
    }
    initReveals();


    /* ========================================================
       9b. REVEAL DEL TÍTULO HERO (palabra por palabra)
    ======================================================== */
    function splitHeroTitle() {
        const title = document.querySelector('.hero__title');
        if (!title || title.classList.contains('is-split') || REDUCED_MOTION) return;
        const words = title.textContent.trim().split(/\s+/);
        title.textContent = '';
        words.forEach((w, i) => {
            const word  = document.createElement('span');
            word.className = 'word';
            const inner = document.createElement('span');
            inner.textContent = w;
            inner.style.animationDelay = (0.15 + i * 0.14) + 's';
            word.appendChild(inner);
            title.appendChild(word);
            if (i < words.length - 1) title.appendChild(document.createTextNode(' '));
        });
        title.classList.add('is-split');
    }


    /* ========================================================
       10. CONTADORES ANIMADOS
    ======================================================== */
    function initCounters() {
        document.querySelectorAll('.counter').forEach(el => {
            const target = parseInt(el.dataset.target) || 0;
            const prefix = el.dataset.prefix || '';
            const suffix = el.dataset.suffix || '';
            const duration = 1800;
            let start = null;

            function step(timestamp) {
                if (!start) start = timestamp;
                const progress  = Math.min((timestamp - start) / duration, 1);
                // Ease out cubic
                const eased     = 1 - Math.pow(1 - progress, 3);
                const current   = Math.floor(eased * target);
                el.textContent  = prefix + current + suffix;
                if (progress < 1) requestAnimationFrame(step);
                else el.textContent = prefix + target + suffix;
            }
            requestAnimationFrame(step);
        });
    }


    /* ========================================================
       11. MODO OSCURO
    ======================================================== */
    const darkToggle = document.getElementById('darkToggle');
    const darkIcon   = document.getElementById('darkIcon');
    const html       = document.documentElement;

    // Recuperar preferencia guardada
    const savedTheme = localStorage.getItem('fintechTheme');
    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
        updateDarkIcon(savedTheme);
    }

    let themeTransitionTimer = null;
    if (darkToggle) {
        darkToggle.addEventListener('click', function () {
            const current = html.getAttribute('data-theme') || 'light';
            const next    = current === 'light' ? 'dark' : 'light';
            // Fundido global suave durante el cambio de tema
            html.classList.add('theme-transition');
            clearTimeout(themeTransitionTimer);
            themeTransitionTimer = setTimeout(() => html.classList.remove('theme-transition'), 550);

            html.setAttribute('data-theme', next);
            localStorage.setItem('fintechTheme', next);
            updateDarkIcon(next);
        });
    }

    function updateDarkIcon(theme) {
        if (!darkIcon) return;
        darkIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        if (darkToggle) darkToggle.title = theme === 'dark' ? 'Modo claro' : 'Modo oscuro';
    }


    /* ========================================================
       12. TESTIMONIOS SLIDER
    ======================================================== */
    const track    = document.getElementById('testimonialsTrack');
    const dotsWrap = document.getElementById('testiDots');
    const prevBtn  = document.getElementById('testiPrev');
    const nextBtn  = document.getElementById('testiNext');

    if (track) {
        const cards = Array.from(track.querySelectorAll('.testi-card'));
        let current = 0;
        let autoId  = null;

        // Mostrar la primera tarjeta y posicionar el track
        if (cards.length > 0) cards[0].classList.add('active');
        track.style.transform = 'translateX(0)';

        // Crear dots
        cards.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('testi-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => { stopAuto(); goTo(i); autoPlay(); });
            if (dotsWrap) dotsWrap.appendChild(dot);
        });

        function goTo(idx) {
            cards[current].classList.remove('active');
            // Calcular índice nuevo (con wrap)
            current = ((idx % cards.length) + cards.length) % cards.length;
            // Deslizar el track a la diapositiva actual
            track.style.transform = 'translateX(-' + (current * 100) + '%)';
            cards[current].classList.add('active');
            // Actualizar dots
            document.querySelectorAll('.testi-dot').forEach((d, i) => {
                d.classList.toggle('active', i === current);
            });
        }

        function autoPlay() { autoId = setInterval(() => goTo(current + 1), 5000); }
        function stopAuto()  { clearInterval(autoId); }

        if (prevBtn) prevBtn.addEventListener('click', () => { stopAuto(); goTo(current - 1); autoPlay(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { stopAuto(); goTo(current + 1); autoPlay(); });

        // Swipe táctil
        let touchStartX = 0;
        track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; stopAuto(); }, { passive: true });
        track.addEventListener('touchend',   e => {
            const diff = touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); }
            autoPlay();
        });

        autoPlay();
    }


    /* ========================================================
       13. TABS REGÍMENES TRIBUTARIOS
    ======================================================== */
    const allTabBtns   = document.querySelectorAll('.tab-btn');
    const allTabPanels = document.querySelectorAll('.tab-panel');

    function activateTab(tabId) {
        allTabPanels.forEach(p => p.classList.remove('active'));
        allTabBtns.forEach(b => b.classList.remove('active'));
        const panel = document.getElementById('tab-' + tabId);
        const btn   = document.querySelector('.tab-btn[data-tab="' + tabId + '"]');
        if (panel) panel.classList.add('active');
        if (btn)   btn.classList.add('active');
    }

    allTabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            activateTab(this.dataset.tab);
        });
    });

    // Inicializar mostrando el primer tab (RUS)
    activateTab('rus');


    /* ========================================================
       14. MAGNETIC BUTTONS (efecto imán al hover)
    ======================================================== */
    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', function (e) {
            const rect    = this.getBoundingClientRect();
            const x       = e.clientX - rect.left - rect.width  / 2;
            const y       = e.clientY - rect.top  - rect.height / 2;
            const strength = 0.28;
            this.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
        });
        btn.addEventListener('mouseleave', function () {
            this.style.transform = '';
        });
    });


    /* ========================================================
       14b. TILT 3D EN TARJETAS (inclinación según el mouse)
    ======================================================== */
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!REDUCED_MOTION && canHover) {
        const MAX_DEG = 7;
        document.querySelectorAll('.svc-card, .why-card').forEach(card => {
            card.addEventListener('mousemove', function (e) {
                const r  = this.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width;
                const py = (e.clientY - r.top)  / r.height;
                const rotY = (px - 0.5) * MAX_DEG * 2;   // izquierda/derecha
                const rotX = (0.5 - py) * MAX_DEG * 2;   // arriba/abajo
                this.classList.add('is-tilting');
                this.style.transform =
                    `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-6px)`;
            });
            card.addEventListener('mouseleave', function () {
                this.classList.remove('is-tilting');
                this.style.transform = '';
            });
        });
    }


    /* ========================================================
       15. FORMULARIO DE CONTACTO
    ======================================================== */
    const RULES = {
        nombre:   v => !v.trim() ? 'Ingresa tu nombre completo.' : v.trim().length < 3 ? 'Mínimo 3 caracteres.' : '',
        telefono: v => { const c = v.replace(/[\s\-\+]/g,''); return !v.trim() ? 'Ingresa tu teléfono.' : !/^\d{9,12}$/.test(c) ? 'Mínimo 9 dígitos.' : ''; },
        correo:   v => !v.trim() ? 'Ingresa tu correo.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Correo no válido.' : '',
        mensaje:  v => !v.trim() ? 'Escribe tu mensaje.' : v.trim().length < 10 ? 'Mínimo 10 caracteres.' : ''
    };

    function setError(id, msg) {
        const el  = document.getElementById(id);
        const err = document.getElementById('err-' + id);
        if (!el || !err) return;
        el.classList.toggle('invalid', !!msg);
        err.textContent = msg;
    }

    function validateField(id) {
        const el = document.getElementById(id);
        if (!el || !RULES[id]) return true;
        const msg = RULES[id](el.value);
        setError(id, msg);
        return !msg;
    }

    ['nombre','telefono','correo','mensaje'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('blur',  () => validateField(id));
        el.addEventListener('input', () => { if (el.classList.contains('invalid')) validateField(id); });
    });

    function saveLocal(data) {
        try {
            const KEY  = 'fintech_solorzano_messages';
            const msgs = JSON.parse(localStorage.getItem(KEY) || '[]');
            msgs.push({ id: Date.now(), fecha: new Date().toLocaleString('es-PE'), ...data, leido: false });
            localStorage.setItem(KEY, JSON.stringify(msgs));
        } catch(e) { console.warn('localStorage no disponible:', e); }
    }

    const form        = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const submitBtn   = document.getElementById('submitBtn');
    const resetBtn    = document.getElementById('resetBtn');
    const formNext    = document.getElementById('formNext');

    if (form) {
        if (formNext) formNext.value = window.location.href;

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const fields  = ['nombre','telefono','correo','mensaje'];
            const allOk   = fields.map(validateField).every(Boolean);
            if (!allOk) {
                const first = form.querySelector('.invalid');
                if (first) { first.scrollIntoView({ behavior:'smooth', block:'center' }); first.focus(); }
                return;
            }

            const data = {
                nombre:   document.getElementById('nombre').value.trim(),
                telefono: document.getElementById('telefono').value.trim(),
                correo:   document.getElementById('correo').value.trim(),
                mensaje:  document.getElementById('mensaje').value.trim()
            };
            saveLocal(data);

            const lbl = submitBtn.querySelector('.btn__label');
            const ld  = submitBtn.querySelector('.btn__loading');
            if (lbl) lbl.hidden = true;
            if (ld)  ld.hidden  = false;
            submitBtn.disabled = true;

            fetch(form.action, { method:'POST', body:new FormData(form), headers:{ Accept:'application/json' } })
                .then(() => showOk())
                .catch(() => showOk());
        });

        function showOk() {
            form.hidden        = true;
            formSuccess.hidden = false;
            formSuccess.scrollIntoView({ behavior:'smooth', block:'center' });
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', function () {
                form.reset();
                form.hidden        = false;
                formSuccess.hidden = true;
                const lbl = submitBtn.querySelector('.btn__label');
                const ld  = submitBtn.querySelector('.btn__loading');
                if (lbl) lbl.hidden = false;
                if (ld)  ld.hidden  = true;
                submitBtn.disabled = false;
                ['nombre','telefono','correo','mensaje'].forEach(id => setError(id,''));
            });
        }
    }


    /* ========================================================
       16. BASE DE DATOS LOCAL (acceso desde consola)
    ======================================================== */
    window.fintechDB = {
        KEY: 'fintech_solorzano_messages',
        getMensajes() {
            const data = JSON.parse(localStorage.getItem(this.KEY) || '[]');
            if (!data.length) { console.info('%c[BD] Sin mensajes.','color:#7D7D7D'); return data; }
            console.group('%c[BD] Mensajes (' + data.length + ')','color:#2A5CAA;font-weight:bold');
            data.forEach((m,i) => {
                console.groupCollapsed((i+1)+'. '+m.nombre+' — '+m.fecha);
                console.log('Teléfono:',m.telefono,'| Correo:',m.correo,'| Mensaje:',m.mensaje);
                console.groupEnd();
            });
            console.groupEnd();
            return data;
        },
        limpiar() {
            if (confirm('¿Eliminar todos los mensajes?')) {
                localStorage.removeItem(this.KEY);
                console.info('%c[BD] Mensajes eliminados.','color:#ef4444;font-weight:bold');
            }
        },
        exportar() {
            const data = JSON.parse(localStorage.getItem(this.KEY) || '[]');
            const a    = Object.assign(document.createElement('a'), {
                href:     URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),
                download: 'fintech-mensajes-' + Date.now() + '.json'
            });
            a.click();
        }
    };

    console.info('%cFintech Solorzano ✔ Versión Mejorada cargada','background:#2A5CAA;color:#fff;padding:4px 10px;border-radius:4px;font-weight:bold');

}); // DOMContentLoaded
