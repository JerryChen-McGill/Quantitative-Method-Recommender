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
                dialogue: [
                    { speaker: { en: 'Zhou Yu', zh: '周屿' }, text: { en: 'I keep hearing that one personality type has it easy. I want to know what is actually related to two people choosing to stay in touch.', zh: '我总听人说，某种性格的人更容易找到对象。我想知道，究竟哪些因素和双方都愿意继续联系有关。' } },
                    { speaker: { en: 'Anqi · Friend', zh: '安琪 · 朋友' }, text: { en: 'The study asks both people separately whether they want another conversation. Nobody is ranked, and the responses are anonymous.', zh: '这项研究会分别询问双方是否愿意再聊一次。数据匿名，也不会给任何人排名。' } },
                    { speaker: { en: 'Zhou Yu', zh: '周屿' }, text: { en: 'The outcome is yes or no. We also have shared-interest scores, conversation comfort, and how many social events people attended.', zh: '结果是“是”或“否”。我们还记录了共同兴趣评分、交流舒适度，以及参加社交活动的次数。' } },
                    { speaker: { en: 'Anqi · Friend', zh: '安琪 · 朋友' }, text: { en: 'Several predictors, one binary outcome. Which method should we use to study this?', zh: '多个预测变量，一个二分类结果。该用哪种方法来分析？' } }
                ],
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
                analysisResult: {
                    en: 'Simulated model output: conversation comfort OR = 1.74, p = .003; shared-interest score OR = 1.38, p = .02; event count OR = 1.05, p = .48. These are practice values, not findings about real students.',
                    zh: '模拟模型结果：交流舒适度 OR = 1.74，p = .003；共同兴趣评分 OR = 1.38，p = .02；活动次数 OR = 1.05，p = .48。这些是练习数据，不是对真实学生的研究结论。'
                },
                interpretationQuestion: { en: 'Which interpretation is supported by this model?', zh: '这个模型支持哪种解释？' },
                interpretationOptions: [
                    { id: 'correct', label: { en: 'Comfort is associated with higher odds of mutual follow-up, controlling for the other listed predictors; this is not proof of cause.', zh: '控制其他预测变量后，交流舒适度与更高的双向后续联系胜算相关；这不能证明因果。' } },
                    { id: 'cause', label: { en: 'Improving comfort will definitely cause a relationship to form.', zh: '提高交流舒适度一定会导致两个人建立关系。' } },
                    { id: 'destiny', label: { en: 'The model can determine whether Zhou Yu personally will find a partner.', zh: '这个模型能判断周屿本人一定能不能找到对象。' } }
                ],
                finalChoice: {
                    prompt: { en: 'How will you respond to Zhou Yu?', zh: '你准备怎样回应周屿？' },
                    options: [
                        { label: { en: 'Share the group-level associations and remind him they are not a formula for an individual.', zh: '告诉他群体层面的相关结果，并说明这不是个人脱单公式。' }, response: { en: 'Zhou Yu decides to try a small shared-interest gathering because it sounds comfortable to him, not because the model guarantees an outcome.', zh: '周屿决定试试自己觉得自在的兴趣活动；他是按自己的意愿选择，而不是把模型当成结果保证。' } },
                        { label: { en: 'Tell him to copy the profile with the highest predicted probability.', zh: '让他照着预测概率最高的人设改变自己。' }, response: { en: 'Anqi points out that the model describes associations in a group; it is not a template for a person.', zh: '安琪提醒你，模型描述的是群体中的关联，不是要求某个人照着改变的模板。' } }
                    ]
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
