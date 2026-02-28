// 性能排行页面专用JavaScript

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeRankingPage();
    setupEventListeners();
    loadRankingData();
    updateStatistics();
});

// 初始化排行页面
function initializeRankingPage() {
    // 设置导航栏当前页面标识
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // 初始化移动端导航
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
}

// 设置事件监听器
function setupEventListeners() {
    // 标签页切换
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            switchTab(category);
        });
    });

    // 搜索功能
    const searchInput = document.getElementById('rankingSearch');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(function() {
            filterRankings();
        }, 300));
    }

    // 分类筛选
    const categoryFilter = document.getElementById('rankingCategory');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            filterRankings();
        });
    }

    // 排序方式
    const sortSelect = document.getElementById('rankingSort');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            filterRankings();
        });
    }
}

// 加载排行数据
function loadRankingData(category = 'overall') {
    const rankings = calculateRankings(droneDatabase, category);
    displayRankings(rankings);
    updateCharts(rankings);
}

// 显示排行榜
function displayRankings(rankings) {
    const rankingList = document.getElementById('rankingList');
    if (!rankingList) return;

    rankingList.innerHTML = '';

    rankings.forEach((drone, index) => {
        const rankClass = getRankClass(drone.rating);
        const rankItem = document.createElement('div');
        rankItem.className = `rank-item ${rankClass}`;
        
        rankItem.innerHTML = `
            <div class="rank-number">
                <span class="rank-badge">${index + 1}</span>
            </div>
            <div class="rank-info">
                <div class="rank-header">
                    <h3 class="drone-name">${drone.name}</h3>
                    <span class="drone-brand">${drone.brand}</span>
                    <span class="rating">${drone.rating}</span>
                </div>
                <div class="rank-details">
                    <div class="detail-item">
                        <span class="detail-label">续航：</span>
                        <span class="detail-value">${drone.specs.endurance}分钟</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">负载：</span>
                        <span class="detail-value">${drone.specs.payload}kg</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">精度：</span>
                        <span class="detail-value">${drone.specs.precision}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">开源：</span>
                        <span class="detail-value">${drone.openSource}</span>
                    </div>
                </div>
                <div class="rank-features">
                    ${drone.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                </div>
                <div class="rank-applications">
                    <strong>应用场景：</strong>${drone.application}
                </div>
            </div>
            <div class="rank-actions">
                <button class="btn-compare" onclick="compareDrone(${drone.id})">
                    <i class="fas fa-chart-line"></i> 对比
                </button>
                <button class="btn-details" onclick="showDroneDetails(${drone.id})">
                    <i class="fas fa-info-circle"></i> 详情
                </button>
            </div>
        `;

        rankingList.appendChild(rankItem);
    });
}

// 获取排名等级class
function getRankClass(rating) {
    if (rating >= 9.0) return 'gold-rank';
    if (rating >= 8.0) return 'silver-rank';
    if (rating >= 7.0) return 'bronze-rank';
    return 'standard-rank';
}

// 更新统计信息
function updateStatistics() {
    const totalDrones = droneDatabase.length;
    const avgRating = (droneDatabase.reduce((sum, drone) => sum + drone.rating, 0) / totalDrones).toFixed(1);
    const topScore = Math.max(...droneDatabase.map(drone => drone.rating));

    document.getElementById('totalDrones').textContent = totalDrones;
    document.getElementById('avgRating').textContent = avgRating;
    document.getElementById('topScore').textContent = topScore.toFixed(1);
}

// 切换标签页
function switchTab(category) {
    // 更新标签页状态
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.classList.remove('active');
        if (button.getAttribute('data-category') === category) {
            button.classList.add('active');
        }
    });

    // 加载对应分类的数据
    loadRankingData(category);
}

// 筛选和排序功能
function filterRankings() {
    const searchTerm = document.getElementById('rankingSearch').value.toLowerCase();
    const category = document.getElementById('rankingCategory').value;
    const sortBy = document.getElementById('rankingSort').value;

    let filteredDrones = droneDatabase;

    // 按类别筛选
    if (category !== 'all') {
        filteredDrones = filteredDrones.filter(drone => drone.category === category);
    }

    // 按搜索词筛选
    if (searchTerm) {
        filteredDrones = filteredDrones.filter(drone => 
            drone.name.toLowerCase().includes(searchTerm) ||
            drone.brand.toLowerCase().includes(searchTerm) ||
            drone.features.some(feature => feature.toLowerCase().includes(searchTerm))
        );
    }

    // 排序
    let sortedDrones;
    switch (sortBy) {
        case 'endurance':
            sortedDrones = [...filteredDrones].sort((a, b) => b.specs.endurance - a.specs.endurance);
            break;
        case 'precision':
            const precisionMap = { '厘米级': 10, '亚米级': 8, '米级': 5 };
            sortedDrones = [...filteredDrones].sort((a, b) => 
                precisionMap[b.specs.precision] - precisionMap[a.specs.precision]
            );
            break;
        case 'openSource':
            const openSourceMap = { 
                '开源，支持二次开发': 10, 
                '部分开源': 7, 
                '提供开发工具': 5, 
                '不开源': 3, 
                '信息不详': 2 
            };
            sortedDrones = [...filteredDrones].sort((a, b) => 
                openSourceMap[b.openSource] - openSourceMap[a.openSource]
            );
            break;
        case 'rating':
            sortedDrones = [...filteredDrones].sort((a, b) => b.rating - a.rating);
            break;
        default:
            sortedDrones = calculateRankings(filteredDrones, 'overall');
    }

    displayRankings(sortedDrones);
}

