document.addEventListener('DOMContentLoaded', () => {
    const questionContainer = document.getElementById('question-container');
    const methodsContainer = document.getElementById('methods-container');
    const restartBtn = document.getElementById('restart-btn');

    let currentPath = [];
    let pathCache = new Map(); // 新增：缓存策略
    
    // 语言管理
    let currentLanguage = localStorage.getItem('language') || 'en';
    
    // 翻译函数：获取对应语言的文本
    function t(textObject) {
        if (!textObject) return '';
        if (typeof textObject === 'string') return textObject;
        return textObject[currentLanguage] || textObject.en || '';
    }
    
    // 语言切换函数 - 切换语言而不是设置特定语言
    window.toggleLanguage = function() {
        // 切换语言
        currentLanguage = currentLanguage === 'en' ? 'zh' : 'en';
        localStorage.setItem('language', currentLanguage);
        
        // 更新UI文本
        document.querySelector('h1 span').textContent = t(uiTranslations.title);
        document.getElementById('restart-btn').textContent = t(uiTranslations.reset);
        updateLearningEntryLabel();
        
        // 更新语言切换按钮文本
        const langBtn = document.getElementById('lang-toggle-btn');
        langBtn.textContent = currentLanguage === 'en' ? 'EN' : '中文';
        
        // 重新初始化整个应用
        initDecisionTree();
        generateMethodsList();
    };
    
    // 页面加载时初始化语言
    function initLanguage() {
        document.querySelector('h1 span').textContent = t(uiTranslations.title);
        document.getElementById('restart-btn').textContent = t(uiTranslations.reset);
        updateLearningEntryLabel();
        
        // 设置语言切换按钮文本
        const langBtn = document.getElementById('lang-toggle-btn');
        if (langBtn) {
            langBtn.textContent = currentLanguage === 'en' ? 'EN' : '中文';
        }
    }

    function updateLearningEntryLabel() {
        const label = document.querySelector('.learning-entry [data-en][data-zh]');
        if (label) label.textContent = label.dataset[currentLanguage];
    }

    // 新增：深度优先搜索算法 - 查找方法对应的路径
    function findPathToMethod(targetMethod, node = decisionTreeMultiLang.root, currentPath = []) {
        if (!node || !node.options) return null;
        
        for (let option of node.options) {
            const newPath = [...currentPath, {
                question: node.question,
                answer: option.text,
                nodeId: option.next || 'result'
            }];
            
            // 如果找到目标方法（需要比较英文版本）
            const optionResult = t(option.result);
            const optionResultEn = option.result?.en || option.result;
            if (optionResultEn === targetMethod || optionResult === targetMethod) {
                return newPath;
            }
            
            // 如果有下一个节点，继续搜索
            if (option.next) {
                const result = findPathToMethod(targetMethod, decisionTreeMultiLang[option.next], newPath);
                if (result) return result;
            }
        }
        
        return null;
    }

    // 新增：获取方法路径（带缓存）
    function getMethodPath(methodName) {
        if (pathCache.has(methodName)) {
            return pathCache.get(methodName);
        }
        
        const path = findPathToMethod(methodName);
        if (path) {
            pathCache.set(methodName, path);
        }
        return path;
    }

    // 新增：显示方法对应的决策路径
    function showMethodPath(methodName) {
        const path = getMethodPath(methodName);
        if (!path) {
            console.warn(`No path found for method: ${methodName}`);
            return;
        }

        // 清空当前问题容器
        questionContainer.innerHTML = '';
        currentPath = path.map(step => step.answer.en || step.answer);
        let node = decisionTreeMultiLang.root;
        
        // 显示路径中的每个选择 - 改为下拉框形式
        path.forEach((step, index) => {
            if (node) {
                // 创建下拉框，预设为路径中的选择
                const selectWrapper = document.createElement('div');
                selectWrapper.className = 'select-wrapper';

                const label = document.createElement('div');
                label.className = 'select-label';
                label.textContent = t(node.question);

                const select = document.createElement('select');
                select.innerHTML = `<option value="" selected disabled>${t(uiTranslations.selectPlaceholder)}</option>`;

                const options = node.options;
                
                // 添加选项，并预设当前路径的选择
                options.forEach(option => {
                    const optionEl = document.createElement('option');
                    const resultValue = option.result ? (option.result.en || option.result) : '';
                    optionEl.value = option.next || resultValue || '';
                    optionEl.textContent = t(option.text);
                    optionEl.dataset.next = option.next || '';
                    optionEl.dataset.result = resultValue;
                    // 存储英文文本作为语言无关的标识符
                    optionEl.dataset.textEn = option.text.en || option.text;
                    
                    // 如果是当前路径中的选择，设为选中状态
                    if (t(option.text) === t(step.answer)) {
                        optionEl.selected = true;
                    }
                    
                    select.appendChild(optionEl);
                });

                // 添加事件监听器 - 直接使用正向模式的处理逻辑
                select.addEventListener('change', handleSelectChange);

                selectWrapper.appendChild(label);
                selectWrapper.appendChild(select);
                questionContainer.appendChild(selectWrapper);
            }

            // 用决策树节点 ID 推进路径，不依赖当前界面语言下的显示文字。
            if (step.nodeId && decisionTreeMultiLang[step.nodeId]) {
                node = decisionTreeMultiLang[step.nodeId];
            }
        });

        // 高亮显示对应的方法
        highlightMethod(methodName);
    }

    // 新增：高亮显示方法
    function highlightMethod(methodName) {
        const methodItems = document.querySelectorAll('.method-item');
        methodItems.forEach(item => {
            if (item.dataset.method === methodName) {
                item.classList.add('recommended');
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
                item.classList.remove('recommended');
            }
        });
    }

    // 新增：返回初始状态
    function returnToInitialState() {
        // 清空问题容器
        questionContainer.innerHTML = '';
        
        // 重置所有方法显示
        resetMethods();
        
        // 重新显示第一个问题
        displayQuestion(decisionTreeMultiLang["root"]);
        
        // 更新状态
        currentPath = [];
    }

    // 显示问题
    function displayQuestion(node) {
        // 创建选择包装器
        const selectWrapper = document.createElement('div');
        selectWrapper.className = 'select-wrapper';

        // 创建标签
        const label = document.createElement('div');
        label.className = 'select-label';
        label.textContent = t(node.question);

        // 创建下拉列表
        const select = document.createElement('select');
        select.innerHTML = `<option value="" selected disabled>${t(uiTranslations.selectPlaceholder)}</option>`;

        const options = node.options;

        // 添加选项
        options.forEach(option => {
            const optionEl = document.createElement('option');
            const resultValue = option.result ? (option.result.en || option.result) : '';
            optionEl.value = option.next || resultValue || '';
            optionEl.textContent = t(option.text);
            optionEl.dataset.next = option.next || '';
            optionEl.dataset.result = resultValue;
            // 存储英文文本作为语言无关的标识符
            optionEl.dataset.textEn = option.text.en || option.text;
            select.appendChild(optionEl);
        });

        // 添加事件监听器
        select.addEventListener('change', handleSelectChange);
        
        // 添加工具提示功能
        select.title = select.options[select.selectedIndex]?.textContent || '';

        // 组装下拉列表
        selectWrapper.appendChild(label);
        selectWrapper.appendChild(select);
        questionContainer.appendChild(selectWrapper);
    }

    // 处理选择变化
    function handleSelectChange(e) {
        const select = e.target;
        const selectedOption = select.options[select.selectedIndex];

        if (!selectedOption.value) return;

        // 更新工具提示
        select.title = selectedOption.textContent;

        // 找出当前选择的下拉列表在所有下拉列表中的索引
        const currentIndex = Array.from(questionContainer.children).indexOf(select.parentElement);
        
        // 移除此下拉列表之后的所有下拉列表
        while (questionContainer.children.length > currentIndex + 1) {
            questionContainer.removeChild(questionContainer.lastChild);
        }
        
        // 更新路径 - 截断到当前选择，存储英文文本作为语言无关的标识符
        currentPath = currentPath.slice(0, currentIndex);
        // 使用 data-text-en 属性存储英文文本，如果没有则使用 textContent
        const textEn = selectedOption.dataset.textEn || selectedOption.textContent;
        currentPath.push(textEn);

        let recommendationDisplayed = false;
        if (selectedOption.dataset.result) {
            // 显示结果
            showResult(selectedOption.dataset.result);
        } else if (selectedOption.dataset.next) {
            // 进入下一个问题
            const nextNode = decisionTreeMultiLang[selectedOption.dataset.next];
            if (nextNode) {
                // 检查下一个节点是否是最终节点（只有一个选项且该选项有结果）
                if (nextNode.options.length === 1 && nextNode.options[0].result) {
                    // 直接显示结果，存储英文文本
                    const textEn = nextNode.options[0].text.en || nextNode.options[0].text;
                    currentPath.push(textEn);
                    const resultValue = nextNode.options[0].result.en || nextNode.options[0].result;
                    showResult(resultValue);
                    recommendationDisplayed = true;
                } else {
            // 显示下一个问题
                    displayQuestion(nextNode);
                }
            }
        }

        // 根据当前选择筛选方法
        if (!selectedOption.dataset.result && !recommendationDisplayed) {
            // 重置所有方法显示，然后根据当前路径重新筛选
            resetMethods();
            filterMethods();
        }
    }

    // 筛选方法
    function filterMethods() {
        const allowedMethods = new Set(getMethodsForCurrentPath(currentPath));
        document.querySelectorAll('.method-item').forEach(item => {
            item.classList.toggle('hidden', !allowedMethods.has(item.dataset.method));
        });
    }

    // 按用户已选的分支遍历决策树，直接计算当前节点下所有可达结果。
    function getMethodsForCurrentPath(pathSelections) {
        let node = decisionTreeMultiLang.root;

        for (const selection of pathSelections) {
            const option = node.options?.find(item => (item.text.en || item.text) === selection);
            if (!option) return [];

            if (option.result) {
                return [option.result.en || option.result];
            }

            node = option.next && decisionTreeMultiLang[option.next];
            if (!node) return [];
        }

        const methods = new Set();
        const visitedNodes = new Set();
        function collectResults(currentNode) {
            if (!currentNode?.options || visitedNodes.has(currentNode)) return;
            visitedNodes.add(currentNode);

            currentNode.options.forEach(option => {
                if (option.result) methods.add(option.result.en || option.result);
                if (option.next) collectResults(decisionTreeMultiLang[option.next]);
            });
        }

        collectResults(node);
        return [...methods];
    }

    // 显示结果
    function showResult(result) {
        const methodItems = document.querySelectorAll('.method-item');
        let foundRecommended = false;
        
        // 首先隐藏所有方法
        methodItems.forEach(item => {
            item.classList.add('hidden');
            item.classList.remove('recommended');
        });
        
        // 然后只显示推荐的方法
        methodItems.forEach(item => {
            if (item.dataset.method === result) {
                item.classList.add('recommended');
                item.classList.remove('hidden');
                foundRecommended = true;
            }
        });

        // 如果没有找到完全匹配的，尝试部分匹配（兼容数据中可能的不一致）
        if (!foundRecommended) {
            methodItems.forEach(item => {
                if (item.dataset.method.includes(result) || result.includes(item.dataset.method)) {
                    item.classList.add('recommended');
                    item.classList.remove('hidden');
                }
            });
        }
    }

    // 重置所有方法显示
    function resetMethods() {
        const methodItems = document.querySelectorAll('.method-item');
        methodItems.forEach(item => {
            item.classList.remove('hidden', 'recommended');
        });
    }

    // 重启决策树
    restartBtn.addEventListener('click', () => {
        returnToInitialState();
    });

    // 初始化决策树
    function initDecisionTree() {
        // 清空容器
        questionContainer.innerHTML = '';
        
        // 重置路径
        currentPath = [];

        // 重置所有方法显示
        resetMethods();

        // 显示第一个问题
        displayQuestion(decisionTreeMultiLang["root"]);
    }

    // 从决策树中提取所有统计方法
    function extractMethodsFromDecisionTree() {
        const categories = new Map();

        function collectResults(node, category, visitedNodes = new Set()) {
            if (!node?.options || visitedNodes.has(node)) return;
            visitedNodes.add(node);

            node.options.forEach(option => {
                if (option.result) {
                    const resultEn = option.result.en || option.result;
                    categories.get(category)?.set(resultEn, option.result);
                }
                if (option.next) {
                    collectResults(decisionTreeMultiLang[option.next], category, visitedNodes);
                }
            });
        }

        // Each top-level branch owns its category, so method names do not
        // need a separate classification list in the UI code.
        decisionTreeMultiLang.root.options.forEach(rootOption => {
            if (!rootOption.category) return;
            if (!categories.has(rootOption.category)) {
                categories.set(rootOption.category, new Map());
            }
            if (rootOption.next) {
                collectResults(decisionTreeMultiLang[rootOption.next], rootOption.category, new Set());
            }
            if (rootOption.result) {
                categories.get(rootOption.category).set(
                    rootOption.result.en || rootOption.result,
                    rootOption.result
                );
            }
        });

        return new Map(
            [...categories].map(([category, methods]) => [category, [...methods.values()]])
        );
    }

    // 生成统计方法列表
    function generateMethodsList() {
        // 提取所有方法
        const methods = extractMethodsFromDecisionTree();
        
        // 清空方法容器
        methodsContainer.innerHTML = '';
        
        decisionTreeMultiLang.root.options.forEach(rootOption => {
            const category = document.createElement('div');
            category.className = 'method-category';

            const heading = document.createElement('h2');
            heading.textContent = t(rootOption.categoryLabel || rootOption.text);
            category.appendChild(heading);

            const group = document.createElement('div');
            group.className = 'method-group';

            (methods.get(rootOption.category) || []).forEach(method => {
                const methodItem = document.createElement('div');
                const methodEn = method.en || method;
                methodItem.className = 'method-item';
                methodItem.dataset.category = rootOption.category;
                methodItem.dataset.method = methodEn;
                methodItem.textContent = t(method);
                methodItem.addEventListener('click', () => {
                    if (methodEn === 'Simple Linear Regression' && methodItem.classList.contains('recommended')) {
                        window.location.href = 'simpleLinearRegression.html';
                    } else {
                        showMethodPath(methodEn);
                    }
                });
                group.appendChild(methodItem);
            });

            category.appendChild(group);
            methodsContainer.appendChild(category);
        });
    }

    // 初始化语言
    initLanguage();
    
    // 初始化方法列表
    generateMethodsList();

    // 初始化决策树
    initDecisionTree();

    // 初始化底部链接功能
    initFooterLinks();
});

