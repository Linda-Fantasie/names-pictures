// 主题数据
const THEMES = {
    '生活场所': ['超市', '医院', '公园'],
    '校园生活': ['学校', '图书馆'],
    '交通出行': ['火车站'],
    '家庭生活': ['厨房'],
    '动物世界': ['动物园']
};

// 主题详细信息
const THEME_DETAILS = {
    '超市': {
        titles: ['《走进超市》', '《快乐购物》', '《超市探险》'],
        vocabulary: {
            roles: ['收银员 shōu yín yuán', '顾客 gù kè', '保安 bǎo ān'],
            items: ['货架 huò jià', '推车 tuī chē', '苹果 píng guǒ', '牛奶 niú nǎi',
                    '面包 miàn bāo', '收银台 shōu yín tái', '购物袋 gòu wù dài',
                    '价签 jià qiān', '冷藏柜 lěng cáng guì', '购物车 gòu wù chē', '零食 líng shí'],
            environment: ['出口 chū kǒu', '入口 rù kǒu', '指示牌 zhǐ shì pái', '灯 dēng', '墙 qiáng']
        }
    },
    '医院': {
        titles: ['《小小医生》', '《医院的一天》', '《健康守护》'],
        vocabulary: {
            roles: ['医生 yī shēng', '护士 hù shi', '病人 bìng rén'],
            items: ['病床 bìng chuáng', '药 yào', '注射器 zhù shè qì', '听诊器 tīng zhěn qì',
                    '体温计 tǐ wēn jì', '病历 bìng lì', '口罩 kǒu zhào', '消毒液 xiāo dú yè',
                    '医疗车 yī liáo chē'],
            environment: ['挂号处 guà hào chù', '药房 yào fáng', '急诊室 jí zhěn shì', '等候区 děng hòu qū']
        }
    },
    '公园': {
        titles: ['《公园游玩记》', '《快乐的一天》', '《美丽的公园》'],
        vocabulary: {
            roles: ['老人 lǎo rén', '小朋友 xiǎo péng yǒu', '环卫工 huán wèi gōng'],
            items: ['滑梯 huá tī', '秋千 qiū qiān', '长椅 cháng yǐ', '垃圾桶 lā jī tǒng'],
            environment: ['草坪 cǎo píng', '花朵 huā duǒ', '大树 dà shù', '小鸟 xiǎo niǎo',
                         '小路 xiǎo lù', '湖泊 hú pō', '小桥 xiǎo qiáo', '凉亭 liáng tíng',
                         '路灯 lù dēng', '石头 shí tou', '蝴蝶 hú dié']
        }
    },
    '学校': {
        titles: ['《我的学校》', '《校园生活》', '《快乐上学》'],
        vocabulary: {
            roles: ['老师 lǎo shī', '同学 tóng xué', '校长 xiào zhǎng'],
            items: ['课桌 kè zhuō', '黑板 hēi bǎn', '书包 shū bāo', '铅笔 qiān bǐ'],
            environment: ['教室 jiào shì', '操场 cāo chǎng', '旗杆 qí gān', '图书馆 tú shū guǎn',
                         '食堂 shí táng', '校门 xiào mén', '走廊 zǒu láng', '窗户 chuāng hù', '校服 xiào fú']
        }
    },
    '图书馆': {
        titles: ['《书的海洋》', '《安静阅读》', '《图书馆奇妙日》'],
        vocabulary: {
            roles: ['管理员 guǎn lǐ yuán', '读者 dú zhě'],
            items: ['图书 tú shū', '书架 shū jià', '桌子 zhuō zi', '椅子 yǐ zi',
                    '台灯 tái dēng', '书签 shū qiān', '字典 zì diǎn', '借书卡 jiè shū kǎ',
                    '电脑 diàn nǎo', '报纸 bào zhǐ', '杂志 zá zhì', '还书箱 huán shū xiāng'],
            environment: ['阅读区 yuè dú qū', '安静标志 ān jìng biāo zhì']
        }
    },
    '火车站': {
        titles: ['《火车之旅》', '《出发去旅行》', '《火车站的一天》'],
        vocabulary: {
            roles: ['站长 zhàn zhǎng', '乘务员 chéng wù yuán', '乘客 chéng kè'],
            items: ['火车 huǒ chē', '车票 chē piào', '行李 xíng li', '时刻表 shí kè biǎo'],
            environment: ['站台 zhàn tái', '检票口 jiǎn piào kǒu', '候车室 hòu chē shì',
                         '指示屏 zhǐ shì píng', '铁轨 tiě guǐ', '信号灯 xìn hào dēng',
                         '安检 ān jiǎn', '广播 guǎng bō', '长椅 cháng yǐ', '出站口 chū zhàn kǒu']
        }
    },
    '厨房': {
        titles: ['《妈妈的小厨房》', '《美食天地》', '《厨房帮手》'],
        vocabulary: {
            roles: ['厨师 chú shī', '妈妈 mā ma'],
            items: ['炉灶 lú zào', '锅 guō', '碗 wǎn', '筷子 kuài zi', '勺子 sháo zi',
                    '菜板 cài bǎn', '刀 dāo', '冰箱 bīng xiāng', '微波炉 wēi bō lú',
                    '水槽 shuǐ cáo', '调料 tiáo liào', '围裙 wéi qún', '抹布 mā bù', '餐具 cān jù'],
            environment: ['垃圾桶 lā jī tǒng']
        }
    },
    '动物园': {
        titles: ['《动物朋友》', '《动物园探险》', '《奇妙动物世界》'],
        vocabulary: {
            roles: ['饲养员 sì yǎng yuán', '游客 yóu kè'],
            items: ['大象 dà xiàng', '猴子 hóu zi', '老虎 lǎo hǔ', '狮子 shī zi',
                    '熊猫 xióng māo', '长颈鹿 cháng jǐng lù', '企鹅 qǐ é', '袋鼠 dài shǔ',
                    '斑马 bān mǎ', '鸟类 niǎo lèi', '蛇 shé', '鳄鱼 è yú', '海豚 hǎi tún'],
            environment: ['笼子 lóng zi', '水池 shuǐ chí', '假山 jiǎ shān', '树木 shù mù']
        }
    }
};

