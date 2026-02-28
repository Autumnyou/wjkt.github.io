// 无人机数据库 - 根据新指标更新
const droneDatabase = [
    {
        id: 1,
        name: "酷黑科技青鼯K45",
        brand: "酷黑科技",
        category: "industrial",
        image: "https://via.placeholder.com/300x200/00ffff/000000?text=酷黑科技K45",
        price: "价格待定",
        specs: {
            endurance: 30, // 分钟（预估）
            maxSpeed: 15, // m/s（预估）
            payload: 2.0, // kg（预估）
            precision: "厘米级",
            windResistance: 8 // m/s（预估）
        },
        features: ["陆空两栖", "激光雷达SLAM", "开源框架", "自主建图"],
        rating: 9.0,
        // 新指标
        coreTech: "IMU+MID-360+双目RGBD融合，基于开源框架修改",
        techDetails: "完全未知环境中，陆空两栖机器人30秒内完成初始位姿估计并增量建图",
        openSource: "开源，支持二次开发",
        application: "化工厂、火电厂燃烧室等工业场景",
        notes: "开源可以重点考虑"
    },
    {
        id: 2,
        name: "猫头鹰(Owl)",
        brand: "中航恒拓",
        category: "industrial",
        image: "https://via.placeholder.com/300x200/ff6b6b/000000?text=中航恒拓Owl",
        price: "¥44,280",
        specs: {
            endurance: 26,
            maxSpeed: 5,
            payload: 1.0,
            precision: "厘米级",
            windResistance: 6
        },
        features: ["双目视觉", "iToF传感器", "国产芯片", "自主避障"],
        rating: 8.5,
        coreTech: "双目视觉、云台自研，iTof传感器参与研发，国产瑞芯微RK3588S",
        techDetails: "无GPS环境自主避障5mm级障碍物，轴距285mm，负载1kg",
        openSource: "部分开源（飞控、视觉定位、路径规划等），部分闭源（双目相机、云台）",
        application: "森林/城市建筑物间",
        notes: "用3588S，计算能力和ORIN差不少"
    },
    {
        id: 3,
        name: "仓鸮无人机",
        brand: "中航恒拓",
        category: "industrial",
        image: "https://via.placeholder.com/300x200/9d4edd/000000?text=中航恒拓仓鸮",
        price: "¥198,000",
        specs: {
            endurance: 20,
            maxSpeed: 5,
            payload: 1.5,
            precision: "厘米级",
            windResistance: 8
        },
        features: ["室内巡检", "自动归巢充电", "AI缺陷识别", "三维路径规划"],
        rating: 8.8,
        coreTech: "激光雷达+视觉SLAM+惯性导航，支持BIM/CAD模型自动生成航线",
        techDetails: "无GPS环境厘米级定位，360°全向避障，归巢精度≤±2cm",
        openSource: "不开源，行业级产品",
        application: "变电站、火电、风电、水电等工业场景",
        notes: "面向产业的行业级产品，不开源"
    },
    {
        id: 4,
        name: "小球慧巡",
        brand: "空中未来科技",
        category: "industrial",
        image: "https://via.placeholder.com/300x200/00ff88/000000?text=空中未来慧巡",
        price: "¥198,000",
        specs: {
            endurance: 25,
            maxSpeed: 4,
            payload: 1.2,
            precision: "厘米级",
            windResistance: 7
        },
        features: ["激光雷达+视觉+IMU融合", "4K视频", "热成像定制", "无光环境"],
        rating: 8.6,
        coreTech: "激光雷达+视觉+IMU传感器融合，自研SLAM框架",
        techDetails: "无GPS环境悬停精度低于2cm，4K 60fps视频，10000流明LED补光",
        openSource: "SLAM算法不开源，提供开发工具",
        application: "矿井矿洞、地下溶洞、火电厂、城市地下管网",
        notes: "慧巡300有不带雷达版本在水电站巡检案例"
    },
    {
        id: 5,
        name: "星隼SF-X1",
        brand: "智洋创新科技",
        category: "industrial",
        image: "https://via.placeholder.com/300x200/ffa500/000000?text=智洋创新星隼",
        price: "企业端价格",
        specs: {
            endurance: 35,
            maxSpeed: 6,
            payload: 2.5,
            precision: "厘米级",
            windResistance: 10
        },
        features: ["雷达扫描", "AI算法", "自主巡航", "集群管控"],
        rating: 8.3,
        coreTech: "雷达扫描+自研AI软件算法，多传感器融合，深度学习算法",
        techDetails: "高精度定位系统，一体化作业管理平台，远程集群管控",
        openSource: "不支持二次开发，全自研",
        application: "桥梁巡检、应急勘测、三维地图重建",
        notes: "只供企业端的应用产品，软硬件成体系不单卖"
    },
    {
        id: 6,
        name: "P300",
        brand: "微分智飞",
        category: "industrial",
        image: "https://via.placeholder.com/300x200/ff6b6b/000000?text=微分智飞P300",
        price: "企业端价格",
        specs: {
            endurance: 25,
            maxSpeed: 8,
            payload: 1.8,
            precision: "厘米级",
            windResistance: 9
        },
        features: ["自主导航", "集群飞行", "复杂场景", "快速响应"],
        rating: 8.7,
        coreTech: "运动规划(EGO Planner)、视觉定位(VINS Fusion)、激光定位(Fast LIO)",
        techDetails: "180Hz定位反馈，20Hz轨迹重规划，厘米级飞行控制，毫秒级响应",
        openSource: "行业级产品P300不开源，教育级产品支持二次开发",
        application: "无人机树林、矿石通道、采石区",
        notes: "教育级产品非凸阿尔法支持二次开发"
    },
    {
        id: 7,
        name: "灯笼L380",
        brand: "西安光环",
        category: "industrial",
        image: "https://via.placeholder.com/300x200/00ffff/000000?text=西安光环L380",
        price: "¥220,000-300,000",
        specs: {
            endurance: 30,
            maxSpeed: 5,
            payload: 2.0,
            precision: "厘米级",
            windResistance: 8
        },
        features: ["雷达视觉IMU融合", "未知环境建图", "自主探索", "多接口扩展"],
        rating: 8.9,
        coreTech: "雷达、视觉、IMU融合，基于开源框架修改",
        techDetails: "未知环境3D雷达SLAM建图，无GPS环境定位偏差10cm，20000点/s",
        openSource: "L380不支持，L500支持，ROS1系统",
        application: "变电站、火电、风电、水电、仓库、轨道交通",
        notes: "货架产品价格L380机巢版30w，遥控版22w"
    },
    {
        id: 8,
        name: "零笼",
        brand: "硅行智能",
        category: "industrial",
        image: "https://via.placeholder.com/300x200/9d4edd/000000?text=硅行智能零笼",
        price: "¥248,000-298,000",
        specs: {
            endurance: 18, // 零笼480
            maxSpeed: 4,
            payload: 0.4, // 零笼480
            precision: "厘米级",
            windResistance: 6
        },
        features: ["球笼缓冲", "激光定位", "多机协同", "快速充电"],
        rating: 8.4,
        coreTech: "软件自研，激光雷达建图方案",
        techDetails: "零笼480续航18分钟/1750g，零笼730续航40分钟/2900g，25分钟快充",
        openSource: "不开源，完全不支持二次开发",
        application: "核电、火电、水电、变电站、隧道、桥梁、管廊、矿洞",
        notes: "部分自主避障，遇到障碍物自动悬停或返航"
    },
    {
        id: 9,
        name: "Elios 3",
        brand: "Flyability",
        category: "industrial",
        image: "https://via.placeholder.com/300x200/ffa500/000000?text=Flyability+Elios3",
        price: "国际品牌价格",
        specs: {
            endurance: 12,
            maxSpeed: 3,
            payload: 0.3,
            precision: "厘米级",
            windResistance: 5
        },
        features: ["碰撞耐受", "密闭空间", "热成像", "防爆设计"],
        rating: 8.2,
        coreTech: "球笼保护设计，适合密闭空间飞行",
        techDetails: "专为密闭和危险环境设计，具备碰撞耐受能力",
        openSource: "信息不详",
        application: "密闭空间巡检，危险环境探测",
        notes: "国际品牌，信息有限"
    },
    {
        id: 10,
        name: "Dronut X1",
        brand: "Cleo Robotics",
        category: "industrial",
        image: "https://via.placeholder.com/300x200/00ff88/000000?text=Cleo+DronutX1",
        price: "国际品牌价格",
        specs: {
            endurance: 15,
            maxSpeed: 3,
            payload: 0.2,
            precision: "厘米级",
            windResistance: 4
        },
        features: ["球形设计", "密闭空间", "自主飞行", "紧凑体积"],
        rating: 7.8,
        coreTech: "球形无人机设计，适合管道和密闭空间",
        techDetails: "紧凑型球形设计，适合在管道和狭窄空间飞行",
        openSource: "信息不详",
        application: "管道检测，密闭空间巡检",
        notes: "国际品牌，球形设计特色"
    }
];

