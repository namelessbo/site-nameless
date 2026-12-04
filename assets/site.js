// Menu Mobile
const btn = document.getElementById('mobile-menu-button');
const menu = document.getElementById('mobile-menu');

if (btn && menu) {
    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });
}

function createPageTransitionOverlay() {
    if (document.querySelector('.page-transition-overlay')) return;
    const overlay = document.createElement('div');
    overlay.className = 'page-transition-overlay';
    document.body.appendChild(overlay);
}

function setupPageTransitions() {
    createPageTransitionOverlay();
    const nav = document.querySelector('nav');
    const htmlLinks = document.querySelectorAll('a[href]');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const PAGE_NAV_DELAY_MS = prefersReducedMotion ? 0 : 420;

    htmlLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const href = link.getAttribute('href');
            if (!href) return;
            const normalizedHref = href.trim().toLowerCase();
            const isHtmlTarget = /\.html($|[?#])/.test(normalizedHref);
            if (!isHtmlTarget) return;
            if (event.defaultPrevented) return;
            if (link.target === '_blank' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

            const destination = new URL(href, window.location.href);
            if (destination.origin !== window.location.origin) return;
            const isSameDocument = destination.pathname === window.location.pathname
                && destination.search === window.location.search
                && destination.hash !== '';
            if (isSameDocument) return;

            event.preventDefault();
            if (!prefersReducedMotion) {
                document.body.classList.add('is-page-transitioning');
                document.body.classList.remove('nav-is-visible');
                if (nav) {
                    nav.style.opacity = '0';
                    nav.style.transform = 'translateY(-22px)';
                }
            }

            setTimeout(() => {
                window.location.href = destination.href;
            }, PAGE_NAV_DELAY_MS);
        });
    });
}

function revealNavAfterPageEnter() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const NAV_REVEAL_DELAY_MS = prefersReducedMotion ? 0 : 220;
    if (prefersReducedMotion) {
        document.body.classList.add('nav-is-visible');
        document.body.classList.remove('is-page-entering');
        return;
    }

    document.body.classList.add('is-page-entering');
    document.body.classList.remove('nav-is-visible');

    requestAnimationFrame(() => {
        setTimeout(() => {
            document.body.classList.add('nav-is-visible');
            document.body.classList.remove('is-page-entering');
        }, NAV_REVEAL_DELAY_MS);
    });
}

revealNavAfterPageEnter();
setupPageTransitions();

// Evita salto para o topo em links placeholder ainda sem destino.
document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
    });
});

// Links marcados como "" ficam visualmente e funcionalmente desativados.
document.querySelectorAll('a[data-coming-soon="true"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
    });
});

// Aguarda as fontes carregarem e reaplica para sincronizar
if (document.fonts) {
    document.fonts.ready.then(() => {
        // Força reflow e reaplica todas as fonte
        document.querySelectorAll('.font-teko').forEach(el => {
            el.style.fontFamily = "'Anton', sans-serif";
        });
        document.querySelectorAll('.font-raj').forEach(el => {
            el.style.fontFamily = "'Nunito Sans', sans-serif";
        });
        document.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(el => {
            el.style.fontFamily = "'Anton', sans-serif";
        });
    });
}

// Multi-page: cada arquivo exibe apenas as secoes da categoria atual.
const sectionsByPage = {
    home: ['home', 'features', 'media'],
    classes: ['characters', 'zanpakutous'],
    sistemas: ['cash', 'soulwar', 'codex', 'battlepass', 'codexsoul', 'tasks', 'durability', 'invasoes'],
    database: ['database'],
    download: ['download', 'updates'],
    patchnotes: ['patch-notes']
};

const currentPage = document.body.getAttribute('data-page') || 'home';
const allowedSections = new Set(sectionsByPage[currentPage] || sectionsByPage.home);

document.querySelectorAll('.page-section').forEach((section) => {
    const isVisible = allowedSections.has(section.id);
    section.classList.toggle('hidden', !isVisible);
    
    // Ativa transição suave quando a seção fica visível
    if (isVisible) {
        section.style.display = '';
        // Força reflow para garantir a transição
        section.offsetHeight;
        section.classList.add('show');
        
        // Reaplica fontes quando a seção fica visível
        setTimeout(() => {
            section.querySelectorAll('.font-teko').forEach(el => {
                el.style.fontFamily = "'Anton', sans-serif";
            });
            section.querySelectorAll('.font-raj').forEach(el => {
                el.style.fontFamily = "'Nunito Sans', sans-serif";
            });
        }, 100);
    } else {
        section.classList.remove('show');
    }
});

const pageByFile = {
    'index.html': 'home',
    'classes.html': 'classes',
    'sistemas.html': 'sistemas',
    'database.html': 'database',
    'download.html': 'download',
    'patch-notes.html': 'patchnotes'
};

const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
const activePage = pageByFile[currentFile] || currentPage;
const fileByPage = Object.fromEntries(Object.entries(pageByFile).map(([file, page]) => [page, file]));