// 应用状态
let appState = {
    selectedCategory: null,
    selectedTheme: null,
    selectedTitle: null,
    apiKey: null,
    isGenerating: false
};

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // 加载API密钥
    loadApiKey();

    // 绑定事件
    bindEvents();

    // 初始化分类按钮
    renderCategoryButtons();

    // 检查API密钥并显示相应界面
    checkApiKeyStatus();
}

function bindEvents() {
    // API密钥相关
    document.getElementById('save-api-key').addEventListener('click', saveApiKey);
    document.getElementById('toggle-api-key').addEventListener('click', toggleApiKeyVisibility);
    document.getElementById('toggle-api-section').addEventListener('click', toggleApiSection);

    // 生成按钮
    document.getElementById('generate-btn').addEventListener('click', generateNewspaper);

    // 下载和新生成按钮
    document.getElementById('download-btn').addEventListener('click', downloadImage);
    document.getElementById('new-generate-btn').addEventListener('click', resetToStart);

    // 提示词预览
    document.getElementById('toggle-prompt').addEventListener('click', togglePromptPreview);
}

function loadApiKey() {
    const savedKey = localStorage.getItem('nanoBananaApiKey');
    if (savedKey) {
        appState.apiKey = savedKey;
        document.getElementById('api-key').value = savedKey;
    }
}

function saveApiKey() {
    const apiKey = document.getElementById('api-key').value.trim();
    if (apiKey) {
        localStorage.setItem('nanoBananaApiKey', apiKey);
        appState.apiKey = apiKey;
        showMessage('API密钥已保存', 'success');
        checkApiKeyStatus();
    } else {
        showMessage('请输入有效的API密钥', 'error');
    }
}

function toggleApiKeyVisibility() {
    const input = document.getElementById('api-key');
    const button = document.getElementById('toggle-api-key');

    if (input.type === 'password') {
        input.type = 'text';
        button.textContent = '隐藏';
    } else {
        input.type = 'password';
        button.textContent = '显示';
    }
}

// 添加折叠功能
function toggleApiSection() {
    const apiSection = document.getElementById('api-key-section');
    const toggleBtn = document.getElementById('toggle-api-section');

    apiSection.classList.toggle('collapsed');
    toggleBtn.textContent = apiSection.classList.contains('collapsed') ? '▶' : '▼';
}

function checkApiKeyStatus() {
    const apiSection = document.getElementById('api-key-section');
    const themeSection = document.getElementById('theme-selection-section');
    const statusValue = document.getElementById('status-value');
    const apiKeyInput = document.getElementById('api-key');
    const toggleBtn = document.getElementById('toggle-api-section');

    if (appState.apiKey) {
        // API密钥已设置
        statusValue.textContent = '已设置';
        statusValue.className = 'status-value set';
        apiKeyInput.value = appState.apiKey;

        // 显示API密钥区域，显示主题选择区域
        apiSection.style.display = 'block';
        themeSection.style.display = 'block';

        // 可选：自动折叠API密钥区域以节省空间
        // apiSection.classList.add('collapsed');
        // toggleBtn.textContent = '▶';
    } else {
        // API密钥未设置
        statusValue.textContent = '未设置';
        statusValue.className = 'status-value unset';

        // 显示API密钥区域，隐藏主题选择区域
        apiSection.style.display = 'block';
        themeSection.style.display = 'none';

        // 确保API密钥区域是展开的
        apiSection.classList.remove('collapsed');
        toggleBtn.textContent = '▼';
    }
}

