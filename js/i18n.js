// Lightweight shared language preference and fallback helpers.
(() => {
    const STORAGE_KEY = 'language';
    const supported = ['en', 'zh'];
    const translations = {
        en: {
            'hub.title': 'Quantitative Method Hub',
            'hub.reset': 'Reset',
            'hub.learnStories': 'Learn through stories',
            'hub.openRegressionCourse': 'Open the Simple Linear Regression course and start learning?',
            'ui.language': 'Language',
            'ui.selectPlaceholder': 'Please select...',
            'ui.copySuccess': 'Copied successfully',
            'learning.back': '← Method Hub',
            'learning.header': 'Learning Studio',
            'learning.stories': 'Stories',
            'learning.storyTitle': 'Campus life, answered with data',
            'learning.storyDescription': 'Start with familiar campus questions and explore the quantitative methods that can help.',
            'learning.methods': 'Methods',
            'learning.methodTree': 'Method tree',
            'learning.completed': 'Completed',
            'learning.notCompleted': 'Not completed'
        },
        zh: {
            'hub.title': '定量研究方法库',
            'hub.reset': '重置',
            'hub.learnStories': '进入情境学习',
            'hub.openRegressionCourse': '要进入简单线性回归课程并开始学习吗？',
            'ui.language': '语言',
            'ui.selectPlaceholder': '请选择...',
            'ui.copySuccess': '复制成功',
            'learning.back': '← 定量研究方法库',
            'learning.header': '情境学习空间',
            'learning.stories': '剧情线',
            'learning.storyTitle': '校园生活，数据来回答',
            'learning.storyDescription': '从熟悉的校园话题出发，看看哪些定量方法可以帮上忙。',
            'learning.methods': '方法树',
            'learning.methodTree': '方法树',
            'learning.completed': '已完成',
            'learning.notCompleted': '未完成'
        }
    };

    function getLanguage() {
        const saved = localStorage.getItem(STORAGE_KEY);
        return supported.includes(saved) ? saved : 'en';
    }

    function setLanguage(language) {
        const next = supported.includes(language) ? language : 'en';
        localStorage.setItem(STORAGE_KEY, next);
        document.documentElement.lang = next;
        document.querySelectorAll('[data-language-toggle]').forEach(toggle => {
            toggle.textContent = next === 'zh' ? '中文' : 'EN';
            toggle.setAttribute('aria-label', next === 'zh' ? '切换到英文' : 'Switch to Chinese');
        });
        return next;
    }

    function toggleLanguage() {
        return setLanguage(getLanguage() === 'en' ? 'zh' : 'en');
    }

    function text(value) {
        if (value == null) return '';
        if (typeof value !== 'object') return String(value);
        const language = getLanguage();
        return value[language] || value.en || Object.values(value).find(item => item != null) || '';
    }

    function t(key) {
        const language = getLanguage();
        return translations[language]?.[key] || translations.en[key] || key;
    }

    function applyHtmlTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(node => {
            node.textContent = t(node.dataset.i18n);
        });
        document.querySelectorAll('[data-en][data-zh]').forEach(node => {
            node.textContent = text({ en: node.dataset.en, zh: node.dataset.zh });
        });
    }

    window.SiteI18n = {
        getLanguage,
        setLanguage,
        toggleLanguage,
        text,
        t,
        contentLanguage: () => getLanguage() === 'zh' ? 'zh' : 'en',
        applyHtmlTranslations
    };
})();
