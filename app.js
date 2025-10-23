// app.js
const ZHIPU_API_CONFIG = {
    apiKey: '23a013bd05594a00ae7ea6a56fbb7153.0McdsQfhSxEvydPD',
    apiUrl: 'https://open.bigmodel.cn/api/paas/v4/chat/completions'
};

// 应用数据
const appData = {
    // 用户信息
    userName: '王子豪',
    
    // 药品数据
    medications: [
        {
            id: 1,
            name: '阿司匹林肠溶片',
            expiryDate: '2024-08-15',
            daysUntilExpiry: 28,
            type: 'tablet',
            dosage: '一次1片，一日1次',
            symptoms: '预防心血管疾病'
        },
        {
            id: 2,
            name: '头孢克肟胶囊',
            expiryDate: '2025-03-20',
            daysUntilExpiry: 256,
            type: 'capsule',
            dosage: '一次1粒，一日2次',
            symptoms: '细菌感染'
        },
        {
            id: 3,
            name: '胰岛素注射液',
            expiryDate: '2024-07-25',
            daysUntilExpiry: 7,
            type: 'injection',
            dosage: '一次10单位，一日1次',
            symptoms: '糖尿病'
        },
        {
            id: 4,
            name: '布洛芬缓释胶囊',
            expiryDate: '2023-11-15',
            daysUntilExpiry: -150,
            type: 'capsule',
            dosage: '一次1粒，疼痛时服用',
            symptoms: '疼痛、发热'
        }
    ],
    
    // 家庭成员数据
    familyMembers: [
        {
            id: 1,
            name: '父亲',
            age: 65,
            conditions: '高血压',
            allergies: '青霉素'
        },
        {
            id: 2,
            name: '母亲',
            age: 62,
            conditions: '糖尿病',
            allergies: ''
        },
        {
            id: 3,
            name: '儿子',
            age: 8,
            conditions: '',
            allergies: '海鲜'
        },
        {
            id: 4,
            name: '女儿',
            age: 5,
            conditions: '',
            allergies: ''
        }
    ],

    // 用药提醒数据
    reminders: [
        {
            id: 1,
            medicationId: 1,
            memberId: 1,
            medicationName: '阿司匹林肠溶片',
            memberName: '父亲',
            time: '08:00',
            dosage: '1片',
            repeat: 'daily',
            active: true,
            nextReminder: '2024-07-20 08:00',
            notes: '早餐后服用'
        },
        {
            id: 2,
            medicationId: 2,
            memberId: 2,
            medicationName: '头孢克肟胶囊',
            memberName: '母亲',
            time: '12:00',
            dosage: '1粒',
            repeat: 'daily',
            active: true,
            nextReminder: '2024-07-20 12:00',
            notes: '饭后服用，避免空腹'
        },
        {
            id: 3,
            medicationId: 3,
            memberId: 1,
            medicationName: '胰岛素注射液',
            memberName: '父亲',
            time: '18:00',
            dosage: '10单位',
            repeat: 'daily',
            active: true,
            nextReminder: '2024-07-20 18:00',
            notes: '晚餐前30分钟注射'
        },
        {
            id: 4,
            medicationId: 4,
            memberId: 2,
            medicationName: '布洛芬缓释胶囊',
            memberName: '母亲',
            time: '20:00',
            dosage: '1粒',
            repeat: 'weekly',
            active: true,
            nextReminder: '2024-07-20 20:00',
            notes: '关节疼痛时服用'
        },
        {
            id: 5,
            medicationId: 1,
            memberId: 3,
            medicationName: '阿司匹林肠溶片',
            memberName: '儿子',
            time: '09:00',
            dosage: '半片',
            repeat: 'once',
            active: true,
            nextReminder: '2024-07-21 09:00',
            notes: '发烧时服用'
        }
    ],

    // 健康档案数据
    healthRecords: [
        {
            id: 1,
            memberId: 1,
            memberName: '父亲',
            date: '2024-07-15',
            type: 'vital',
            title: '血压测量',
            value: '120/80',
            unit: 'mmHg',
            notes: '血压正常，继续保持'
        },
        {
            id: 2,
            memberId: 1,
            memberName: '父亲',
            date: '2024-07-10',
            type: 'medical',
            title: '感冒就诊',
            description: '上呼吸道感染，开药治疗',
            doctor: '张医生',
            hospital: '市人民医院',
            notes: '注意休息，多喝水'
        },
        {
            id: 3,
            memberId: 2,
            memberName: '母亲',
            date: '2024-07-12',
            type: 'vital',
            title: '血糖测量',
            value: '5.8',
            unit: 'mmol/L',
            notes: '血糖控制良好'
        },
        {
            id: 4,
            memberId: 2,
            memberName: '母亲',
            date: '2024-07-05',
            type: 'medical',
            title: '糖尿病复查',
            description: '定期复查，调整用药',
            doctor: '李医生',
            hospital: '中心医院',
            notes: '继续控制饮食'
        },
        {
            id: 5,
            memberId: 3,
            memberName: '儿子',
            date: '2024-07-18',
            type: 'vital',
            title: '体温测量',
            value: '36.8',
            unit: '℃',
            notes: '体温正常'
        }
    ],

    // 提醒数据
    alerts: [
        {
            id: 1,
            title: '胰岛素注射液即将过期',
            description: '该药品将于7天后过期，请及时处理',
            type: 'danger'
        },
        {
            id: 2,
            title: '父亲 - 降压药用药提醒',
            description: '今天下午2点需要服用降压药',
            type: ''
        },
        {
            id: 3,
            title: '母亲 - 降糖药库存不足',
            description: '降糖药剩余量不足3天，请及时补充',
            type: ''
        },
        {
            id: 4,
            title: '用药记录已同步',
            description: '您昨日的用药记录已成功同步到健康档案',
            type: 'success'
        }
    ],
    
    // 智能用药顾问
    symptoms: '',
    selectedMember: 1,
    recommendations: [],
    diagnosis: '',
    
    // 新药品数据
    newMedication: {
        name: '',
        expiryDate: '',
        type: 'tablet'
    },
    
    // 新家庭成员数据
    newMember: {
        name: '',
        age: '',
        conditions: '',
        allergies: ''
    },
    
    // 常用药品
    favoriteMedications: [1, 2],
    
    // 标签状态
    activeTab: 'all',
    activeModule: 'dashboard'
};

