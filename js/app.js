// 全局变量
let selectedDrones = [null, null];
let currentRankingCategory = 'overall';
let comparisonChart = null;

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeSearch();
    initializeRankingTabs();
    initializeSelectionCards();
    loadRankings();
    
    // 添加滚动动画效果
    initializeScrollAnimations();
});

// 导航功能初始化
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    // 平滑滚动
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // 移动端菜单关闭
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
            }
        });
    });
    
    // 移动端菜单切换
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // 汉堡菜单动画
        const bars = this.querySelectorAll('.bar');
        if (navMenu.classList.contains('active')) {
            bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });
    
    // 导航栏滚动效果
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// 搜索功能初始化
function initializeSearch() {
    const searchInput = document.getElementById('droneSearch');
    const categoryFilter = document.getElementById('categoryFilter');
    
    searchInput.addEventListener('input', function() {
        updateDroneSelection();
    });
    
    categoryFilter.addEventListener('change', function() {
        updateDroneSelection();
    });
}

// 排行榜标签初始化
function initializeRankingTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有激活状态
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // 设置当前激活
            this.classList.add('active');
            
            // 更新排行榜
            currentRankingCategory = this.getAttribute('data-category');
            loadRankings();
        });
    });
}

// 选择卡片初始化
function initializeSelectionCards() {
    const selectionCards = document.querySelectorAll('.selection-card');
    
    selectionCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            openDroneSelectionModal(index);
        });
    });
}

// 打开无人机选择模态框
function openDroneSelectionModal(selectionIndex) {
    const query = document.getElementById('droneSearch').value;
    const category = document.getElementById('categoryFilter').value;
    const drones = searchDrones(query, category);
    
    // 创建模态框
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>选择无人机</h3>
                <span class="close-modal">&times;</span>
            </div>
            <div class="modal-body">
                <div class="drone-list">
                    ${drones.map(drone => `
                        <div class="drone-item" data-id="${drone.id}">
                            <img src="${drone.image}" alt="${drone.name}">
                            <div class="drone-info">
                                <h4>${drone.name}</h4>
                                <p>${drone.brand} • ${drone.price}</p>
                                <div class="drone-features">
                                    ${drone.features.slice(0, 3).map(feature => 
                                        `<span class="feature-tag">${feature}</span>`
                                    ).join('')}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    // 添加样式
    const style = document.createElement('style');
    style.textContent = `
        .modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
        }
        .modal-content {
            background: #1a1a1a;
            border-radius: 10px;
            width: 90%;
            max-width: 600px;
            max-height: 80vh;
            overflow-y: auto;
            border: 1px solid #333;
        }
        .modal-header {
            padding: 20px;
            border-bottom: 1px solid #333;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .close-modal {
            font-size: 24px;
            cursor: pointer;
            color: #00ffff;
        }
        .modal-body {
            padding: 20px;
        }
        .drone-item {
            display: flex;
            align-items: center;
            padding: 15px;
            border: 1px solid #333;
            border-radius: 5px;
            margin-bottom: 10px;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        .drone-item:hover {
            border-color: #00ffff;
            transform: translateX(5px);
        }
        .drone-item img {
            width: 80px;
            height: 60px;
            object-fit: cover;
            border-radius: 5px;
            margin-right: 15px;
        }
        .drone-info h4 {
            margin: 0 0 5px 0;
            color: #fff;
        }
        .drone-info p {
            margin: 0 0 10px 0;
            color: #b0b0b0;
        }
        .feature-tag {
            background: #00ffff;
            color: #000;
            padding: 2px 8px;
            border-radius: 3px;
            font-size: 0.8rem;
            margin-right: 5px;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    // 关闭模态框
    modal.querySelector('.close-modal').addEventListener('click', function() {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    });
    
    // 点击背景关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
            document.head.removeChild(style);
        }
    });
    
    // 选择无人机
    modal.querySelectorAll('.drone-item').forEach(item => {
        item.addEventListener('click', function() {
            const droneId = parseInt(this.getAttribute('data-id'));
            const drone = droneDatabase.find(d => d.id === droneId);
            selectDrone(selectionIndex, drone);
            document.body.removeChild(modal);
            document.head.removeChild(style);
        });
    });
}