const sectionToPage = {};
Object.entries(sectionsByPage).forEach(([page, sectionIds]) => {
    sectionIds.forEach((sectionId) => {
        sectionToPage[sectionId] = page;
    });
});

const initialHashTarget = (window.location.hash || '').replace('#', '');
if (initialHashTarget && sectionToPage[initialHashTarget] && sectionToPage[initialHashTarget] !== activePage) {
    const redirectFile = fileByPage[sectionToPage[initialHashTarget]] || 'index.html';
    window.location.replace(`${redirectFile}#${initialHashTarget}`);
}

document.querySelectorAll('nav a[href$=".html"]').forEach((link) => {
    const href = (link.getAttribute('href') || '').toLowerCase();
    const targetPage = pageByFile[href];
    const isActive = targetPage === activePage;

    // Nao troca fonte no clique; apenas realce visual de cor.
    link.classList.add('main-nav-link');
    link.classList.toggle('is-active-link', isActive);

    if (isActive && !link.classList.contains('nav-item')) {
        link.classList.add('bg-reishi', 'text-black');
    }
});

// Se o link apontar para uma secao que vive em outra pagina, redireciona corretamente.
document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute('href') || '';
    const targetId = hash.replace('#', '');
    if (!targetId) return;

    const targetPage = sectionToPage[targetId];
    if (!targetPage) return;

    if (targetPage !== activePage) {
        event.preventDefault();
        const targetFile = fileByPage[targetPage] || 'index.html';
        window.location.href = `${targetFile}#${targetId}`;
    }
});

// Interacao dos Cards de Classe (Hover Effect)
const cards = document.querySelectorAll('.character-card');
const title = document.getElementById('panel-title');
const desc = document.getElementById('panel-desc');
const skillsList = document.getElementById('panel-skills');

function setupClassImages() {
    cards.forEach(card => {
        const imagePath = card.getAttribute('data-image');
        const className = card.getAttribute('data-class-name') || 'Classe';
        const bg = card.querySelector('.class-bg');
        if (!imagePath || !bg) return;

        const img = new Image();
        img.onload = () => {
            bg.style.backgroundImage = `url('${imagePath}')`;
        };
        img.onerror = () => {
            if (typeof getPlaceholderUrl === 'function') {
                bg.style.backgroundImage = `url('${getPlaceholderUrl(className)}')`;
            }
        };
        img.src = imagePath;
    });
}

setupClassImages();

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        if (!title || !desc || !skillsList) return;

        const name = card.getAttribute('data-class-name') || '';
        const description = card.getAttribute('data-desc') || '';
        const skills = (card.getAttribute('data-skills') || '').split(',').filter(Boolean);

        title.innerText = name;
        desc.innerText = description;

        skillsList.innerHTML = '';
        skills.forEach(skill => {
            const li = document.createElement('li');
            li.className = 'flex items-center';
            li.innerHTML = `<i class="fas fa-caret-right text-reishi mr-2"></i> ${skill.trim()}`;
            skillsList.appendChild(li);
        });

        const panel = document.getElementById('class-panel');
        if (panel) {
            panel.classList.add('border-white');
            setTimeout(() => panel.classList.remove('border-white'), 300);
        }
    });
});

// Validação e envio do Newsletter
function handleNewsletterSubmit(event) {
    event.preventDefault();
    const emailInput = document.getElementById('newsletter-email');
    const messageEl = document.getElementById('newsletter-message');

    if (!emailInput || !messageEl) return;

    const email = emailInput.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        messageEl.textContent = '❌ Por favor, insira um email válido!';
        messageEl.className = 'mt-4 text-sm font-raj text-red-400';
        messageEl.classList.remove('hidden');
        return;
    }

    messageEl.textContent = '✅ Email cadastrado com sucesso! Obrigado!';
    messageEl.className = 'mt-4 text-sm font-raj text-green-400';
    messageEl.classList.remove('hidden');
    emailInput.value = '';

    setTimeout(() => {
        messageEl.classList.add('hidden');
    }, 4000);
}

window.handleNewsletterSubmit = handleNewsletterSubmit;

// Proteção Básica: Desativar F12, Inspecionar Elemento e Botão Direito
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
});

// Proteção Básica: Desativar o "Arrastar" de elementos e imagens
document.addEventListener('dragstart', function(e) {
    e.preventDefault();
});

document.addEventListener('keydown', function(e) {
    // Bloqueia F12
    if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
    }
    // Bloqueia Ctrl+Shift+I (Inspecionar)
    if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i')) {
        e.preventDefault();
    }
    // Bloqueia Ctrl+Shift+J (Console)
    if (e.ctrlKey && e.shiftKey && (e.key === 'J' || e.key === 'j')) {
        e.preventDefault();
    }
    // Bloqueia Ctrl+Shift+C (Selecionar Elemento)
    if (e.ctrlKey && e.shiftKey && (e.key === 'C' || e.key === 'c')) {
        e.preventDefault();
    }
    // Bloqueia Ctrl+U (Ver código fonte)
    if (e.ctrlKey && (e.key === 'U' || e.key === 'u')) {
        e.preventDefault();
    }
});

