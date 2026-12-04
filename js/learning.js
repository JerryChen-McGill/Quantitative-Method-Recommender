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
                masteredMethods: saved && saved.masteredMethods && typeof saved.masteredMethods === 'object' ? saved.masteredMethods : {},
                completedLevels: saved && saved.completedLevels && typeof saved.completedLevels === 'object' ? saved.completedLevels : {}
            };
        } catch {
            return { completedScenes: {}, masteredMethods: {}, completedLevels: {} };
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
        renderCurrentScreen();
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
        lessonState = scene.learningMode === 'four-level'
            ? { currentLevel: 0, answers: {} }
            : { phase: 'dialogue', lineIndex: 0, methodFeedback: '', interpretationFeedback: '', decisionIndex: null };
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
        if (currentScene.learningMode === 'four-level') return renderFourLevelLesson(currentScene);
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

    function renderFourLevelLesson(scene) {
        const levelIndex = lessonState.currentLevel || 0;
        const level = scene.levels[levelIndex];
        const savedLevels = Array.isArray(progress.completedLevels[scene.id]) ? progress.completedLevels[scene.id] : [];
        const doneLevels = new Set(savedLevels);
        const article = element('article', 'lesson-article four-level-lesson');
        lessonContent.innerHTML = '';
        const top = element('div', 'lesson-topline');
        top.append(element('span', 'level-tag', text(scene.level)), element('span', 'method-chip', methodLabel(scene.methodId)));
        article.append(top, element('h1', '', text(scene.title)));

        const brief = element('section', 'mission-brief');
        brief.append(element('h2', '', language === 'en' ? 'One task · four levels' : '一份任务 · 四个 Level'));
        brief.append(element('p', '', text(scene.brief)));
        const variables = element('div', 'mission-variables');
        variables.append(element('p', '', text(scene.predictor)), element('p', '', text(scene.outcome)));
        brief.appendChild(variables);
        const dataDetails = element('details', 'evidence-card');
        dataDetails.open = true;
        dataDetails.appendChild(element('summary', '', language === 'en' ? 'Practice dataset · 10 fictional records' : '练习数据 · 10 条虚构记录'));
        const table = element('table', 'evidence-table regression-data-table');
        const thead = element('thead');
        const headRow = element('tr');
        headRow.append(element('th', '', 'ID'), element('th', '', 'X'), element('th', '', 'Y'));
        thead.appendChild(headRow);
        const tbody = element('tbody');
        scene.dataset.forEach(row => {
            const tr = element('tr');
            tr.append(element('th', '', row.id), element('td', '', row.x), element('td', '', row.y));
            tbody.appendChild(tr);
        });
        table.append(thead, tbody);
        dataDetails.appendChild(table);
        brief.appendChild(dataDetails);
        article.appendChild(brief);

        const nav = element('nav', 'level-navigation');
        nav.setAttribute('aria-label', language === 'en' ? 'Task levels' : '任务关卡');
        scene.levels.forEach((item, index) => {
            const button = element('button', 'level-nav-button' + (index === levelIndex ? ' is-current' : '') + (doneLevels.has(index) ? ' is-done' : ''));
            button.type = 'button';
            button.append(element('span', 'level-nav-number', doneLevels.has(index) ? '✓' : String(index + 1)), element('span', 'level-nav-title', text(item.title)));
            button.setAttribute('aria-current', index === levelIndex ? 'step' : 'false');
            button.addEventListener('click', () => { lessonState.currentLevel = index; renderLesson(); });
            nav.appendChild(button);
        });
        article.insertBefore(nav, brief);

        const card = element('section', 'level-content-card');
        card.append(element('p', 'level-content-badge', text(level.badge)), element('h2', '', text(level.title)), element('p', 'level-lesson-text', text(level.lesson)));
        const activity = element('div', 'level-activity');
        if (level.interaction === 'trend') {
            activity.appendChild(renderRegressionChart(scene, false));
            const toggle = element('button', 'text-button', lessonState.showFitLine
                ? (language === 'en' ? 'Hide fitted line' : '隐藏拟合线')
                : (language === 'en' ? 'Show fitted line' : '显示拟合线'));
            toggle.type = 'button';
            toggle.addEventListener('click', () => { lessonState.showFitLine = !lessonState.showFitLine; renderLesson(); });
            activity.appendChild(toggle);
        } else if (level.interaction === 'prediction') {
            const controls = element('div', 'prediction-demo');
            const label = element('label', 'prediction-label');
            label.htmlFor = 'event-count-slider';
            label.textContent = language === 'en' ? 'Events attended last month' : '上个月参加活动次数';
            const slider = document.createElement('input');
            slider.type = 'range'; slider.min = '1'; slider.max = '10'; slider.step = '1'; slider.id = 'event-count-slider';
            slider.value = String(lessonState.sliderValue || 6);
            const output = element('output', 'prediction-output');
            const updatePrediction = () => {
                lessonState.sliderValue = Number(slider.value);
                output.textContent = 'X = ' + slider.value + '  →  ŷ = ' + (scene.model.intercept + scene.model.slope * Number(slider.value)).toFixed(2);
            };
            slider.addEventListener('input', updatePrediction);
            updatePrediction();
            controls.append(label, slider, output);
            activity.appendChild(controls);
            activity.appendChild(element('p', 'interpretation-note', language === 'en'
                ? 'The intercept is the model’s prediction at X = 0, outside the observed range (1–10). Avoid treating it as a well-supported real-world estimate.'
                : '截距是 X = 0 时的模型预测，但观测范围是 1–10。不要把它当作有充分数据支持的现实估计。'));
        } else if (level.interaction === 'r-squared') {
            const stat = element('div', 'stat-highlight');
            stat.append(element('span', '', 'R²'), element('strong', '', scene.model.rSquared.toFixed(2)));
            activity.append(stat, renderRegressionChart(scene, true));
            activity.appendChild(element('p', 'interpretation-note', language === 'en'
                ? 'A residual is observed Y − predicted Ŷ. For X = 6, Y = 8 and Ŷ ≈ 6.73, so the residual is about 1.27. R² = 1 − (sum of squared residuals / total sum of squares) = 1 − 31.45 / 48.50 ≈ 0.35.'
                : '残差 = 实际 Y − 预测 Ŷ。例如 X = 6 时，Y = 8、Ŷ ≈ 6.73，残差约为 1.27。R² = 1 −（残差平方和 / 总离差平方和）= 1 − 31.45 / 48.50 ≈ 0.35。'));
        } else if (level.interaction === 'ols') {
            const steps = element('div', 'ols-steps');
            [
                ['x̄', '5.50'], ['ȳ', '6.50'], ['Sxx = Σ(x − x̄)²', '82.50'], ['Sxy = Σ(x − x̄)(y − ȳ)', '37.50'],
                ['β₁ = Sxy / Sxx', '0.455'], ['β₀ = ȳ − β₁x̄', '4.00'], [language === 'en' ? 'Fitted line' : '回归线', 'ŷ = 4.00 + 0.45X']
            ].forEach(([label, value]) => steps.append(element('span', '', label), element('strong', '', value)));
            activity.appendChild(steps);
            activity.appendChild(element('p', 'interpretation-note', language === 'en'
                ? 'For inference, check linearity, independent observations, roughly constant residual variance, and residual normality. These assumptions do not make an observational association causal.'
                : '进行统计推断时，要检查线性、观测独立、残差方差大致恒定，以及残差正态性。这些假设也不会把观察性关联变成因果关系。'));
        }
        card.appendChild(activity);
        card.appendChild(element('h3', 'level-question', text(level.prompt)));
        const options = element('div', 'level-answer-options');
        level.options.forEach(option => {
            const button = element('button', 'answer-option', text(option.label));
            button.type = 'button';
            const answered = lessonState.answers[levelIndex] || (doneLevels.has(levelIndex) ? level.correct : null);
            if (answered) {
                button.disabled = true;
                if (option.id === level.correct) button.classList.add('is-correct');
            } else if (lessonState.lastAttempt && lessonState.lastAttempt[levelIndex] === option.id) {
                button.classList.add('is-incorrect');
            }
            button.addEventListener('click', () => {
                if (option.id === level.correct) {
                    lessonState.answers[levelIndex] = option.id;
                    const updated = new Set(Array.isArray(progress.completedLevels[scene.id]) ? progress.completedLevels[scene.id] : []);
                    updated.add(levelIndex);
                    progress.completedLevels[scene.id] = [...updated].sort();
                    if (progress.completedLevels[scene.id].length === scene.levels.length) {
                        progress.completedScenes[scene.id] = true;
                        progress.masteredMethods[scene.methodId] = true;
                    }
                    saveProgress();
                } else {
                    lessonState.lastAttempt = lessonState.lastAttempt || {};
                    lessonState.lastAttempt[levelIndex] = option.id;
                }
                renderLesson();
            });
            options.appendChild(button);
        });
        card.appendChild(options);
        const answer = lessonState.answers[levelIndex] || (doneLevels.has(levelIndex) ? level.correct : null);
        const lastAttempt = lessonState.lastAttempt && lessonState.lastAttempt[levelIndex];
        if (answer || lastAttempt) {
            card.appendChild(element('p', 'answer-feedback ' + (answer ? 'is-correct-text' : 'is-incorrect-text'), answer
                ? text(level.feedback)
                : (language === 'en' ? 'Review the level, then try again.' : '回看本关内容后再试一次。')));
        }
        if (doneLevels.has(levelIndex) && levelIndex < scene.levels.length - 1) {
            const next = element('button', 'primary-button next-level-button', language === 'en' ? 'Continue to next level →' : '继续下一 Level →');
            next.type = 'button';
            next.addEventListener('click', () => { lessonState.currentLevel += 1; renderLesson(); });
            card.appendChild(next);
        }
        if (completed(scene.id)) card.appendChild(element('p', 'completion-note', language === 'en'
            ? 'All four levels complete · Simple Linear Regression is now marked as learned in the method tree.'
            : '四个 Level 均已完成 · 简单线性回归已在方法树中点亮。'));
        article.appendChild(card);
        lessonContent.appendChild(article);
    }

    function renderRegressionChart(scene, showFitLine) {
        const wrap = element('div', 'regression-chart-wrap');
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 520 280');
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', language === 'en' ? 'Scatterplot of event count and conversation comfort' : '活动次数与交流舒适度散点图');
        const add = (name, attrs) => {
            const shape = document.createElementNS('http://www.w3.org/2000/svg', name);
            Object.entries(attrs).forEach(([key, value]) => shape.setAttribute(key, value));
            svg.appendChild(shape);
            return shape;
        };
        const left = 54, right = 500, top = 18, bottom = 230;
        [0, 2, 4, 6, 8, 10].forEach(value => {
            const y = bottom - value / 10 * (bottom - top);
            add('line', { x1: left, y1: y, x2: right, y2: y, class: 'chart-grid-line' });
            const label = add('text', { x: left - 10, y: y + 4, 'text-anchor': 'end', class: 'chart-axis-label' }); label.textContent = String(value);
        });
        [0, 2, 4, 6, 8, 10].forEach(value => {
            const x = left + value / 10 * (right - left);
            const label = add('text', { x, y: bottom + 22, 'text-anchor': 'middle', class: 'chart-axis-label' }); label.textContent = String(value);
        });
        add('line', { x1: left, y1: top, x2: left, y2: bottom, class: 'chart-axis-line' });
        add('line', { x1: left, y1: bottom, x2: right, y2: bottom, class: 'chart-axis-line' });
        scene.dataset.forEach(row => add('circle', { cx: left + row.x / 10 * (right - left), cy: bottom - row.y / 10 * (bottom - top), r: 5, class: 'chart-point' }));
        if (showFitLine || lessonState.showFitLine || lessonState.currentLevel === 2) {
            const y1 = scene.model.intercept;
            const y2 = scene.model.intercept + scene.model.slope * 10;
            add('line', { x1: left, y1: bottom - y1 / 10 * (bottom - top), x2: right, y2: bottom - y2 / 10 * (bottom - top), class: 'chart-fit-line' });
        }
        if (lessonState.currentLevel === 2) {
            scene.dataset.forEach(row => {
                const predicted = scene.model.intercept + scene.model.slope * row.x;
                const x = left + row.x / 10 * (right - left);
                add('line', { x1: x, y1: bottom - row.y / 10 * (bottom - top), x2: x, y2: bottom - predicted / 10 * (bottom - top), class: 'chart-residual-line' });
            });
        }
        const xlabel = add('text', { x: (left + right) / 2, y: 273, 'text-anchor': 'middle', class: 'chart-axis-title' }); xlabel.textContent = language === 'en' ? 'Social events attended (X)' : '参加社交活动次数（X）';
        const ylabel = add('text', { x: 16, y: 124, transform: 'rotate(-90 16 124)', 'text-anchor': 'middle', class: 'chart-axis-title' }); ylabel.textContent = language === 'en' ? 'Conversation comfort (Y)' : '交流舒适度（Y）';
        wrap.appendChild(svg);
        return wrap;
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
    }

    init();
});