function renderCategoryButtons() {
    const container = document.getElementById('category-buttons');
    container.innerHTML = '';

    Object.keys(THEMES).forEach(category => {
        const button = document.createElement('button');
        button.className = 'btn';
        button.textContent = category;
        button.addEventListener('click', () => selectCategory(category));
        container.appendChild(button);
    });
}

function selectCategory(category) {
    appState.selectedCategory = category;
    appState.selectedTheme = null;
    appState.selectedTitle = null;

    // 更新按钮状态
    document.querySelectorAll('#category-buttons .btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // 显示主题选择
    renderThemeButtons(category);
    document.getElementById('theme-step').style.display = 'block';
    document.getElementById('title-step').style.display = 'none';
    document.getElementById('generate-section').style.display = 'none';
}

function renderThemeButtons(category) {
    const container = document.getElementById('theme-buttons');
    container.innerHTML = '';

    THEMES[category].forEach(theme => {
        const button = document.createElement('button');
        button.className = 'btn';
        button.textContent = theme;
        button.addEventListener('click', () => selectTheme(theme));
        container.appendChild(button);
    });
}

function selectTheme(theme) {
    appState.selectedTheme = theme;
    appState.selectedTitle = null;

    // 更新按钮状态
    document.querySelectorAll('#theme-buttons .btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // 显示标题选择
    renderTitleButtons(theme);
    document.getElementById('title-step').style.display = 'block';
    document.getElementById('generate-section').style.display = 'none';
}

function renderTitleButtons(theme) {
    const container = document.getElementById('title-buttons');
    container.innerHTML = '';

    THEME_DETAILS[theme].titles.forEach(title => {
        const button = document.createElement('button');
        button.className = 'btn';
        button.textContent = title;
        button.addEventListener('click', () => selectTitle(title));
        container.appendChild(button);
    });
}

function selectTitle(title) {
    appState.selectedTitle = title;

    // 更新按钮状态
    document.querySelectorAll('#title-buttons .btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // 显示生成按钮
    document.getElementById('generate-section').style.display = 'block';
}

async function generateNewspaper() {
    if (!appState.selectedTheme || !appState.selectedTitle) {
        showMessage('请选择主题和标题', 'error');
        return;
    }

    appState.isGenerating = true;

    // 显示进度
    document.getElementById('progress-section').style.display = 'block';
    document.getElementById('progress-text').textContent = '正在创建任务...';

    let retryCount = 0;
    const maxRetries = 3;

    while (retryCount < maxRetries) {
        try {
            // 生成提示词
            const prompt = generatePrompt(appState.selectedTheme, appState.selectedTitle);
            console.log(`Generated prompt (attempt ${retryCount + 1}):`, prompt);

            // 显示提示词预览
            document.getElementById('prompt-preview').style.display = 'block';
            document.getElementById('prompt-content').textContent = prompt;

            // 创建任务
            document.getElementById('progress-text').textContent = `正在生成图片，请稍候... (尝试 ${retryCount + 1}/${maxRetries})`;
            const imageUrl = await callAPI(prompt);
            console.log(`Image generated successfully (attempt ${retryCount + 1}):`, imageUrl);

            // 显示结果
            showResult(imageUrl);
            return; // 成功则退出

        } catch (error) {
            console.error(`生成失败 (尝试 ${retryCount + 1}):`, error);
            retryCount++;

            if (retryCount >= maxRetries) {
                showMessage('生成失败: ' + error.message, 'error');
                document.getElementById('progress-section').style.display = 'none';
                // 显示重试按钮
                if (confirm('生成失败，是否重试？')) {
                    retryCount = 0; // 重置重试次数
                    continue;
                } else {
                    break;
                }
            } else {
                // 等待一段时间后重试
                await new Promise(resolve => setTimeout(resolve, 2000));
            }
        }
    }

    appState.isGenerating = false;
}

function generatePrompt(theme, title) {
    const vocabulary = THEME_DETAILS[theme].vocabulary;

    // 格式化词汇列表
    const vocabularyList = `**1. 核心角色与设施：**
${vocabulary.roles.join('\n')}

**2. 常见物品/工具：**
${vocabulary.items.join('\n')}

**3. 环境与装饰：**
${vocabulary.environment.join('\n')}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*`;

    // 使用提示词模板
    return `请生成一张儿童识字小报《${theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：${title}
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${theme} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

${vocabularyList}

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
}

async function callAPI(prompt) {
    console.log('Creating task with prompt...');
    const requestData = {
        model: 'nano-banana-pro',
        input: {
            prompt: prompt,
            image_input: [],
            aspect_ratio: '3:4',
            resolution: '2K',
            output_format: 'png'
        }
    };
    console.log('Request data:', requestData);

    const response = await fetch('https://api.kie.ai/api/v1/jobs/createTask', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${appState.apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestData)
    });

    // 处理HTTP错误状态
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('Create task response:', data);

    if (data.code !== 200) {
        throw new Error(data.msg || '创建任务失败');
    }

    const taskId = data.data.taskId;
    console.log('Task created with ID:', taskId);

    // 轮询任务状态
    return await pollTaskStatus(taskId);
}

async function pollTaskStatus(taskId) {
    return new Promise((resolve, reject) => {
        const pollInterval = setInterval(async () => {
            try {
                const response = await fetch(
                    `https://api.kie.ai/api/v1/jobs/recordInfo?taskId=${taskId}`,
                    {
                        headers: {
                            'Authorization': `Bearer ${appState.apiKey}`
                        }
                    }
                );

                // 处理HTTP错误状态
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }

                const data = await response.json();

                if (data.code !== 200) {
                    clearInterval(pollInterval);
                    reject(new Error(data.msg || '查询失败'));
                    return;
                }

                const taskInfo = data.data;

                // 添加日志
                console.log('Task status:', taskInfo.state, taskInfo);

                if (taskInfo.state === 'success') {
                    clearInterval(pollInterval);
                    const result = JSON.parse(taskInfo.resultJson);
                    console.log('Generated image URLs:', result.resultUrls);
                    resolve(result.resultUrls[0]);
                } else if (taskInfo.state === 'fail') {
                    clearInterval(pollInterval);
                    reject(new Error(taskInfo.failMsg || '生成失败'));
                }
                // 继续等待其他状态（waiting、processing）

            } catch (error) {
                console.error('Polling error:', error);
                // 如果是网络错误，继续尝试，其他错误则停止
                if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
                    console.log('Network error, continuing to poll...');
                } else {
                    clearInterval(pollInterval);
                    reject(error);
                }
            }
        }, 1000); // 改为每1秒查询一次

        // 增加超时时间到5分钟
        setTimeout(() => {
            clearInterval(pollInterval);
            reject(new Error('请求超时，请稍后重试（超时时间：5分钟）'));
        }, 300000); // 300秒 = 5分钟
    });
}