const zhipuAPI = {
    
    callStats: {
        count: 0,
        lastCall: 0,
        retryCount: 0
    },


    async analyzeSymptoms(symptoms, memberInfo) {
        const now = Date.now();

        if (now - this.callStats.lastCall < 30000 && this.callStats.count >= 2) {
            throw new Error('调用频率过高，请等待30秒后再试');
        }
        
        this.callStats.count++;
        this.callStats.lastCall = now;

        try {
            console.log('🚀 调用智谱API分析症状...');
            
            const requestData = {
                model: "glm-4",
                messages: [
                    {
                        role: "system",
                        content: `你是一位专业的用药顾问。请根据用户的症状描述和家庭成员信息，提供专业的用药建议。
                        
请严格按照以下JSON格式返回数据：
{
    "diagnosis": "详细的病症分析，包括可能的原因、注意事项等",
    "recommendations": [
        {
            "name": "药品名称",
            "description": "详细的用药说明、剂量、注意事项",
            "warning": "boolean值，表示是否需要特别警告"
        }
    ]
}

请确保：
1. 诊断分析要详细专业
2. 推荐药品要具体明确
3. 考虑患者的年龄、健康状况和过敏史
4. 返回有效的JSON格式`
                    },
                    {
                        role: "user", 
                        content: `症状描述：${symptoms}
                        
患者信息：
- 年龄：${memberInfo.age}岁
- 健康状况：${memberInfo.conditions || '无慢性疾病'}
- 过敏史：${memberInfo.allergies || '无已知过敏'}

请基于以上信息提供专业的用药建议。`
                    }
                ],
                temperature: 0.7,
                max_tokens: 1500
            };

            console.log('📤 发送API请求...');
            
            // 添加随机延迟避免频率限制
            await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

            const response = await fetch(ZHIPU_API_CONFIG.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${ZHIPU_API_CONFIG.apiKey}`
                },
                body: JSON.stringify(requestData)
            });

            console.log('📥 API响应状态:', response.status);

            if (response.status === 429) {
                this.callStats.retryCount++;
                if (this.callStats.retryCount <= 3) {
                    console.log(`🔄 遇到429错误，第${this.callStats.retryCount}次重试...`);
                    // 指数退避重试
                    const delay = Math.pow(2, this.callStats.retryCount) * 1000;
                    await new Promise(resolve => setTimeout(resolve, delay));
                    return this.analyzeSymptoms(symptoms, memberInfo);
                } else {
                    throw new Error('API调用频率过高，请等待几分钟后再试');
                }
            }

            if (!response.ok) {
                const errorText = await response.text().catch(() => '无法读取错误详情');
                console.error('❌ API错误详情:', errorText);
                
                if (response.status === 401) {
                    throw new Error('API密钥无效或已过期');
                } else if (response.status === 403) {
                    throw new Error('API访问被拒绝');
                } else {
                    throw new Error(`API请求失败: ${response.status} - ${response.statusText}`);
                }
            }

            const data = await response.json();
            console.log('✅ API调用成功');
            
            // 重置重试计数
            this.callStats.retryCount = 0;
            
            return this.parseAPIResponse(data);
            
        } catch (error) {
            console.error('💥 API调用失败:', error);
            throw error;
        }
    },

    // 解析API响应
    parseAPIResponse(data) {
        try {
            if (!data.choices || !data.choices[0] || !data.choices[0].message) {
                throw new Error('API返回数据格式异常');
            }

            const content = data.choices[0].message.content;
            console.log('📝 API返回内容:', content);

            // 尝试解析JSON格式的响应
            let jsonMatch;
            try {
                jsonMatch = content.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    const parsedData = JSON.parse(jsonMatch[0]);
                    
                    // 验证必需字段
                    if (!parsedData.diagnosis || !parsedData.recommendations) {
                        throw new Error('API返回数据缺少必需字段');
                    }
                    
                    console.log('✅ JSON解析成功');
                    return parsedData;
                }
            } catch (jsonError) {
                console.log('⚠️ JSON解析失败:', jsonError);
            }

            // 如果JSON解析失败，尝试从文本中提取结构
            return this.extractFromText(content);
            
        } catch (error) {
            console.error('❌ 响应解析失败:', error);
            throw new Error('无法解析API返回的数据');
        }
    },

    // 从文本中提取结构（备用方案）
    extractFromText(content) {
        console.log('🔍 从文本中提取信息...');
        
        // 简单的文本分析来提取诊断和建议
        const lines = content.split('\n').filter(line => line.trim());
        let diagnosis = '';
        const recommendations = [];
        
        // 提取诊断信息（通常是前几行）
        for (let i = 0; i < Math.min(lines.length, 5); i++) {
            if (lines[i].length > 10) { // 只取有内容的行
                diagnosis += lines[i] + '\n';
            }
        }
        
        // 尝试提取药品推荐
        const medicineKeywords = [
            '布洛芬', '阿司匹林', '头孢', '感冒灵', '板蓝根', '维生素C', 
            '对乙酰氨基酚', '甘草片', '急支糖浆', '连花清瘟'
        ];
        
        medicineKeywords.forEach(medicine => {
            if (content.includes(medicine)) {
                recommendations.push({
                    name: medicine,
                    description: '请根据药品说明书和医生建议使用',
                    warning: medicine.includes('头孢') || medicine.includes('阿司匹林')
                });
            }
        });
        
        // 如果没有找到具体药品，添加通用建议
        if (recommendations.length === 0) {
            recommendations.push({
                name: '建议咨询医生',
                description: '请根据专业医疗建议用药',
                warning: true
            });
        }
        
        return {
            diagnosis: diagnosis || '基于症状分析，建议密切观察并及时就医。',
            recommendations: recommendations
        };
    }
};

// DOM 元素引用
const elements = {
    // 统计数据
    totalMedications: document.getElementById('total-medications'),
    expiringMedications: document.getElementById('expiring-medications'),
    todayReminders: document.getElementById('today-reminders'),
    familyMembersCount: document.getElementById('family-members-count'),
    
    // 药品列表
    allMedicationsList: document.getElementById('all-medications-list'),
    expiringMedicationsList: document.getElementById('expiring-medications-list'),
    expiredMedicationsList: document.getElementById('expired-medications-list'),
    
    // 标签
    tabs: document.querySelectorAll('.tab'),
    navItems: document.querySelectorAll('.nav-item'),
    modules: document.querySelectorAll('.module'),
    
    // 模态框
    addMedicationModal: document.getElementById('add-medication-modal'),
    addMemberModal: document.getElementById('add-member-modal'),
    
    // 表单元素
    symptomsInput: document.getElementById('symptoms-input'),
    memberSelect: document.getElementById('member-select'),
    medName: document.getElementById('med-name'),
    medExpiry: document.getElementById('med-expiry'),
    medType: document.getElementById('med-type'),
    memberName: document.getElementById('member-name'),
    memberAge: document.getElementById('member-age'),
    memberConditions: document.getElementById('member-conditions'),
    memberAllergies: document.getElementById('member-allergies'),
    
    // 按钮
    addMedicationBtn: document.getElementById('add-medication-btn'),
    addMemberBtn: document.getElementById('add-member-btn'),
    manualAddBtn: document.getElementById('manual-add-btn'),
    cameraBtn: document.getElementById('camera-btn'),
    scanBtn: document.getElementById('scan-btn'),
    analyzeBtn: document.getElementById('analyze-btn'),
    closeMedModal: document.getElementById('close-med-modal'),
    closeMemberModal: document.getElementById('close-member-modal'),
    confirmAddMed: document.getElementById('confirm-add-med'),
    confirmAddMember: document.getElementById('confirm-add-member'),
    
    // 推荐结果
    analysisResults: document.getElementById('analysis-results'),
    diagnosisContent: document.getElementById('diagnosis-content'),
    recommendationsList: document.getElementById('recommendations-list'),
    inventoryList: document.getElementById('inventory-list'),
    warningMessage: document.getElementById('warning-message'),
    
    // 家庭成员列表
    familyMembersList: document.getElementById('family-members-list'),
    
    // 提醒列表
    alertsList: document.getElementById('alerts-list'),
    
    // 新增元素引用
    todayRemindersList: document.getElementById('today-reminders-list'),
    addReminderBtn: document.getElementById('add-reminder-btn'),
    snoozeAllBtn: document.getElementById('snooze-all-btn'),
    clearExpiredBtn: document.getElementById('clear-expired-btn')
};

// 计算属性
const computed = {
    expiringMedications() {
        return appData.medications.filter(med => 
            med.daysUntilExpiry > 0 && med.daysUntilExpiry <= 30
        );
    },
    
    expiredMedications() {
        return appData.medications.filter(med => med.daysUntilExpiry <= 0);
    },
    
    todayReminders() {
        return appData.alerts.filter(alert => !alert.type || alert.type === '').length;
    },
    
    hasWarnings() {
        return appData.recommendations && appData.recommendations.some(rec => rec.warning);
    }
};

// 工具函数
const utils = {
    getMedicationIcon(med) {
        const icons = {
            tablet: 'fas fa-tablets',
            capsule: 'fas fa-capsules',
            liquid: 'fas fa-vial',
            injection: 'fas fa-syringe',
            topical: 'fas fa-hand-holding-medical'
        };
        return icons[med.type] || 'fas fa-pills';
    },
    
    getMedicationIconClass(med) {
        const classes = {
            tablet: 'bg-primary',
            capsule: 'bg-secondary',
            liquid: 'bg-warning',
            injection: 'bg-danger',
            topical: 'bg-primary'
        };
        return classes[med.type] || 'bg-primary';
    },
    
    getStatusClass(med) {
        if (med.daysUntilExpiry <= 0) return 'status-danger';
        if (med.daysUntilExpiry <= 30) return 'status-warning';
        return 'status-normal';
    },
    
    getStatusText(med) {
        if (med.daysUntilExpiry <= 0) return '已过期';
        if (med.daysUntilExpiry <= 30) return '临期';
        return '正常';
    },
    
    getMemberMedicationCount(member) {
        const counts = {1: 3, 2: 4, 3: 2, 4: 1};
        return counts[member.id] || 0;
    },
    
    getMemberMedicationStatus(member) {
        const count = utils.getMemberMedicationCount(member);
        if (count > 3) return 'status-warning';
        return 'status-normal';
    },
    
    getMedicationById(id) {
        return appData.medications.find(med => med.id === id);
    },

    getMemberById(id) {
        return appData.familyMembers.find(member => member.id === id);
    },

    formatTime(timeString) {
        const [hours, minutes] = timeString.split(':');
        return `${hours}:${minutes}`;
    },

    isToday(dateString) {
        const today = new Date().toISOString().split('T')[0];
        return dateString === today;
    }
};

// 渲染函数
const render = {
    // 更新统计数据
    updateStats() {
        elements.totalMedications.textContent = appData.medications.length;
        elements.expiringMedications.textContent = computed.expiringMedications().length;
        elements.todayReminders.textContent = computed.todayReminders();
        elements.familyMembersCount.textContent = appData.familyMembers.length;
    },
    
    // 渲染药品列表
    renderMedications() {
        // 渲染全部药品
        elements.allMedicationsList.innerHTML = '';
        appData.medications.forEach(med => {
            const li = document.createElement('li');
            li.className = 'medication-item';
            li.innerHTML = `
                <div class="medication-icon ${utils.getMedicationIconClass(med)}">
                    <i class="${utils.getMedicationIcon(med)}"></i>
                </div>
                <div class="medication-info">
                    <div class="medication-name">${med.name}</div>
                    <div class="medication-details">
                        有效期至：${med.expiryDate} | 
                        ${med.daysUntilExpiry > 0 ? `剩余：${med.daysUntilExpiry}天` : '已过期'}
                        ${med.dosage ? ` | ${med.dosage}` : ''}
                    </div>
                </div>
                <div class="medication-status ${utils.getStatusClass(med)}">
                    ${utils.getStatusText(med)}
                </div>
                <div class="medication-actions">
                    <button class="action-btn" onclick="handlers.addToFavorites(${med.id})" title="添加到常用">
                        <i class="fas fa-star"></i>
                    </button>
                </div>
            `;
            elements.allMedicationsList.appendChild(li);
        });
        
        // 渲染临期药品
        elements.expiringMedicationsList.innerHTML = '';
        computed.expiringMedications().forEach(med => {
            const li = document.createElement('li');
            li.className = 'medication-item';
            li.innerHTML = `
                <div class="medication-icon ${utils.getMedicationIconClass(med)}">
                    <i class="${utils.getMedicationIcon(med)}"></i>
                </div>
                <div class="medication-info">
                    <div class="medication-name">${med.name}</div>
                    <div class="medication-details">
                        有效期至：${med.expiryDate} | 剩余：${med.daysUntilExpiry}天
                    </div>
                </div>
                <div class="medication-status ${utils.getStatusClass(med)}">
                    ${utils.getStatusText(med)}
                </div>
            `;
            elements.expiringMedicationsList.appendChild(li);
        });
        
        // 渲染过期药品
        elements.expiredMedicationsList.innerHTML = '';
        computed.expiredMedications().forEach(med => {
            const li = document.createElement('li');
            li.className = 'medication-item';
            li.innerHTML = `
                <div class="medication-icon ${utils.getMedicationIconClass(med)}">
                    <i class="${utils.getMedicationIcon(med)}"></i>
                </div>
                <div class="medication-info">
                    <div class="medication-name">${med.name}</div>
                    <div class="medication-details">
                        有效期至：${med.expiryDate} | 已过期
                    </div>
                </div>
                <div class="medication-status ${utils.getStatusClass(med)}">
                    ${utils.getStatusText(med)}
                </div>
            `;
            elements.expiredMedicationsList.appendChild(li);
        });
    },
    
    // 渲染家庭成员列表
    renderFamilyMembers() {
        elements.familyMembersList.innerHTML = '';
        appData.familyMembers.forEach(member => {
            const div = document.createElement('div');
            div.className = 'family-member';
            div.innerHTML = `
                <div class="member-avatar">${member.name.charAt(0)}</div>
                <div class="member-info">
                    <div class="member-name">${member.name}</div>
                    <div class="member-desc">
                        ${member.age}岁${member.conditions ? '，' + member.conditions : ''}
                        ${member.allergies ? '，对' + member.allergies + '过敏' : ''}
                    </div>
                </div>
                <div class="medication-status ${utils.getMemberMedicationStatus(member)}">
                    ${utils.getMemberMedicationCount(member)}种药品
                </div>
            `;
            elements.familyMembersList.appendChild(div);
        });
    },
    
    // 渲染家庭成员选择下拉框
    renderMemberSelect() {
        elements.memberSelect.innerHTML = '';
        appData.familyMembers.forEach(member => {
            const option = document.createElement('option');
            option.value = member.id;
            option.textContent = `${member.name} (${member.age}岁${member.conditions ? '，' + member.conditions : ''})`;
            elements.memberSelect.appendChild(option);
        });
        elements.memberSelect.value = appData.selectedMember;
    },
    
    // 渲染提醒列表
    renderAlerts() {
        elements.alertsList.innerHTML = '';
        appData.alerts.forEach(alert => {
            const li = document.createElement('li');
            li.className = `alert-item ${alert.type || ''}`;
            li.innerHTML = `
                <div class="alert-title">${alert.title}</div>
                <div class="alert-desc">${alert.description}</div>
            `;
            elements.alertsList.appendChild(li);
        });
    },
    
    // 渲染推荐结果
    renderRecommendations() {
        if (appData.recommendations && appData.recommendations.length > 0) {
            elements.analysisResults.style.display = 'block';
            
            // 渲染诊断内容
            elements.diagnosisContent.textContent = appData.diagnosis;
            
            // 渲染推荐药品
            elements.recommendationsList.innerHTML = '';
            appData.recommendations.forEach(rec => {
                const li = document.createElement('li');
                li.textContent = `${rec.name} - ${rec.description}`;
                elements.recommendationsList.appendChild(li);
            });
            
            // 渲染药库匹配情况
            elements.inventoryList.innerHTML = '';
            appData.recommendations.forEach(rec => {
                const li = document.createElement('li');
                const inInventory = appData.medications.some(med => 
                    med.name.includes(rec.name) || rec.name.includes(med.name)
                );
                
                li.className = 'inventory-item';
                li.innerHTML = `
                    <span>${rec.name}</span>
                    <span class="inventory-status ${inInventory ? 'available' : 'unavailable'}">
                        ${inInventory ? '✓ 药库中有' : '✗ 药库中无'}
                    </span>
                `;
                elements.inventoryList.appendChild(li);
            });
            
            elements.warningMessage.style.display = computed.hasWarnings() ? 'block' : 'none';
        } else {
            elements.analysisResults.style.display = 'none';
        }
    },
    
    // 切换模块显示
    switchModule(moduleName) {
        appData.activeModule = moduleName;
        
        // 更新导航状态
        elements.navItems.forEach(item => {
            if (item.dataset.module === moduleName) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        
        // 显示对应模块
        elements.modules.forEach(module => {
            if (module.id === `${moduleName}-module`) {
                module.classList.add('active');
            } else {
                module.classList.remove('active');
            }
        });
    },

    // 渲染今日提醒
    renderTodayReminders() {
        const todayRemindersList = document.getElementById('today-reminders-list');
        if (!todayRemindersList) return;
        
        const todayReminders = appData.reminders.filter(reminder => 
            reminder.active
        ).slice(0, 5);
        
        if (todayReminders.length === 0) {
            todayRemindersList.innerHTML = '<div class="alert-item success">今日无用药提醒</div>';
            return;
        }
        
        todayRemindersList.innerHTML = '';
        todayReminders.forEach(reminder => {
            const div = document.createElement('div');
            div.className = 'alert-item';
            div.innerHTML = `
                <div class="alert-title">${reminder.memberName} - ${reminder.medicationName}</div>
                <div class="alert-desc">
                    时间：${reminder.time} | 剂量：${reminder.dosage}
                    ${reminder.notes ? ` | 备注：${reminder.notes}` : ''}
                </div>
                <div class="medication-actions">
                    <button class="action-btn" onclick="handlers.markReminderDone(${reminder.id})" title="标记完成">
                        <i class="fas fa-check"></i>
                    </button>
                    <button class="action-btn" onclick="handlers.snoozeReminder(${reminder.id})" title="稍后提醒">
                        <i class="fas fa-clock"></i>
                    </button>
                </div>
            `;
            todayRemindersList.appendChild(div);
        });
    },

    // 渲染提醒标签页
    renderReminderTabs() {
        // 今日提醒
        const todayAlertsList = document.getElementById('today-alerts-list');
        if (todayAlertsList) {
            const todayReminders = appData.reminders.filter(reminder => 
                reminder.active
            ).slice(0, 5);
            
            todayAlertsList.innerHTML = '';
            
            if (todayReminders.length === 0) {
                todayAlertsList.innerHTML = '<div class="alert-item success">今日无用药提醒</div>';
            } else {
                todayReminders.forEach(reminder => {
                    const li = document.createElement('li');
                    li.className = 'alert-item';
                    li.innerHTML = `
                        <div class="alert-title">${reminder.memberName} - ${reminder.medicationName}</div>
                        <div class="alert-desc">
                            时间：${reminder.time} | 剂量：${reminder.dosage}
                            ${reminder.notes ? ` | 备注：${reminder.notes}` : ''}
                        </div>
                        <div class="alert-desc">
                            重复：${reminder.repeat === 'daily' ? '每天' : 
                                  reminder.repeat === 'weekly' ? '每周' : 
                                  reminder.repeat === 'monthly' ? '每月' : '仅一次'}
                        </div>
                        <div class="medication-actions">
                            <button class="action-btn" onclick="handlers.markReminderDone(${reminder.id})" title="标记完成">
                                <i class="fas fa-check"></i>
                            </button>
                            <button class="action-btn" onclick="handlers.snoozeReminder(${reminder.id})" title="稍后提醒">
                                <i class="fas fa-clock"></i>
                            </button>
                        </div>
                    `;
                    todayAlertsList.appendChild(li);
                });
            }
        }
        
        // 即将到来提醒
        const upcomingAlertsList = document.getElementById('upcoming-alerts-list');
        if (upcomingAlertsList) {
            upcomingAlertsList.innerHTML = '';
            appData.reminders.forEach(reminder => {
                const li = document.createElement('li');
                li.className = 'alert-item';
                li.innerHTML = `
                    <div class="alert-title">${reminder.memberName} - ${reminder.medicationName}</div>
                    <div class="alert-desc">
                        下次提醒：${reminder.nextReminder} | 剂量：${reminder.dosage}
                    </div>
                `;
                upcomingAlertsList.appendChild(li);
            });
        }
        
        // 提醒历史
        const historyAlertsList = document.getElementById('history-alerts-list');
        if (historyAlertsList) {
            historyAlertsList.innerHTML = '<div class="alert-item">暂无提醒历史</div>';
        }
    },

    // 渲染健康档案
    renderHealthRecords() {
        // 健康时间线
        const timelineList = document.getElementById('health-timeline-list');
        if (timelineList) {
            timelineList.innerHTML = '';
            const recentRecords = [...appData.healthRecords]
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 5);
                
            recentRecords.forEach(record => {
                const div = document.createElement('div');
                div.className = 'timeline-item';
                div.innerHTML = `
                    <div class="timeline-date">${record.date}</div>
                    <div class="timeline-content">
                        <strong>${record.memberName}</strong> - ${record.title}
                        ${record.type === 'vital' ? `: ${record.value}${record.unit}` : ''}
                        ${record.notes ? `<br><small>${record.notes}</small>` : ''}
                    </div>
                    <button class="action-btn" onclick="handlers.deleteHealthRecord(${record.id})" title="删除记录">
                        <i class="fas fa-trash"></i>
                    </button>
                `;
                timelineList.appendChild(div);
            });
        }
        
        // 就诊记录
        const medicalRecordsList = document.getElementById('medical-records-list');
        if (medicalRecordsList) {
            const medicalRecords = appData.healthRecords.filter(record => record.type === 'medical');
            medicalRecordsList.innerHTML = '';
            
            if (medicalRecords.length === 0) {
                medicalRecordsList.innerHTML = '<div class="alert-item">暂无就诊记录</div>';
            } else {
                medicalRecords.forEach(record => {
                    const div = document.createElement('div');
                    div.className = 'alert-item';
                    div.innerHTML = `
                        <div class="alert-title">${record.title}</div>
                        <div class="alert-desc">
                            ${record.memberName} | ${record.date} | ${record.hospital}
                        </div>
                        <div class="alert-desc">${record.description}</div>
                        <div class="alert-desc">医生：${record.doctor}</div>
                        ${record.notes ? `<div class="alert-desc">备注：${record.notes}</div>` : ''}
                        <div class="medication-actions">
                            <button class="action-btn" onclick="handlers.deleteHealthRecord(${record.id})" title="删除记录">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                    medicalRecordsList.appendChild(div);
                });
            }
        }
        
        // 健康报告
        const healthReportsList = document.getElementById('health-reports-list');
        if (healthReportsList) {
            healthReportsList.innerHTML = '';
            appData.healthRecords.forEach(record => {
                const div = document.createElement('div');
                div.className = 'alert-item';
                div.innerHTML = `
                    <div class="alert-title">${record.memberName} - ${record.title}</div>
                    <div class="alert-desc">日期：${record.date}</div>
                    ${record.type === 'vital' ? 
                        `<div class="alert-desc">测量值：${record.value} ${record.unit}</div>` : 
                        `<div class="alert-desc">诊断：${record.description}</div>`
                    }
                    ${record.notes ? `<div class="alert-desc">备注：${record.notes}</div>` : ''}
                    <div class="medication-actions">
                        <button class="action-btn" onclick="handlers.deleteHealthRecord(${record.id})" title="删除记录">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `;
                healthReportsList.appendChild(div);
            });
        }
    },

    // 渲染常用药品
    renderFavoriteMedications() {
        const favoritesList = document.getElementById('favorites-medications-list');
        if (!favoritesList) return;
        
        favoritesList.innerHTML = '';
        appData.favoriteMedications.forEach(medId => {
            const med = utils.getMedicationById(medId);
            if (med) {
                const li = document.createElement('li');
                li.className = 'medication-item';
                li.innerHTML = `
                    <div class="medication-icon ${utils.getMedicationIconClass(med)}">
                        <i class="${utils.getMedicationIcon(med)}"></i>
                    </div>
                    <div class="medication-info">
                        <div class="medication-name">${med.name}</div>
                        <div class="medication-details">
                            有效期至：${med.expiryDate} | 
                            ${med.daysUntilExpiry > 0 ? `剩余：${med.daysUntilExpiry}天` : '已过期'}
                        </div>
                    </div>
                    <div class="medication-actions">
                        <button class="action-btn" onclick="handlers.removeFromFavorites(${med.id})" title="移除常用">
                            <i class="fas fa-star" style="color: gold;"></i>
                        </button>
                    </div>
                `;
                favoritesList.appendChild(li);
            }
        });
    }
};

