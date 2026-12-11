document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEY = 'qmh-learning-progress-v1';
    const home = document.getElementById('learning-home');
    const storyView = document.getElementById('story-view');
    const methodView = document.getElementById('method-view');
    const methodScenesScreen = document.getElementById('method-scenes-screen');
    const seriesGrid = document.getElementById('series-grid');
    const methodTree = document.getElementById('method-tree');
    const methodScenes = document.getElementById('method-scenes');
    const homeHeader = document.getElementById('home-header');
    const screenBackButton = document.getElementById('screen-back-button');
    const modeButtons = [...document.querySelectorAll('.mode-button')];

    let language = SiteI18n.contentLanguage();
    let progress = readProgress();
    let homeMode = 'stories';
    let currentScreen = 'home';
    let currentMethodId = null;

    function readProgress() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
            return {
                masteredMethods: saved && saved.masteredMethods && typeof saved.masteredMethods === 'object' ? saved.masteredMethods : {}
            };
        } catch {
            return { masteredMethods: {} };
        }
    }

    function text(value) {
        return SiteI18n.text(value);
    }

    function element(tag, className, content) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (content !== undefined) node.textContent = content;
        return node;
    }

    function collectMethods() {
        const categories = [];
        function visit(node, bucket, visited) {
            if (!node || !node.options || visited.has(node)) return;
            visited.add(node);
            node.options.forEach(option => {
                if (option.result) {
                    const id = option.result.en || option.result;
                    if (!bucket.some(method => method.id === id)) bucket.push({ id, label: option.result });
                }
                if (option.next) visit(decisionTreeMultiLang[option.next], bucket, visited);
            });
        }
        decisionTreeMultiLang.root.options.forEach(rootOption => {
            const methods = [];
            if (rootOption.next) visit(decisionTreeMultiLang[rootOption.next], methods, new Set());
            if (rootOption.result) {
                const id = rootOption.result.en || rootOption.result;
                methods.push({ id, label: rootOption.result });
            }
            categories.push({ id: rootOption.category, title: rootOption.categoryLabel || rootOption.text, methods });
        });
        return categories;
    }

    const methodCategories = collectMethods();

    function methodLabel(methodId) {
        for (const category of methodCategories) {
            const method = category.methods.find(item => item.id === methodId);
            if (method) return text(method.label);
        }
        return methodId;
    }

    function allScenes() {
        return learningSeriesData.flatMap(series => series.scenes.map(scene => Object.assign({ series }, scene)));
    }

    function setLanguage() {
        SiteI18n.setLanguage(SiteI18n.getLanguage());
        language = SiteI18n.contentLanguage();
        SiteI18n.applyHtmlTranslations();
        renderCurrentScreen();
    }

    function setScreen(screen) {
        currentScreen = screen;
        home.hidden = screen !== 'home';
        methodScenesScreen.hidden = screen !== 'method-scenes';
        homeHeader.hidden = screen !== 'home';
        screenBackButton.hidden = screen === 'home';
        renderBackButton();
        renderCurrentScreen();
    }

    function renderBackButton() {
        let label = '';
        if (currentScreen === 'method-scenes') {
            label = language === 'en' ? '← Learning home' : '← 学习主页';
        }
        screenBackButton.textContent = label;
    }

    function showHome(mode) {
        homeMode = mode || homeMode;
        setScreen('home');
    }

    function renderHome() {
        storyView.hidden = homeMode !== 'stories';
        methodView.hidden = homeMode !== 'methods';
        modeButtons.forEach(button => {
            const active = button.dataset.mode === homeMode;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        renderSeries();
        renderMethods();
    }

    modeButtons.forEach(button => button.addEventListener('click', () => {
        homeMode = button.dataset.mode;
        renderHome();
    }));

    function renderSeries() {
        seriesGrid.innerHTML = '';
        learningSeriesData.forEach((series, index) => {
            const card = element('article', 'series-card');
            const heading = element('div', 'series-card-heading');
            heading.append(
                element('span', 'series-index', String(index + 1).padStart(2, '0')),
                element('h2', '', text(series.title))
            );
            card.append(heading, element('p', 'series-description', text(series.description)));

            const methods = element('div', 'series-methods');
            methods.setAttribute('aria-label', language === 'zh' ? '相关定量研究方法' : 'Related quantitative methods');
            series.methods.forEach(method => {
                methods.appendChild(element('span', 'method-chip' + (method.featured ? ' is-featured' : ''), text(method)));
            });
            card.appendChild(methods);
            if (series.methods.some(method => method.featured)) card.classList.add('series-card-featured');
            seriesGrid.appendChild(card);
        });
    }

    function renderMethods() {
        methodTree.innerHTML = '';
        methodCategories.forEach(category => {
            const section = element('section', 'learning-method-category');
            section.appendChild(element('h2', '', text(category.title)));
            const list = element('div', 'learning-method-list');
            category.methods.forEach(method => {
                const mastered = Boolean(progress.masteredMethods[method.id]);
                const button = element('button', 'learning-method-button' + (mastered ? ' is-mastered' : ''));
                button.type = 'button';
                button.setAttribute('aria-pressed', String(mastered));
                button.append(
                    element('span', 'method-status', mastered ? '✓' : '○'),
                    element('span', 'method-name', text(method.label)),
                    element('span', 'method-open-indicator', '→')
                );
                button.addEventListener('click', () => openMethodScenes(method.id));
                list.appendChild(button);
            });
            section.appendChild(list);
            methodTree.appendChild(section);
        });
    }

    function openMethodScenes(methodId) {
        currentMethodId = methodId;
        setScreen('method-scenes');
    }

    function renderMethodScenesScreen() {
        const title = document.getElementById('method-scenes-title');
        title.textContent = methodLabel(currentMethodId);
        methodScenes.innerHTML = '';
        const matches = allScenes().filter(scene => scene.methodId === currentMethodId);
        if (!matches.length) {
            methodScenes.appendChild(element('p', 'empty-state', language === 'en'
                ? 'No playable story episode is linked to this method yet.'
                : '目前还没有关联到这个方法的可玩剧情关卡。'));
            return;
        }
        matches.forEach(scene => {
            const card = element('a', 'linked-scene-card');
            card.href = scene.tutorialUrl;
            card.appendChild(element('h2', '', text(scene.title)));
            methodScenes.appendChild(card);
        });
    }
    screenBackButton.addEventListener('click', () => {
        if (currentScreen === 'method-scenes') return showHome('methods');
    });

    document.getElementById('learning-language-btn').addEventListener('click', () => {
        SiteI18n.toggleLanguage();
        setLanguage();
    });

    function renderCurrentScreen() {
        renderBackButton();
        if (currentScreen === 'home') renderHome();
        else if (currentScreen === 'method-scenes') renderMethodScenesScreen();
    }

    function init() {
        setLanguage();
        const params = new URLSearchParams(window.location.search);
        const requestedMethod = params.get('method');
        if (requestedMethod && methodCategories.some(category => category.methods.some(method => method.id === requestedMethod))) {
            currentMethodId = requestedMethod;
            setScreen('method-scenes');
        } else {
            setScreen('home');
        }
    }

    init();
});