// 选择无人机
function selectDrone(selectionIndex, drone) {
    selectedDrones[selectionIndex] = drone;
    updateSelectionCard(selectionIndex, drone);
    
    // 如果两个无人机都已选择，显示对比结果
    if (selectedDrones[0] && selectedDrones[1]) {
        showComparisonResults();
    }
}

// 更新选择卡片显示
function updateSelectionCard(selectionIndex, drone) {
    const card = document.getElementById(`selection${selectionIndex + 1}`);
    
    if (drone) {
        card.innerHTML = `
            <div class="selected-drone">
                <img src="${drone.image}" alt="${drone.name}">
                <div class="drone-details">
                    <h4>${drone.name}</h4>
                    <p>${drone.brand}</p>
                    <div class="drone-specs">
                        <span>续航: ${drone.specs.endurance}分钟</span>
                        <span>速度: ${drone.specs.maxSpeed}km/h</span>
                    </div>
                </div>
                <button class="remove-drone" onclick="removeDrone(${selectionIndex})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
    } else {
        card.innerHTML = `
            <div class="selection-placeholder">
                <i class="fas fa-plus"></i>
                <span>选择无人机${selectionIndex + 1}</span>
            </div>
        `;
    }
}

// 移除无人机选择
function removeDrone(selectionIndex) {
    event.stopPropagation();
    selectedDrones[selectionIndex] = null;
    updateSelectionCard(selectionIndex, null);
    
    if (!selectedDrones[0] || !selectedDrones[1]) {
        hideComparisonResults();
    }
}

// 显示对比结果
function showComparisonResults() {
    const resultsContainer = document.getElementById('comparisonResults');
    const drone1 = selectedDrones[0];
    const drone2 = selectedDrones[1];
    
    resultsContainer.innerHTML = `
        <div class="comparison-content">
            <div class="comparison-header">
                <h3>${drone1.name} vs ${drone2.name}</h3>
            </div>
            <div class="comparison-chart">
                <canvas id="comparisonChart"></canvas>
            </div>
            <div class="comparison-details">
                <div class="detail-grid">
                    ${generateComparisonDetails(drone1, drone2)}
                </div>
            </div>
        </div>
    `;
    
    // 渲染图表
    renderComparisonChart(drone1, drone2);
}

// 渲染对比图表
function renderComparisonChart(drone1, drone2) {
    const ctx = document.getElementById('comparisonChart').getContext('2d');
    const chartData = generateComparisonChartData(drone1, drone2);
    
    if (comparisonChart) {
        comparisonChart.destroy();
    }
    
    comparisonChart = new Chart(ctx, {
        type: 'radar',
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    pointLabels: {
                        color: '#ffffff',
                        font: {
                            size: 12
                        }
                    },
                    ticks: {
                        color: '#b0b0b0',
                        backdropColor: 'transparent'
                    }
                }
            },
            plugins: {
                legend: {
                    labels: {
                        color: '#ffffff',
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

// 生成对比详情
function generateComparisonDetails(drone1, drone2) {
    const comparisonData = generateDetailedComparison(drone1, drone2);
    
    return comparisonData.map(item => {
        const isBetter = item.value1 && item.value2 ? item.value1.length > item.value2.length : false; // 简单比较逻辑
        
        return `
            <div class="spec-row">
                <div class="spec-label">${item.label}</div>
                <div class="spec-values">
                    <div class="value-container ${isBetter ? 'better' : ''}">
                        <span class="value">${item.value1 || '无信息'}</span>
                    </div>
                    <span class="vs">vs</span>
                    <div class="value-container ${!isBetter ? 'better' : ''}">
                        <span class="value">${item.value2 || '无信息'}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// 隐藏对比结果
function hideComparisonResults() {
    const resultsContainer = document.getElementById('comparisonResults');
    resultsContainer.innerHTML = `
        <div class="no-selection">
            <i class="fas fa-exchange-alt"></i>
            <p>请选择两架无人机进行对比</p>
        </div>
    `;
    
    if (comparisonChart) {
        comparisonChart.destroy();
        comparisonChart = null;
    }
}

// 加载排行榜
function loadRankings() {
    const rankings = calculateRankings(droneDatabase, currentRankingCategory);
    const rankingList = document.getElementById('rankingList');
    
    rankingList.innerHTML = rankings.map((drone, index) => `
        <div class="ranking-item">
            <div class="rank-number">${index + 1}</div>
            <img src="${drone.image}" alt="${drone.name}" class="rank-image">
            <div class="rank-content">
                <div class="rank-title">${drone.name}</div>
                <div class="rank-info">
                    <span>${drone.brand}</span>
                    <span>评分: ${drone.rating}/10</span>
                    <span>综合得分: ${drone.score}%</span>
                </div>
                <div class="rank-stats">
                    <span>续航: ${drone.specs.endurance}分钟</span>
                    <span>负载: ${drone.specs.payload}kg</span>
                    <span>精度: ${drone.specs.precision}</span>
                </div>
                <div class="rank-details">
                    <span>核心技术: ${drone.coreTech.substring(0, 30)}...</span>
                    <span>开源: ${drone.openSource}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// 更新无人机选择列表
function updateDroneSelection() {
    // 这个函数会在搜索或过滤时调用，用于更新选择模态框的内容
    // 实际更新在打开模态框时处理
}

// 滚动到指定区域
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        window.scrollTo({
            top: section.offsetTop - 70,
            behavior: 'smooth'
        });
    }
}

// 初始化滚动动画
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    document.querySelectorAll('.service-card, .ranking-item, .comparison-tools').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// 添加样式到对比详情
const additionalStyles = `
    .comparison-content {
        width: 100%;
    }
    .comparison-header h3 {
        text-align: center;
        margin-bottom: 20px;
        color: #00ffff;
    }
    .comparison-chart {
        height: 300px;
        margin-bottom: 30px;
    }
    .detail-grid {
        display: grid;
        gap: 15px;
    }
    .spec-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 0;
        border-bottom: 1px solid #333;
    }
    .spec-label {
        font-weight: 600;
        color: #ffffff;
    }
    .spec-values {
        display: flex;
        align-items: center;
        gap: 15px;
    }
    .value-container {
        flex: 1;
        max-width: 45%;
    }
    .value {
        padding: 8px 12px;
        border-radius: 5px;
        background: #333;
        display: block;
        font-size: 0.9rem;
        line-height: 1.4;
        min-height: 40px;
        border: 1px solid #444;
    }
    .value-container.better .value {
        background: rgba(0, 255, 255, 0.2);
        border-color: #00ffff;
        color: #00ffff;
    }
    .vs {
        color: #b0b0b0;
        padding: 0 10px;
        font-weight: bold;
    }
    .selected-drone {
        display: flex;
        align-items: center;
        gap: 15px;
        position: relative;
    }
    .selected-drone img {
        width: 80px;
        height: 60px;
        object-fit: cover;
        border-radius: 5px;
    }
    .drone-details h4 {
        margin: 0 0 5px 0;
        color: #fff;
    }
    .drone-details p {
        margin: 0 0 10px 0;
        color: #b0b0b0;
    }
    .drone-specs {
        display: flex;
        gap: 10px;
        font-size: 0.9rem;
        color: #b0b0b0;
    }
    .remove-drone {
        position: absolute;
        top: 5px;
        right: 5px;
        background: #ff6b6b;
        border: none;
        border-radius: 50%;
        width: 25px;
        height: 25px;
        color: #000;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .rank-image {
        width: 80px;
        height: 60px;
        object-fit: cover;
        border-radius: 5px;
    }
    .rank-info {
        display: flex;
        gap: 15px;
        margin: 5px 0;
        color: #b0b0b0;
        font-size: 0.9rem;
    }
`;

// 注入额外样式
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);