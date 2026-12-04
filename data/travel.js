/*
 * 旅行足迹数据
 *
 * 只维护这个文件即可，页面不会写死地点。
 * 核心字段：
 *   id        唯一标识
 *   scope     对应 scopes[].id（domestic / world）
 *   name      显示名称
 *   label     可选，覆盖显示名称
 *   region    省份 / 大区，用于国内省份分组与地图高亮
 *   country   国别，用于世界国别分组
 *   continent 可选，所属大洲
 *   subregion 可选，细分区域
 *   mapName   地图区域名；不填时优先用 region / country
 *   plate     地市级别代码，如浙A、浙B；国内同省内按此排序
 *   coord     [经度, 纬度]
 *   visitedAt 可选，记录时间
 *   note      可选，简短备注
 *   link      可选，详情链接
 *   color     可选，点位颜色
 *
 * scopes 中的 groupBy / groupOrder / groupSuffix 控制列表分组与顺序。
 * 其他字段可随时增加；页面只读取已知字段，未识别字段会被保留。
 */
window.TRAVEL_DATA = {
  version: 1,
  meta: {
    updated: '2026-12-04',
    source: '本地数据文件'
  },
  scopes: [
    {
      id: 'domestic',
      label: '国内',
      map: 'china',
      unit: '城市',
      groupBy: 'region',
      groupName: '省份',
      groupOrder: ['浙江', '北京', '天津', '河北', '山西', '内蒙古', '辽宁', '吉林', '黑龙江', '上海', '江苏', '安徽', '福建', '江西', '山东', '河南', '湖北', '湖南', '广东', '广西', '海南', '重庆', '四川', '贵州', '云南', '西藏', '陕西', '甘肃', '青海', '宁夏', '新疆', '香港', '澳门', '台湾'],
      filterable: true,
      groupSuffix: '省',
      groupExceptions: ['北京', '上海', '重庆', '香港', '澳门', '天津'],
      accent: '#a5d8ff',
      regionColor: 'rgba(125, 211, 252, 0.16)',
      regionBorder: 'rgba(125, 211, 252, 0.34)'
    },
    {
      id: 'world',
      label: '世界',
      map: 'world',
      unit: '国家',
      groupBy: 'continent',
      groupName: '大洲',
      groupOrder: ['亚洲', '欧洲', '非洲', '北美洲', '南美洲', '大洋洲'],
      filterable: true,
      accent: '#c4b5fd',
      regionColor: 'rgba(196, 181, 253, 0.16)',
      regionBorder: 'rgba(196, 181, 253, 0.34)'
    }
  ],
  places: [
    {
      id: 'cn-changsha', scope: 'domestic', name: '长沙', region: '湖南', mapName: '湖南', plate: '湘A',
      coord: [112.9389, 28.2278], visitedAt: '2023-10', note: '湘江两岸，老街与夜市', link: '', color: '', custom: { weather: '湿润' }
    },
    {
      id: 'cn-chengdu', scope: 'domestic', name: '成都', region: '四川', mapName: '四川', plate: '川A',
      coord: [104.066128, 30.572924], visitedAt: '2022-05', note: '茶馆、巷子与慢节奏', link: '', color: ''
    },
    {
      id: 'cn-chongqing', scope: 'domestic', name: '重庆', region: '重庆', mapName: '重庆', plate: '渝A',
      coord: [106.552, 29.563], visitedAt: '2021-11', note: '山城立体 street', link: '', color: ''
    },
    {
      id: 'cn-sanya', scope: 'domestic', name: '三亚', region: '海南', mapName: '海南', plate: '琼B',
      coord: [109.5121, 18.2528], visitedAt: '2020-02', note: '海岸线', link: '', color: ''
    },
    {
      id: 'cn-haikou', scope: 'domestic', name: '海口', region: '海南', mapName: '海南', plate: '琼A',
      coord: [110.1999, 20.0442], visitedAt: '2020-02', note: '骑楼老街', link: '', color: ''
    },
    {
      id: 'cn-beijing', scope: 'domestic', name: '北京', region: '北京', mapName: '北京', plate: '京A',
      coord: [116.4074, 39.9042], visitedAt: '2019-09', note: '胡同与中轴线', link: '', color: ''
    },
    {
      id: 'cn-nanjing', scope: 'domestic', name: '南京', region: '江苏', mapName: '江苏', plate: '苏A',
      coord: [118.797, 32.0603], visitedAt: '2023-04', note: '城墙、梧桐与秦淮', link: '', color: ''
    },
    {
      id: 'cn-shaoxing', scope: 'domestic', name: '绍兴', region: '浙江', mapName: '浙江', plate: '浙C',
      coord: [120.5824, 30.053], visitedAt: '2023-04', note: '水巷与老宅', link: '', color: ''
    },
    {
      id: 'cn-hangzhou', scope: 'domestic', name: '杭州', region: '浙江', mapName: '浙江', plate: '浙A',
      coord: [120.2099, 30.2466], visitedAt: '2023-04', note: '湖边漫游', link: '', color: ''
    },
    {
      id: 'cn-taiyuan', scope: 'domestic', name: '太原', region: '山西', mapName: '山西', plate: '晋A',
      coord: [112.5507, 37.8706], visitedAt: '2024-08', note: '晋中古建起点', link: '', color: ''
    },
    {
      id: 'cn-xinzhou', scope: 'domestic', name: '忻州', region: '山西', mapName: '山西', plate: '晋H',
      coord: [112.7342, 38.4167], visitedAt: '2024-08', note: '五台山', link: '', color: ''
    },
    {
      id: 'cn-datong', scope: 'domestic', name: '大同', region: '山西', mapName: '山西', plate: '晋B',
      coord: [113.3668, 40.0968], visitedAt: '2024-08', note: '石窟与古城墙', link: '', color: ''
    },
    {
      id: 'cn-shuozhou', scope: 'domestic', name: '朔州', region: '山西', mapName: '山西', plate: '晋F',
      coord: [112.4329, 39.3316], visitedAt: '2024-08', note: '应县木塔', link: '', color: ''
    },
    {
      id: 'cn-lvliang', scope: 'domestic', name: '吕梁', region: '山西', mapName: '山西', plate: '晋J',
      coord: [111.1382201, 37.5180245], visitedAt: '2024-08', note: '黄河边', link: '', color: ''
    },
    {
      id: 'cn-linfen', scope: 'domestic', name: '临汾', region: '山西', mapName: '山西', plate: '晋L',
      coord: [111.512998, 36.0885338], visitedAt: '2024-08', note: '壶口瀑布', link: '', color: ''
    },
    {
      id: 'cn-jinzhong', scope: 'domestic', name: '晋中', region: '山西', mapName: '山西', plate: '晋K',
      coord: [112.7383414, 37.6866796], visitedAt: '2024-08', note: '平遥与王家大院', link: '', color: ''
    },
    {
      id: 'cn-ningbo', scope: 'domestic', name: '宁波', region: '浙江', mapName: '浙江', plate: '浙B',
      coord: [121.549792, 29.868337], visitedAt: '2022-10', note: '港口与老外滩', link: '', color: ''
    },
    {
      id: 'cn-taizhou', scope: 'domestic', name: '台州', region: '浙江', mapName: '浙江', plate: '浙J',
      coord: [121.428599, 28.661378], visitedAt: '2022-10', note: '山海之间', link: '', color: ''
    },
    {
      id: 'cn-jinhua', scope: 'domestic', name: '金华', region: '浙江', mapName: '浙江', plate: '浙G',
      coord: [119.649506, 29.089524], visitedAt: '2022-10', note: '浙中停留', link: '', color: ''
    },
    {
      id: 'cn-wenzhou', scope: 'domestic', name: '温州', region: '浙江', mapName: '浙江', plate: '浙D',
      coord: [120.672111, 28.000575], visitedAt: '2022-10', note: '瓯江沿线', link: '', color: ''
    },
    {
      id: 'cn-jiaxing', scope: 'domestic', name: '嘉兴', region: '浙江', mapName: '浙江', plate: '浙F',
      coord: [120.750865, 30.762653], visitedAt: '2022-10', note: '水乡短线', link: '', color: ''
    },
    {
      id: 'cn-shanghai', scope: 'domestic', name: '上海', region: '上海', mapName: '上海', plate: '沪A',
      coord: [121.472644, 31.231706], visitedAt: '2021-06', note: '街头与展览', link: '', color: ''
    },
    {
      id: 'cn-suzhou', scope: 'domestic', name: '苏州', region: '江苏', mapName: '江苏', plate: '苏E',
      coord: [120.619585, 31.299379], visitedAt: '2021-06', note: '园林与巷弄', link: '', color: ''
    },
    {
      id: 'cn-huzhou', scope: 'domestic', name: '湖州', region: '浙江', mapName: '浙江', plate: '浙E',
      coord: [120.102398, 30.867198], visitedAt: '2021-06', note: '太湖边', link: '', color: ''
    },
    {
      id: 'cn-fuzhou', scope: 'domestic', name: '福州', region: '福建', mapName: '福建', plate: '闽A',
      coord: [119.306239, 26.075302], visitedAt: '2023-12', note: '榕树与三坊七巷', link: '', color: ''
    },
    {
      id: 'cn-shenzhen', scope: 'domestic', name: '深圳', region: '广东', mapName: '广东', plate: '粤B',
      coord: [114.085947, 22.547], visitedAt: '2020-08', note: '城市线条', link: '', color: ''
    },
    {
      id: 'cn-hongkong', scope: 'domestic', name: '香港', region: '香港', mapName: '香港', plate: '粤Z',
      coord: [114.177216, 22.302711], visitedAt: '2020-08', note: '维港与山坡', link: '', color: ''
    },
    {
      id: 'cn-macao', scope: 'domestic', name: '澳门', region: '澳门', mapName: '澳门', plate: '粤Z',
      coord: [113.552971, 22.210928], visitedAt: '2020-08', note: '旧城街区', link: '', color: ''
    },
    {
      id: 'cn-xiamen', scope: 'domestic', name: '厦门', region: '福建', mapName: '福建', plate: '闽D',
      coord: [118.11022, 24.490474], visitedAt: '2023-12', note: '海边与骑楼', link: '', color: ''
    },
    {
      id: 'cn-quanzhou', scope: 'domestic', name: '泉州', region: '福建', mapName: '福建', plate: '闽C',
      coord: [118.589421, 24.908853], visitedAt: '2023-12', note: '古城与海丝遗迹', link: '', color: ''
    },
    {
      id: 'cn-shantou', scope: 'domestic', name: '汕头', region: '广东', mapName: '广东', plate: '粤D',
      coord: [116.708463, 23.37102], visitedAt: '2023-12', note: '小公园', link: '', color: ''
    },
    {
      id: 'cn-dalian', scope: 'domestic', name: '大连', region: '辽宁', mapName: '辽宁', plate: '辽B',
      coord: [121.618622, 38.91459], visitedAt: '2025-07', note: '海岸与铁路', link: '', color: ''
    },
    {
      id: 'cn-huangshan', scope: 'domestic', name: '黄山', region: '安徽', mapName: '安徽', plate: '皖J',
      coord: [118.1299559, 30.2841703], visitedAt: '2025-07', note: '山脊线', link: '', color: ''
    },

    {
      id: 'world-china', scope: 'world', name: '中国', label: '中国', country: '中国', continent: '亚洲', subregion: '东亚', mapName: 'China',
      coord: [116.4, 39.9], visitedAt: '2026', note: '北京', capital: '北京', cities: ['北京'], link: '', color: ''
    },
    {
      id: 'world-france', scope: 'world', name: 'France', label: '法国', country: '法国', continent: '欧洲', subregion: '西欧', mapName: 'France',
      coord: [2.345, 48.856], visitedAt: '2024', note: '巴黎、科尔马', capital: '巴黎', cities: ['巴黎', '科尔马'], link: '', color: ''
    },
    {
      id: 'world-italy', scope: 'world', name: 'Italy', label: '意大利', country: '意大利', continent: '欧洲', subregion: '南欧', mapName: 'Italy',
      coord: [12.488, 41.9], visitedAt: '2024', note: '罗马、比萨、佛罗伦萨、威尼斯、米兰', capital: '罗马', cities: ['罗马', '比萨', '佛罗伦萨', '威尼斯', '米兰'], link: '', color: ''
    },
    {
      id: 'world-switzerland', scope: 'world', name: 'Switzerland', label: '瑞士', country: '瑞士', continent: '欧洲', subregion: '西欧', mapName: 'Switzerland',
      coord: [7.447, 46.948], visitedAt: '2024', note: '琉森、因特拉肯、伯尔尼', capital: '伯尔尼', cities: ['琉森', '因特拉肯', '伯尔尼'], link: '', color: ''
    },
    {
      id: 'world-japan', scope: 'world', name: 'Japan', label: '日本', country: '日本', continent: '亚洲', subregion: '东亚', mapName: 'Japan',
      coord: [139.767, 35.681], visitedAt: '2023', note: '大阪、奈良、京都', capital: '东京', cities: ['大阪', '奈良', '京都'], link: '', color: ''
    },
    {
      id: 'world-korea', scope: 'world', name: 'Korea', label: '韩国', country: '韩国', continent: '亚洲', subregion: '东亚', mapName: 'Korea',
      coord: [126.996, 37.56], visitedAt: '2023', note: '济州岛', capital: '首尔', cities: ['济州岛'], link: '', color: ''
    },
    {
      id: 'world-vietnam', scope: 'world', name: 'Vietnam', label: '越南', country: '越南', continent: '亚洲', subregion: '东南亚', mapName: 'Vietnam',
      coord: [105.842, 21.05], visitedAt: '2025', note: '河内', capital: '河内', cities: ['河内'], link: '', color: ''
    },
    {
      id: 'world-indonesia', scope: 'world', name: 'Indonesia', label: '印度尼西亚', country: '印度尼西亚', continent: '亚洲', subregion: '东南亚', mapName: 'Indonesia',
      coord: [107.548, -6.165], visitedAt: '2025', note: '雅加达、巴厘岛、泗水、佩尼达', capital: '雅加达', cities: ['雅加达', '巴厘岛', '泗水', '佩尼达'], link: '', color: ''
    }
  ]
};