// 更新图表
function updateCharts(rankings) {
    updatePerformanceChart(rankings);
    updateTechChart(rankings);
}

// 更新性能分布图表
function updatePerformanceChart(rankings) {
    const ctx = document.getElementById('performanceChart');
    if (!ctx) return;

    const categories = ['工业级', '消费级', '军用级'];
    const data = categories.map(category => {
        const dronesInCategory = rankings.filter(drone => {
            if (category === '工业级') return drone.category === 'industrial';
            if (category === '消费级') return drone.category === 'consumer';
            if (category === '军用级') return drone.category === 'military';
            return false;
        });
        return dronesInCategory.length;
    });

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: categories,
            datasets: [{
                label: '设备数量',
                data: data,
                backgroundColor: ['#00ffff', '#ff6b6b', '#9d4edd'],
                borderColor: ['#00ffff', '#ff6b6b', '#9d4edd'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: '各类型设备数量分布'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

// 更新技术指标雷达图
function updateTechChart(rankings) {
    const ctx = document.getElementById('techChart');
    if (!ctx) return;

    // 取前3名设备进行对比
    const top3 = rankings.slice(0, 3);
    
    const colors = ['#00ffff', '#ff6b6b', '#9d4edd'];
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['续航能力', '负载能力', '探测精度', '开源程度', '应用成熟度'],
            datasets: top3.map((drone, index) => ({
                label: drone.name,
                data: [
                    drone.specs.endurance / 60, // 转换为小时
                    drone.specs.payload,
                    drone.specs.precision === '厘米级' ? 10 : drone.specs.precision === '亚米级' ? 8 : 5,
                    drone.openSource === '开源，支持二次开发' ? 10 : drone.openSource === '部分开源' ? 7 : drone.openSource === '提供开发工具' ? 5 : drone.openSource === '不开源' ? 3 : 2,
                    drone.rating
                ],
                backgroundColor: colors[index] + '20',
                borderColor: colors[index],
                pointBackgroundColor: colors[index],
                borderWidth: 2
            }))
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top'
                },
                title: {
                    display: true,
                    text: 'TOP 3设备技术指标对比'
                }
            },
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    pointLabels: {
                        color: '#ffffff'
                    },
                    ticks: {
                        backdropColor: 'transparent',
                        color: '#ffffff'
                    }
                }
            }
        }
    });
}

// 对比功能
function compareDrone(droneId) {
    // 跳转到对比页面并传递选中的无人机ID
    window.location.href = `index.html#compare`;
    // 这里可以添加选中无人机的逻辑，但需要与主页面进行通信
    // 在实际应用中，可以使用localStorage或URL参数传递选中的无人机
}

// 显示无人机详情
function showDroneDetails(droneId) {
    const drone = droneDatabase.find(d => d.id === droneId);
    if (!drone) return;

    // 创建详情弹窗
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${drone.name} - 详细参数</h2>
                <button class="modal-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="drone-details">
                    <div class="detail-section">
                        <h3>基本信息</h3>
                        <div class="detail-grid">
                            <div class="detail-item">
                                <strong>厂商：</strong>${drone.brand}
                            </div>
                            <div class="detail-item">
                                <strong>类别：</strong>${drone.category === 'industrial' ? '工业级' : drone.category === 'consumer' ? '消费级' : '军用级'}
                            </div>
                            <div class="detail-item">
                                <strong>专业评分：</strong>${drone.rating}
                            </div>
                        </div>
                    </div>
                    
                    <div class="detail-section">
                        <h3>技术规格</h3>
                        <div class="detail-grid">
                            <div class="detail-item">
                                <strong>续航时间：</strong>${drone.specs.endurance}分钟
                            </div>
                            <div class="detail-item">
                                <strong>最大速度：</strong>${drone.specs.maxSpeed}m/s
                            </div>
                            <div class="detail-item">
                                <strong>负载能力：</strong>${drone.specs.payload}kg
                            </div>
                            <div class="detail-item">
                                <strong>探测精度：</strong>${drone.specs.precision}
                            </div>
                            <div class="detail-item">
                                <strong>抗风能力：</strong>${drone.specs.windResistance}m/s
                            </div>
                        </div>
                    </div>
                    
                    <div class="detail-section">
                        <h3>核心技术方案</h3>
                        <p>${drone.coreTech}</p>
                    </div>
                    
                    <div class="detail-section">
                        <h3>技术实现细节</h3>
                        <p>${drone.techDetails}</p>
                    </div>
                    
                    <div class="detail-section">
                        <h3>开源程度</h3>
                        <p>${drone.openSource}</p>
                    </div>
                    
                    <div class="detail-section">
                        <h3>应用场景</h3>
                        <p>${drone.application}</p>
                    </div>
                    
                    <div class="detail-section">
                        <h3>主要特性</h3>
                        <div class="features-list">
                            ${drone.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                        </div>
                    </div>
                    
                    ${drone.notes ? `<div class="detail-section">
                        <h3>备注</h3>
                        <p>${drone.notes}</p>
                    </div>` : ''}
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-primary" onclick="compareDrone(${drone.id})">
                    <i class="fas fa-chart-line"></i> 对比此设备
                </button>
                <button class="btn-secondary" onclick="this.parentElement.parentElement.remove()">
                    关闭
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

// 防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}