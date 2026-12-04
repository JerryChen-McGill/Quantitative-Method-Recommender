document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEY = 'qmh-learning-progress-v1';
    const home = document.getElementById('learning-home');
    const storyView = document.getElementById('story-view');
    const methodView = document.getElementById('method-view');
    const seriesScreen = document.getElementById('series-screen');
    const methodScenesScreen = document.getElementById('method-scenes-screen');
    const lessonScreen = document.getElementById('lesson-screen');
    const seriesGrid = document.getElementById('series-grid');
    const seriesEpisodes = document.getElementById('series-episodes');
    const methodTree = document.getElementById('method-tree');
    const methodScenes = document.getElementById('method-scenes');
    const lessonContent = document.getElementById('lesson-content');
    const homeHeader = document.getElementById('home-header');
    const screenBackButton = document.getElementById('screen-back-button');
    const modeButtons = [...document.querySelectorAll('.mode-button')];

    let language = localStorage.getItem('language') === 'zh' ? 'zh' : 'en';
    let progress = readProgress();
    let homeMode = 'stories';
    let currentScreen = 'home';
    let currentSeriesId = null;
    let currentMethodId = null;
    let currentScene = null;
    let lessonSource = 'series';
    let lessonState = null;

    function readProgress() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
            return {
                completedScenes: saved && saved.completedScenes && typeof saved.completedScenes === 'object' ? saved.completedScenes : {},
                masteredMethods: saved && saved.masteredMethods && typeof saved.masteredMethods === 'object' ? saved.masteredMethods : {}
            };
        } catch {
            return { completedScenes: {}, masteredMethods: {} };
        }
    }

    function saveProgress() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
        } catch {
            // Keep learning usable for this session if storage is unavailable.
        }
    }

    function text(value) {
        if (value && typeof value === 'object') return value[language] || value.en || '';
        return value == null ? '' : String(value);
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

    function findScene(sceneId) {
        return allScenes().find(scene => scene.id === sceneId);
    }

    function completed(sceneId) {
        return Boolean(progress.completedScenes[sceneId]);
    }

    function setLanguage() {
        language = localStorage.getItem('language') === 'zh' ? 'zh' : 'en';
        document.documentElement.lang = language;
        document.querySelectorAll('[data-en][data-zh]').forEach(node => {
            node.textContent = node.dataset[language];
        });
        const languageButton = document.getElementById('learning-language-btn');
        languageButton.textContent = language === 'en' ? '中文' : 'EN';
        languageButton.setAttribute('aria-label', language === 'en' ? '切换到中文' : 'Switch to English');
        renderCurrentScreen();
    }

    function setScreen(screen) {
        currentScreen = screen;
        home.hidden = screen !== 'home';
        seriesScreen.hidden = screen !== 'series';
        methodScenesScreen.hidden = screen !== 'method-scenes';
        lessonScreen.hidden = screen !== 'lesson';
        homeHeader.hidden = screen !== 'home';
        screenBackButton.hidden = screen === 'home';
        renderBackButton();
    }

    function renderBackButton() {
        let label = '';
        if (currentScreen === 'series' || currentScreen === 'method-scenes') {
            label = language === 'en' ? '← Learning home' : '← 学习主页';
        } else if (currentScreen === 'lesson' && currentScene) {
            if (lessonSource === 'series') {
                label = language === 'en' ? '← ' + text(currentScene.series.title) : '← ' + text(currentScene.series.title);
            } else {
                label = language === 'en' ? '← Method map' : '← 方法树';
            }
        }
        screenBackButton.textContent = label;
    }

    function showHome(mode) {
        homeMode = mode || homeMode;
        setScreen('home');
        renderHome();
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
        learningSeriesData.forEach(series => {
            const card = element('article', 'series-card ' + series.accent);
            const title = element('h2', '', text(series.title));
            const description = element('p', 'series-description', text(series.tagline));
            const tags = element('div', 'series-methods');
            series.scenes.forEach(scene => {
                tags.appendChild(element('span', 'method-chip', methodLabel(scene.methodId)));
            });
            const progressLine = element('p', 'progress-count',
                series.scenes.filter(scene => completed(scene.id)).length + '/' + series.scenes.length + (language === 'en' ? ' completed' : ' 关完成'));
            const open = element('button', 'primary-button', language === 'en' ? 'Enter' : '进入');
            open.type = 'button';
            open.addEventListener('click', () => openSeries(series.id));
            card.append(title, description, tags, progressLine, open);
            seriesGrid.appendChild(card);
        });
    }

    function openSeries(seriesId) {
        currentSeriesId = seriesId;
        setScreen('series');
    }

    function renderSeriesScreen() {
        const series = learningSeriesData.find(item => item.id === currentSeriesId);
        if (!series) return showHome('stories');
        document.getElementById('series-screen-title').textContent = text(series.title);
        seriesEpisodes.innerHTML = '';
        [...series.scenes].sort((a, b) => (a.levelRank || 1) - (b.levelRank || 1)).forEach((scene, index) => {
            const card = element('article', 'episode-card' + (completed(scene.id) ? ' is-complete' : ''));
            const top = element('div', 'episode-card-top');
            top.append(element('span', 'level-tag', text(scene.level)));
            top.append(element('span', 'episode-number', (language === 'en' ? 'Episode ' : '第') + String(index + 1).padStart(2, '0')));
            const title = element('h2', '', text(scene.title));
            const hook = element('p', 'episode-hook', text(scene.hook));
            const method = element('span', 'method-chip', methodLabel(scene.methodId));
            const start = element('button', 'secondary-button', completed(scene.id)
                ? (language === 'en' ? 'Play again' : '重新进入')
                : (language === 'en' ? 'Start episode' : '开始关卡'));
            start.type = 'button';
            start.addEventListener('click', () => openLesson(Object.assign({ series }, scene), 'series'));
            card.append(top, title, hook, method, start);
            seriesEpisodes.appendChild(card);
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
            const card = element('article', 'linked-scene-card');
            card.append(
                element('span', 'series-kicker', text(scene.series.title)),
                element('span', 'level-tag', text(scene.level)),
                element('h2', '', text(scene.title)),
                element('p', 'episode-hook', text(scene.hook)),
                element('span', 'method-chip', methodLabel(scene.methodId))
            );
            const open = element('button', 'secondary-button', completed(scene.id)
                ? (language === 'en' ? 'Review episode' : '复习关卡')
                : (language === 'en' ? 'Start episode' : '开始关卡'));
            open.type = 'button';
            open.addEventListener('click', () => openLesson(scene, 'method-scenes'));
            card.appendChild(open);
            methodScenes.appendChild(card);
        });
    }

    function openLesson(scene, source) {
        currentScene = scene;
        lessonSource = source;
        lessonState = { phase: 'dialogue', lineIndex: 0, methodFeedback: '', interpretationFeedback: '', decisionIndex: null };
        setScreen('lesson');
    }

    function bubble(log, speaker, message, side) {
        const row = element('div', 'dialogue-row ' + (side || 'left'));
        const avatar = element('span', 'dialogue-avatar', text(speaker).charAt(0));
        const body = element('div', 'dialogue-bubble');
        body.append(element('span', 'dialogue-speaker', text(speaker)));
        body.append(element('p', '', text(message)));
        row.append(avatar, body);
        log.appendChild(row);
    }

    function renderLesson() {
        if (!currentScene || !lessonState) return;
        renderBackButton();
        const scene = currentScene;
        lessonContent.innerHTML = '';
        const article = element('article', 'lesson-article');
        const top = element('div', 'lesson-topline');
        top.append(element('span', 'level-tag', text(scene.level)), element('span', 'method-chip', methodLabel(scene.methodId)));
        article.append(top);
        article.append(element('h1', '', text(scene.title)));

        const log = element('div', 'dialogue-log');
        const visibleLines = lessonState.phase === 'dialogue'
            ? scene.dialogue.slice(0, lessonState.lineIndex + 1)
            : scene.dialogue;
        visibleLines.forEach((line, index) => bubble(log, line.speaker, line.text, index % 2 ? 'right' : 'left'));
        article.appendChild(log);

        if (lessonState.phase === 'dialogue') {
            const button = element('button', 'primary-button dialogue-next', lessonState.lineIndex < scene.dialogue.length - 1
                ? (language === 'en' ? 'Continue' : '继续')
                : (language === 'en' ? 'Take the method task' : '进入方法任务'));
            button.type = 'button';
            button.addEventListener('click', () => {
                if (lessonState.lineIndex < scene.dialogue.length - 1) lessonState.lineIndex += 1;
                else lessonState.phase = 'method';
                renderLesson();
            });
            article.appendChild(button);
        } else if (lessonState.phase === 'method') {
            bubble(log, scene.dialogue[scene.dialogue.length - 1].speaker, scene.question.prompt, 'right');
            const task = element('section', 'dialogue-task');
            task.appendChild(element('h2', '', language === 'en' ? 'Choose the method' : '选择分析方法'));
            const options = element('div', 'answer-options');
            scene.question.options.forEach(methodId => {
                const button = element('button', 'answer-option', methodLabel(methodId));
                button.type = 'button';
                button.addEventListener('click', () => {
                    if (methodId === scene.question.correct) {
                        lessonState.phase = 'interpretation';
                        lessonState.methodFeedback = '';
                    } else {
                        lessonState.methodFeedback = language === 'en'
                            ? 'Not quite. Check the outcome type and how many groups or predictors the question contains.'
                            : '再想一下：先看结果变量的类型，以及题目中有几组或几个预测变量。';
                    }
                    renderLesson();
                });
                options.appendChild(button);
            });
            task.append(options);
            if (lessonState.methodFeedback) task.appendChild(element('p', 'answer-feedback is-incorrect-text', lessonState.methodFeedback));
            article.appendChild(task);
        } else if (lessonState.phase === 'interpretation') {
            const resultCard = element('section', 'analysis-result');
            resultCard.appendChild(element('h2', '', language === 'en' ? 'The model output' : '模型结果'));
            resultCard.appendChild(element('p', '', text(scene.analysisResult)));
            resultCard.appendChild(element('p', 'method-note', text(scene.explanation)));
            resultCard.appendChild(element('h3', '', text(scene.interpretationQuestion)));
            const options = element('div', 'answer-options');
            scene.interpretationOptions.forEach(option => {
                const button = element('button', 'answer-option', text(option.label));
                button.type = 'button';
                button.addEventListener('click', () => {
                    if (option.id === 'correct') {
                        lessonState.phase = 'decision';
                        lessonState.interpretationFeedback = '';
                    } else {
                        lessonState.interpretationFeedback = language === 'en'
                            ? 'That goes beyond what this method’s result can support. Read the model output once more.'
                            : '这个解释超出了当前方法结果能够支持的范围。再看一遍模型输出。';
                    }
                    renderLesson();
                });
                options.appendChild(button);
            });
            resultCard.appendChild(options);
            if (lessonState.interpretationFeedback) resultCard.appendChild(element('p', 'answer-feedback is-incorrect-text', lessonState.interpretationFeedback));
            article.appendChild(resultCard);
        } else if (lessonState.phase === 'decision') {
            bubble(log, scene.dialogue[0].speaker, scene.finalChoice.prompt, 'left');
            const task = element('section', 'dialogue-task');
            task.appendChild(element('h2', '', language === 'en' ? 'Make your call' : '做出决定'));
            const options = element('div', 'decision-options');
            scene.finalChoice.options.forEach((option, index) => {
                const button = element('button', 'decision-option', text(option.label));
                button.type = 'button';
                button.addEventListener('click', () => {
                    lessonState.decisionIndex = index;
                    lessonState.phase = 'ending';
                    renderLesson();
                });
                options.appendChild(button);
            });
            task.appendChild(options);
            article.appendChild(task);
        } else if (lessonState.phase === 'ending') {
            const selected = scene.finalChoice.options[lessonState.decisionIndex];
            const ending = element('section', 'lesson-finale');
            ending.appendChild(element('h2', '', language === 'en' ? 'The scene continues' : '剧情继续'));
            ending.appendChild(element('p', '', text(selected.response)));
            ending.appendChild(element('p', '', text(scene.decision)));
            const complete = element('button', 'primary-button', completed(scene.id)
                ? (language === 'en' ? 'Episode completed ✓' : '本关已完成 ✓')
                : (language === 'en' ? 'Complete episode' : '完成本关'));
            complete.type = 'button';
            complete.disabled = completed(scene.id);
            complete.addEventListener('click', () => {
                progress.completedScenes[scene.id] = true;
                progress.masteredMethods[scene.methodId] = true;
                saveProgress();
                renderLesson();
            });
            ending.appendChild(complete);
            ending.appendChild(element('p', 'completion-note', language === 'en'
                ? 'Complete the scene to light up this method in the method tree.'
                : '完成本关，对应方法会在方法树中点亮。'));
            article.appendChild(ending);
        }

        if (lessonState.phase === 'dialogue' || lessonState.phase === 'method') {
            const evidence = element('details', 'evidence-card');
            evidence.appendChild(element('summary', '', text(scene.dataLabel)));
            evidence.appendChild(renderEvidence(scene));
            article.appendChild(evidence);
        }
        lessonContent.appendChild(article);
    }

    function renderEvidence(scene) {
        const wrapper = element('div', 'evidence-content');
        if (scene.id === 'campus-cafeteria-anova') {
            const table = element('table', 'evidence-table');
            const head = element('thead');
            const header = element('tr');
            header.append(element('th', '', language === 'en' ? 'Cafeteria' : '食堂'),
                element('th', '', language === 'en' ? 'Observed wait times' : '记录的等候时间'));
            head.appendChild(header);
            const body = element('tbody');
            scene.data.forEach(group => {
                const row = element('tr');
                row.append(element('th', '', text(group.group)), element('td', '', group.values.join(', ')));
                body.appendChild(row);
            });
            table.append(head, body);
            wrapper.appendChild(table);
        } else {
            const list = element('dl', 'evidence-list');
            scene.data.forEach(item => {
                list.append(element('dt', '', text(item.label)), element('dd', '', typeof item.value === 'object' ? text(item.value) : item.value));
            });
            wrapper.appendChild(list);
        }
        return wrapper;
    }

    screenBackButton.addEventListener('click', () => {
        if (currentScreen === 'series') return showHome('stories');
        if (currentScreen === 'method-scenes') return showHome('methods');
        if (currentScreen === 'lesson') {
            if (lessonSource === 'series') return openSeries(currentSeriesId);
            return openMethodScenes(currentMethodId);
        }
    });

    document.getElementById('learning-language-btn').addEventListener('click', () => {
        localStorage.setItem('language', language === 'en' ? 'zh' : 'en');
        setLanguage();
    });

    function renderCurrentScreen() {
        renderBackButton();
        if (currentScreen === 'home') renderHome();
        else if (currentScreen === 'series') renderSeriesScreen();
        else if (currentScreen === 'method-scenes') renderMethodScenesScreen();
        else if (currentScene) renderLesson();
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
        renderCurrentScreen();
    }

    init();
});
