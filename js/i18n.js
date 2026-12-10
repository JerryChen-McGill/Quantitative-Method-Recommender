// Lightweight shared language preference and fallback helpers.
(() => {
    const STORAGE_KEY = 'language';
    const supported = ['en', 'zh'];
    const translations = {
        en: {
            'hub.title': 'Quantitative Method Hub',
            'hub.reset': 'Reset',
            'hub.learnStories': 'Learn through stories',
            'ui.language': 'Language',
            'ui.selectPlaceholder': 'Please select...',
            'ui.copySuccess': 'Copied successfully',
            'learning.back': '← Method Hub',
            'learning.header': 'Learning Studio',
            'learning.tagline': 'Learn data analysis methods through stories.',
            'learning.stories': 'Stories',
            'learning.methods': 'Methods',
            'learning.chooseStory': 'Choose a story to enter',
            'learning.methodTree': 'Method tree',
            'learning.completed': 'Completed',
            'learning.notCompleted': 'Not completed'
        },
        zh: {
            'hub.title': '定量研究方法库',
            'hub.reset': '重置',
            'hub.learnStories': '进入情境学习',
            'ui.language': '语言',
            'ui.selectPlaceholder': '请选择...',
            'ui.copySuccess': '复制成功',
            'learning.back': '← 定量研究方法库',
            'learning.header': '情境学习空间',
            'learning.tagline': '跟着故事在情境中学习数据分析方法。',
            'learning.stories': '剧情线',
            'learning.methods': '方法树',
            'learning.chooseStory': '选择一个你想进入的故事',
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
