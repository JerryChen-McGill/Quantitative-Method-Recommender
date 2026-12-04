document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEY = 'qmh-learning-progress-v1';
    const defaultProgress = () => ({ completedScenes: {}, masteredMethods: {} });
    const getLanguage = () => localStorage.getItem('language') === 'zh' ? 'zh' : 'en';
    let language = getLanguage();
    let progress = readProgress();
    let activeMode = 'stories';
    let activeSeriesId = null;
    let lessonReturn = 'stories';

    const storyView = document.getElementById('story-view');
    const methodView = document.getElementById('method-view');
    const lessonView = document.getElementById('lesson-view');
    const seriesGrid = document.getElementById('series-grid');
    const seriesDetail = document.getElementById('series-detail');
    const methodTree = document.getElementById('method-tree');
    const methodScenes = document.getElementById('method-scenes');
    const lessonContent = document.getElementById('lesson-content');
    const modeButtons = [...document.querySelectorAll('.mode-button')];

    function readProgress() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
            return {
                completedScenes: saved?.completedScenes && typeof saved.completedScenes === 'object' ? saved.completedScenes : {},
                masteredMethods: saved?.masteredMethods && typeof saved.masteredMethods === 'object' ? saved.masteredMethods : {}
            };
        } catch {
            return defaultProgress();
        }
    }

    function saveProgress() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
        } catch {
            // Keep the current session usable when browser storage is unavailable.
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

    function setLanguage() {
        language = getLanguage();
        document.documentElement.lang = language;
        document.querySelectorAll('[data-en][data-zh]').forEach(node => {
            node.textContent = node.dataset[language];
        });
        const languageButton = document.getElementById('learning-language-btn');
        languageButton.textContent = language === 'en' ? '中文' : 'EN';
        languageButton.setAttribute('aria-label', language === 'en' ? '切换到中文' : 'Switch to English');
        renderSeries();
        if (!seriesDetail.hidden && activeSeriesId) openSeries(activeSeriesId);
        renderMethods();
        if (!lessonView.hidden && lessonView.dataset.sceneId) {
            const scene = findScene(lessonView.dataset.sceneId);
            if (scene) renderLesson(scene);
        }
    }

    document.getElementById('learning-language-btn').addEventListener('click', () => {
        localStorage.setItem('language', language === 'en' ? 'zh' : 'en');
        setLanguage();
    });

    function collectMethods() {
        const categories = [];

        function visit(node, bucket, visited = new Set()) {
            if (!node?.options || visited.has(node)) return;
            visited.add(node);
            node.options.forEach(option => {
                if (option.result) {
                    const id = option.result.en || option.result;
                    if (!bucket.methods.some(method => method.id === id)) {
                        bucket.methods.push({ id, label: option.result });
                    }
                }
                if (option.next) visit(decisionTreeMultiLang[option.next], bucket, visited);
            });
        }

        decisionTreeMultiLang.root.options.forEach(rootOption => {
            const bucket = { id: rootOption.category, title: rootOption.categoryLabel || rootOption.text, methods: [] };
            if (rootOption.next) visit(decisionTreeMultiLang[rootOption.next], bucket);
            if (rootOption.result) {
                const id = rootOption.result.en || rootOption.result;
                bucket.methods.push({ id, label: rootOption.result });
            }
            categories.push(bucket);
        });
        return categories;
    }

    const methodCategories = collectMethods();

    function allScenes() {
        return learningSeriesData.flatMap(series => series.scenes.map(scene => ({ ...scene, series })));
    }

    function findScene(sceneId) {
        return allScenes().find(scene => scene.id === sceneId);
    }

    function sceneIsComplete(sceneId) {
        return Boolean(progress.completedScenes[sceneId]);
    }

    function setMode(mode) {
        activeMode = mode;
        storyView.hidden = mode !== 'stories';
        methodView.hidden = mode !== 'methods';
        lessonView.hidden = true;
        modeButtons.forEach(button => {
            const active = button.dataset.mode === mode;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', String(active));
        });
    }

    modeButtons.forEach(button => button.addEventListener('click', () => setMode(button.dataset.mode)));

    function renderSeries() {
        seriesGrid.innerHTML = '';
        learningSeriesData.forEach(series => {
            const completed = series.scenes.filter(scene => sceneIsComplete(scene.id)).length;
            const card = element('article', `series-card ${series.accent}`);
            const eyebrow = element('p', 'series-kicker', language === 'en' ? 'Story series' : '剧情系列');
            const title = element('h3', '', text(series.title));
            const description = element('p', 'series-description', text(series.tagline));
            const methodSummary = element('div', 'series-methods');
            series.scenes.forEach(scene => {
                const chip = element('span', 'method-chip', methodLabel(scene.methodId));
                methodSummary.appendChild(chip);
            });
            const footer = element('div', 'series-card-footer');
            footer.appendChild(element('span', 'progress-count', `${completed}/${series.scenes.length} ${language === 'en' ? 'episodes' : '关完成'}`));
            const openButton = element('button', 'primary-button', language === 'en' ? 'Open series' : '进入系列');
            openButton.type = 'button';
            openButton.addEventListener('click', () => openSeries(series.id));
            footer.appendChild(openButton);
            card.append(eyebrow, title, description, methodSummary, footer);
            seriesGrid.appendChild(card);
        });
    }

    function methodLabel(methodId) {
        for (const category of methodCategories) {
            const method = category.methods.find(item => item.id === methodId);
            if (method) return text(method.label);
        }
        return methodId;
    }

    function openSeries(seriesId) {
        activeSeriesId = seriesId;
        const series = learningSeriesData.find(item => item.id === seriesId);
        if (!series) return;
        seriesDetail.innerHTML = '';
        seriesDetail.hidden = false;
        seriesGrid.hidden = true;

        const header = element('div', 'detail-heading');
        const back = element('button', 'text-button', language === 'en' ? '← All story series' : '← 所有剧情系列');
        back.type = 'button';
        back.addEventListener('click', () => {
            seriesDetail.hidden = true;
            seriesGrid.hidden = false;
        });
        header.appendChild(back);
        header.appendChild(element('h2', '', text(series.title)));
        header.appendChild(element('p', '', text(series.tagline)));
        seriesDetail.appendChild(header);

        const list = element('div', 'episode-list');
        [...series.scenes].sort((a, b) => (a.levelRank || 1) - (b.levelRank || 1)).forEach((scene, index) => {
            const card = element('article', `episode-card${sceneIsComplete(scene.id) ? ' is-complete' : ''}`);
            const top = element('div', 'episode-card-top');
            top.append(element('span', 'level-tag', text(scene.level)), element('span', 'episode-number', `${language === 'en' ? 'Episode' : '第'} ${String(index + 1).padStart(2, '0')}`));
            const title = element('h3', '', text(scene.title));
            const method = element('span', 'method-chip', methodLabel(scene.methodId));
            const button = element('button', 'secondary-button', sceneIsComplete(scene.id) ? (language === 'en' ? 'Review episode' : '复习关卡') : (language === 'en' ? 'Start episode' : '开始关卡'));
            button.type = 'button';
            button.addEventListener('click', () => openLesson(scene, 'stories'));
            card.append(top, title, element('p', 'episode-hook', text(scene.hook)), method, button);
            list.appendChild(card);
        });
        seriesDetail.appendChild(list);
    }

    function renderMethods() {
        methodTree.innerHTML = '';
        methodCategories.forEach(categoryData => {
            const section = element('section', 'learning-method-category');
            section.appendChild(element('h3', '', text(categoryData.title)));
            const list = element('div', 'learning-method-list');
            categoryData.methods.forEach(method => {
                const mastered = Boolean(progress.masteredMethods[method.id]);
                const button = element('button', `learning-method-button${mastered ? ' is-mastered' : ''}`);
                button.type = 'button';
                button.setAttribute('aria-pressed', String(mastered));
                button.appendChild(element('span', 'method-status', mastered ? '✓' : '○'));
                button.appendChild(element('span', 'method-name', text(method.label)));
                button.appendChild(element('span', 'method-open-indicator', '→'));
                button.addEventListener('click', () => showMethodScenes(method.id));
                list.appendChild(button);
            });
            section.appendChild(list);
            methodTree.appendChild(section);
        });
        if (!methodScenes.hidden && methodScenes.dataset.methodId) showMethodScenes(methodScenes.dataset.methodId);
    }

    function showMethodScenes(methodId) {
        methodScenes.innerHTML = '';
        methodScenes.hidden = false;
        methodScenes.dataset.methodId = methodId;
        const heading = element('div', 'method-scenes-heading');
        heading.appendChild(element('h3', '', methodLabel(methodId)));
        const close = element('button', 'text-button', language === 'en' ? 'Close' : '收起');
        close.type = 'button';
        close.addEventListener('click', () => { methodScenes.hidden = true; });
        heading.appendChild(close);
        methodScenes.appendChild(heading);

        const matches = allScenes().filter(scene => scene.methodId === methodId);
        if (!matches.length) {
            methodScenes.appendChild(element('p', 'empty-state', language === 'en' ? 'No playable story episode is linked to this method yet.' : '目前还没有关联到这个方法的可玩剧情关卡。'));
            return;
        }

        const list = element('div', 'linked-scene-list');
        matches.forEach(scene => {
            const row = element('article', 'linked-scene-card');
            row.appendChild(element('span', 'series-kicker', text(scene.series.title)));
            row.appendChild(element('h4', '', text(scene.title)));
            row.appendChild(element('p', '', `${text(scene.level)} · ${sceneIsComplete(scene.id) ? (language === 'en' ? 'Completed' : '已完成') : (language === 'en' ? 'Not completed' : '未完成')}`));
            const button = element('button', 'secondary-button', sceneIsComplete(scene.id) ? (language === 'en' ? 'Review episode' : '复习关卡') : (language === 'en' ? 'Start episode' : '开始关卡'));
            button.type = 'button';
            button.addEventListener('click', () => openLesson(scene, 'methods'));
            row.appendChild(button);
            list.appendChild(row);
        });
        methodScenes.appendChild(list);
    }

    function openLesson(scene, returnMode) {
        lessonReturn = returnMode;
        storyView.hidden = true;
        methodView.hidden = true;
        lessonView.hidden = false;
        lessonView.dataset.sceneId = scene.id;
        document.getElementById('lesson-back-button').textContent = returnMode === 'methods'
            ? (language === 'en' ? '← Back to method map' : '← 返回方法树')
            : (language === 'en' ? '← Back to story' : '← 返回剧情');
        renderLesson(scene);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderLesson(scene) {
        lessonContent.innerHTML = '';
        const article = element('article', 'lesson-article');
        const eyebrow = element('p', 'eyebrow', `${text(scene.series.title)} · ${text(scene.level)}`);
        article.appendChild(eyebrow);
        article.appendChild(element('h2', '', text(scene.title)));
        article.appendChild(element('p', 'lesson-hook', text(scene.hook)));

        const sceneCard = element('section', 'lesson-scene-card');
        sceneCard.appendChild(element('h3', '', language === 'en' ? 'Scene' : '剧情'));
        sceneCard.appendChild(element('p', '', text(scene.scene)));
        article.appendChild(sceneCard);

        const methodCard = element('section', 'lesson-method-card');
        methodCard.appendChild(element('span', 'method-chip', methodLabel(scene.methodId)));
        methodCard.appendChild(element('p', '', text(scene.question.prompt)));
        const choices = element('div', 'answer-options');
        const feedback = element('p', 'answer-feedback');
        feedback.setAttribute('aria-live', 'polite');
        scene.question.options.forEach(optionId => {
            const choice = element('button', 'answer-option', methodLabel(optionId));
            choice.type = 'button';
            choice.addEventListener('click', () => {
                choices.querySelectorAll('.answer-option').forEach(item => {
                    item.classList.remove('is-correct', 'is-incorrect');
                    item.disabled = true;
                });
                const correct = optionId === scene.question.correct;
                choice.classList.add(correct ? 'is-correct' : 'is-incorrect');
                feedback.textContent = correct
                    ? (language === 'en' ? 'That is the method used in this scene.' : '判断正确，这一关使用的就是这个方法。')
                    : (language === 'en' ? `This scene uses ${methodLabel(scene.question.correct)}.` : `这一关使用的是：${methodLabel(scene.question.correct)}。`);
                feedback.classList.add(correct ? 'is-correct-text' : 'is-incorrect-text');
            });
            choices.appendChild(choice);
        });
        methodCard.append(choices, feedback);

        const explanation = element('details', 'method-explanation');
        explanation.appendChild(element('summary', '', language === 'en' ? 'How the method fits' : '为什么这里用这个方法'));
        explanation.appendChild(element('p', '', text(scene.explanation)));
        methodCard.appendChild(explanation);
        article.appendChild(methodCard);

        const dataCard = element('details', 'evidence-card');
        dataCard.open = true;
        dataCard.appendChild(element('summary', '', text(scene.dataLabel)));
        dataCard.appendChild(renderEvidence(scene));
        article.appendChild(dataCard);

        const finale = element('section', 'lesson-finale');
        finale.appendChild(element('h3', '', language === 'en' ? 'Your next move' : '下一步剧情'));
        finale.appendChild(element('p', '', text(scene.decision)));
        article.appendChild(finale);

        const completion = element('div', 'lesson-completion');
        const completeButton = element('button', 'primary-button', sceneIsComplete(scene.id)
            ? (language === 'en' ? 'Episode completed ✓' : '本关已完成 ✓')
            : (language === 'en' ? 'Complete episode' : '完成本关'));
        completeButton.type = 'button';
        completeButton.disabled = sceneIsComplete(scene.id);
        completeButton.addEventListener('click', () => completeScene(scene));
        completion.appendChild(completeButton);
        completion.appendChild(element('span', 'completion-note', language === 'en' ? 'Completing this episode marks its method as learned.' : '完成本关后，对应方法会在方法树中点亮。'));
        article.appendChild(completion);
        lessonContent.appendChild(article);
    }

    function renderEvidence(scene) {
        const wrapper = element('div', 'evidence-content');
        if (scene.id === 'campus-cafeteria-anova') {
            const table = element('table', 'evidence-table');
            const head = element('thead');
            const header = element('tr');
            header.append(element('th', '', language === 'en' ? 'Cafeteria' : '食堂'), element('th', '', language === 'en' ? 'Observed wait times' : '记录的等候时间'));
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

    function completeScene(scene) {
        progress.completedScenes[scene.id] = true;
        progress.masteredMethods[scene.methodId] = true;
        saveProgress();
        renderSeries();
        renderMethods();
        renderLesson(scene);
    }

    document.getElementById('lesson-back-button').addEventListener('click', () => {
        lessonView.hidden = true;
        if (lessonReturn === 'methods') {
            methodView.hidden = false;
            storyView.hidden = true;
            renderMethods();
        } else {
            storyView.hidden = false;
            methodView.hidden = true;
            if (activeSeriesId) openSeries(activeSeriesId);
        }
    });

    function init() {
        setLanguage();
        const params = new URLSearchParams(window.location.search);
        if (params.get('mode') === 'methods') setMode('methods');
        else setMode('stories');
        const requestedMethod = params.get('method');
        if (requestedMethod && methodCategories.some(category => category.methods.some(method => method.id === requestedMethod))) {
            setMode('methods');
            showMethodScenes(requestedMethod);
        }
    }

    init();
});
