// Sample lessons use only methods already listed in decisionTreeMultiLang.js.
// Historical practice values are illustrative and are not presented as archival statistics.
const learningSeriesData = [
    {
        id: 'campus-experience',
        title: { en: 'Campus Experience Officer', zh: '校园体验官' },
        tagline: {
            en: 'Investigate campus life and propose concrete improvements.',
            zh: '调查校园日常体验，推动具体改进。'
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
                dialogue: [
                    { speaker: { en: 'Maya · Student Union', zh: '许岚 · 学生会' }, text: { en: 'We have one week before the committee decides where to improve lunch service. Everyone says their own line is fine.', zh: '校务委员会一周后就要讨论午餐服务改进。每家食堂都说自己排队没问题。' } },
                    { speaker: { en: 'Dining Manager', zh: '餐饮经理' }, text: { en: 'I can tell you which one feels busiest, but that is not enough to choose where the pilot should go.', zh: '我能凭感觉说哪家最忙，但只靠感觉，不足以决定先在哪家试点。' } },
                    { speaker: { en: 'You · Campus Experience Officer', zh: '你 · 校园体验官' }, text: { en: 'The survey team recorded waiting time for separate lunch visits at three cafeterias. The outcome is minutes, and there are three independent groups.', zh: '调查组记录了三家食堂不同就餐者的等候时间。结果是连续的分钟数，分成三个独立组。' } },
                    { speaker: { en: 'Maya · Student Union', zh: '许岚 · 学生会' }, text: { en: 'Then tell us which analysis can compare those three average waits. We need to take a defensible answer to the committee.', zh: '那你来判断，哪种分析能比较这三家食堂的平均等候时间。我们要带着站得住脚的结论去开会。' } }
                ],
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
                analysisResult: {
                    en: 'Practice output: F(2, 15) = 89.4, p < .001. Sample means: North Hall 8.35 minutes, Central Hall 12.30, West Hall 10.05.',
                    zh: '练习结果：F(2, 15) = 89.4，p < .001。样本均值：北区食堂 8.35 分钟，中心食堂 12.30 分钟，西区食堂 10.05 分钟。'
                },
                interpretationQuestion: { en: 'What does this ANOVA result support?', zh: '这个 ANOVA 结果支持什么结论？' },
                interpretationOptions: [
                    { id: 'correct', label: { en: 'At least one mean wait differs; this result alone does not identify which pair.', zh: '至少有一家食堂的平均等候时间不同；仅凭这个结果不能确定具体哪两家不同。' } },
                    { id: 'all', label: { en: 'All three cafeterias differ from one another.', zh: '三家食堂两两之间都存在差异。' } },
                    { id: 'none', label: { en: 'The cafeterias have the same mean wait.', zh: '三家食堂的平均等候时间相同。' } }
                ],
                finalChoice: {
                    prompt: { en: 'What should you take to the committee?', zh: '你准备向校务委员会提交哪项结论？' },
                    options: [
                        { label: { en: 'Pilot a shorter queue process at Central Hall, which had the highest sample mean, and report that the overall means differed.', zh: '先在样本平均等候时间最高的中心食堂试行缩短队伍流程，并说明总体均值存在差异。' }, response: { en: 'Maya adds Central Hall to the pilot plan and keeps the conclusion within what the ANOVA supports.', zh: '许岚把中心食堂列入试点计划，并把结论限定在 ANOVA 支持的范围内。' } },
                        { label: { en: 'Announce that all three cafeterias are statistically different.', zh: '宣布三家食堂两两之间都存在统计差异。' }, response: { en: 'The committee asks for evidence the current analysis does not provide. You revise the claim before the meeting.', zh: '委员会追问目前分析并未提供的证据。你在会议前收窄了结论。' } }
                    ]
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
            en: 'Follow Zhou Yu as he tests his ideas about dating and finding a partner.',
            zh: '跟着周屿检验他关于恋爱和脱单的各种猜想。'
        },
        accent: 'relationship',
        scenes: [
            {
                id: 'single-conversation-comfort-slr',
                learningMode: 'four-level',
                level: { en: 'Beginner · four levels', zh: '初级 · 四个 Level' },
                title: { en: 'Does meeting more people make conversation easier?', zh: '多认识人，真的会更容易聊得自在吗？' },
                methodId: 'Simple Linear Regression',
                hook: {
                    en: 'One focused task for Zhou Yu: examine whether social opportunities are linearly associated with conversation comfort.',
                    zh: '周屿收到一项具体任务：检验社交机会的多少，是否与交流舒适度呈线性关系。'
                },
                brief: {
                    en: 'Zhou Yu is curious why he is still single. A friend says, “Just go to more events.” Instead of treating that as a universal rule, Zhou Yu wants to examine one narrower question: among students who are open to meeting someone, is the number of low-pressure social events attended in the past month associated with how comfortable they felt in a new conversation? Use the four levels below to analyze the same fictional dataset and write a careful conclusion.',
                    zh: '周屿很好奇自己为什么还单身。朋友说：“多参加活动就好了。”他不想把这句话当成普遍规律，而是先检验一个更具体的问题：在愿意认识新朋友的学生中，上个月参加低压力社交活动的次数，是否与他们在新对话中的自在程度有关？请用下面四个 Level 分析同一份虚构数据，并写出谨慎的结论。'
                },
                predictor: { en: 'X · social events attended last month', zh: 'X · 上个月参加低压力社交活动的次数' },
                outcome: { en: 'Y · mean conversation-comfort score (0–10)', zh: 'Y · 平均交流舒适度评分（0–10）' },
                dataset: [
                    { id: 'S01', x: 1, y: 3 }, { id: 'S02', x: 2, y: 7 },
                    { id: 'S03', x: 3, y: 4 }, { id: 'S04', x: 4, y: 8 },
                    { id: 'S05', x: 5, y: 4 }, { id: 'S06', x: 6, y: 8 },
                    { id: 'S07', x: 7, y: 6 }, { id: 'S08', x: 8, y: 10 },
                    { id: 'S09', x: 9, y: 6 }, { id: 'S10', x: 10, y: 9 }
                ],
                model: { intercept: 4, slope: 0.454545, rSquared: 0.3514 },
                levels: [
                    {
                        title: { en: 'See the pattern', zh: '看见数据关系' },
                        badge: { en: 'LEVEL 1 · BEGINNER', zh: 'LEVEL 1 · 初级' },
                        lesson: {
                            en: 'Simple linear regression uses one predictor X to estimate a continuous outcome Y with a straight line. First inspect the scatterplot: do the points tend to rise, fall, or show no clear linear direction?',
                            zh: '简单线性回归用一个预测变量 X，通过一条直线估计连续结果 Y。先看散点图：点整体上升、下降，还是看不出明确的线性方向？'
                        },
                        interaction: 'trend',
                        prompt: { en: 'What broad pattern do these points show?', zh: '这些数据点整体呈现什么趋势？' },
                        options: [
                            { id: 'positive', label: { en: 'A positive linear trend', zh: '正向线性趋势' } },
                            { id: 'negative', label: { en: 'A negative linear trend', zh: '负向线性趋势' } },
                            { id: 'none', label: { en: 'No visible direction', zh: '看不出方向' } }
                        ],
                        correct: 'positive',
                        feedback: {
                            en: 'The points tend upward overall. A fitted line summarizes this pattern; it does not prove that attending events causes comfort to rise.',
                            zh: '数据点整体向上。拟合线可以概括这种趋势，但不能证明参加活动会导致交流舒适度提高。'
                        }
                    },
                    {
                        title: { en: 'Read the equation', zh: '读懂回归方程' },
                        badge: { en: 'LEVEL 2 · INTERMEDIATE', zh: 'LEVEL 2 · 中级' },
                        lesson: {
                            en: 'The fitted line is ŷ = 4.00 + 0.45X. The slope describes the estimated change in Y for a one-unit increase in X. Use the slider to see a prediction at different event counts.',
                            zh: '拟合线为 ŷ = 4.00 + 0.45X。斜率表示 X 每增加一个单位时，Y 的预测均值如何变化。拖动滑块，查看不同活动次数对应的预测值。'
                        },
                        interaction: 'prediction',
                        prompt: { en: 'Which interpretation of the slope is best?', zh: '下面哪种斜率解释最合适？' },
                        options: [
                            { id: 'correct', label: { en: 'Each additional event is associated with about 0.45 points higher predicted comfort, on average.', zh: '平均而言，每多参加一次活动，预测的交流舒适度约高 0.45 分。' } },
                            { id: 'causal', label: { en: 'Each event causes every student’s comfort score to rise by 0.45.', zh: '每参加一次活动，就会使每位学生的舒适度提高 0.45 分。' } },
                            { id: 'intercept', label: { en: 'The score must be 4.00 for every student who attends no events.', zh: '没有参加活动的学生，评分一定都是 4.00。' } }
                        ],
                        correct: 'correct',
                        feedback: {
                            en: 'The slope describes an average association in this sample. It is not a guaranteed change for an individual and does not establish causation.',
                            zh: '斜率描述的是样本中的平均关联，不是对某个个体的保证，也不能单独说明因果。'
                        }
                    },
                    {
                        title: { en: 'Judge the fit', zh: '判断模型拟合' },
                        badge: { en: 'LEVEL 3 · ADVANCED', zh: 'LEVEL 3 · 高级' },
                        lesson: {
                            en: 'For this practice dataset, R² = 0.35. R² summarizes the share of sample variation in Y accounted for by the fitted linear model. It does not tell us why Zhou Yu is single.',
                            zh: '这份练习数据的 R² = 0.35。R² 概括拟合模型解释了样本中多少 Y 的变异；它不能解释周屿为什么单身。'
                        },
                        interaction: 'r-squared',
                        prompt: { en: 'What does R² = 0.35 mean here?', zh: '这里的 R² = 0.35 应该怎样理解？' },
                        options: [
                            { id: 'correct', label: { en: 'About 35% of the observed variation in conversation-comfort scores is accounted for by this fitted line in the sample.', zh: '在这份样本中，这条拟合线解释了交流舒适度评分约 35% 的变异。' } },
                            { id: 'people', label: { en: '35% of students will find a partner if they attend more events.', zh: '只要多参加活动，就有 35% 的学生会找到对象。' } },
                            { id: 'quality', label: { en: 'The predictions are 35% accurate for every student.', zh: '这个模型对每位学生的预测都准确 35%。' } }
                        ],
                        correct: 'correct',
                        feedback: {
                            en: 'R² is about variation in the outcome within the sample. It is not a success rate, a causal effect, or an individual prediction guarantee.',
                            zh: 'R² 说的是样本中结果变量的变异，不是脱单成功率、因果效应，也不是对个人预测的保证。'
                        }
                    },
                    {
                        title: { en: 'Calculate and report', zh: '计算并形成结论' },
                        badge: { en: 'LEVEL 4 · MASTER', zh: 'LEVEL 4 · 精通' },
                        lesson: {
                            en: 'Ordinary Least Squares chooses the line that minimizes the sum of squared residuals. For these data, x̄ = 5.5, ȳ = 6.5, Sxx = 82.5, and Sxy = 37.5. So β₁ = Sxy/Sxx = 0.455 and β₀ = ȳ − β₁x̄ = 4.00.',
                            zh: '普通最小二乘法（OLS）选择一条使残差平方和最小的直线。此数据中 x̄ = 5.5、ȳ = 6.5、Sxx = 82.5、Sxy = 37.5。因此 β₁ = Sxy/Sxx = 0.455，β₀ = ȳ − β₁x̄ = 4.00。'
                        },
                        interaction: 'ols',
                        prompt: { en: 'Using β₁ = Sxy / Sxx, what slope do these data give (rounded to two decimals)?', zh: '使用 β₁ = Sxy / Sxx，这组数据的斜率是多少（四舍五入到小数点后两位）？' },
                        options: [
                            { id: 'correct', label: { en: '0.45 comfort-score points per event', zh: '每次活动对应 0.45 个舒适度评分点' } },
                            { id: 'intercept', label: { en: '4.00 comfort-score points per event', zh: '每次活动对应 4.00 个舒适度评分点' } },
                            { id: 'r2', label: { en: '0.35 comfort-score points per event', zh: '每次活动对应 0.35 个舒适度评分点' } }
                        ],
                        correct: 'correct',
                        feedback: {
                            en: 'β₁ = 37.5 / 82.5 = 0.45, and β₀ = 6.5 − 0.45 × 5.5 = 4.00, so ŷ = 4.00 + 0.45X. Before inference, check linearity, independent observations, roughly constant residual variance, and residual normality. The sample shows an association; it does not explain why Zhou Yu is single or show that events cause a relationship.',
                            zh: 'β₁ = 37.5 / 82.5 = 0.45，β₀ = 6.5 − 0.45 × 5.5 = 4.00，因此 ŷ = 4.00 + 0.45X。进行推断前，要检查线性、观测独立、残差方差大致恒定，以及残差正态性。样本呈现的是关联，不能解释周屿单身的原因，也不能证明参加活动会带来恋爱关系。'
                        }
                    }
                ]
            }
        ]
    },
    {
        id: 'kangxi',
        title: { en: 'Reborn as the Kangxi Emperor', zh: '重生之我在康熙朝当皇帝' },
        tagline: {
            en: 'Become Kangxi and face decisions about river works, war, and taxation.',
            zh: '成为康熙，在河工、军政与赋税中做出选择。'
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
                dialogue: [
                    { speaker: { en: 'Jin Fu · River Commissioner', zh: '靳辅 · 河道总督' }, text: { en: 'Your Majesty, flood reports and interrupted canal traffic have both delayed grain shipments. The memorials disagree about which factor matters most.', zh: '皇上，水患奏报与漕运中断都伴随着粮运延误。各地奏折对哪个因素影响最大，意见不一。' } },
                    { speaker: { en: 'Court Minister', zh: '朝臣' }, text: { en: 'If we focus on one cause alone, we may spend the treasury and still leave the delay unexplained.', zh: '若只盯着一个原因，可能花了国库银两，却仍解释不了粮运为何延误。' } },
                    { speaker: { en: 'You · Kangxi', zh: '你 · 康熙' }, text: { en: 'The teaching table records delay days alongside flood reports and canal interruption days. I need to consider both predictors together.', zh: '这份教学数据同时记录了粮运延误天数、水患奏报数和漕运中断天数。我需要同时考察两个预测因素。' } },
                    { speaker: { en: 'Jin Fu · River Commissioner', zh: '靳辅 · 河道总督' }, text: { en: 'Then choose the method that fits one continuous outcome and more than one predictor.', zh: '那就请皇上判断：一个连续结果、多个预测因素，适合用哪种方法？' } }
                ],
                dataLabel: { en: 'Variables in a simulated 60-row teaching dataset', zh: '60 条模拟教学数据中的变量' },
                data: [
                    { label: { en: 'Outcome', zh: '结果变量' }, value: { en: 'Grain-transport delay days (continuous)', zh: '粮运延误天数（连续变量）' } },
                    { label: { en: 'Predictor 1', zh: '预测变量 1' }, value: { en: 'Flood-report count', zh: '水患奏报数' } },
                    { label: { en: 'Predictor 2', zh: '预测变量 2' }, value: { en: 'Canal interruption days', zh: '漕运中断天数' } }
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
                analysisResult: {
                    en: 'Simulated model output: canal interruption days, b = 1.2, p = .02; flood-report count, b = 0.4, p = .31; R² = .68. The teaching example is illustrative, not a reconstruction of exact Qing statistics.',
                    zh: '模拟模型结果：漕运中断天数 b = 1.2，p = .02；水患奏报数 b = 0.4，p = .31；R² = .68。本教学例子用于演示，不是对清代精确统计数字的复原。'
                },
                interpretationQuestion: { en: 'How should the coefficient for canal interruption days be read?', zh: '漕运中断天数的回归系数应该怎样解释？' },
                interpretationOptions: [
                    { id: 'correct', label: { en: 'Holding flood-report count constant, one more interruption day is associated with 1.2 more predicted delay days in this simulated model.', zh: '在水患奏报数相同的情况下，模拟模型中漕运每多中断一天，预测的粮运延误天数平均多 1.2 天。' } },
                    { id: 'cause', label: { en: 'One interruption day always causes exactly 1.2 days of delay in every county.', zh: '每次漕运中断一天，都会在每个府县精确造成 1.2 天延误。' } },
                    { id: 'only', label: { en: 'The flood-report count has no relationship to delay in every historical setting.', zh: '在所有历史情境中，水患奏报数都与粮运延误无关。' } }
                ],
                finalChoice: {
                    prompt: { en: 'What do you order next?', zh: '你决定下一步下什么旨？' },
                    options: [
                        { label: { en: 'Ask for a more detailed river map and route-level transport records before approving the next stage.', zh: '批复下一阶段前，命人补交更详细的河图和分河段漕运记录。' }, response: { en: 'Jin Fu accepts the order. The next episode begins when the maps arrive—and disagree.', zh: '靳辅领旨。下一集从新河图送到御前、而图上说法彼此矛盾时开始。' } },
                        { label: { en: 'Treat the simulated coefficient as proof that one policy will solve the delay.', zh: '把模拟系数当作证据，认定某一项政策必然解决延误。' }, response: { en: 'The court reminds you that the figures were simulated for learning. You request real historical reports before making the decision.', zh: '朝臣提醒你，这些数值是教学模拟数据。你决定先调阅实际奏报，再做政策决断。' } }
                    ]
                },
                decision: {
                    en: 'The model suggests transport interruption deserves attention, but the memorials disagree about which river section caused it. You order a closer comparison of the maps before approving the next stage of work.',
                    zh: '模型提示漕运中断值得重点关注，但几份奏报对问题河段说法不一。你决定先让河臣复核河图，再批下一阶段的河工。'
                }
            }
        ]
    }
];
