import { CityBudgetIndex, HowToGuide } from '../types';

export const CITIES_BUDGET_DATA: CityBudgetIndex[] = [
  {
    id: 'krakow',
    city: '克拉科夫 (Kraków)',
    country: '波兰 🇵🇱',
    avgDailyCostEUR: 38,
    avgDailyCostCNY: 298,
    cheapestFlightHub: '伦敦 / 米兰转机 Wizz Air €15起',
    hostelBedPriceEUR: 12,
    mealPriceEUR: 6,
    vibe: '中世纪童话古城 / 浓郁人文与极低物价',
    topFreeAttraction: '集市广场漫步与瓦维尔城堡外观',
    budgetHack: '去传统的波兰奶吧(Bar Mleczny)吃红菜汤和饺子，饱餐一顿仅需€4。',
    imageUrl: 'https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'budapest',
    city: '布达佩斯 (Budapest)',
    country: '匈牙利 🇭🇺',
    avgDailyCostEUR: 42,
    avgDailyCostCNY: 330,
    cheapestFlightHub: '全欧维兹航空枢纽直达 €18起',
    hostelBedPriceEUR: 14,
    mealPriceEUR: 7,
    vibe: '多瑙河畔明珠 / 废墟酒吧与平价温泉',
    topFreeAttraction: '渔人堡清晨俯瞰多瑙河国会大厦',
    budgetHack: '避开旅游区盖勒特，去深受本地游客喜爱且门票更便宜的卢卡奇温泉(Lukács Thermal Bath)。',
    imageUrl: 'https://images.unsplash.com/photo-1514896856000-91cb6de818e0?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'prague',
    city: '布拉格 (Prague)',
    country: '捷克 🇨🇿',
    avgDailyCostEUR: 48,
    avgDailyCostCNY: 375,
    cheapestFlightHub: '瑞安航空枢纽 / 柏林坐大巴4小时直达',
    hostelBedPriceEUR: 16,
    mealPriceEUR: 8,
    vibe: '金色红瓦尖塔古城 / 啤酒比水便宜',
    topFreeAttraction: '清晨6点的查理大桥漫步',
    budgetHack: '在本地酒馆点生啤(Pilsner Urquell)，避开查理大桥两端500米内的任何换汇店与冰淇淋店。',
    imageUrl: 'https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'lisbon',
    city: '里斯本 (Lisbon)',
    country: '葡萄牙 🇵🇹',
    avgDailyCostEUR: 55,
    avgDailyCostCNY: 430,
    cheapestFlightHub: '马德里 / 巴黎转机 EasyJet €22起',
    hostelBedPriceEUR: 18,
    mealPriceEUR: 9,
    vibe: '阳光复古电车 / 蛋挞与大西洋海风',
    topFreeAttraction: '太阳门观景台(Miradouro das Portas do Sol)日落',
    budgetHack: '办一张 Navegante 交通充值卡，坐28路复古电车单次仅€1.65（上车直接向司机买要€3.1）。',
    imageUrl: 'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'athens',
    city: '雅典 (Athens)',
    country: '希腊 🇬🇷',
    avgDailyCostEUR: 52,
    avgDailyCostCNY: 405,
    cheapestFlightHub: '爱琴海航空早鸟 / 罗马转机 €20起',
    hostelBedPriceEUR: 17,
    mealPriceEUR: 8,
    vibe: '古希腊文明摇篮 / 爱琴海岛屿跳岛中转站',
    topFreeAttraction: '利卡维多斯山(Lycabettus)免费远眺卫城全景',
    budgetHack: '路边摊买个巨型卷饼(Souvlaki Pita)只要€3.2，肉多管饱，比坐下来点正餐划算得多。',
    imageUrl: 'https://images.unsplash.com/photo-1555993539-1732b0258235?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'madrid',
    city: '马德里 (Madrid)',
    country: '西班牙 🇪🇸',
    avgDailyCostEUR: 62,
    avgDailyCostCNY: 485,
    cheapestFlightHub: '中国大陆直飞高性价比门户 / 伊比利亚枢纽',
    hostelBedPriceEUR: 20,
    mealPriceEUR: 11,
    vibe: '热情热情不夜城 / 世界级美术馆免费时段',
    topFreeAttraction: '普拉多博物馆每日闭馆前2小时免费入场',
    budgetHack: '晚上去传统 tapas 吧点饮料，很多老派西班牙小馆会免费附赠一份扎实的下酒菜。',
    imageUrl: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rome',
    city: '罗马 (Rome)',
    country: '意大利 🇮🇹',
    avgDailyCostEUR: 75,
    avgDailyCostCNY: 585,
    cheapestFlightHub: '中国东航/国航直飞常年特价地',
    hostelBedPriceEUR: 26,
    mealPriceEUR: 14,
    vibe: '露天历史大博物馆 / 意面浓缩咖啡',
    topFreeAttraction: '特莱维喷泉与万神殿外观',
    budgetHack: '自带空水瓶！罗马全城密布上千个古老免费直饮水泉(Nasoni)，水质极佳冰凉，千万别花€2买矿泉水。',
    imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'paris',
    city: '巴黎 (Paris)',
    country: '法国 🇫🇷',
    avgDailyCostEUR: 95,
    avgDailyCostCNY: 740,
    cheapestFlightHub: '国内三大航直飞 / 伦敦坐欧洲之星',
    hostelBedPriceEUR: 36,
    mealPriceEUR: 18,
    vibe: '浪漫艺术之都 / 塞纳河左岸漫步',
    topFreeAttraction: '塞纳河畔散步与圣心大教堂免费入场',
    budgetHack: '绝不要在饭店单点软饮。法语对服务生说“Une carafe d\'eau s\'il vous plaît”，法国法律规定必须免费供应自来水。',
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'amsterdam',
    city: '阿姆斯特丹 (Amsterdam)',
    country: '荷兰 🇳🇱',
    avgDailyCostEUR: 110,
    avgDailyCostCNY: 860,
    cheapestFlightHub: '史基浦枢纽 / 坐 Flixbus 避开高昂住宿',
    hostelBedPriceEUR: 45,
    mealPriceEUR: 20,
    vibe: '运河自行车网 / 自由包容与前卫艺术',
    topFreeAttraction: '搭乘中央火车站后方免费过江轮渡去 NDSM 艺术区',
    budgetHack: '阿姆斯特丹中心区住宿极贵！强烈建议住近郊（如哈勒姆 Haarlem 或乌得勒支），坐火车15分钟直达，房费省50%。',
    imageUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'zurich',
    city: '苏黎世 (Zürich)',
    country: '瑞士 🇨🇭',
    avgDailyCostEUR: 145,
    avgDailyCostCNY: 1130,
    cheapestFlightHub: '瑞航直达 / 建议德国跨境买廉价物资带入',
    hostelBedPriceEUR: 58,
    mealPriceEUR: 28,
    vibe: '湖光山色顶配金融城 / 欧洲物价天花板',
    topFreeAttraction: '苏黎世湖畔天鹅喂食与林登霍夫山观景',
    budgetHack: '去超市（Coop 或 Migros）买现烤烤鸡和三明治当正餐，瑞士餐厅一碗牛肉汤都要€25。',
    imageUrl: 'https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&w=800&q=80'
  }
];