// --- PATCH NOTES ACCORDION ---
const defaultPatchDetailsByKey = {
    v132: {
        title: 'CHANGELOG DETALHADO - v1.3.2',
        balanceamento: [
            '+ Soul Shield agora reduz 12% de dano magico (antes 8%).',
            '~ Cooldown de Flash Step ajustado para 6.5s em arena.',
            '- Corrigido stack indevido de buff em party raid.'
        ],
        conteudo: [
            '+ Nova linha de quests "Sombras de Hueco Mundo".',
            '+ 6 cosmeticos raros adicionados na loja de evento.',
            '+ Novo boss mundial aparece a cada 4 horas.'
        ],
        correcoes: [
            '- Fix no crash ao abrir inventario durante teleport.',
            '- Fix em tooltip de runas lendarias no client PT-BR.',
            '- Fix em colisao de mapa na regiao Norte de Rukongai.'
        ]
    },
    v130: {
        title: 'CHANGELOG DETALHADO - v1.3.0',
        balanceamento: [
            '~ Ajuste de dano de DoT Hollow em batalhas longas.',
            '+ Bonus de defesa para build tanque em raid aumentado em 6%.',
            '- Corrigido multiplicador indevido de critico na skill Rebirth Burst.'
        ],
        conteudo: [
            '+ Inicio da Season 3 com trilha premium expandida.',
            '+ Evento de invasao Hollow em 3 mapas simultaneos.',
            '+ Novas recompensas de guilda por participacao semanal.'
        ],
        correcoes: [
            '- Fix no reset parcial de quest diaria apos relog.',
            '- Fix em efeitos sonoros duplicados no modo espectador.',
            '- Fix em spawn atrasado de elites no distrito Sul.'
        ]
    },
    v128: {
        title: 'CHANGELOG DETALHADO - v1.2.8',
        balanceamento: [
            '~ Rebalance de custo de mana para skills de suporte.',
            '+ Tempo de invulnerabilidade no dodge aumentado em 0.2s.',
            '- Corrigido escalonamento incorreto de dano em party mista.'
        ],
        conteudo: [
            '+ Tutorial inicial com checkpoints e dicas contextuais.',
            '+ Filtro avancado no codex por classe e raridade.',
            '+ Novas missoes de introducao para jogadores solo.'
        ],
        correcoes: [
            '- Fix em travamento ao abrir mapa durante combate.',
            '- Fix em descricao invertida de bonus em runa epica.',
            '- Fix em colisao de parede na area de treinamento Quincy.'
        ]
    }
};

window.patchDetailsByKeyData = Object.assign(
    {},
    defaultPatchDetailsByKey,
    (window.patchDetailsByKeyData && typeof window.patchDetailsByKeyData === 'object')
        ? window.patchDetailsByKeyData
        : {}
);

function renderPatchAccordion() {
    const container = document.getElementById('patch-accordion-container');
    if (!container) return;
    container.innerHTML = '';

    // Ordenar pelas mais novas primeiro usando reverse()
    const keys = Object.keys(window.patchDetailsByKeyData).sort().reverse();
    
    keys.forEach((key) => {
        const patch = window.patchDetailsByKeyData[key];
        const version = patch.versionLabel || key;
        const title = patch.title || 'Patch Note';

        const makeList = (listTitle, items) => {
            if (!items || !items.length) return '';
            const liHtml = items.map(item => `<li>${item}</li>`).join('');
            return `
                <div>
                    <h4 class="text-xl text-cyan-300 mb-3 font-teko tracking-wider">${listTitle}</h4>
                    <ul class="space-y-2 text-gray-300 text-sm font-raj">${liHtml}</ul>
                </div>
            `;
        };

        const html = `
            <div class="glass-panel cut-corner border border-cyan-500/30 overflow-hidden transition-all duration-300">
                <button class="w-full flex justify-between items-center p-6 bg-black/40 hover:bg-gray-900/60 text-left transition focus:outline-none" onclick="togglePatch('${key}')">
                    <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <span class="patch-note-tag w-fit">${version}</span>
                        <span class="text-2xl text-white font-teko mt-1 uppercase">${title}</span>
                    </div>
                    <i id="icon-${key}" class="fas fa-chevron-down text-cyan-400 transition-transform duration-300 text-xl"></i>
                </button>
                <div id="content-${key}" class="hidden p-6 border-t border-gray-800 bg-black/60">
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        ${makeList('Balanceamento', patch.balanceamento)}
                        ${makeList('Conteúdo', patch.conteudo)}
                        ${makeList('Correções', patch.correcoes)}
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += html;
    });
}

window.togglePatch = function(key) {
    const content = document.getElementById('content-' + key);
    const icon = document.getElementById('icon-' + key);
    if (content) {
        if (content.classList.contains('hidden')) {
            content.classList.remove('hidden');
            if (icon) icon.classList.add('rotate-180');
        } else {
            content.classList.add('hidden');
            if (icon) icon.classList.remove('rotate-180');
        }
    }
};

renderPatchAccordion();