function showResult(imageUrl) {
    // 隐藏进度
    document.getElementById('progress-section').style.display = 'none';

    // 显示结果
    const resultImage = document.getElementById('result-image');

    // 添加错误处理
    resultImage.onerror = function() {
        console.error('Failed to load image:', imageUrl);
        showMessage('图片加载失败，请尝试重新生成', 'error');
        // 可以尝试添加时间戳参数避免缓存问题
        const newUrl = imageUrl + (imageUrl.includes('?') ? '&' : '?') + 't=' + Date.now();
        console.log('Trying with new URL:', newUrl);
        resultImage.src = newUrl;
    };

    resultImage.onload = function() {
        console.log('Image loaded successfully');
        document.getElementById('result-section').style.display = 'block';
        // 滚动到结果区域
        document.getElementById('result-section').scrollIntoView({ behavior: 'smooth' });
    };

    // 设置图片URL
    console.log('Setting image URL:', imageUrl);
    resultImage.src = imageUrl;

    // 填充结果信息
    document.getElementById('result-theme').textContent = appState.selectedTheme;
    document.getElementById('result-title').textContent = appState.selectedTitle;
    document.getElementById('result-time').textContent = new Date().toLocaleString();
}

function downloadImage() {
    const imageUrl = document.getElementById('result-image').src;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `识字小报_${appState.selectedTheme}_${Date.now()}.png`;
    link.click();
}

function resetToStart() {
    // 重置状态
    appState.selectedCategory = null;
    appState.selectedTheme = null;
    appState.selectedTitle = null;

    // 重置UI
    document.querySelectorAll('.btn.active').forEach(btn => {
        btn.classList.remove('active');
    });

    document.getElementById('theme-step').style.display = 'none';
    document.getElementById('title-step').style.display = 'none';
    document.getElementById('generate-section').style.display = 'none';
    document.getElementById('result-section').style.display = 'none';
    document.getElementById('prompt-preview').style.display = 'none';

    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function togglePromptPreview() {
    const content = document.getElementById('prompt-content');
    if (content.style.display === 'none') {
        content.style.display = 'block';
    } else {
        content.style.display = 'none';
    }
}

function showMessage(message, type) {
    // 简单的消息提示，可以使用toast或alert
    if (type === 'error') {
        alert('错误: ' + message);
    } else {
        console.log(message);
    }
}