// 性能排名计算函数 - 更新权重
function calculateRankings(drones, category = 'overall') {
    const weights = {
        overall: { endurance: 0.25, precision: 0.35, payload: 0.25, openSource: 0.15 },
        endurance: { endurance: 0.6, precision: 0.2, payload: 0.1, openSource: 0.1 },
        precision: { endurance: 0.1, precision: 0.7, payload: 0.1, openSource: 0.1 },
        openSource: { endurance: 0.1, precision: 0.2, payload: 0.1, openSource: 0.6 }
    };

    const weight = weights[category];
    
    return drones.map(drone => {
        // 标准化处理
        const maxEndurance = Math.max(...drones.map(d => d.specs.endurance));
        const maxPayload = Math.max(...drones.map(d => d.specs.payload));
        
        // 精度映射为数值
        const precisionMap = { '厘米级': 10, '亚米级': 8, '米级': 5 };
        
        // 开源程度映射
        const openSourceMap = { 
            '开源，支持二次开发': 10, 
            '部分开源': 7, 
            '提供开发工具': 5, 
            '不开源': 3, 
            '信息不详': 2 
        };
        
        const score = 
            (drone.specs.endurance / maxEndurance) * weight.endurance +
            (precisionMap[drone.specs.precision] / 10) * weight.precision +
            (drone.specs.payload / maxPayload) * weight.payload +
            (openSourceMap[drone.openSource] / 10) * weight.openSource;
        
        return {
            ...drone,
            score: Math.round(score * 1000) / 10 // 转换为百分比
        };
    }).sort((a, b) => b.score - a.score);
}

