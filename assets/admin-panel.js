(function () {
    const STORAGE = {
        db: 'nameless.dbData',
        zan: 'nameless.zanpakutouData',
        patch: 'nameless.patchDetailsByKey',
        text: 'nameless.textOverrides',
        link: 'nameless.linkOverrides',
        media: 'nameless.mediaOverrides',
        settings: 'nameless.globalSettings',
        history: 'nameless.adminChangeHistory',
        adminHash: 'nameless.adminHash',
        adminSession: 'nameless.adminSession',
        adminLock: 'nameless.adminLock'
    };

    const AUTH = {
        sessionMinutes: 30,
        maxAttempts: 5,
        lockMinutes: 5,
        defaultPassword: 'admin123'
    };

    const remoteConfig = window.NamelessRemoteConfig || {};
    const remoteEnabled = !!(remoteConfig.enabled && remoteConfig.firebase && window.firebase);
    const remoteRoot = remoteConfig.remoteRoot || 'nameless-public';

    const ui = {
        dbTextarea: document.getElementById('db-json'),
        zanTextarea: document.getElementById('zan-json'),
        patchTextarea: document.getElementById('patch-json'),
        status: document.getElementById('status'),
        authOverlay: document.getElementById('auth-overlay'),
        authStatus: document.getElementById('auth-status'),
        textPageSelect: document.getElementById('text-page-select'),
        textSelectorInput: document.getElementById('text-selector'),
        textContentInput: document.getElementById('text-content'),
        textOverridesList: document.getElementById('text-overrides-list'),
        simplePage: document.getElementById('simple-page'),
        simpleField: document.getElementById('simple-field'),
        simpleSearch: document.getElementById('simple-search'),
        simpleCategory: document.getElementById('simple-category'),
        simpleReloadFields: document.getElementById('simple-reload-fields'),
        simpleFieldsCount: document.getElementById('simple-fields-count'),
        simpleText: document.getElementById('simple-text'),
        simpleCurrentText: document.getElementById('simple-current-text'),
        simpleSaveText: document.getElementById('simple-save-text'),
        simplePatchVersion: document.getElementById('simple-patch-version'),
        simplePatchKey: document.getElementById('simple-patch-key'),
        simplePatchVersionLabel: document.getElementById('simple-patch-version-label'),
        simplePatchTitle: document.getElementById('simple-patch-title'),
        simplePatchBalanceamento: document.getElementById('simple-patch-balanceamento'),
        simplePatchConteudo: document.getElementById('simple-patch-conteudo'),
        simplePatchCorrecoes: document.getElementById('simple-patch-correcoes'),
        simpleSavePatch: document.getElementById('simple-save-patch'),
        simpleDuplicatePatch: document.getElementById('simple-duplicate-patch'),
        simplePublishAll: document.getElementById('simple-publish-all'),
        simpleLinkPage: document.getElementById('simple-link-page'),
        simpleLinkSearch: document.getElementById('simple-link-search'),
        simpleLinkCategory: document.getElementById('simple-link-category'),
        simpleReloadLinks: document.getElementById('simple-reload-links'),
        simpleLinksCount: document.getElementById('simple-links-count'),
        simpleLinkField: document.getElementById('simple-link-field'),
        simpleCurrentLinkUrl: document.getElementById('simple-current-link-url'),
        simpleCurrentLinkText: document.getElementById('simple-current-link-text'),
        simpleLinkUrl: document.getElementById('simple-link-url'),
        simpleLinkText: document.getElementById('simple-link-text'),
        simpleLinkBlank: document.getElementById('simple-link-blank'),
        simpleSaveLink: document.getElementById('simple-save-link'),
        simpleMediaPage: document.getElementById('simple-media-page'),
        simpleMediaSearch: document.getElementById('simple-media-search'),
        simpleReloadMedia: document.getElementById('simple-reload-media'),
        simpleMediaCount: document.getElementById('simple-media-count'),
        simpleMediaField: document.getElementById('simple-media-field'),
        simpleCurrentMediaSrc: document.getElementById('simple-current-media-src'),
        simpleCurrentMediaAlt: document.getElementById('simple-current-media-alt'),
        simpleMediaSrc: document.getElementById('simple-media-src'),
        simpleMediaAlt: document.getElementById('simple-media-alt'),
        simpleSaveMedia: document.getElementById('simple-save-media'),
        globalDownloadUrl: document.getElementById('global-download-url'),
        globalDownloadText: document.getElementById('global-download-text'),
        globalDownloadBlank: document.getElementById('global-download-blank'),
        simpleSaveDownload: document.getElementById('simple-save-download'),
        changeHistoryList: document.getElementById('change-history-list'),
        clearChangeHistory: document.getElementById('clear-change-history'),
        toggleAdvanced: document.getElementById('toggle-advanced'),
        visualDbCollection: document.getElementById('visual-db-collection'),
        visualDbListTitle: document.getElementById('visual-db-list-title'),
        visualDbList: document.getElementById('visual-db-list'),
        visualDbAddBtn: document.getElementById('visual-db-add'),
        visualDbForm: document.getElementById('visual-db-form'),
        vdbId: document.getElementById('vdb-id'),
        vdbName: document.getElementById('vdb-name'),
        vdbRarityLevelLabel: document.getElementById('vdb-rarity-level-label'),
        vdbRarityLevel: document.getElementById('vdb-rarity-level'),
        vdbSourceZoneLabel: document.getElementById('vdb-source-zone-label'),
        vdbSourceZone: document.getElementById('vdb-source-zone'),
        vdbPhoto: document.getElementById('vdb-photo'),
        vdbDropsLabelContainer: document.getElementById('vdb-drops-label-container'),
        vdbDrops: document.getElementById('vdb-drops'),
        vdbDetailsNotesLabel: document.getElementById('vdb-details-notes-label'),
        vdbDetails: document.getElementById('vdb-details'),
        vdbSaveBtn: document.getElementById('vdb-save-btn'),
        vdbDeleteBtn: document.getElementById('vdb-delete-btn')
    };

    const pageDocCache = {};
    const autoFieldsCache = {};
    const autoLinksCache = {};
    const autoMediaCache = {};
    let advancedVisible = false;

    const DEFAULT_PATCH_MAP = {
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

    const FRIENDLY_TEXT_FIELDS = {
        'index.html': [
            { label: 'Titulo principal da Home', selector: 'section#home h1', category: 'titulo' },
            { label: 'Subtitulo principal da Home', selector: 'section#home p', category: 'texto' }
        ],
        'classes.html': [
            { label: 'Titulo da pagina Classes', selector: 'section#characters h2', category: 'titulo' },
            { label: 'Descricao da pagina Classes', selector: 'section#characters p', category: 'texto' }
        ],
        'sistemas.html': [
            { label: 'Titulo da pagina Sistemas', selector: 'section#cash h2', category: 'titulo' },
            { label: 'Descricao da pagina Sistemas', selector: 'section#cash p', category: 'texto' }
        ],
        'database.html': [
            { label: 'Titulo do Database', selector: 'section#database h2', category: 'titulo' },
            { label: 'Descricao do Database', selector: 'section#database p', category: 'texto' }
        ],
        'download.html': [
            { label: 'Titulo de Download', selector: 'section#download h2', category: 'titulo' },
            { label: 'Descricao de Download', selector: 'section#download p', category: 'texto' }
        ],
        'patch-notes.html': [
            { label: 'Titulo principal da pagina', selector: 'section#patch-notes h2', category: 'titulo' },
            { label: 'Descricao principal da pagina', selector: 'section#patch-notes p', category: 'texto' }
        ]
    };

    let firebaseApp = null;

    function setStatus(message, isError) {
        ui.status.textContent = message;
        ui.status.className = isError ? 'text-sm text-red-300' : 'text-sm text-emerald-300';
    }

    function setAuthStatus(message, isError) {
        ui.authStatus.textContent = message;
        ui.authStatus.className = isError ? 'text-xs text-red-300' : 'text-xs text-emerald-300';
    }

    function getHistory() {
        const list = readJsonStorage(STORAGE.history, []);
        return Array.isArray(list) ? list : [];
    }

    function setHistory(list) {
        writeJsonStorage(STORAGE.history, list.slice(0, 20));
    }

    function addHistory(action, details) {
        const line = {
            at: new Date().toISOString(),
            action: action,
            details: details
        };
        const next = [line].concat(getHistory()).slice(0, 20);
        setHistory(next);
        renderHistory();
    }

    function renderHistory() {
        if (!ui.changeHistoryList) return;
        const list = getHistory();
        ui.changeHistoryList.innerHTML = '';
        if (!list.length) {
            const item = document.createElement('li');
            item.className = 'text-gray-400';
            item.textContent = 'Nenhuma alteracao registrada ainda.';
            ui.changeHistoryList.appendChild(item);
            return;
        }

        list.forEach(function (entry) {
            const item = document.createElement('li');
            item.className = 'bg-black/40 border border-slate-700 rounded p-2';
            item.textContent = '[' + entry.at + '] ' + entry.action + ' - ' + entry.details;
            ui.changeHistoryList.appendChild(item);
        });
    }

    function deepClone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function parseJson(label, value) {
        try {
            const parsed = JSON.parse(value);
            if (!parsed || typeof parsed !== 'object') {
                throw new Error('JSON invalido.');
            }
            return parsed;
        } catch (error) {
            throw new Error(label + ': JSON invalido.');
        }
    }

    function formatTextarea(textarea) {
        try {
            textarea.value = JSON.stringify(JSON.parse(textarea.value), null, 2);
            setStatus('JSON formatado.', false);
        } catch (error) {
            setStatus('Nao foi possivel formatar. Verifique o JSON.', true);
        }
    }

    function getNextId(list) {
        if (!Array.isArray(list) || list.length === 0) return 1;
        const max = list.reduce(function (acc, item) {
            const value = Number(item.id);
            return Number.isFinite(value) ? Math.max(acc, value) : acc;
        }, 0);
        return max + 1;
    }

    function readJsonStorage(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return fallback;
            const parsed = JSON.parse(raw);
            return parsed && typeof parsed === 'object' ? parsed : fallback;
        } catch (error) {
            return fallback;
        }
    }

    function writeJsonStorage(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function getTextMap() {
        return readJsonStorage(STORAGE.text, {});
    }

    function setTextMap(value) {
        writeJsonStorage(STORAGE.text, value);
    }

    function getPageTextOverrides(pageName) {
        const map = getTextMap();
        return Array.isArray(map[pageName]) ? map[pageName] : [];
    }

    function upsertTextOverride(page, selector, text) {
        const list = getPageTextOverrides(page);
        const index = list.findIndex(function (entry) {
            return entry.selector === selector;
        });

        const nextEntry = { selector: selector, text: text };
        if (index >= 0) list[index] = nextEntry;
        else list.push(nextEntry);

        setPageTextOverrides(page, list);
    }

    function setPageTextOverrides(pageName, list) {
        const map = getTextMap();
        map[pageName] = list;
        setTextMap(map);
    }

    function clearPageTextOverrides(pageName) {
        const map = getTextMap();
        delete map[pageName];
        setTextMap(map);
    }

    function getLinkMap() {
        return readJsonStorage(STORAGE.link, {});
    }

    function setLinkMap(value) {
        writeJsonStorage(STORAGE.link, value);
    }

    function getPageLinkOverrides(pageName) {
        const map = getLinkMap();
        return Array.isArray(map[pageName]) ? map[pageName] : [];
    }

    function upsertLinkOverride(page, selector, data) {
        const map = getLinkMap();
        const list = Array.isArray(map[page]) ? map[page] : [];
        const index = list.findIndex(function (entry) {
            return entry.selector === selector;
        });

        const next = {
            selector: selector,
            href: String(data.href || '').trim(),
            text: String(data.text || ''),
            targetBlank: !!data.targetBlank
        };

        if (index >= 0) list[index] = next;
        else list.push(next);

        map[page] = list;
        setLinkMap(map);
    }

    function getMediaMap() {
        return readJsonStorage(STORAGE.media, {});
    }

    function setMediaMap(value) {
        writeJsonStorage(STORAGE.media, value);
    }

    function getPageMediaOverrides(pageName) {
        const map = getMediaMap();
        return Array.isArray(map[pageName]) ? map[pageName] : [];
    }

    function upsertMediaOverride(page, selector, data) {
        const map = getMediaMap();
        const list = Array.isArray(map[page]) ? map[page] : [];
        const index = list.findIndex(function (entry) {
            return entry.selector === selector;
        });

        const next = {
            selector: selector,
            src: String(data.src || '').trim(),
            alt: String(data.alt || '')
        };

        if (index >= 0) list[index] = next;
        else list.push(next);

        map[page] = list;
        setMediaMap(map);
    }

    function getGlobalSettings() {
        return readJsonStorage(STORAGE.settings, {
            downloadUrl: '',
            downloadText: 'BAIXAR AGORA',
            downloadTargetBlank: true
        });
    }

    function setGlobalSettings(value) {
        writeJsonStorage(STORAGE.settings, value);
    }

    function renderTextOverridesList() {
        const pageName = ui.textPageSelect.value;
        const list = getPageTextOverrides(pageName);
        ui.textOverridesList.innerHTML = '';

        if (!list.length) {
            const option = document.createElement('option');
            option.value = '';
            option.textContent = 'Nenhum texto salvo nesta pagina';
            ui.textOverridesList.appendChild(option);
            return;
        }

        list.forEach(function (entry, index) {
            const option = document.createElement('option');
            option.value = String(index);
            option.textContent = entry.selector + ' -> ' + String(entry.text || '').slice(0, 80);
            ui.textOverridesList.appendChild(option);
        });
    }

    function initFirebase() {
        if (!remoteEnabled) return null;
        if (firebaseApp) return firebaseApp;

        if (!window.firebase.apps.length) {
            firebaseApp = window.firebase.initializeApp(remoteConfig.firebase);
        } else {
            firebaseApp = window.firebase.app();
        }
        return firebaseApp;
    }

    function remoteRef() {
        initFirebase();
        return window.firebase.database().ref(remoteRoot);
    }

    function saveRemotePartial(partial) {
        if (!remoteEnabled) return Promise.resolve();
        initFirebase();

        const user = window.firebase.auth().currentUser;
        if (!user) {
            return Promise.reject(new Error('Login remoto necessario para salvar globalmente.'));
        }

        return remoteRef().once('value').then(function (snapshot) {
            const current = snapshot.val() || {};
            const nextPayload = {
                dbData: partial.dbData || current.dbData || window.dbData || {},
                zanpakutouData: partial.zanpakutouData || current.zanpakutouData || window.zanpakutouData || {},
                patchDetailsByKey: partial.patchDetailsByKey || current.patchDetailsByKey || window.patchDetailsByKeyData || {},
                textOverrides: partial.textOverrides || current.textOverrides || getTextMap(),
                linkOverrides: partial.linkOverrides || current.linkOverrides || getLinkMap(),
                mediaOverrides: partial.mediaOverrides || current.mediaOverrides || getMediaMap(),
                globalSettings: partial.globalSettings || current.globalSettings || getGlobalSettings(),
                updatedAt: new Date().toISOString()
            };
            return remoteRef().set(nextPayload);
        });
    }

    async function hashText(value) {
        const encoder = new TextEncoder();
        const hashBuffer = await crypto.subtle.digest('SHA-256', encoder.encode(value));
        const bytes = Array.from(new Uint8Array(hashBuffer));
        return bytes.map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    }

    async function ensureLocalPasswordHash() {
        const current = localStorage.getItem(STORAGE.adminHash);
        if (current) return current;
        const initial = await hashText(AUTH.defaultPassword);
        localStorage.setItem(STORAGE.adminHash, initial);
        return initial;
    }

    function getLockInfo() {
        return readJsonStorage(STORAGE.adminLock, { attempts: 0, until: 0 });
    }

    function setLockInfo(info) {
        writeJsonStorage(STORAGE.adminLock, info);
    }

    function isLockedOut() {
        const info = getLockInfo();
        const now = Date.now();

        if (Number(info.until) > now) {
            const remaining = Math.ceil((Number(info.until) - now) / 60000);
            return { locked: true, message: 'Muitas tentativas. Tente novamente em ' + remaining + ' minuto(s).' };
        }

        if (Number(info.until) && Number(info.until) <= now) {
            setLockInfo({ attempts: 0, until: 0 });
        }

        return { locked: false, message: '' };
    }

    function registerFailedAttempt() {
        const info = getLockInfo();
        const attempts = Number(info.attempts || 0) + 1;
        if (attempts >= AUTH.maxAttempts) {
            const until = Date.now() + AUTH.lockMinutes * 60 * 1000;
            setLockInfo({ attempts: attempts, until: until });
            return { locked: true, message: 'Painel bloqueado por ' + AUTH.lockMinutes + ' minutos.' };
        }

        setLockInfo({ attempts: attempts, until: 0 });
        return { locked: false, message: 'Senha incorreta. Restam ' + (AUTH.maxAttempts - attempts) + ' tentativa(s).' };
    }

    function markSessionActive() {
        const expiresAt = Date.now() + AUTH.sessionMinutes * 60 * 1000;
        writeJsonStorage(STORAGE.adminSession, { expiresAt: expiresAt });
        setLockInfo({ attempts: 0, until: 0 });
    }

    function hasActiveSession() {
        const session = readJsonStorage(STORAGE.adminSession, null);
        if (!session || !session.expiresAt) return false;

        if (Date.now() > Number(session.expiresAt)) {
            localStorage.removeItem(STORAGE.adminSession);
            return false;
        }

        return true;
    }

    function showOrHideAuthOverlay() {
        if (remoteEnabled) {
            initFirebase();
            const logged = !!window.firebase.auth().currentUser;
            const sessionOk = hasActiveSession();
            ui.authOverlay.classList.toggle('hidden', logged && sessionOk);
            return;
        }

        ui.authOverlay.classList.toggle('hidden', hasActiveSession());
    }

    async function handleLoginSubmit(event) {
        event.preventDefault();

        if (remoteEnabled) {
            try {
                initFirebase();
                const email = (document.getElementById('login-email').value || '').trim();
                const password = document.getElementById('login-password').value;

                if (!email || !password) {
                    setAuthStatus('Preencha email e senha do admin remoto.', true);
                    return;
                }

                await window.firebase.auth().signInWithEmailAndPassword(email, password);
                markSessionActive();
                showOrHideAuthOverlay();
                setAuthStatus('Acesso remoto liberado.', false);
                setStatus('Login remoto concluido. Alteracoes sao globais.', false);
                return;
            } catch (error) {
                setAuthStatus('Falha no login remoto. Verifique email e senha.', true);
                return;
            }
        }

        const lock = isLockedOut();
        if (lock.locked) {
            setAuthStatus(lock.message, true);
            return;
        }

        const passwordInput = document.getElementById('login-password');
        const password = passwordInput.value;
        if (!password) {
            setAuthStatus('Digite a senha.', true);
            return;
        }

        const currentHash = await ensureLocalPasswordHash();
        const incomingHash = await hashText(password);
        if (currentHash !== incomingHash) {
            const result = registerFailedAttempt();
            setAuthStatus(result.message, true);
            return;
        }

        markSessionActive();
        passwordInput.value = '';
        showOrHideAuthOverlay();
        setAuthStatus('Acesso liberado.', false);
        setStatus('Login realizado.', false);
    }

    function handleLogout() {
        localStorage.removeItem(STORAGE.adminSession);

        if (remoteEnabled) {
            initFirebase();
            window.firebase.auth().signOut().finally(function () {
                showOrHideAuthOverlay();
                setAuthStatus('Sessao remota encerrada.', false);
            });
            return;
        }

        showOrHideAuthOverlay();
        setAuthStatus('Sessao encerrada.', false);
    }

    async function handleChangePassword(event) {
        event.preventDefault();

        const currentPassword = document.getElementById('current-password').value;
        const newPassword = document.getElementById('new-password').value;

        if (!currentPassword || !newPassword) {
            setStatus('Preencha senha atual e nova senha.', true);
            return;
        }
        if (newPassword.length < 6) {
            setStatus('A nova senha deve ter no minimo 6 caracteres.', true);
            return;
        }

        try {
            if (remoteEnabled) {
                initFirebase();
                const user = window.firebase.auth().currentUser;
                if (!user || !user.email) {
                    setStatus('Faca login remoto para alterar senha.', true);
                    return;
                }

                const credential = window.firebase.auth.EmailAuthProvider.credential(user.email, currentPassword);
                await user.reauthenticateWithCredential(credential);
                await user.updatePassword(newPassword);
                event.target.reset();
                setStatus('Senha remota alterada com sucesso.', false);
                return;
            }

            const storedHash = await ensureLocalPasswordHash();
            const currentHash = await hashText(currentPassword);
            if (storedHash !== currentHash) {
                setStatus('Senha atual incorreta.', true);
                return;
            }

            const nextHash = await hashText(newPassword);
            localStorage.setItem(STORAGE.adminHash, nextHash);
            event.target.reset();
            setStatus('Senha alterada com sucesso.', false);
        } catch (error) {
            setStatus('Nao foi possivel alterar senha.', true);
        }
    }

    function saveDbOnly() {
        const parsed = parseJson('Database', ui.dbTextarea.value);
        writeJsonStorage(STORAGE.db, parsed);
        window.dbData = parsed;
        addHistory('DATABASE', 'Dados atualizados no painel');

        if (!remoteEnabled) {
            setStatus('Database salvo localmente.', false);
            return;
        }

        saveRemotePartial({ dbData: parsed }).then(function () {
            setStatus('Database salvo globalmente.', false);
        }).catch(function (error) {
            setStatus(error.message, true);
        });
    }

    function saveZanOnly() {
        const parsed = parseJson('Zanpakutou', ui.zanTextarea.value);
        writeJsonStorage(STORAGE.zan, parsed);
        window.zanpakutouData = parsed;
        addHistory('ZANPAKUTOU', 'Dados atualizados no painel');

        if (!remoteEnabled) {
            setStatus('Zanpakutou salvo localmente.', false);
            return;
        }

        saveRemotePartial({ zanpakutouData: parsed }).then(function () {
            setStatus('Zanpakutou salvo globalmente.', false);
        }).catch(function (error) {
            setStatus(error.message, true);
        });
    }

    function savePatchOnly() {
        const parsed = parseJson('Changelog', ui.patchTextarea.value);
        writeJsonStorage(STORAGE.patch, parsed);
        window.patchDetailsByKeyData = parsed;
        refreshSimplePatchVersions();
        addHistory('PATCH', 'Changelog atualizado no painel');

        if (!remoteEnabled) {
            setStatus('Changelog salvo localmente.', false);
            return;
        }

        saveRemotePartial({ patchDetailsByKey: parsed }).then(function () {
            setStatus('Changelog salvo globalmente.', false);
        }).catch(function (error) {
            setStatus(error.message, true);
        });
    }

    function saveAll() {
        try {
            const dbData = parseJson('Database', ui.dbTextarea.value);
            const zanData = parseJson('Zanpakutou', ui.zanTextarea.value);
            const patchData = parseJson('Changelog', ui.patchTextarea.value);
            const textMap = getTextMap();
            const linkMap = getLinkMap();
            const mediaMap = getMediaMap();
            const globalSettings = getGlobalSettings();

            writeJsonStorage(STORAGE.db, dbData);
            writeJsonStorage(STORAGE.zan, zanData);
            writeJsonStorage(STORAGE.patch, patchData);

            window.dbData = dbData;
            window.zanpakutouData = zanData;
            window.patchDetailsByKeyData = patchData;

            if (!remoteEnabled) {
                addHistory('PUBLICAR', 'Publicacao local concluida');
                setStatus('Tudo salvo localmente.', false);
                return;
            }

            saveRemotePartial({
                dbData: dbData,
                zanpakutouData: zanData,
                patchDetailsByKey: patchData,
                textOverrides: textMap,
                linkOverrides: linkMap,
                mediaOverrides: mediaMap,
                globalSettings: globalSettings
            }).then(function () {
                addHistory('PUBLICAR', 'Publicacao global concluida');
                setStatus('Tudo salvo globalmente.', false);
            }).catch(function (error) {
                setStatus(error.message, true);
            });
        } catch (error) {
            setStatus(error.message, true);
        }
    }

    function resetAll() {
        localStorage.removeItem(STORAGE.db);
        localStorage.removeItem(STORAGE.zan);
        localStorage.removeItem(STORAGE.patch);
        localStorage.removeItem(STORAGE.text);
        localStorage.removeItem(STORAGE.link);
        localStorage.removeItem(STORAGE.media);
        localStorage.removeItem(STORAGE.settings);

        window.dbData = deepClone(window.DEFAULT_DB_DATA || {});
        window.zanpakutouData = deepClone(window.DEFAULT_ZANPAKUTOU_DATA || {});
        window.patchDetailsByKeyData = {};

        if (remoteEnabled) {
            saveRemotePartial({
                dbData: window.dbData,
                zanpakutouData: window.zanpakutouData,
                patchDetailsByKey: window.patchDetailsByKeyData,
                textOverrides: {},
                linkOverrides: {},
                mediaOverrides: {},
                globalSettings: {
                    downloadUrl: '',
                    downloadText: 'BAIXAR AGORA',
                    downloadTargetBlank: true
                }
            }).catch(function (error) {
                setStatus(error.message, true);
            });
        }

        loadEditorData();
        renderTextOverridesList();
        addHistory('RESET', 'Painel resetado para valores padrao');
        setStatus('Dados resetados para padrao.', false);
    }

    function exportBackup() {
        try {
            const payload = {
                exportedAt: new Date().toISOString(),
                dbData: parseJson('Database', ui.dbTextarea.value),
                zanpakutouData: parseJson('Zanpakutou', ui.zanTextarea.value),
                patchDetailsByKey: parseJson('Changelog', ui.patchTextarea.value),
                textOverrides: getTextMap(),
                linkOverrides: getLinkMap(),
                mediaOverrides: getMediaMap(),
                globalSettings: getGlobalSettings()
            };

            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'nameless-backup.json';
            document.body.appendChild(link);
            link.click();
            link.remove();
            URL.revokeObjectURL(url);

            setStatus('Backup exportado.', false);
        } catch (error) {
            setStatus(error.message, true);
        }
    }

    function saveTextOverride() {
        const page = ui.textPageSelect.value;
        const selector = ui.textSelectorInput.value.trim();
        const text = ui.textContentInput.value;

        if (!selector) {
            setStatus('Informe um seletor CSS.', true);
            return;
        }

        upsertTextOverride(page, selector, text);

        if (remoteEnabled) {
            saveRemotePartial({ textOverrides: getTextMap() }).catch(function (error) {
                setStatus(error.message, true);
            });
        }

        renderTextOverridesList();
        setStatus('Texto salvo para ' + page + '.', false);
    }

    function getFriendlyFields(page) {
        const manualFields = FRIENDLY_TEXT_FIELDS[page] || [];
        const autoFields = Array.isArray(autoFieldsCache[page]) ? autoFieldsCache[page] : [];
        const map = new Map();

        manualFields.concat(autoFields).forEach(function (field) {
            if (!field || !field.selector) return;
            if (!map.has(field.selector)) {
                map.set(field.selector, field);
            }
        });

        const fields = Array.from(map.values());
        if (fields.length) return fields;
        return [{ label: 'Campo personalizado (manual)', selector: '' }];
    }

    function buildSelectorFromNode(node, doc) {
        if (!node || node.nodeType !== 1) return '';
        if (node.id) return '#' + CSS.escape(node.id);

        const segments = [];
        let current = node;
        while (current && current.nodeType === 1 && current.tagName.toLowerCase() !== 'html') {
            const tag = current.tagName.toLowerCase();
            const parent = current.parentElement;
            if (!parent) {
                segments.unshift(tag);
                break;
            }

            const siblings = Array.from(parent.children).filter(function (entry) {
                return entry.tagName === current.tagName;
            });
            const idx = siblings.indexOf(current) + 1;
            segments.unshift(tag + ':nth-of-type(' + idx + ')');
            const selector = segments.join(' > ');
            try {
                if (doc.querySelectorAll(selector).length === 1) return selector;
            } catch (error) {
                break;
            }

            current = parent;
        }

        return segments.join(' > ');
    }

    function categoryFromNode(node) {
        const tag = node.tagName.toLowerCase();
        if (node.closest('nav, header')) return tag === 'a' ? 'menu' : 'titulo';
        if (node.closest('footer')) return 'rodape';
        if (tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'h4') return 'titulo';
        if (tag === 'button' || (tag === 'a' && node.className.toLowerCase().includes('btn'))) return 'botao';
        return 'texto';
    }

    function isGoodAutoNode(node) {
        if (!node || node.nodeType !== 1) return false;
        const tag = node.tagName.toLowerCase();
        const allowed = ['h1', 'h2', 'h3', 'h4', 'p', 'a', 'button', 'li', 'span'];
        if (!allowed.includes(tag)) return false;
        if (node.closest('script, style, noscript')) return false;
        const text = String(node.textContent || '').trim();
        if (text.length < 3) return false;
        if (text.length > 220) return false;
        return true;
    }

    function labelAutoNode(node, index) {
        const tag = node.tagName.toLowerCase();
        const text = String(node.textContent || '').trim().slice(0, 40);
        const inNav = !!node.closest('nav, header');
        const prefix = inNav ? 'Menu' : 'Texto';
        return prefix + ' ' + (index + 1) + ' (' + tag + '): ' + text;
    }

    async function buildAutoFields(page) {
        const doc = await getPageDocument(page);
        if (!doc) return [];

        const nodes = Array.from(doc.querySelectorAll('h1,h2,h3,h4,p,a,button,li,span'));
        const fields = [];
        const seen = new Set();

        nodes.forEach(function (node, index) {
            if (!isGoodAutoNode(node)) return;
            const selector = buildSelectorFromNode(node, doc);
            if (!selector || seen.has(selector)) return;
            seen.add(selector);

            fields.push({
                label: labelAutoNode(node, index),
                selector: selector,
                category: categoryFromNode(node)
            });
        });

        return fields.slice(0, 200);
    }

    async function getPageDocument(page) {
        if (pageDocCache[page]) return pageDocCache[page];
        try {
            const response = await fetch(page, { cache: 'no-store' });
            if (!response.ok) return null;
            const html = await response.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            pageDocCache[page] = doc;
            return doc;
        } catch (error) {
            return null;
        }
    }

    async function readSourceText(page, selector) {
        if (!selector) return '';
        const doc = await getPageDocument(page);
        if (!doc) return '';

        try {
            const node = doc.querySelector(selector);
            if (!node) return '';
            return String(node.textContent || '').trim();
        } catch (error) {
            return '';
        }
    }

    function getFilteredFriendlyFields(page, query) {
        const fields = getFriendlyFields(page);
        const category = ui.simpleCategory ? ui.simpleCategory.value : 'all';
        if (!query) return fields;
        const q = query.toLowerCase();
        return fields.filter(function (field) {
            const inCategory = category === 'all' || String(field.category || '').toLowerCase() === category;
            if (!inCategory) return false;
            return field.label.toLowerCase().includes(q) || field.selector.toLowerCase().includes(q);
        });
    }

    function getFilteredFriendlyFieldsWithCategory(page, query) {
        const fields = getFriendlyFields(page);
        const category = ui.simpleCategory ? ui.simpleCategory.value : 'all';
        const q = (query || '').toLowerCase();
        return fields.filter(function (field) {
            const inCategory = category === 'all' || String(field.category || '').toLowerCase() === category;
            if (!inCategory) return false;
            if (!q) return true;
            return field.label.toLowerCase().includes(q) || field.selector.toLowerCase().includes(q);
        });
    }

    function refreshSimpleFields() {
        if (!ui.simplePage || !ui.simpleField) return;

        const page = ui.simplePage.value;
        const query = (ui.simpleSearch && ui.simpleSearch.value || '').trim();
        const fields = getFilteredFriendlyFieldsWithCategory(page, query);
        ui.simpleField.innerHTML = '';

        if (!fields.length) {
            const option = document.createElement('option');
            option.value = '';
            option.textContent = 'Nenhum campo encontrado';
            ui.simpleField.appendChild(option);
            ui.simpleText.value = '';
            ui.simpleCurrentText.textContent = 'Nenhum campo encontrado para esse filtro.';
            return;
        }

        fields.forEach(function (field, index) {
            const option = document.createElement('option');
            option.value = field.selector;
            option.textContent = field.label;
            if (index === 0) option.selected = true;
            ui.simpleField.appendChild(option);
        });

        loadSimpleTextFromSelection();
        if (ui.simpleFieldsCount) {
            ui.simpleFieldsCount.textContent = 'Campos carregados: ' + fields.length;
        }
    }

    async function reloadSimpleFieldsFromPage() {
        const page = ui.simplePage.value;
        delete pageDocCache[page];
        autoFieldsCache[page] = await buildAutoFields(page);
        refreshSimpleFields();
        setStatus('Campos recarregados da pagina ' + page + '.', false);
    }

    function buildLinkLabel(node, index) {
        const text = String(node.textContent || '').trim().slice(0, 50) || '(sem texto)';
        const href = String(node.getAttribute('href') || '').trim();
        const area = node.closest('nav, header, footer') ? 'Menu/Rodape' : 'Conteudo';
        return area + ' Link ' + (index + 1) + ': ' + text + (href ? ' -> ' + href : '');
    }

    function linkCategoryFromNode(node) {
        if (node.closest('nav, header')) return 'menu';
        if (node.closest('footer')) return 'rodape';
        const text = String(node.textContent || '').toLowerCase();
        if (text.includes('baixar') || text.includes('download') || text.includes('jogar') || text.includes('discord')) {
            return 'botao';
        }
        return 'conteudo';
    }

    async function buildAutoLinks(page) {
        const doc = await getPageDocument(page);
        if (!doc) return [];

        const anchors = Array.from(doc.querySelectorAll('a[href]'));
        const fields = [];
        const seen = new Set();

        anchors.forEach(function (node, index) {
            const href = String(node.getAttribute('href') || '').trim();
            if (!href) return;
            const selector = buildSelectorFromNode(node, doc);
            if (!selector || seen.has(selector)) return;
            seen.add(selector);

            fields.push({
                label: buildLinkLabel(node, index),
                selector: selector,
                category: linkCategoryFromNode(node)
            });
        });

        return fields.slice(0, 200);
    }

    function getFilteredLinks(page, query) {
        const links = Array.isArray(autoLinksCache[page]) ? autoLinksCache[page] : [];
        const category = ui.simpleLinkCategory ? ui.simpleLinkCategory.value : 'all';
        const q = query.toLowerCase();
        return links.filter(function (entry) {
            const inCategory = category === 'all' || String(entry.category || '').toLowerCase() === category;
            if (!inCategory) return false;
            if (!q) return true;
            return entry.label.toLowerCase().includes(q) || entry.selector.toLowerCase().includes(q);
        });
    }

    function refreshSimpleLinkFields() {
        if (!ui.simpleLinkPage || !ui.simpleLinkField) return;

        const page = ui.simpleLinkPage.value;
        const query = (ui.simpleLinkSearch && ui.simpleLinkSearch.value || '').trim();
        const links = getFilteredLinks(page, query);
        ui.simpleLinkField.innerHTML = '';

        if (!links.length) {
            const option = document.createElement('option');
            option.value = '';
            option.textContent = 'Nenhum link encontrado';
            ui.simpleLinkField.appendChild(option);
            if (ui.simpleLinksCount) ui.simpleLinksCount.textContent = 'Links carregados: 0';
            ui.simpleCurrentLinkUrl.textContent = 'Nenhum link encontrado.';
            ui.simpleCurrentLinkText.textContent = '-';
            return;
        }

        links.forEach(function (entry, index) {
            const option = document.createElement('option');
            option.value = entry.selector;
            option.textContent = entry.label;
            if (index === 0) option.selected = true;
            ui.simpleLinkField.appendChild(option);
        });

        if (ui.simpleLinksCount) ui.simpleLinksCount.textContent = 'Links carregados: ' + links.length;
        loadSimpleLinkFromSelection();
    }

    async function reloadSimpleLinksFromPage() {
        const page = ui.simpleLinkPage.value;
        delete pageDocCache[page];
        autoLinksCache[page] = await buildAutoLinks(page);
        refreshSimpleLinkFields();
        setStatus('Links recarregados da pagina ' + page + '.', false);
    }

    async function loadSimpleLinkFromSelection() {
        const page = ui.simpleLinkPage.value;
        const selector = ui.simpleLinkField.value;
        if (!selector) {
            ui.simpleCurrentLinkUrl.textContent = 'Selecione um link.';
            ui.simpleCurrentLinkText.textContent = '-';
            ui.simpleLinkUrl.value = '';
            ui.simpleLinkText.value = '';
            ui.simpleLinkBlank.checked = false;
            return;
        }

        const override = getPageLinkOverrides(page).find(function (entry) {
            return entry.selector === selector;
        });

        if (override) {
            ui.simpleCurrentLinkUrl.textContent = override.href || '(vazio)';
            ui.simpleCurrentLinkText.textContent = override.text || '(sem alteracao de texto)';
            ui.simpleLinkUrl.value = override.href || '';
            ui.simpleLinkText.value = override.text || '';
            ui.simpleLinkBlank.checked = !!override.targetBlank;
            return;
        }

        const doc = await getPageDocument(page);
        if (!doc) {
            ui.simpleCurrentLinkUrl.textContent = 'Nao foi possivel carregar URL atual.';
            ui.simpleCurrentLinkText.textContent = '-';
            return;
        }

        try {
            const node = doc.querySelector(selector);
            const href = node ? String(node.getAttribute('href') || '').trim() : '';
            const text = node ? String(node.textContent || '').trim() : '';
            const target = node ? String(node.getAttribute('target') || '').trim() : '';
            ui.simpleCurrentLinkUrl.textContent = href || '(sem href)';
            ui.simpleCurrentLinkText.textContent = text || '(sem texto)';
            ui.simpleLinkUrl.value = href;
            ui.simpleLinkText.value = text;
            ui.simpleLinkBlank.checked = target === '_blank';
        } catch (error) {
            ui.simpleCurrentLinkUrl.textContent = 'Erro ao carregar link.';
            ui.simpleCurrentLinkText.textContent = '-';
        }
    }

    function saveSimpleLink() {
        const page = ui.simpleLinkPage.value;
        const selector = ui.simpleLinkField.value;
        const href = String(ui.simpleLinkUrl.value || '').trim();
        const text = String(ui.simpleLinkText.value || '');
        const targetBlank = !!ui.simpleLinkBlank.checked;

        if (!selector) {
            setStatus('Selecione um link/botao para editar.', true);
            return;
        }
        if (!href) {
            setStatus('Informe a nova URL do link/botao.', true);
            return;
        }

        upsertLinkOverride(page, selector, {
            href: href,
            text: text,
            targetBlank: targetBlank
        });

        if (remoteEnabled) {
            saveRemotePartial({ linkOverrides: getLinkMap() }).catch(function (error) {
                setStatus(error.message, true);
            });
        }

        ui.simpleCurrentLinkUrl.textContent = href;
        ui.simpleCurrentLinkText.textContent = text || '(sem alteracao de texto)';
        addHistory('LINK', page + ' -> ' + selector + ' -> ' + href);
        setStatus('Link/botao salvo com sucesso.', false);
    }

    function mediaLabel(node, index) {
        const alt = String(node.getAttribute('alt') || '').trim();
        const src = String(node.getAttribute('src') || '').trim();
        const area = node.closest('header, nav') ? 'Topo' : node.closest('footer') ? 'Rodape' : 'Conteudo';
        return area + ' Imagem ' + (index + 1) + ': ' + (alt || src || '(sem identificacao)');
    }

    async function buildAutoMedia(page) {
        const doc = await getPageDocument(page);
        if (!doc) return [];

        const images = Array.from(doc.querySelectorAll('img[src]'));
        const list = [];
        const seen = new Set();

        images.forEach(function (node, index) {
            const selector = buildSelectorFromNode(node, doc);
            if (!selector || seen.has(selector)) return;
            seen.add(selector);

            list.push({
                selector: selector,
                label: mediaLabel(node, index)
            });
        });

        return list.slice(0, 200);
    }

    function refreshSimpleMediaFields() {
        if (!ui.simpleMediaPage || !ui.simpleMediaField) return;

        const page = ui.simpleMediaPage.value;
        const query = String((ui.simpleMediaSearch && ui.simpleMediaSearch.value) || '').toLowerCase().trim();
        const list = (autoMediaCache[page] || []).filter(function (entry) {
            if (!query) return true;
            return entry.label.toLowerCase().includes(query) || entry.selector.toLowerCase().includes(query);
        });

        ui.simpleMediaField.innerHTML = '';
        if (!list.length) {
            const option = document.createElement('option');
            option.value = '';
            option.textContent = 'Nenhuma imagem encontrada';
            ui.simpleMediaField.appendChild(option);
            if (ui.simpleMediaCount) ui.simpleMediaCount.textContent = 'Imagens carregadas: 0';
            return;
        }

        list.forEach(function (entry, index) {
            const option = document.createElement('option');
            option.value = entry.selector;
            option.textContent = entry.label;
            if (index === 0) option.selected = true;
            ui.simpleMediaField.appendChild(option);
        });

        if (ui.simpleMediaCount) ui.simpleMediaCount.textContent = 'Imagens carregadas: ' + list.length;
        loadSimpleMediaFromSelection();
    }

    async function reloadSimpleMediaFromPage() {
        const page = ui.simpleMediaPage.value;
        delete pageDocCache[page];
        autoMediaCache[page] = await buildAutoMedia(page);
        refreshSimpleMediaFields();
        setStatus('Imagens recarregadas da pagina ' + page + '.', false);
    }

    async function loadSimpleMediaFromSelection() {
        const page = ui.simpleMediaPage.value;
        const selector = ui.simpleMediaField.value;
        if (!selector) {
            ui.simpleCurrentMediaSrc.textContent = 'Selecione uma imagem.';
            ui.simpleCurrentMediaAlt.textContent = '-';
            ui.simpleMediaSrc.value = '';
            ui.simpleMediaAlt.value = '';
            return;
        }

        const override = getPageMediaOverrides(page).find(function (entry) {
            return entry.selector === selector;
        });
        if (override) {
            ui.simpleCurrentMediaSrc.textContent = override.src || '(vazio)';
            ui.simpleCurrentMediaAlt.textContent = override.alt || '(vazio)';
            ui.simpleMediaSrc.value = override.src || '';
            ui.simpleMediaAlt.value = override.alt || '';
            return;
        }

        const doc = await getPageDocument(page);
        if (!doc) {
            ui.simpleCurrentMediaSrc.textContent = 'Nao foi possivel carregar imagem atual.';
            ui.simpleCurrentMediaAlt.textContent = '-';
            return;
        }

        const node = doc.querySelector(selector);
        const src = node ? String(node.getAttribute('src') || '').trim() : '';
        const alt = node ? String(node.getAttribute('alt') || '').trim() : '';
        ui.simpleCurrentMediaSrc.textContent = src || '(sem src)';
        ui.simpleCurrentMediaAlt.textContent = alt || '(sem alt)';
        ui.simpleMediaSrc.value = src;
        ui.simpleMediaAlt.value = alt;
    }

    function saveSimpleMedia() {
        const page = ui.simpleMediaPage.value;
        const selector = ui.simpleMediaField.value;
        const src = String(ui.simpleMediaSrc.value || '').trim();
        const alt = String(ui.simpleMediaAlt.value || '');

        if (!selector) {
            setStatus('Selecione uma imagem para editar.', true);
            return;
        }
        if (!src) {
            setStatus('Informe o novo caminho da imagem.', true);
            return;
        }

        upsertMediaOverride(page, selector, { src: src, alt: alt });

        if (remoteEnabled) {
            saveRemotePartial({ mediaOverrides: getMediaMap() }).catch(function (error) {
                setStatus(error.message, true);
            });
        }

        ui.simpleCurrentMediaSrc.textContent = src;
        ui.simpleCurrentMediaAlt.textContent = alt || '(vazio)';
        addHistory('MIDIA', page + ' -> ' + selector + ' -> ' + src);
        setStatus('Imagem/Icone salvo com sucesso.', false);
    }

    function loadDownloadSettings() {
        const settings = getGlobalSettings();
        ui.globalDownloadUrl.value = settings.downloadUrl || '';
        ui.globalDownloadText.value = settings.downloadText || 'BAIXAR AGORA';
        ui.globalDownloadBlank.checked = !!settings.downloadTargetBlank;
    }

    function saveGlobalDownloadSettings() {
        const settings = {
            downloadUrl: String(ui.globalDownloadUrl.value || '').trim(),
            downloadText: String(ui.globalDownloadText.value || '').trim() || 'BAIXAR AGORA',
            downloadTargetBlank: !!ui.globalDownloadBlank.checked
        };

        if (!settings.downloadUrl) {
            setStatus('Informe a URL global de download.', true);
            return;
        }

        setGlobalSettings(settings);

        if (remoteEnabled) {
            saveRemotePartial({ globalSettings: settings }).catch(function (error) {
                setStatus(error.message, true);
            });
        }

        addHistory('DOWNLOAD', 'URL global definida: ' + settings.downloadUrl);
        setStatus('Configuracao global de download salva.', false);
    }

    async function loadSimpleMediaList() {
        const page = ui.simpleMediaPage.value;
        if (!autoMediaCache[page]) {
            autoMediaCache[page] = await buildAutoMedia(page);
        }
        refreshSimpleMediaFields();
    }

    async function loadSimpleTextFromSelection() {
        if (!ui.simplePage || !ui.simpleField || !ui.simpleText) return;

        const page = ui.simplePage.value;
        const selector = ui.simpleField.value;
        if (!selector) {
            ui.simpleText.value = '';
            ui.simpleCurrentText.textContent = 'Campo sem seletor configurado.';
            return;
        }

        const found = getPageTextOverrides(page).find(function (entry) {
            return entry.selector === selector;
        });

        if (found) {
            const text = String(found.text || '');
            ui.simpleText.value = text;
            ui.simpleCurrentText.textContent = text || '(vazio)';
            return;
        }

        const sourceText = await readSourceText(page, selector);
        ui.simpleText.value = sourceText;
        ui.simpleCurrentText.textContent = sourceText || 'Nao foi possivel carregar automaticamente o texto dessa pagina.';
    }

    function saveSimpleText() {
        if (!ui.simplePage || !ui.simpleField || !ui.simpleText) return;

        const page = ui.simplePage.value;
        const selector = ui.simpleField.value;
        const text = ui.simpleText.value;

        if (!selector) {
            setStatus('Campo simples sem seletor. Escolha outro campo.', true);
            return;
        }

        upsertTextOverride(page, selector, text);

        if (remoteEnabled) {
            saveRemotePartial({ textOverrides: getTextMap() }).catch(function (error) {
                setStatus(error.message, true);
            });
        }

        if (ui.textPageSelect) ui.textPageSelect.value = page;
        renderTextOverridesList();
        ui.simpleCurrentText.textContent = ui.simpleText.value || '(vazio)';
        addHistory('TEXTO', page + ' -> ' + selector);
        setStatus('Texto rapido salvo com sucesso.', false);
    }

    function parseLines(text) {
        return String(text || '')
            .split('\n')
            .map(function (line) { return line.trim(); })
            .filter(Boolean);
    }

    function getPatchMapFromTextarea() {
        try {
            return parseJson('Changelog', ui.patchTextarea.value);
        } catch (error) {
            return {};
        }
    }

    function refreshSimplePatchVersions() {
        if (!ui.simplePatchVersion) return;

        const patchMap = getPatchMapFromTextarea();
        const keys = Object.keys(patchMap);
        ui.simplePatchVersion.innerHTML = '';

        if (!keys.length) {
            const option = document.createElement('option');
            option.value = '';
            option.textContent = 'Sem versoes no changelog';
            ui.simplePatchVersion.appendChild(option);
            return;
        }

        keys.forEach(function (key) {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = key;
            ui.simplePatchVersion.appendChild(option);
        });

        loadSimplePatchFields();
    }

    function loadSimplePatchFields() {
        if (!ui.simplePatchVersion) return;

        const patchMap = getPatchMapFromTextarea();
        const key = ui.simplePatchVersion.value;
        const selected = patchMap[key] || {};

        if (ui.simplePatchKey) ui.simplePatchKey.value = key;
        if (ui.simplePatchVersionLabel) ui.simplePatchVersionLabel.value = selected.versionLabel || key;
        ui.simplePatchTitle.value = selected.title || '';
        ui.simplePatchBalanceamento.value = Array.isArray(selected.balanceamento) ? selected.balanceamento.join('\n') : '';
        ui.simplePatchConteudo.value = Array.isArray(selected.conteudo) ? selected.conteudo.join('\n') : '';
        ui.simplePatchCorrecoes.value = Array.isArray(selected.correcoes) ? selected.correcoes.join('\n') : '';
    }

    function saveSimplePatch() {
        if (!ui.simplePatchVersion) return;

        const key = String((ui.simplePatchKey && ui.simplePatchKey.value) || ui.simplePatchVersion.value || '').trim();
        if (!key) {
            setStatus('Nenhuma versao selecionada no changelog.', true);
            return;
        }

        let patchMap;
        try {
            patchMap = parseJson('Changelog', ui.patchTextarea.value);
        } catch (error) {
            setStatus('Corrija o JSON do changelog antes de salvar no modo simples.', true);
            return;
        }

        patchMap[key] = {
            versionLabel: String((ui.simplePatchVersionLabel && ui.simplePatchVersionLabel.value) || key).trim(),
            title: ui.simplePatchTitle.value.trim(),
            balanceamento: parseLines(ui.simplePatchBalanceamento.value),
            conteudo: parseLines(ui.simplePatchConteudo.value),
            correcoes: parseLines(ui.simplePatchCorrecoes.value)
        };

        ui.patchTextarea.value = JSON.stringify(patchMap, null, 2);
        savePatchOnly();
        ui.simplePatchVersion.value = key;
        addHistory('PATCH', 'Versao ' + key + ' atualizada');
        setStatus('Changelog salvo pelo modo simples.', false);
    }

    function duplicateSimplePatch() {
        const sourceKey = ui.simplePatchVersion.value;
        const newKey = String((ui.simplePatchKey && ui.simplePatchKey.value) || '').trim();
        if (!sourceKey) {
            setStatus('Selecione uma versao de origem para duplicar.', true);
            return;
        }
        if (!newKey || newKey === sourceKey) {
            setStatus('Informe uma nova chave de versao diferente (ex: v133).', true);
            return;
        }

        let patchMap;
        try {
            patchMap = parseJson('Changelog', ui.patchTextarea.value);
        } catch (error) {
            setStatus('Corrija o JSON do changelog antes de duplicar versao.', true);
            return;
        }

        if (!patchMap[sourceKey]) {
            setStatus('Versao de origem nao encontrada.', true);
            return;
        }

        patchMap[newKey] = deepClone(patchMap[sourceKey]);
        patchMap[newKey].versionLabel = String((ui.simplePatchVersionLabel && ui.simplePatchVersionLabel.value) || newKey).trim();
        ui.patchTextarea.value = JSON.stringify(patchMap, null, 2);
        savePatchOnly();
        ui.simplePatchVersion.value = newKey;
        loadSimplePatchFields();
        addHistory('PATCH', 'Versao ' + sourceKey + ' duplicada para ' + newKey);
        setStatus('Versao duplicada com sucesso.', false);
    }

    function setAdvancedVisibility(visible) {
        advancedVisible = !!visible;
        document.querySelectorAll('.advanced-panel').forEach(function (panel) {
            panel.classList.toggle('hidden', !advancedVisible);
        });
        if (ui.toggleAdvanced) {
            ui.toggleAdvanced.textContent = advancedVisible ? 'Ocultar opcoes avancadas' : 'Mostrar opcoes avancadas';
        }
    }

    function toggleAdvancedPanels() {
        setAdvancedVisibility(!advancedVisible);
    }

    function publishOneClick() {
        saveAll();
    }

    function updateVisualDbList() {
        if (!ui.visualDbCollection) return;
        const col = ui.visualDbCollection.value;
        let dbData;
        try {
            dbData = parseJson('Database', ui.dbTextarea.value);
        } catch (error) {
            dbData = window.dbData || {};
        }

        const listName = col === 'npcs' ? 'NPCs' : col === 'rune' ? 'Runas' : col === 'artefato' ? 'Artefatos' : 'Itens';
        ui.visualDbListTitle.textContent = 'Lista de ' + listName;

        const items = Array.isArray(dbData[col]) ? dbData[col] : [];
        ui.visualDbList.innerHTML = '';

        if (!items.length) {
            ui.visualDbList.innerHTML = '<p class="text-xs text-gray-400 p-2">Nenhum registro encontrado.</p>';
            clearVisualDbForm();
            return;
        }

        items.forEach(function(item) {
            const btn = document.createElement('button');
            btn.className = 'w-full text-left px-2 py-1.5 hover:bg-slate-700/50 rounded text-sm text-gray-200 truncate border border-transparent focus:border-cyan-500/50';
            btn.textContent = (item.name || 'Sem nome') + (col === 'npcs' && item.level ? ' (Lv ' + item.level + ')' : '');
            btn.onclick = function() { loadVisualDbItem(item, col); };
            ui.visualDbList.appendChild(btn);
        });

        if (col === 'npcs') {
            ui.vdbRarityLevelLabel.firstChild.textContent = 'Level:';
            ui.vdbSourceZoneLabel.firstChild.textContent = 'Zona:';
            ui.vdbDetailsNotesLabel.firstChild.textContent = 'Notas:';
            ui.vdbDropsLabelContainer.classList.remove('hidden');
        } else {
            ui.vdbRarityLevelLabel.firstChild.textContent = 'Raridade:';
            ui.vdbSourceZoneLabel.firstChild.textContent = 'Fonte:';
            ui.vdbDetailsNotesLabel.firstChild.textContent = 'Detalhes:';
            ui.vdbDropsLabelContainer.classList.add('hidden');
        }
        clearVisualDbForm();
    }

    function loadVisualDbItem(item, col) {
        ui.visualDbForm.reset();
        ui.vdbId.value = item.id;
        ui.vdbName.value = item.name || '';
        ui.vdbPhoto.value = item.photo || '';

        if (col === 'npcs') {
            ui.vdbRarityLevel.value = item.level || '';
            ui.vdbSourceZone.value = item.zone || '';
            ui.vdbDetails.value = item.notes || '';
            ui.vdbDrops.value = Array.isArray(item.drops) ? item.drops.join(', ') : '';
        } else {
            ui.vdbRarityLevel.value = item.rarity || '';
            ui.vdbSourceZone.value = item.source || '';
            ui.vdbDetails.value = item.details || '';
            ui.vdbDrops.value = '';
        }
        ui.vdbDeleteBtn.disabled = false;
        ui.vdbSaveBtn.textContent = 'Salvar Modificacoes';
    }

    function clearVisualDbForm() {
        ui.visualDbForm.reset();
        ui.vdbId.value = '';
        ui.vdbDeleteBtn.disabled = true;
        ui.vdbSaveBtn.textContent = 'Adicionar Novo';
    }

    function saveVisualDbItem(e) {
        e.preventDefault();
        const col = ui.visualDbCollection.value;
        let dbData;
        try {
            dbData = parseJson('Database', ui.dbTextarea.value);
        } catch (error) {
            setStatus('Corrija o JSON do Database antes de usar o modo visual.', true);
            return;
        }
        if (!Array.isArray(dbData[col])) dbData[col] = [];

        const idVal = ui.vdbId.value;
        const nameVal = ui.vdbName.value.trim();
        if (!nameVal) return;

        let targetItem = null;
        if (idVal) {
            targetItem = dbData[col].find(function(it) { return String(it.id) === idVal; });
        }

        if (!targetItem) {
            targetItem = { id: getNextId(dbData[col]) };
            dbData[col].push(targetItem);
        }

        targetItem.name = nameVal;
        targetItem.photo = ui.vdbPhoto.value.trim();

        if (col === 'npcs') {
            targetItem.level = Number(ui.vdbRarityLevel.value) || 1;
            targetItem.zone = ui.vdbSourceZone.value.trim();
            targetItem.notes = ui.vdbDetails.value.trim();
            const d = ui.vdbDrops.value.trim();
            targetItem.drops = d ? d.split(',').map(function(s) { return s.trim(); }).filter(Boolean) : [];
            // Remove old object props just in case
            delete targetItem.rarity;
            delete targetItem.source;
            delete targetItem.details;
        } else {
            targetItem.rarity = ui.vdbRarityLevel.value.trim();
            targetItem.source = ui.vdbSourceZone.value.trim();
            targetItem.details = ui.vdbDetails.value.trim();
            // Remove old object props just in case
            delete targetItem.level;
            delete targetItem.zone;
            delete targetItem.notes;
            delete targetItem.drops;
        }

        ui.dbTextarea.value = JSON.stringify(dbData, null, 2);
        saveDbOnly();
        updateVisualDbList();
        setStatus('Registro visual salvo na estrutura.', false);
    }

    function deleteVisualDbItem() {
        const col = ui.visualDbCollection.value;
        const idVal = ui.vdbId.value;
        if (!idVal) return;

        if (!confirm('Deseja realmente excluir este registro?')) return;

        let dbData;
        try {
            dbData = parseJson('Database', ui.dbTextarea.value);
        } catch (error) {
            setStatus('Corrija o JSON do Database antes de usar o modo visual.', true);
            return;
        }
        if (!Array.isArray(dbData[col])) return;

        dbData[col] = dbData[col].filter(function(it) { return String(it.id) !== idVal; });
        ui.dbTextarea.value = JSON.stringify(dbData, null, 2);
        saveDbOnly();
        updateVisualDbList();
        setStatus('Registro excluido do Database.', false);
    }

    function removeTextOverride() {
        const page = ui.textPageSelect.value;
        const selector = ui.textSelectorInput.value.trim();

        if (!selector) {
            setStatus('Informe um seletor para remover.', true);
            return;
        }

        const nextList = getPageTextOverrides(page).filter(function (entry) {
            return entry.selector !== selector;
        });

        setPageTextOverrides(page, nextList);

        if (remoteEnabled) {
            saveRemotePartial({ textOverrides: getTextMap() }).catch(function (error) {
                setStatus(error.message, true);
            });
        }

        renderTextOverridesList();
        setStatus('Override removido.', false);
    }

    function clearTextPage() {
        const page = ui.textPageSelect.value;
        clearPageTextOverrides(page);

        if (remoteEnabled) {
            saveRemotePartial({ textOverrides: getTextMap() }).catch(function (error) {
                setStatus(error.message, true);
            });
        }

        ui.textSelectorInput.value = '';
        ui.textContentInput.value = '';
        renderTextOverridesList();
        setStatus('Overrides da pagina removidos.', false);
    }

    function handleTextListSelection() {
        const idx = Number(ui.textOverridesList.value);
        if (!Number.isFinite(idx)) return;

        const selected = getPageTextOverrides(ui.textPageSelect.value)[idx];
        if (!selected) return;

        ui.textSelectorInput.value = selected.selector;
        ui.textContentInput.value = selected.text;
    }

    function quickAddCollection(event) {
        event.preventDefault();

        try {
            const data = parseJson('Database', ui.dbTextarea.value);
            const collection = document.getElementById('qa-collection').value;
            const name = document.getElementById('qa-name').value.trim();
            if (!name) {
                setStatus('Nome e obrigatorio.', true);
                return;
            }

            if (!Array.isArray(data[collection])) data[collection] = [];

            data[collection].push({
                id: getNextId(data[collection]),
                name: name,
                rarity: document.getElementById('qa-rarity').value.trim(),
                source: document.getElementById('qa-source').value.trim(),
                photo: document.getElementById('qa-photo').value.trim() || 'assets/items/pedra_divina.png',
                details: document.getElementById('qa-details').value.trim()
            });

            ui.dbTextarea.value = JSON.stringify(data, null, 2);
            event.target.reset();
            setStatus('Registro adicionado em ' + collection + '. Agora salve.', false);
        } catch (error) {
            setStatus(error.message, true);
        }
    }

    function quickAddZan(event) {
        event.preventDefault();

        try {
            const data = parseJson('Zanpakutou', ui.zanTextarea.value);
            const classType = document.getElementById('qz-class').value;
            const name = document.getElementById('qz-name').value.trim();
            if (!name) {
                setStatus('Nome da zanpakutou e obrigatorio.', true);
                return;
            }

            if (!Array.isArray(data[classType])) data[classType] = [];

            data[classType].push({
                name: name,
                icon: document.getElementById('qz-icon').value.trim(),
                abilities: []
            });

            ui.zanTextarea.value = JSON.stringify(data, null, 2);
            event.target.reset();
            setStatus('Zanpakutou adicionada em ' + classType + '.', false);
        } catch (error) {
            setStatus(error.message, true);
        }
    }

    function quickAddNpc(event) {
        event.preventDefault();

        try {
            const data = parseJson('Database', ui.dbTextarea.value);
            if (!Array.isArray(data.npcs)) data.npcs = [];

            const dropsRaw = document.getElementById('qn-drops').value.trim();
            const drops = dropsRaw ? dropsRaw.split(',').map(function (v) {
                return v.trim();
            }).filter(Boolean) : [];

            data.npcs.push({
                id: getNextId(data.npcs),
                name: document.getElementById('qn-name').value.trim(),
                level: Number(document.getElementById('qn-level').value) || 1,
                zone: document.getElementById('qn-zone').value.trim(),
                photo: document.getElementById('qn-photo').value.trim() || 'assets/npcs/default.png',
                drops: drops,
                notes: document.getElementById('qn-notes').value.trim()
            });

            ui.dbTextarea.value = JSON.stringify(data, null, 2);
            event.target.reset();
            setStatus('NPC adicionado. Agora salve.', false);
        } catch (error) {
            setStatus(error.message, true);
        }
    }

    function quickAddAbility(event) {
        event.preventDefault();

        try {
            const data = parseJson('Zanpakutou', ui.zanTextarea.value);
            const classType = document.getElementById('qa-class').value;
            const zanName = document.getElementById('qa-zan-name').value.trim().toLowerCase();
            const skillName = document.getElementById('qa-skill-name').value.trim();

            if (!Array.isArray(data[classType])) {
                setStatus('Classe de zanpakutou nao encontrada.', true);
                return;
            }

            const target = data[classType].find(function (entry) {
                return String(entry.name || '').trim().toLowerCase() === zanName;
            });

            if (!target) {
                setStatus('Zanpakutou nao encontrada nessa classe.', true);
                return;
            }

            if (!Array.isArray(target.abilities)) target.abilities = [];

            target.abilities.push({
                name: skillName,
                icon: document.getElementById('qa-skill-icon').value.trim(),
                desc: document.getElementById('qa-skill-desc').value.trim()
            });

            ui.zanTextarea.value = JSON.stringify(data, null, 2);
            event.target.reset();
            setStatus('Habilidade adicionada.', false);
        } catch (error) {
            setStatus(error.message, true);
        }
    }

    function loadEditorData() {
        ui.dbTextarea.value = JSON.stringify(window.dbData || {}, null, 2);
        ui.zanTextarea.value = JSON.stringify(window.zanpakutouData || {}, null, 2);
        const patchMap = window.patchDetailsByKeyData && typeof window.patchDetailsByKeyData === 'object'
            && Object.keys(window.patchDetailsByKeyData).length
            ? window.patchDetailsByKeyData
            : DEFAULT_PATCH_MAP;
        if (!window.patchDetailsByKeyData || !Object.keys(window.patchDetailsByKeyData).length) {
            window.patchDetailsByKeyData = deepClone(patchMap);
        }
        ui.patchTextarea.value = JSON.stringify(patchMap, null, 2);
        refreshSimplePatchVersions();
        updateVisualDbList();
    }

    function bindEvents() {
        document.getElementById('format-db').addEventListener('click', function () {
            formatTextarea(ui.dbTextarea);
        });
        document.getElementById('format-zan').addEventListener('click', function () {
            formatTextarea(ui.zanTextarea);
        });
        document.getElementById('format-patch').addEventListener('click', function () {
            formatTextarea(ui.patchTextarea);
        });

        document.getElementById('save-db').addEventListener('click', saveDbOnly);
        document.getElementById('save-zan').addEventListener('click', saveZanOnly);
        document.getElementById('save-patch').addEventListener('click', savePatchOnly);
        document.getElementById('save-all').addEventListener('click', saveAll);
        document.getElementById('reset-all').addEventListener('click', resetAll);
        document.getElementById('export-json').addEventListener('click', exportBackup);

        document.getElementById('quick-add-collection').addEventListener('submit', quickAddCollection);
        document.getElementById('quick-add-zan').addEventListener('submit', quickAddZan);
        document.getElementById('quick-add-npc').addEventListener('submit', quickAddNpc);
        document.getElementById('quick-add-ability').addEventListener('submit', quickAddAbility);

        document.getElementById('login-form').addEventListener('submit', handleLoginSubmit);
        document.getElementById('logout-admin').addEventListener('click', handleLogout);
        document.getElementById('change-password-form').addEventListener('submit', handleChangePassword);

        document.getElementById('text-save-override').addEventListener('click', saveTextOverride);
        document.getElementById('text-remove-override').addEventListener('click', removeTextOverride);
        document.getElementById('text-clear-page').addEventListener('click', clearTextPage);

        ui.textPageSelect.addEventListener('change', renderTextOverridesList);
        ui.textOverridesList.addEventListener('change', handleTextListSelection);

        if (ui.simplePage && ui.simpleField) {
            ui.simplePage.addEventListener('change', function () {
                reloadSimpleFieldsFromPage();
            });
            ui.simpleField.addEventListener('change', loadSimpleTextFromSelection);
            if (ui.simpleSearch) {
                ui.simpleSearch.addEventListener('input', refreshSimpleFields);
            }
            if (ui.simpleCategory) {
                ui.simpleCategory.addEventListener('change', refreshSimpleFields);
            }
            if (ui.simpleReloadFields) {
                ui.simpleReloadFields.addEventListener('click', function () {
                    reloadSimpleFieldsFromPage();
                });
            }
            ui.simpleSaveText.addEventListener('click', saveSimpleText);
            refreshSimpleFields();
        }

        if (ui.simpleLinkPage && ui.simpleLinkField) {
            ui.simpleLinkPage.addEventListener('change', function () {
                reloadSimpleLinksFromPage();
            });
            ui.simpleLinkField.addEventListener('change', loadSimpleLinkFromSelection);
            if (ui.simpleLinkSearch) {
                ui.simpleLinkSearch.addEventListener('input', refreshSimpleLinkFields);
            }
            if (ui.simpleLinkCategory) {
                ui.simpleLinkCategory.addEventListener('change', refreshSimpleLinkFields);
            }
            if (ui.simpleReloadLinks) {
                ui.simpleReloadLinks.addEventListener('click', function () {
                    reloadSimpleLinksFromPage();
                });
            }
            if (ui.simpleSaveLink) {
                ui.simpleSaveLink.addEventListener('click', saveSimpleLink);
            }
            refreshSimpleLinkFields();
        }

        if (ui.simpleMediaPage && ui.simpleMediaField) {
            ui.simpleMediaPage.addEventListener('change', function () {
                reloadSimpleMediaFromPage();
            });
            ui.simpleMediaField.addEventListener('change', loadSimpleMediaFromSelection);
            if (ui.simpleMediaSearch) {
                ui.simpleMediaSearch.addEventListener('input', refreshSimpleMediaFields);
            }
            if (ui.simpleReloadMedia) {
                ui.simpleReloadMedia.addEventListener('click', function () {
                    reloadSimpleMediaFromPage();
                });
            }
            if (ui.simpleSaveMedia) {
                ui.simpleSaveMedia.addEventListener('click', saveSimpleMedia);
            }
            refreshSimpleMediaFields();
        }

        if (ui.simpleSaveDownload) {
            ui.simpleSaveDownload.addEventListener('click', saveGlobalDownloadSettings);
        }

        if (ui.simplePatchVersion) {
            ui.simplePatchVersion.addEventListener('change', loadSimplePatchFields);
            ui.simpleSavePatch.addEventListener('click', saveSimplePatch);
            if (ui.simpleDuplicatePatch) {
                ui.simpleDuplicatePatch.addEventListener('click', duplicateSimplePatch);
            }
            refreshSimplePatchVersions();
        }

        if (ui.simplePublishAll) {
            ui.simplePublishAll.addEventListener('click', publishOneClick);
        }

        if (ui.clearChangeHistory) {
            ui.clearChangeHistory.addEventListener('click', function () {
                setHistory([]);
                renderHistory();
                setStatus('Historico limpo.', false);
            });
        }

        if (ui.toggleAdvanced) {
            ui.toggleAdvanced.addEventListener('click', toggleAdvancedPanels);
            setAdvancedVisibility(false);
        }

        if (ui.visualDbCollection) {
            ui.visualDbCollection.addEventListener('change', updateVisualDbList);
            ui.visualDbAddBtn.addEventListener('click', clearVisualDbForm);
            ui.visualDbForm.addEventListener('submit', saveVisualDbItem);
            ui.vdbDeleteBtn.addEventListener('click', deleteVisualDbItem);
        }
    }

    function bootstrapRemoteState() {
        if (!remoteEnabled) return;

        initFirebase();
        if (window.remoteTextOverrides && typeof window.remoteTextOverrides === 'object') {
            setTextMap(window.remoteTextOverrides);
        }
        if (window.remoteLinkOverrides && typeof window.remoteLinkOverrides === 'object') {
            setLinkMap(window.remoteLinkOverrides);
        }
        if (window.remoteMediaOverrides && typeof window.remoteMediaOverrides === 'object') {
            setMediaMap(window.remoteMediaOverrides);
        }
        if (window.remoteGlobalSettings && typeof window.remoteGlobalSettings === 'object') {
            setGlobalSettings(window.remoteGlobalSettings);
        }

        window.firebase.auth().onAuthStateChanged(function () {
            showOrHideAuthOverlay();
        });

        setAuthStatus('Modo remoto ativo. Login por Firebase.', false);
    }

    ensureLocalPasswordHash().then(function () {
        bootstrapRemoteState();
        loadEditorData();
        renderTextOverridesList();
        renderHistory();
        bindEvents();
        reloadSimpleFieldsFromPage();
        reloadSimpleLinksFromPage();
        loadSimpleMediaList();
        loadDownloadSettings();
        showOrHideAuthOverlay();

        if (!hasActiveSession()) {
            setStatus('Painel bloqueado. Faca login para editar.', true);
            if (!remoteEnabled) {
                setAuthStatus('Acesso restrito.', false);
            }
        }
    }).catch(function () {
        setStatus('Falha ao iniciar painel.', true);
    });
})();
