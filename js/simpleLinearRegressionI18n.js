(function () {
    const translations = {
        'Simple Linear Regression Tutorial - Progressive Learning': '简单线性回归教程 - 渐进式学习',
        'Back to Hub': '返回方法主页',
        'Back': '返回',
        'Go back': '返回上一页',
        'Share': '分享',
        'Link copied!': '链接已复制！',
        'Simple Linear Regression Tutorial': '简单线性回归教程',
        'Unable to share this tutorial. Please copy the page URL.': '暂时无法分享此教程，请手动复制页面链接。',
        'Level 1: Beginner': '第 1 级：初级',
        'Level 2: Intermediate': '第 2 级：中级',
        'Level 3: Advanced': '第 3 级：进阶',
        'Level 4: Master': '第 4 级：精通',
        '📈 Simple Linear Regression': '📈 简单线性回归',
        'Progressive Learning Journey - Master Each Level to Continue!': '循序渐进的学习之旅——完成每一级后继续前进！',
        'LEVEL 1: BEGINNER': '第 1 级：初级', 'LEVEL 2: INTERMEDIATE': '第 2 级：中级',
        'LEVEL 3: ADVANCED': '第 3 级：进阶', 'LEVEL 4: MASTER': '第 4 级：精通',
        '🎯 What is Linear Regression?': '🎯 什么是线性回归？',
        "Imagine you're trying to predict something based on something else. Like predicting:": '想象一下，你想根据一项信息预测另一项结果，例如：',
        '🏠 House price based on size': '🏠 根据房屋面积预测房价',
        '📊 Test scores based on study hours': '📊 根据学习时长预测考试成绩',
        '💰 Salary based on years of experience': '💰 根据工作年限预测薪资',
        'Linear regression': '线性回归',
        'finds the': '会寻找一条',
        '"best fitting straight line"': '“最符合数据的直线”',
        'through your data points. This line helps you make predictions!': '穿过数据点。这条直线可以帮助你进行预测！',
        '☕ Real Example: Test Score vs Study Hours': '☕ 实例：考试成绩与学习时长',
        'Scenario:': '情境：', "You're tracking how study hours affect test performance.": '你正在记录学习时长与考试表现之间的关系。',
        'Data collected:': '收集到的数据：',
        '2 hours → 65% score': '学习 2 小时 → 得分 65%', '4 hours → 72% score': '学习 4 小时 → 得分 72%',
        '6 hours → 78% score': '学习 6 小时 → 得分 78%', '8 hours → 85% score': '学习 8 小时 → 得分 85%',
        '10 hours → 92% score': '学习 10 小时 → 得分 92%',
        '🎮 Interactive Demo: Create Your Regression Line!': '🎮 互动演示：绘制你的回归线！',
        'Click "Add Random Point" to add data, then calculate the best fit line!': '点击“添加随机点”加入数据，然后计算拟合直线！',
        'Add Random Point': '添加随机点', 'Clear All': '清空所有点', 'Calculate Best Fit Line': '计算拟合直线',
        'The "best fit line" minimizes the total distance between all points and the line itself. Think of it as finding the most "fair" line that represents all your data!': '“拟合直线”会尽量缩小所有数据点与直线之间的总体距离。可以把它想成一条最能公平代表全部数据的直线！',
        '🎓 Level 1 Test: Understanding Linear Regression Basics': '🎓 第 1 级测验：理解线性回归基础',
        'Complete this test to unlock Level 2!': '完成测验以解锁第 2 级！',
        'Question 1:': '问题 1：', 'Question 2:': '问题 2：', 'Question 3:': '问题 3：',
        'What does linear regression help us do?': '线性回归可以帮助我们做什么？',
        'Make predictions based on data patterns': '根据数据模式进行预测', 'Create random data points': '创建随机数据点',
        'Delete outliers automatically': '自动删除离群值',
        'The "best fit line" in linear regression:': '线性回归中的“拟合直线”会：',
        'Always passes through all data points': '始终经过所有数据点',
        'Minimizes the distance between points and the line': '尽量缩小数据点与直线之间的距离', 'Is always horizontal': '始终是一条水平线',
        'Add at least 5 points in the interactive demo above and calculate the regression line to answer: Did you see a line appear after calculation?': '请在上方的互动演示中至少添加 5 个点并计算回归线，然后回答：计算后是否出现了一条直线？',
        'Yes, I completed the demo': '是，我完成了演示', 'No, not yet': '还没有',
        'Submit Test': '提交测验', '🚀 Continue to Level 2: Intermediate': '🚀 继续前往第 2 级：中级',
        '🧮 The Math Behind the Magic': '🧮 背后的数学原理',
        'Every straight line can be described by a simple equation:': '每条直线都可以用一个简单的方程表示：',
        'What do these mean?': '这些符号分别代表什么？',
        "= what we're predicting (test score)": '= 我们要预测的结果（考试成绩）',
        '= what we know (study hours)': '= 已知信息（学习时长）', '= slope (how steep the line is)': '= 斜率（直线的倾斜程度）',
        '= y-intercept (score with 0 hours)': '= y 轴截距（学习时长为 0 时的成绩）',
        'In statistics, we write it as:': '在统计学中，我们通常写作：',
        'Same thing, fancier notation! β₀ is the intercept and β₁ is the slope.': '表达的是同一件事，只是使用了更正式的符号！β₀ 是截距，β₁ 是斜率。',
        '📚 Study Hours Example Math': '📚 学习时长实例的计算',
        'For study hours vs test score, the equation might look like:': '学习时长与考试成绩的方程可能如下：',
        'Interpretation:': '解释：', 'β₀ = 50 means with 0 hours study, you\'d score around 50%': 'β₀ = 50 表示学习 0 小时的预测成绩约为 50%',
        'β₁ = 4.2 means each hour of study adds 4.2 points to your score': 'β₁ = 4.2 表示学习时长每增加 1 小时，预测成绩平均增加 4.2 分',
        '🎮 Play with Slope and Intercept': '🎮 调整斜率和截距',
        'Adjust the sliders to see how slope and intercept affect the line!': '拖动滑块，观察斜率和截距如何改变直线！',
        'Slope (m):': '斜率（m）：', 'Intercept (b):': '截距（b）：', 'Current Equation:': '当前方程：',
        '<strong>Slope tells you the relationship:</strong> If study hours increase by 1, how much does the test score increase? That\'s your slope!': '<strong>斜率描述变量间的关系：</strong>学习时长每增加 1 小时，考试成绩会增加多少？这就是斜率！',
        '🎓 Level 2 Test: Understanding the Equation': '🎓 第 2 级测验：理解方程',
        'Complete this test to unlock Level 3!': '完成测验以解锁第 3 级！',
        "In the equation y = mx + b, what does 'm' represent?": '在方程 y = mx + b 中，m 代表什么？',
        'The slope of the line': '直线的斜率', 'The y-intercept': 'y 轴截距', 'The x value': 'x 的值',
        'If the equation is y = 3x + 10, what is y when x = 5?': '如果方程是 y = 3x + 10，那么 x = 5 时 y 等于多少？',
        'Using the sliders above, create a line with slope = 2 and intercept = 10. What does this line represent?': '使用上方滑块将斜率设为 2、截距设为 10。这条直线表示什么？',
        'For every 1 unit increase in x, y increases by 2, starting at y = 10 when x = 0': 'x 每增加 1，y 就增加 2；当 x = 0 时，y = 10',
        'A horizontal line at y = 2': 'y = 2 的水平线', 'A vertical line at x = 10': 'x = 10 的垂直线',
        '🚀 Continue to Level 3: Advanced': '🚀 继续前往第 3 级：进阶',
        '🎯 How Good is Your Line? (R² Score)': '🎯 你的直线拟合得有多好？（R²）',
        'Not all lines are created equal! We need a way to measure how well our line fits the data. Enter:': '直线的拟合效果各不相同！我们需要一种方法来衡量直线与数据的贴合程度：',
        'R² (R-squared)': 'R²（决定系数）', 'What\'s a Residual?': '什么是残差？',
        'A': '一个', 'is the distance between an actual point and the predicted point on the line. It\'s how much we "missed" by!': '是实际数据点与直线上预测点之间的差值，也就是预测偏离了多少！',
        '📚 Understanding Residuals': '📚 理解残差',
        'If a student studied 6 hours and scored 78%, but our line predicts 75%:': '如果一名学生学习了 6 小时，实际得分为 78%，而直线预测为 75%：',
        'Residual = Actual - Predicted = 78% - 75% = 3%': '残差 = 实际值 − 预测值 = 78% − 75% = 3%',
        'A small residual means our prediction was close! Large residuals mean poor predictions.': '残差较小，说明预测较准确；残差较大，说明预测偏差较大。',
        '🎮 Visualize Residuals': '🎮 观察残差', 'Generate datasets and see how R² measures the fit quality:': '生成不同数据集，观察 R² 如何衡量拟合效果：',
        '🌟 Generate Good Fit (High R²)': '🌟 生成良好拟合（R² 较高）', '⚠️ Generate Medium Fit': '⚠️ 生成中等拟合',
        '❌ Generate Poor Fit (Low R²)': '❌ 生成较差拟合（R² 较低）',
        'Understanding R² Values:': '理解 R² 的取值：',
        '🌟 Excellent fit! Very strong linear relationship - points are very close to the line': '🌟 拟合极佳！线性关系很强，数据点非常接近直线',
        '✅ Good fit! Strong relationship - most points near the line': '✅ 拟合良好！关系较强，大多数数据点靠近直线',
        '⚠️ Moderate fit - Some linear relationship exists but with notable scatter': '⚠️ 拟合中等——存在一定线性关系，但数据点较分散',
        '❌ Poor fit - Weak or no linear relationship, points far from line': '❌ 拟合较差——线性关系较弱或不存在，数据点离直线较远',
        'R² tells you what percentage of the variation in y is explained by x. An R² of 0.75 means 75% of the variation is explained by your model. The other 25% is due to other factors!': 'R² 表示模型解释了 y 变异的多少比例。R² = 0.75 意味着模型解释了 75% 的样本变异，其余 25% 与其他因素有关。',
        '🎓 Level 3 Test: Understanding Model Quality': '🎓 第 3 级测验：理解模型质量',
        'Complete this test to unlock Level 4!': '完成测验以解锁第 4 级！',
        'What does a residual represent?': '残差代表什么？', 'The difference between actual and predicted values': '实际值与预测值之差',
        'The slope of the line': '直线的斜率', 'The total number of data points': '数据点总数',
        'An R² value of 0.85 means:': 'R² = 0.85 表示：', '85% of the variation in y is explained by x': 'y 的变异中有 85% 可由 x 解释',
        'The model is 85% wrong': '模型有 85% 的错误', 'There are 85 data points': '共有 85 个数据点',
        'Use the buttons above to generate different datasets. Which has the highest R²?': '使用上方按钮生成不同的数据集。哪个数据集的 R² 最高？',
        'Good Fit dataset': '良好拟合数据集', 'Medium Fit dataset': '中等拟合数据集', 'Poor Fit dataset': '较差拟合数据集',
        '🚀 Continue to Level 4: Master': '🚀 继续前往第 4 级：精通',
        '🧙‍♂️ The Mathematics of Finding the Best Line': '🧙‍♂️ 寻找最佳直线的数学原理',
        'How does the computer actually find the "best" line? It uses': '计算机如何找到“最佳”直线？它使用',
        'Ordinary Least Squares (OLS)': '普通最小二乘法（OLS）',
        'a method that minimizes the sum of squared residuals.': '，通过最小化残差平方和来确定直线。',
        'The Formulas:': '公式：', 'Where x̄ and ȳ are the means (averages) of x and y values.': '其中 x̄ 和 ȳ 分别是 x 值和 y 值的平均数。',
        '🎮 Calculate Regression Step-by-Step': '🎮 一步一步计算回归结果',
        'Let\'s calculate regression using our study hours example!': '让我们用学习时长的例子来计算回归结果！',
        'Key Assumptions of Linear Regression:': '线性回归的主要假设：', 'Linearity:': '线性：',
        'The relationship between X and Y is linear': 'X 与 Y 之间呈线性关系', 'Independence:': '独立性：',
        'Observations are independent of each other': '各个观测值彼此独立', 'Homoscedasticity:': '方差齐性：',
        'Variance of residuals is constant': '残差的方差保持恒定', 'Normality:': '正态性：',
        'Residuals are normally distributed': '残差服从正态分布', 'Pro Tip:': '提示：',
        'Always check these assumptions! If they\'re violated, your predictions might be unreliable. Use visualizations and statistical tests to verify.': '请检查这些假设！如果假设不成立，预测结果可能不可靠。可以使用图表和统计检验进行验证。',
        '🎓 Final Master Test: Advanced Concepts': '🎓 最终测验：进阶概念',
        'Complete this test to finish your journey!': '完成测验，结束学习之旅！',
        'What does "Ordinary Least Squares" minimize?': '“普通最小二乘法”会最小化什么？',
        'The number of data points': '数据点的数量', 'The sum of squared residuals': '残差平方和', 'The slope value': '斜率的数值',
        'In the formula β₁ = Σ((xᵢ - x̄)(yᵢ - ȳ)) / Σ(xᵢ - x̄)², what does x̄ represent?': '在公式 β₁ = Σ((xᵢ - x̄)(yᵢ - ȳ)) / Σ(xᵢ - x̄)² 中，x̄ 代表什么？',
        'The maximum x value': 'x 的最大值', 'The first x value': '第一个 x 值', 'The mean (average) of x values': 'x 值的平均数',
        'Why is it important to check the assumptions of linear regression?': '为什么检查线性回归假设很重要？',
        'To make the calculations faster': '为了加快计算', 'To ensure predictions are reliable and the model is appropriate': '为了确保预测可靠且模型适用',
        'To increase the R² value': '为了提高 R² 值', 'Submit Final Test': '提交最终测验',
        '🎓 Complete Your Journey!': '🎓 完成学习之旅！', '🎓 Congratulations!': '🎓 恭喜完成！',
        'You\'ve completed the entire Progressive Linear Regression Journey!': '你已完成全部线性回归进阶学习！',
        'You\'ve mastered:': '你已经掌握：', '✅ Basic concepts of linear regression': '✅ 线性回归的基本概念',
        '✅ The mathematical equation (y = mx + b)': '✅ 数学方程（y = mx + b）', '✅ Model quality evaluation (R²)': '✅ 模型质量评估（R²）',
        '✅ Advanced calculations (OLS method)': '✅ 进阶计算（OLS 法）',
        'Keep practicing and exploring. The best way to learn is by doing! 🚀': '继续练习与探索。动手实践是最好的学习方式！🚀',
        '🔄 Restart Journey': '🔄 重新开始', '←': '←'
        ,'Data Points': '数据点', 'X Value': 'X 值', 'Y Value': 'Y 值',
        'Study Hours vs Test Score': '学习时长与考试成绩', 'Study Hours': '学习时长', 'Test Score (%)': '考试成绩（%）',
        'Best Fit Line': '拟合直线', 'Your Line': '你的直线', 'Calculated Regression Line': '计算得到的回归线',
        'Regression Results:': '回归结果：', 'Equation: y =': '方程：y =', 'Slope (m):': '斜率（m）：',
        'Intercept (b):': '截距（b）：', 'R² Score:': 'R²：', '% of variation explained': '的变异由模型解释',
        'Fit Quality:': '拟合质量：', 'Excellent fit!': '拟合极佳！', 'Good - Strong Linear Relationship': '良好——线性关系较强',
        'Moderate - Some Linear Relationship': '中等——存在一定线性关系', 'Poor - Weak Linear Relationship': '较差——线性关系较弱',
        'Please add at least 2 points!': '请至少添加 2 个数据点！', 'Please answer all questions!': '请回答所有问题！',
        '🎉 Perfect! You\'ve mastered Level 1! Click the continue button below to proceed.': '🎉 太棒了！你已掌握第 1 级内容！点击下方按钮继续。',
        '🎉 Excellent! You understand the equation! Click continue to proceed.': '🎉 很好！你已经理解这个方程！点击继续前进。',
        '🎉 Outstanding! You understand model quality! Ready for the final level?': '🎉 出色！你已经理解模型质量！准备好进入最后一级了吗？',
        '🎉 CONGRATULATIONS! You\'ve mastered Linear Regression! Click below to complete your journey!': '🎉 恭喜！你已掌握线性回归！点击下方按钮完成学习之旅！',
        '❌ Not quite right. Review the material and try again!': '❌ 还不完全正确。复习一下内容再试试！',
        '❌ Not quite right. Let\'s review:': '❌ 还不完全正确。我们来复习一下：',
        '❌ Review the concepts:': '❌ 请复习这些概念：', '❌ Almost there! Review:': '❌ 就差一点了！请复习：',
        'Question 1: Linear regression helps make predictions based on patterns.': '问题 1：线性回归可以根据数据模式进行预测。',
        'Question 2: The best fit line minimizes distances to points.': '问题 2：拟合直线会尽量缩小与数据点之间的距离。',
        'Question 3: Try the interactive demo above!': '问题 3：试试上方的互动演示！',
        'Question 1: m is the slope!': '问题 1：m 是斜率！', 'Question 2: y = 3(5) + 10 = 15 + 10 = 25': '问题 2：y = 3(5) + 10 = 15 + 10 = 25',
        'Question 3: Slope tells how much y changes per unit of x.': '问题 3：斜率表示 x 每增加一个单位时 y 的变化量。',
        'Question 1: Residual = Actual - Predicted': '问题 1：残差 = 实际值 − 预测值',
        'Question 2: R² = 0.85 means 85% of variation is explained': '问题 2：R² = 0.85 表示模型解释了 85% 的变异',
        'Question 3: Good Fit has the highest R²!': '问题 3：良好拟合数据集的 R² 最高！',
        'Question 1: OLS minimizes sum of squared residuals': '问题 1：OLS 会最小化残差平方和',
        'Question 2: x̄ is the mean of x values': '问题 2：x̄ 是 x 值的平均数',
        'Question 3: Assumptions ensure reliable predictions': '问题 3：检查假设有助于确保预测可靠',
        'Step-by-Step Calculation:': '逐步计算：', 'Step 1: Calculate Means': '第 1 步：计算平均数',
        'Step 2: Calculate Slope (β₁)': '第 2 步：计算斜率（β₁）', 'Step 3: Calculate Intercept (β₀)': '第 3 步：计算截距（β₀）',
        'Data Points:': '数据点：', 'Numerator =': '分子 =', 'Denominator =': '分母 =',
        'Final Equation:': '最终方程：', 'Test Score =': '考试成绩 =', 'Interpretation:': '解释：',
        'Each hour of study adds about': '学习时长每增加 1 小时，成绩平均增加约', 'points to your score!': '分。',
        'Model Quality (R²):': '模型质量（R²）：', 'Excellent fit!': '拟合极佳！',
        'hours': '小时', 'points per hour': '分/小时', 'Results (': '结果（', ' fit):': '拟合）：'
        ,'Level 1: Beginner': '第 1 级：初级', 'Level 2: Intermediate': '第 2 级：中级',
        'Level 3: Advanced': '第 3 级：进阶', 'Level 4: Master': '第 4 级：精通',
        'Click "Add Random Point" to add data, then calculate the best fit line!': '点击“添加随机点”加入数据，然后计算拟合直线！',
        'Create random data points': '创建随机数据点', 'Data collected:': '收集到的数据：',
        'Every straight line can be described by a simple equation:': '每条直线都可以用一个简单的方程表示：',
        'The relationship between X and Y is linear': 'X 与 Y 之间呈线性关系',
        'The total number of data points': '数据点总数', 'The difference between actual and predicted values': '实际值与预测值之差',
        'The first x value': '第一个 x 值', 'The maximum x value': 'x 的最大值', 'The mean (average) of x values': 'x 值的平均数',
        'The model is 85% wrong': '模型有 85% 的错误', 'There are 85 data points': '共有 85 个数据点',
        'The slope value': '斜率的数值', 'The x value': 'x 的值', 'The y-intercept': 'y 轴截距',
        'The slope of the line': '直线的斜率', 'The number of data points': '数据点的数量',
        'The sum of squared residuals': '残差平方和', 'Always passes through all data points': '始终经过所有数据点',
        'Is always horizontal': '始终是一条水平线', 'A horizontal line at y = 2': 'y = 2 的水平线',
        'A vertical line at x = 10': 'x = 10 的垂直线',
        'Not all lines are created equal! We need a way to measure how well our line fits the data. Enter:': '直线的拟合效果各不相同！我们需要一种方法来衡量直线与数据的贴合程度：',
        'R² = 1 - (Sum of Squared Residuals / Total Sum of Squares)': 'R² = 1 −（残差平方和 / 总离差平方和）',
        'R² tells you what percentage of the variation in y is explained by x. An R² of 0.75 means 75% of the variation is explained by your model. The other 25% is due to other factors!': 'R² 表示模型解释了 y 变异的多少比例。R² = 0.75 意味着模型解释了 75% 的样本变异，其余 25% 与其他因素有关。',
        'A small residual means our prediction was close! Large residuals mean poor predictions.': '残差较小，说明预测较准确；残差较大，说明预测偏差较大。',
        'Same thing, fancier notation! β₀ is the intercept and β₁ is the slope.': '表达的是同一件事，只是使用了更正式的符号！β₀ 是截距，β₁ 是斜率。',
        'Always check these assumptions! If they\'re violated, your predictions might be unreliable. Use visualizations and statistical tests to verify.': '请检查这些假设！如果假设不成立，预测结果可能不可靠。可以使用图表和统计检验进行验证。',
        'Keep practicing and exploring. The best way to learn is by doing! 🚀': '继续练习与探索。动手实践是最好的学习方式！🚀',
        'The "best fit line" minimizes the total distance between all points and the line itself. Think of it as finding the most "fair" line that represents all your data!': '“拟合直线”会尽量缩小所有数据点与直线之间的总体距离。可以把它想成一条最能公平代表全部数据的直线！',
        'How does the computer actually find the "best" line? It uses': '计算机如何找到“最佳”直线？它使用',
        'Ordinary Least Squares (OLS)': '普通最小二乘法（OLS）', '- a method that minimizes the sum of squared residuals.': '——通过最小化残差平方和来确定直线。',
        'is the distance between an actual point and the predicted point on the line. It\'s how much we "missed" by!': '是实际数据点与直线上预测点之间的差值，也就是预测偏离了多少！',
        'R² = 0-0.4': 'R² = 0–0.4', 'R² = 0.5-0.7': 'R² = 0.5–0.7', 'R² = 0.85-0.94': 'R² = 0.85–0.94',
        'R² = 0.95-1.0': 'R² = 0.95–1.0', '85% of the variation in y is explained by x': 'y 的变异中有 85% 可由 x 解释',
        'Points are scattered moderately around the line.': '数据点在直线周围有一定程度的分散。',
        'Points are far from the line - poor predictions! 📉': '数据点离直线较远，预测效果较差！📉',
        'fit': '拟合', 'Good Fit': '良好拟合', 'Medium Fit': '中等拟合', 'Poor Fit': '较差拟合',
        'X Value': 'X 值', 'Y Value': 'Y 值', 'Study Hours': '学习时长', 'Test Score (%)': '考试成绩（%）'
    };

    window.regressionLanguage = SiteI18n.contentLanguage();
    window.regressionText = function (en, zh) { return SiteI18n.text({ en: en, zh: zh }); };

    function translateTextNode(node) {
        const original = node.nodeValue;
        const trimmed = original.trim();
        if (!trimmed) return;
        let translated = trimmed;
        if (window.regressionLanguage === 'zh') {
            if (translations[trimmed]) translated = translations[trimmed];
            else Object.keys(translations).filter(key => key.length > 3).sort((a, b) => b.length - a.length)
                .forEach(key => { translated = translated.replaceAll(key, translations[key]); });
        }
        if (translated !== trimmed) node.nodeValue = original.replace(trimmed, translated);
    }

    window.refreshRegressionLanguage = function () {
        SiteI18n.setLanguage(SiteI18n.getLanguage());
        window.regressionLanguage = SiteI18n.contentLanguage();
        document.documentElement.lang = SiteI18n.getLanguage();
        document.title = window.regressionLanguage === 'zh'
            ? translations['Simple Linear Regression Tutorial - Progressive Learning']
            : 'Simple Linear Regression Tutorial - Progressive Learning';
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (node.parentElement && node.parentElement.closest('script, style')) continue;
            // Restore English from the source string before applying the selected language.
            const current = node.nodeValue.trim();
            let englishText = current;
            Object.entries(translations).filter(([, value]) => value.length > 3).sort((a, b) => b[1].length - a[1].length)
                .forEach(([english, chinese]) => { englishText = englishText.replaceAll(chinese, english); });
            if (englishText !== current) node.nodeValue = node.nodeValue.replace(current, englishText);
            translateTextNode(node);
        }
        document.querySelectorAll('.mobile-level-label').forEach(label => {
            const languageLabel = `${SiteI18n.getLanguage()}Label`;
            label.textContent = label.dataset[languageLabel] || label.dataset.enLabel;
        });
        const shareButton = document.getElementById('regression-share-btn');
        if (shareButton) shareButton.setAttribute('aria-label', window.regressionLanguage === 'zh' ? '分享教程' : 'Share tutorial');
        const backButton = document.getElementById('regression-back-btn');
        if (backButton) backButton.setAttribute('aria-label', window.regressionLanguage === 'zh' ? '返回上一页' : 'Go back');
        if (window.updateRegressionChartLanguage) window.updateRegressionChartLanguage();
        document.querySelectorAll('.level-indicator').forEach((indicator, index) => {
            indicator.setAttribute('aria-label', window.regressionLanguage === 'zh' ? `第 ${index + 1} 级` : `Level ${index + 1}`);
        });
    };

    const observer = new MutationObserver(function (mutations) {
        if (window.regressionLanguage !== 'zh') return;
        mutations.forEach(function (mutation) {
            if (mutation.type === 'characterData') translateTextNode(mutation.target);
            mutation.addedNodes.forEach(function (added) {
                if (added.nodeType === Node.TEXT_NODE) translateTextNode(added);
                else if (added.nodeType === Node.ELEMENT_NODE) {
                    const walker = document.createTreeWalker(added, NodeFilter.SHOW_TEXT);
                    let node;
                    while ((node = walker.nextNode())) translateTextNode(node);
                }
            });
        });
    });
    observer.observe(document.documentElement, { childList: true, characterData: true, subtree: true });

    document.addEventListener('DOMContentLoaded', function () {
        window.refreshRegressionLanguage();
        document.getElementById('regression-language-btn').addEventListener('click', function () {
            SiteI18n.toggleLanguage();
            window.refreshRegressionLanguage();
        });
    });
})();