// 获取分类无人机列表
function getDronesByCategory(category = 'all') {
    if (category === 'all') return droneDatabase;
    return droneDatabase.filter(drone => drone.category === category);
}

// 搜索无人机
function searchDrones(query, category = 'all') {
    const filteredDrones = getDronesByCategory(category);
    
    if (!query.trim()) return filteredDrones;
    
    const searchTerm = query.toLowerCase();
    return filteredDrones.filter(drone => 
        drone.name.toLowerCase().includes(searchTerm) ||
        drone.brand.toLowerCase().includes(searchTerm) ||
        drone.features.some(feature => feature.toLowerCase().includes(searchTerm)) ||
        drone.coreTech.toLowerCase().includes(searchTerm) ||
        drone.application.toLowerCase().includes(searchTerm)
    );
}

// 生成对比图表数据 - 更新对比指标
function generateComparisonChartData(drone1, drone2) {
    return {
        labels: ['续航能力', '负载能力', '探测精度', '开源程度', '应用成熟度'],
        datasets: [
            {
                label: drone1.name,
                data: [
                    drone1.specs.endurance / 60, // 转换为小时
                    drone1.specs.payload,
                    drone1.specs.precision === '厘米级' ? 10 : drone1.specs.precision === '亚米级' ? 8 : 5,
                    drone1.openSource === '开源，支持二次开发' ? 10 : drone1.openSource === '部分开源' ? 7 : drone1.openSource === '提供开发工具' ? 5 : drone1.openSource === '不开源' ? 3 : 2,
                    drone1.rating // 应用成熟度用评分表示
                ],
                borderColor: '#00ffff',
                backgroundColor: 'rgba(0, 255, 255, 0.1)',
                pointBackgroundColor: '#00ffff'
            },
            {
                label: drone2.name,
                data: [
                    drone2.specs.endurance / 60,
                    drone2.specs.payload,
                    drone2.specs.precision === '厘米级' ? 10 : drone2.specs.precision === '亚米级' ? 8 : 5,
                    drone2.openSource === '开源，支持二次开发' ? 10 : drone2.openSource === '部分开源' ? 7 : drone2.openSource === '提供开发工具' ? 5 : drone2.openSource === '不开源' ? 3 : 2,
                    drone2.rating
                ],
                borderColor: '#ff6b6b',
                backgroundColor: 'rgba(255, 107, 107, 0.1)',
                pointBackgroundColor: '#ff6b6b'
            }
        ]
    };
}

// 生成详细对比信息
function generateDetailedComparison(drone1, drone2) {
    return [
        { label: '厂商', value1: drone1.brand, value2: drone2.brand },
        { label: '核心技术方案', value1: drone1.coreTech, value2: drone2.coreTech },
        { label: '技术实现细节', value1: drone1.techDetails, value2: drone2.techDetails },
        { label: '是否开源', value1: drone1.openSource, value2: drone2.openSource },
        { label: '实际应用验证', value1: drone1.application, value2: drone2.application },
        { label: '备注', value1: drone1.notes, value2: drone2.notes }
    ];
}