// 事件处理函数
const handlers = {
    // 切换标签
    switchTab(tabName) {
        appData.activeTab = tabName;
        
        // 更新标签状态
        const allTabs = document.querySelectorAll('.tab');
        allTabs.forEach(tab => {
            if (tab.dataset.tab === tabName) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });
        
        // 显示对应的内容
        const tabContents = document.querySelectorAll('.tab-content');
        tabContents.forEach(content => {
            if (content.id === `${tabName}-medications-tab` || 
                content.id === `${tabName}-reminders-tab` ||
                content.id === `${tabName}-tab`) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });
        
        // 标签特定的渲染
        switch(tabName) {
            case 'all':
            case 'expiring':
            case 'expired':
                render.renderMedications();
                break;
            case 'favorites':
                render.renderFavoriteMedications();
                break;
            case 'today-reminders':
            case 'upcoming-reminders':
            case 'reminder-history':
                render.renderReminderTabs();
                break;
        }
    },
    
    // 切换模块
    switchModule(moduleName) {
        console.log('切换模块:', moduleName);
        
        // 更新导航状态
        elements.navItems.forEach(item => {
            if (item.dataset.module === moduleName) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        
        // 显示对应模块
        elements.modules.forEach(module => {
            if (module.id === `${moduleName}-module`) {
                module.classList.add('active');
                console.log('显示模块:', module.id);
            } else {
                module.classList.remove('active');
            }
        });
        
        // 更新应用数据
        appData.activeModule = moduleName;
        
        // 模块特定的初始化
        switch(moduleName) {
            case 'dashboard':
                render.updateStats();
                render.renderTodayReminders();
                break;
            case 'medications':
                render.renderMedications();
                render.renderFavoriteMedications();
                break;
            case 'reminders':
                render.renderReminderTabs();
                break;
            case 'health-records':
                render.renderHealthRecords();
                handlers.initCharts();
                break;
            case 'family':
                render.renderFamilyMembers();
                break;
            case 'advisor':
                render.renderMemberSelect();
                break;
        }
    },
    
    // 显示添加药品模态框
    showAddMedicationModal() {
        elements.addMedicationModal.style.display = 'flex';
        // 重置表单
        elements.medName.value = '';
        elements.medExpiry.value = '';
        elements.medType.value = 'tablet';
    },
    
    // 隐藏添加药品模态框
    hideAddMedicationModal() {
        elements.addMedicationModal.style.display = 'none';
    },
    
    // 显示添加成员模态框
    showAddMemberModal() {
        elements.addMemberModal.style.display = 'flex';
        // 重置表单
        elements.memberName.value = '';
        elements.memberAge.value = '';
        elements.memberConditions.value = '';
        elements.memberAllergies.value = '';
    },
    
    // 隐藏添加成员模态框
    hideAddMemberModal() {
        elements.addMemberModal.style.display = 'none';
    },
    
    // 添加药品
    addMedication() {
        const name = elements.medName.value.trim();
        const expiryDate = elements.medExpiry.value;
        const type = elements.medType.value;
        
        if (!name || !expiryDate) {
            alert('请填写完整的药品信息');
            return;
        }
        
        // 计算剩余天数
        const expiry = new Date(expiryDate);
        const today = new Date();
        const diffTime = expiry - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        // 添加新药品
        appData.medications.push({
            id: appData.medications.length + 1,
            name: name,
            expiryDate: expiryDate,
            daysUntilExpiry: diffDays,
            type: type,
            dosage: document.getElementById('med-dosage').value || '',
            symptoms: document.getElementById('med-symptoms').value || ''
        });
        
        // 更新UI
        render.updateStats();
        render.renderMedications();
        handlers.hideAddMedicationModal();
        
        alert('药品添加成功！');
    },
    
    // 添加家庭成员
    addFamilyMember() {
        const name = elements.memberName.value.trim();
        const age = elements.memberAge.value.trim();
        
        if (!name || !age) {
            alert('请填写成员姓名和年龄');
            return;
        }
        
        // 添加新成员
        appData.familyMembers.push({
            id: appData.familyMembers.length + 1,
            name: name,
            age: parseInt(age),
            conditions: elements.memberConditions.value.trim(),
            allergies: elements.memberAllergies.value.trim()
        });
        
        // 更新UI
        render.updateStats();
        render.renderFamilyMembers();
        render.renderMemberSelect();
        handlers.hideAddMemberModal();
        
        alert('家庭成员添加成功！');
    },
    
    // 分析症状 - 纯API版本
    analyzeSymptoms: async function() {
        const symptoms = elements.symptomsInput.value.trim();
        
        if (!symptoms) {
            alert('请输入症状描述');
            return;
        }
        
        if (symptoms.length < 5) {
            alert('请更详细地描述症状（至少5个字符）');
            return;
        }
        
        // 显示加载状态
        const originalText = elements.analyzeBtn.innerHTML;
        elements.analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> AI分析中...';
        elements.analyzeBtn.disabled = true;
        
        try {
            const selectedMemberId = parseInt(elements.memberSelect.value);
            const member = appData.familyMembers.find(m => m.id === selectedMemberId);
            
            if (!member) {
                throw new Error('未找到选择的家庭成员信息');
            }
            
            console.log('🎯 开始调用智谱AI分析...');
            
            // 调用智谱API进行分析
            const analysisResult = await zhipuAPI.analyzeSymptoms(symptoms, member);
            
            console.log('✅ AI分析完成:', analysisResult);
            
            // 更新应用数据
            appData.diagnosis = analysisResult.diagnosis;
            appData.recommendations = analysisResult.recommendations || [];
            
            // 更新UI
            render.renderRecommendations();
            
            alert('AI分析完成！');
            
        } catch (error) {
            console.error('❌ 分析症状失败:', error);
            
            let errorMessage = 'AI分析失败：';
            if (error.message.includes('429')) {
                errorMessage = 'API调用频率过高，请等待30秒后再试。\n\n新API密钥有严格的调用限制。';
            } else if (error.message.includes('401')) {
                errorMessage = 'API密钥无效，请检查密钥配置。';
            } else if (error.message.includes('Network')) {
                errorMessage = '网络连接失败，请检查网络设置。';
            } else {
                errorMessage += error.message;
            }
            
            alert(errorMessage);
            
            // 清空结果
            appData.diagnosis = '';
            appData.recommendations = [];
            render.renderRecommendations();
            
        } finally {
            // 恢复按钮状态
            elements.analyzeBtn.innerHTML = originalText;
            elements.analyzeBtn.disabled = false;
        }
    },

    // 拍照识药功能
    setupCamera: function() {
        const video = document.getElementById('camera-video');
        const canvas = document.getElementById('camera-canvas');
        const captureBtn = document.getElementById('capture-btn');
        const switchBtn = document.getElementById('switch-camera-btn');
        
        let currentStream = null;
        let facingMode = 'environment';
        
        const startCamera = async () => {
            try {
                if (currentStream) {
                    currentStream.getTracks().forEach(track => track.stop());
                }
                
                const constraints = {
                    video: { facingMode: facingMode },
                    audio: false
                };
                
                currentStream = await navigator.mediaDevices.getUserMedia(constraints);
                video.srcObject = currentStream;
            } catch (err) {
                console.error('摄像头启动失败:', err);
                alert('无法访问摄像头，请检查权限设置');
            }
        };
        
        const captureImage = () => {
            const context = canvas.getContext('2d');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            
            // 模拟药品识别
            simulateDrugRecognition();
        };
        
        const simulateDrugRecognition = () => {
            const resultDiv = document.getElementById('recognition-result');
            resultDiv.innerHTML = `
                <div class="alert-item success">
                    <div class="alert-title">识别成功：阿莫西林胶囊</div>
                    <div class="alert-desc">
                        药品类型：抗生素<br>
                        适用症状：细菌感染<br>
                        用法用量：一次1粒，一日3次
                    </div>
                </div>
            `;
            document.getElementById('camera-result').style.display = 'block';
        };
        
        const switchCamera = () => {
            facingMode = facingMode === 'environment' ? 'user' : 'environment';
            startCamera();
        };
        
        captureBtn.addEventListener('click', captureImage);
        switchBtn.addEventListener('click', switchCamera);
        
        // 初始化摄像头
        startCamera();
        
        return () => {
            if (currentStream) {
                currentStream.getTracks().forEach(track => track.stop());
            }
        };
    },

    showCameraModal: function() {
        const modal = document.getElementById('camera-modal');
        modal.style.display = 'flex';
        
        const closeModal = () => {
            modal.style.display = 'none';
            const stopCamera = handlers.setupCamera();
            if (stopCamera) stopCamera();
        };
        
        document.getElementById('close-camera-modal').addEventListener('click', closeModal);
        document.getElementById('confirm-recognition').addEventListener('click', () => {
            // 添加识别到的药品
            const newMed = {
                id: appData.medications.length + 1,
                name: '阿莫西林胶囊',
                expiryDate: '2025-12-31',
                daysUntilExpiry: 530,
                type: 'capsule',
                dosage: '一次1粒，一日3次',
                symptoms: '细菌感染'
            };
            
            appData.medications.push(newMed);
            render.updateStats();
            render.renderMedications();
            closeModal();
            alert('药品添加成功！');
        });
        
        handlers.setupCamera();
    },

    // 用药提醒功能
    showAddReminderModal: function() {
        const modal = document.getElementById('add-reminder-modal');
        modal.style.display = 'flex';
        
        // 填充药品选择
        const medSelect = document.getElementById('reminder-medication');
        medSelect.innerHTML = '<option value="">请选择药品</option>';
        appData.medications.forEach(med => {
            const option = document.createElement('option');
            option.value = med.id;
            option.textContent = med.name;
            medSelect.appendChild(option);
        });
        
        // 填充成员选择
        const memberSelect = document.getElementById('reminder-member');
        memberSelect.innerHTML = '<option value="">请选择成员</option>';
        appData.familyMembers.forEach(member => {
            const option = document.createElement('option');
            option.value = member.id;
            option.textContent = member.name;
            memberSelect.appendChild(option);
        });
        
        document.getElementById('close-reminder-modal').addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        document.getElementById('confirm-add-reminder').addEventListener('click', handlers.addReminder);
    },

    addReminder: function() {
        const medicationId = parseInt(document.getElementById('reminder-medication').value);
        const memberId = parseInt(document.getElementById('reminder-member').value);
        const time = document.getElementById('reminder-time').value;
        const repeat = document.getElementById('reminder-repeat').value;
        const dosage = document.getElementById('reminder-dosage').value;
        const notes = document.getElementById('reminder-notes').value;
        
        if (!medicationId || !memberId || !time || !dosage) {
            alert('请填写完整的提醒信息');
            return;
        }
        
        const medication = utils.getMedicationById(medicationId);
        const member = utils.getMemberById(memberId);
        
        const newReminder = {
            id: appData.reminders.length + 1,
            medicationId,
            memberId,
            medicationName: medication.name,
            memberName: member.name,
            time,
            dosage,
            repeat,
            active: true,
            nextReminder: new Date().toISOString().split('T')[0] + ' ' + time,
            notes
        };
        
        appData.reminders.push(newReminder);
        render.renderTodayReminders();
        render.renderReminderTabs();
        
        document.getElementById('add-reminder-modal').style.display = 'none';
        alert('用药提醒添加成功！');
    },

    markReminderDone: function(reminderId) {
        const reminder = appData.reminders.find(r => r.id === reminderId);
        if (reminder) {
            // 这里可以记录完成历史
            appData.reminders = appData.reminders.filter(r => r.id !== reminderId);
            render.renderTodayReminders();
            render.renderReminderTabs();
            render.updateStats();
            alert('提醒已完成！');
        }
    },

    snoozeReminder: function(reminderId) {
        alert('提醒已推迟30分钟');
    },

    snoozeAllReminders: function() {
        alert('所有提醒已推迟30分钟');
    },

    clearExpiredMedications: function() {
        if (confirm('确定要清理所有过期药品吗？此操作不可撤销。')) {
            appData.medications = appData.medications.filter(med => med.daysUntilExpiry > 0);
            render.updateStats();
            render.renderMedications();
            alert('过期药品已清理！');
        }
    },

    addToFavorites: function(medicationId) {
        if (!appData.favoriteMedications.includes(medicationId)) {
            appData.favoriteMedications.push(medicationId);
            render.renderFavoriteMedications();
            alert('已添加到常用药品！');
        }
    },

    removeFromFavorites: function(medicationId) {
        appData.favoriteMedications = appData.favoriteMedications.filter(id => id !== medicationId);
        render.renderFavoriteMedications();
        alert('已从常用药品中移除！');
    },

    // 健康档案功能
    showAddHealthRecordModal: function(type) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'flex';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <div class="modal-title">${type === 'vital' ? '添加生命体征记录' : '添加就诊记录'}</div>
                    <button class="close-btn" onclick="this.parentElement.parentElement.parentElement.remove()">&times;</button>
                </div>
                <div class="input-group">
                    <label>选择家庭成员</label>
                    <select id="health-record-member">
                        ${appData.familyMembers.map(member => 
                            `<option value="${member.id}">${member.name}</option>`
                        ).join('')}
                    </select>
                </div>
                <div class="input-group">
                    <label>日期</label>
                    <input id="health-record-date" type="date" value="${new Date().toISOString().split('T')[0]}">
                </div>
                ${type === 'vital' ? `
                    <div class="input-group">
                        <label>项目类型</label>
                        <select id="vital-type">
                            <option value="血压">血压</option>
                            <option value="血糖">血糖</option>
                            <option value="心率">心率</option>
                            <option value="体温">体温</option>
                            <option value="体重">体重</option>
                        </select>
                    </div>
                    <div class="input-group">
                        <label>测量值</label>
                        <input id="vital-value" type="text" placeholder="例如：120/80 或 36.5">
                    </div>
                    <div class="input-group">
                        <label>单位</label>
                        <input id="vital-unit" type="text" placeholder="例如：mmHg、mmol/L">
                    </div>
                ` : `
                    <div class="input-group">
                        <label>就诊标题</label>
                        <input id="medical-title" type="text" placeholder="例如：感冒就诊">
                    </div>
                    <div class="input-group">
                        <label>医院</label>
                        <input id="medical-hospital" type="text" placeholder="例如：市人民医院">
                    </div>
                    <div class="input-group">
                        <label>医生</label>
                        <input id="medical-doctor" type="text" placeholder="例如：张医生">
                    </div>
                    <div class="input-group">
                        <label>诊断描述</label>
                        <textarea id="medical-description" placeholder="详细描述诊断情况和治疗建议"></textarea>
                    </div>
                `}
                <div class="input-group">
                    <label>备注</label>
                    <textarea id="health-record-notes" placeholder="补充说明"></textarea>
                </div>
                <button class="btn btn-block" onclick="handlers.addHealthRecord('${type}')">添加记录</button>
            </div>
        `;
        document.body.appendChild(modal);
    },

    addHealthRecord: function(type) {
        const memberId = parseInt(document.getElementById('health-record-member').value);
        const date = document.getElementById('health-record-date').value;
        const notes = document.getElementById('health-record-notes').value;
        
        const member = appData.familyMembers.find(m => m.id === memberId);
        
        let newRecord;
        
        if (type === 'vital') {
            const vitalType = document.getElementById('vital-type').value;
            const value = document.getElementById('vital-value').value;
            const unit = document.getElementById('vital-unit').value;
            
            if (!value || !unit) {
                alert('请填写完整的生命体征信息');
                return;
            }
            
            newRecord = {
                id: appData.healthRecords.length + 1,
                memberId,
                memberName: member.name,
                date,
                type: 'vital',
                title: vitalType + '测量',
                value,
                unit,
                notes
            };
        } else {
            const title = document.getElementById('medical-title').value;
            const hospital = document.getElementById('medical-hospital').value;
            const doctor = document.getElementById('medical-doctor').value;
            const description = document.getElementById('medical-description').value;
            
            if (!title || !hospital || !doctor || !description) {
                alert('请填写完整的就诊信息');
                return;
            }
            
            newRecord = {
                id: appData.healthRecords.length + 1,
                memberId,
                memberName: member.name,
                date,
                type: 'medical',
                title,
                description,
                doctor,
                hospital,
                notes
            };
        }
        
        appData.healthRecords.push(newRecord);
        render.renderHealthRecords();
        
        // 关闭模态框
        document.querySelector('.modal').remove();
        alert('健康记录添加成功！');
    },

    deleteHealthRecord: function(recordId) {
        if (confirm('确定要删除这条健康记录吗？')) {
            appData.healthRecords = appData.healthRecords.filter(record => record.id !== recordId);
            render.renderHealthRecords();
            alert('记录已删除！');
        }
    },

    // 初始化图表
    initCharts: function() {
        const ctx = document.getElementById('vital-signs-canvas');
        if (ctx) {
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
                    datasets: [{
                        label: '血压(高压)',
                        data: [125, 122, 120, 118, 121, 120],
                        borderColor: 'rgb(255, 99, 132)',
                        tension: 0.1
                    }, {
                        label: '血压(低压)',
                        data: [82, 80, 78, 76, 79, 80],
                        borderColor: 'rgb(54, 162, 235)',
                        tension: 0.1
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        title: {
                            display: true,
                            text: '血压趋势图'
                        }
                    }
                }
            });
        }
    }
};

// 初始化应用
function initApp() {
    console.log('🚀 初始化云瞳识药应用...');
    
    // 退出登录
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('确定要退出登录吗？')) {
                localStorage.removeItem('currentUser');
                window.location.href = 'login.html';
            }
        });
    }
    
    // 绑定导航菜单事件
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const moduleName = item.getAttribute('data-module');
            console.log('点击导航:', moduleName);
            handlers.switchModule(moduleName);
        });
    });
    
    // 绑定标签切换事件
    const allTabs = document.querySelectorAll('.tab');
    allTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const tabName = tab.getAttribute('data-tab');
            console.log('点击标签:', tabName);
            handlers.switchTab(tabName);
        });
    });
    
    // 绑定模态框事件
    elements.addMedicationBtn.addEventListener('click', handlers.showAddMedicationModal);
    elements.manualAddBtn.addEventListener('click', handlers.showAddMedicationModal);
    elements.addMemberBtn.addEventListener('click', handlers.showAddMemberModal);
    elements.closeMedModal.addEventListener('click', handlers.hideAddMedicationModal);
    elements.closeMemberModal.addEventListener('click', handlers.hideAddMemberModal);
    elements.confirmAddMed.addEventListener('click', handlers.addMedication);
    elements.confirmAddMember.addEventListener('click', handlers.addFamilyMember);
    
    // 新功能按钮事件
    elements.cameraBtn.addEventListener('click', handlers.showCameraModal);
    elements.scanBtn.addEventListener('click', () => {
        alert('扫码录入功能待实现');
    });
    elements.analyzeBtn.addEventListener('click', handlers.analyzeSymptoms);
    
    // 提醒功能事件
    elements.addReminderBtn.addEventListener('click', handlers.showAddReminderModal);
    elements.snoozeAllBtn.addEventListener('click', handlers.snoozeAllReminders);
    elements.clearExpiredBtn.addEventListener('click', handlers.clearExpiredMedications);
    
    // 初始化UI
    render.updateStats();
    render.renderMedications();
    render.renderFamilyMembers();
    render.renderMemberSelect();
    render.renderAlerts();
    render.renderTodayReminders();
    render.renderReminderTabs();
    render.renderHealthRecords();
    render.renderFavoriteMedications();
    
    // 初始化图表
    handlers.initCharts();
    
    console.log('✅ 应用初始化完成');
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', initApp);