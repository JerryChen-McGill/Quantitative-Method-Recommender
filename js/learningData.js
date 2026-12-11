// Storyline topics and their illustrative quantitative methods.
const learningSeriesData = [
    {
        id: 'high-score-study',
        title: { en: 'How Can I Study to Get a High Score?', zh: '到底怎么学才能拿高分？' },
        description: { en: 'Explore how study habits connect with academic results.', zh: '探索学习习惯与学业表现之间的联系。' },
        methods: [
            { en: 'Simple Linear Regression', zh: '简单线性回归', featured: true },
            { en: 'Multiple Linear Regression', zh: '多元线性回归' },
            { en: 'Correlation Analysis', zh: '相关分析' },
            { en: 'Independent Samples t-test', zh: '独立样本 t 检验' }
        ],
        scenes: [
            {
                id: 'simple-linear-regression-tutorial',
                title: { en: 'Simple Linear Regression', zh: '简单线性回归' },
                methodId: 'Simple Linear Regression',
                tutorialUrl: 'https://jerrychen-mcgill.github.io/Quantitative-Method-Recommender/simpleLinearRegression.html'
            }
        ]
    },
    {
        id: 'campus-improvement',
        title: { en: 'Improve Our Campus, Starting with Us', zh: '改进校园从我做起' },
        description: { en: 'Turn everyday campus feedback into measurable priorities.', zh: '把日常校园反馈转化为可衡量的改进方向。' },
        methods: [
            { en: 'Descriptive Statistics', zh: '描述性统计' },
            { en: 'One-Sample t-test', zh: '单样本 t 检验' },
            { en: 'Chi-square Test', zh: '卡方检验' }
        ]
    },
    {
        id: 'campus-restaurants',
        title: { en: 'Restaurants Around Campus', zh: '校园周边的餐厅们' },
        description: { en: 'Compare student ratings, prices, and dining choices.', zh: '比较学生评价、价格与用餐选择。' },
        methods: [
            { en: 'Descriptive Statistics', zh: '描述性统计' },
            { en: 'One-way ANOVA', zh: '单因素方差分析' },
            { en: 'Multiple Linear Regression', zh: '多元线性回归' }
        ]
    },
    {
        id: 'study-partners',
        title: { en: 'Are Study Partners Really Helpful?', zh: '学习搭子真的有用吗？' },
        description: { en: 'See whether studying together is linked to different outcomes.', zh: '看看结伴学习是否与不同的学习结果相关。' },
        methods: [
            { en: 'Independent Samples t-test', zh: '独立样本 t 检验' },
            { en: 'Correlation Analysis', zh: '相关分析' },
            { en: 'Multiple Linear Regression', zh: '多元线性回归' }
        ]
    },
    {
        id: 'take-action',
        title: { en: 'How Can I Become More Proactive?', zh: '如何让自己更有行动力？' },
        description: { en: 'Find out which routines and conditions support follow-through.', zh: '了解哪些习惯和条件有助于把计划付诸行动。' },
        methods: [
            { en: 'Correlation Analysis', zh: '相关分析' },
            { en: 'Multiple Linear Regression', zh: '多元线性回归' },
            { en: 'Logistic Regression', zh: '逻辑回归' }
        ]
    }
];
