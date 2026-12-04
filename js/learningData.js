// Sample lessons use only methods already listed in decisionTreeMultiLang.js.
// Historical practice values are illustrative and are not presented as archival statistics.
const learningSeriesData = [
    {
        id: 'campus-experience',
        title: { en: 'Campus Experience Officer', zh: '校园体验官' },
        tagline: {
            en: 'Investigate everyday campus experiences and take evidence-backed proposals to the university committee.',
            zh: '调查校园日常体验，用证据向校务委员会提出改进建议。'
        },
        accent: 'campus',
        scenes: [
            {
                id: 'campus-cafeteria-anova',
                level: { en: 'Beginner', zh: '初级' },
                title: { en: 'Which cafeteria has the longest wait?', zh: '哪家食堂排队最久？' },
                methodId: 'One-way ANOVA',
                hook: {
                    en: 'The student committee has one week to decide where to pilot a faster lunch line. Three cafeterias each claim the others are the real bottleneck.',
                    zh: '学生委员会只有一周时间，决定先在哪家食堂试行快速窗口。三家食堂都说，真正排长队的是另外两家。'
                },
                scene: {
                    en: 'You are the new Campus Experience Officer. The dining manager slides a sheet across the table: independent lunch visits sampled at three cafeterias, with each visitor’s waiting time recorded in minutes.',
                    zh: '你刚成为校园体验官。餐饮经理递来一张记录表：研究者在三家食堂分别抽取午餐时段的就餐者，记录每个人的等候分钟数。'
                },
                dataLabel: { en: 'Illustrative wait times (minutes)', zh: '练习用等候时间（分钟）' },
                data: [
                    { group: { en: 'North Hall', zh: '北区食堂' }, values: [7.9, 8.4, 8.1, 9.2, 7.7, 8.8] },
                    { group: { en: 'Central Hall', zh: '中心食堂' }, values: [12.1, 11.6, 13.0, 12.5, 11.9, 12.7] },
                    { group: { en: 'West Hall', zh: '西区食堂' }, values: [9.8, 10.2, 9.4, 10.6, 9.9, 10.4] }
                ],
                question: {
                    prompt: {
                        en: 'The outcome is continuous waiting time, and the question compares mean wait across three independent cafeteria groups. Which listed method fits?',
                        zh: '结果变量是连续的等候时间，问题是比较三个相互独立的食堂组的平均等候时间。网站列出的方法中，哪一种适合？'
                    },
                    options: ['Independent-sample T-test', 'One-way ANOVA', 'Chi-square Test Of Independence'],
                    correct: 'One-way ANOVA'
                },
                explanation: {
                    en: 'One-way ANOVA tests whether the group means are all equal across three or more independent groups. A significant result means at least one mean differs; it does not identify which pair differs.',
                    zh: '单因素方差分析用于检验三个或更多独立组的均值是否都相同。结果显著表示至少有一组均值不同，但这个检验本身不会指出具体哪两组不同。'
                },
                decision: {
                    en: 'The committee chooses Central Hall for the first pilot and asks you to bring the result to the next meeting. The dining manager adds one condition: “If the line improves, show us whether the change happened across all three locations.”',
                    zh: '委员会决定先在中心食堂试点，并请你下次带着分析结果回来。餐饮经理补充：“如果排队改善了，再看看这项变化是否也出现在另外两家食堂。”'
                }
            }
        ]
    },
    {
        id: 'why-single',
        title: { en: 'Why Am I Still Single?', zh: '我为什么还单身？' },
        tagline: {
            en: 'Follow one graduate student as he tests his assumptions about meeting someone and mutual interest.',
            zh: '跟着一位研究生检验自己关于认识新朋友和双向好感的猜想。'
        },
        accent: 'relationship',
        scenes: [
            {
                id: 'single-mutual-interest-logistic',
                level: { en: 'Beginner', zh: '初级' },
                title: { en: 'A good conversation, then silence', zh: '聊得不错，然后没下文' },
                methodId: 'Logistic Regression',
                hook: {
                    en: 'After a few promising conversations go nowhere, Zhou Yu wants to know what is associated with both people choosing to stay in touch.',
                    zh: '几次聊得不错的认识都没有后续，周屿想知道：哪些因素与双方都愿意继续联系有关？'
                },
                scene: {
                    en: 'Zhou Yu, a graduate student, has heard every theory: “be more outgoing,” “find someone with the same hobbies,” “just meet more people.” He joins an opt-in, anonymous study of adult university students. The outcome records whether both people said they were open to another conversation.',
                    zh: '研究生周屿听过各种说法：“再外向一点”“找兴趣相同的人”“多认识些人就行”。他参加了一项面向成年大学生的自愿匿名研究，结果记录的是双方是否都愿意再聊一次。'
                },
                dataLabel: { en: 'Variables in the fictional study', zh: '虚构研究中的变量' },
                data: [
                    { label: { en: 'Outcome', zh: '结果变量' }, value: { en: 'Both willing to reconnect: yes / no', zh: '双方都愿意继续联系：是／否' } },
                    { label: { en: 'Predictor 1', zh: '预测变量 1' }, value: { en: 'Shared-interest score', zh: '共同兴趣评分' } },
                    { label: { en: 'Predictor 2', zh: '预测变量 2' }, value: { en: 'Conversation comfort', zh: '交流舒适度' } },
                    { label: { en: 'Predictor 3', zh: '预测变量 3' }, value: { en: 'Number of social events attended', zh: '参加社交活动的次数' } }
                ],
                question: {
                    prompt: {
                        en: 'The outcome has two possible values (yes or no), and the study considers several predictors. Which listed method fits?',
                        zh: '结果只有两种取值（是或否），研究同时考察多个预测变量。网站列出的方法中，哪一种适合？'
                    },
                    options: ['Multiple Linear Regression', 'Logistic Regression', 'Correlation'],
                    correct: 'Logistic Regression'
                },
                explanation: {
                    en: 'Logistic regression models the probability of a categorical outcome such as yes/no. It can show how several recorded factors relate to the outcome, but it cannot decide someone’s worth or guarantee a relationship.',
                    zh: '逻辑回归用于分析“是／否”这类分类结果发生的概率。它能考察多个记录因素与结果的关系，但不能给一个人打分，也不能保证一段关系会发生。'
                },
                decision: {
                    en: 'The first model does not support Zhou Yu’s theory that event count alone explains the outcome. He asks to see whether the relationship differs by meeting context. His next question is about moderation.',
                    zh: '初步模型并不支持“参加活动次数就能解释结果”这个猜想。周屿接着想知道：这些关系会不会因认识对方的场景不同而改变？下一集进入调节分析。'
                }
            }
        ]
    },
    {
        id: 'kangxi',
        title: { en: 'Reborn as the Kangxi Emperor', zh: '重生之我在康熙朝当皇帝' },
        tagline: {
            en: 'Read memorials, river reports, and fiscal records before choosing how to govern.',
            zh: '在奏折、河工记录和赋税材料之间寻找证据，再决定如何治理。'
        },
        accent: 'kangxi',
        scenes: [
            {
                id: 'kangxi-river-regression',
                level: { en: 'Beginner', zh: '初级' },
                title: { en: 'The river reports reach the throne', zh: '黄河奏报送进御书房' },
                methodId: 'Multiple Linear Regression',
                hook: {
                    en: 'The river works are under review. One memorial blames floods; another points to days when transport was interrupted. You need to understand which recorded factors predict grain-transport delays.',
                    zh: '朝廷正在复核河工。一本奏折称水患是主因，另一本则强调漕运中断的天数。你要判断哪些记录因素能预测粮运延误。'
                },
                scene: {
                    en: 'In this historical-fiction episode, you have awakened as the Kangxi Emperor. Jin Fu’s river proposal is on the table. The historical setting is real; the small teaching dataset below is simulated and is not presented as a Qing archival table.',
                    zh: '这一集是基于史实背景的架空短剧：你醒来成了康熙皇帝，案上摆着靳辅的治河方案。历史背景有据可查；下面用于练习的小型数据表是模拟数据，不冒充清代档案原表。'
                },
                dataLabel: { en: 'Simulated county-year teaching data', zh: '模拟的府县—年份教学数据' },
                data: [
                    { label: { en: 'Flood reports', zh: '水患奏报数' }, value: '1, 2, 1, 3, 2, 4' },
                    { label: { en: 'Canal interruption days', zh: '漕运中断天数' }, value: '2, 3, 5, 6, 8, 9' },
                    { label: { en: 'Grain-transport delay days', zh: '粮运延误天数' }, value: '3, 6, 7, 11, 12, 17' }
                ],
                question: {
                    prompt: {
                        en: 'The outcome is transport-delay days. The analysis considers both flood-report count and interruption days as predictors. Which listed method fits?',
                        zh: '结果变量是粮运延误天数，分析同时考察水患奏报数和漕运中断天数两个预测变量。网站列出的方法中，哪一种适合？'
                    },
                    options: ['Simple Linear Regression', 'Multiple Linear Regression', 'Logistic Regression'],
                    correct: 'Multiple Linear Regression'
                },
                explanation: {
                    en: 'Multiple linear regression models one continuous outcome using multiple predictors. In this teaching example, the model can estimate how each recorded predictor relates to delay while accounting for the other predictor. The simulated values are for method practice, not a claim about exact historical measurements.',
                    zh: '多元线性回归用多个预测变量解释一个连续结果。在这个教学例子里，模型可以估计每个记录因素与延误的关系，同时考虑另一个预测变量。这里的模拟数值只用于练方法，不代表精确历史测量。'
                },
                decision: {
                    en: 'The model suggests transport interruption deserves attention, but the memorials disagree about which river section caused it. You order a closer comparison of the maps before approving the next stage of work.',
                    zh: '模型提示漕运中断值得重点关注，但几份奏报对问题河段说法不一。你决定先让河臣复核河图，再批下一阶段的河工。'
                }
            }
        ]
    }
];