export const HOW_TO_GUIDES: HowToGuide[] = [
  {
    id: 'cheap_flight_routing',
    icon: '✈️',
    title: '从哪里出发到哪里最便宜？实操4步法',
    subtitle: '掌握跨洲廉航拼接与跳岛转机逻辑',
    badge: '省钱核心秘籍',
    questionPrompt: '请教从中国出发去欧洲，怎样组合机票最省钱？',
    quickAnswer: [
      '第一步：定枢纽门户。中国大陆出发最便宜的欧洲中转跳板通常是：米兰(MXP)、雅典(ATH)、马德里(MAD)或布达佩斯(BUD)。常年有往返2500-3800人民币的基准航线。',
      '第二步：善用中东航司转机。关注土耳其航空(伊斯坦布尔)、卡塔尔航空(多哈)、阿联酋航空。土航甚至提供转机超20小时免费入住星级酒店或免费博斯普鲁斯海峡游。',
      '第三步：欧洲内陆无缝衔接瑞安(Ryanair)或维兹(WizzAir)。例如飞抵米兰后，搭乘€14的瑞安直飞巴黎/布拉格。千万注意：廉航机场通常在偏远郊区（如巴黎博韦BVA），算大巴费后再买。',
      '第四步：周二晚间与周三清晨黄金购票期。欧洲航司系统习惯在周二夜间清理未付款占座票，此时放出的促销仓位最多。'
    ]
  },
  {
    id: 'ryanair_bag',
    icon: '🎒',
    title: '欧洲廉航行李规避托运费指南',
    subtitle: '瑞安(Ryanair) 40x20x25cm 极限塞包术',
    badge: '实操避坑',
    questionPrompt: '坐瑞安航空怎么带行李才不会被罚款几十欧？',
    quickAnswer: [
      '基础铁律：最便宜的 Value 票价【绝不包含】普通登机箱！只允许带一件能塞进前排座椅下方的随身小包（尺寸严限 40 x 20 x 25 cm）。',
      '登机口抽查重灾区：登机口会有铁架子测量框。如果你的背包鼓起塞不进去，当场罚款 €46 - €70！比机票本身还贵。',
      '终极省钱神器：在网上购买“廉航开合式方包”（淘宝搜瑞安专用包），尺寸刚好卡在40x20x25，利用真空压缩袋能装下夏秋5天衣物。',
      '值机避坑：【必须提前在线值机并截图保存电子登机牌】！去机场柜台现场值机打印登机牌，瑞安会无情收取 €55 /人的手续费！'
    ],
    calculatorType: 'ryanair_bag'
  },
  {
    id: 'eurail_math',
    icon: '🚆',
    title: '欧铁通票(Eurail Pass)到底划不划算？',
    subtitle: '通票 vs 单次早鸟票算账逻辑',
    badge: '交通防坑',
    questionPrompt: '去欧洲玩15天，应该买欧铁通票还是单独买火车票？',
    quickAnswer: [
      '通票划算场景：行程跨越3个以上国家、且都在西欧/北欧（瑞士、德国、奥地利、荷兰），每天坐车时间长、随时想说走就走。',
      '通票大坑场景（法国、意大利、西班牙）：这些国家的跨国高速列车（如TGV、Frecciarossa）即使用 Eurail 通票，也【必须强制额外掏钱订座】！每单次订座费 €10 - €35 不等。',
      '最省钱组合拳：德国境内的中长途提前30天抢 DB Super Sparpreis 早鸟票（€17.9起）；意大利境内买 Trenitalia 或 Italo 早鸟票；东欧全线坐 Flixbus 大巴。',
      '瑞士例外：瑞士物价极高，单买火车票极贵。只要在瑞士待3天以上，强烈建议买瑞士旅行通票(Swiss Travel Pass)或半价卡。'
    ],
    calculatorType: 'eurail_pass'
  },
  {
    id: 'schengen_visa',
    icon: '🛂',
    title: '申根签证与跨国入境避坑指南',
    subtitle: '首入国、停留天数与过境签雷区',
    badge: '签证必看',
    questionPrompt: '去欧洲多国游，申根签申请和过境有什么千万要注意的？',
    quickAnswer: [
      '向谁递签？【最长停留国原则】。如果法国住5天，意大利住6天，必须向意大利使馆申请！如果天数一样，向【首个入境申根国】申请。违规可能被海关原路遣返。',
      '转机大坑：购买经由伦敦（英国）转机去申根区的廉航机票时，务必核实是否需要重新托运行李！如果廉航需要出海关取行李再托运，你【必须持有英国过境签证】，否则直接在始发地拒绝登机。',
      '医疗保险硬指标：申根签证要求旅游医疗险保额必须 ≥ 3万欧元（约30万人民币），且承保区域必须写明“申根地区”或“Global”，漏买直接拒签。'
    ],
    calculatorType: 'schengen_visa'
  }
];

export const PRESET_ORIGINS = [
  '上海 (PVG)',
  '北京 (PEK)',
  '广州 (CAN)',
  '香港 (HKG)',
  '台北 (TPE)',
  '纽约 (JFK)',
  '伦敦 (LHR)',
  '悉尼 (SYD)'
];

export const PRESET_DESTINATIONS = [
  '欧洲任意廉航低价中转枢纽 (推荐)',
  '意大利 (罗马/米兰/佛罗伦萨)',
  '法国+瑞士 (巴黎/苏黎世/日内瓦)',
  '中东欧高性价比区 (布拉格/布达佩斯/维也纳)',
  '伊比利亚半岛 (马德里/巴塞罗那/里斯本)',
  '北欧极光与峡湾 (冰岛/挪威/丹麦)',
  '巴尔干免签/落地签宝藏国 (塞尔维亚/波黑)'
];