// 底部链接功能
function initFooterLinks() {
    const contactLink = document.getElementById('contact-link');
    const contactModal = document.getElementById('contact-modal');
    const copyBtn = document.getElementById('copy-btn');
    const email = 'shuai.chen@mail.mcgill.ca';

    // Contact链接点击事件
    contactLink.addEventListener('click', (e) => {
        e.preventDefault();
        contactModal.classList.add('show');
    });

    // 复制按钮点击事件
    copyBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        try {
            await navigator.clipboard.writeText(email);
            showCopySuccess();
        } catch (err) {
            // 如果clipboard API不可用，使用fallback方法
            fallbackCopyTextToClipboard(email);
        }
    });

    // 点击其他地方隐藏邮箱弹窗
    document.addEventListener('click', (e) => {
        if (!contactModal.contains(e.target) && !contactLink.contains(e.target)) {
            contactModal.classList.remove('show');
        }
    });

    // 防止弹窗内部点击事件冒泡
    contactModal.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

// 显示复制成功提示
function showCopySuccess() {
    // 获取当前语言设置
    const currentLanguage = localStorage.getItem('language') || 'en';
    const successText = currentLanguage === 'zh' ? uiTranslations.copySuccess.zh : uiTranslations.copySuccess.en;
    
    // 创建提示元素
    const successMsg = document.createElement('div');
    successMsg.className = 'copy-success';
    successMsg.textContent = successText;
    document.body.appendChild(successMsg);

    // 显示提示
    setTimeout(() => {
        successMsg.classList.add('show');
    }, 10);

    // 2秒后隐藏并移除
    setTimeout(() => {
        successMsg.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(successMsg);
        }, 300);
    }, 2000);
}

// Fallback复制方法（兼容旧浏览器）
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showCopySuccess();
        }
    } catch (err) {
        console.error('Fallback: 无法复制文本', err);
    }
    
    document.body.removeChild(textArea);
}
