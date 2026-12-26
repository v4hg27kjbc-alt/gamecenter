
// ===== 国际化 (i18n) =====
const i18n = {
  zh: {
    // --- 页面基础 ---
    pageTitle: '民航客机收藏馆 | Airliner Collection',
    headerTitle: '民航客机收藏馆',
    headerSubtitle: '作者 Marvis & Henry',
    searchPlaceholder: '搜索飞行器型号或名称…',
    backToTop: '返回顶部',

    // --- 排序 ---
    sortSpeed: '速度',
    sortRange: '航程',
    sortCapacity: '载客量',
    luckyButton: '🎲 手气不错',

    // --- 筛选 ---
    filterCivil: '民航客机',
    filterFighter: '战斗机',
    filterBomber: '轰炸机',
    filterTransport: '运输机',
    filterHelicopter: '直升机',
    filterAll: '全部',
    countryAll: '全部航司',

    collected: '已收藏',
    collectionUnit: '架',

    // --- 对比 ---
    compareTitle: '机型对比',
    selectAircraft1: '选择机型 1',
    selectAircraft2: '选择机型 2',
    startCompare: '开始对比',
    clearCompare: '清除',
    cancelCompare: '取消对比',
    addCompare: '加入对比',

    // --- 详情弹窗 ---
    operatingAirlines: '运营航司',
    visitWebsite: '访问官网',

    // --- 搜索提示 ---
    searchFound: '找到',
    searchMatch: '款匹配飞行器',
    searchNoMatch1: '未找到匹配"',
    searchNoMatch2: '"的飞行器',
    searchNoMatchFriendly: '未找到匹配的飞机，试试其他关键词',
    searchFound: '找到 N 款匹配飞行器',


    // --- 公告 ---
    announcement: '16家航司Logo全新设计款上线，点击卡片查看详情',

    // --- 标签 ---
    tag_double_deck: '双层客舱',
    tag_super_jumbo: '超大型',
    tag_quad_engine: '四发',
    tag_twin_engine: '双发',
    tag_composite: '复合材料',
    tag_ultra_range: '超远程',
    tag_narrow_body: '窄体',
    tag_wide_body: '宽体',
    tag_domestic: '国产',
    tag_fuel_efficient: '省油',
    tag_regional: '支线',
    tag_fifth_gen: '五代机',
    tag_stealth: '隐身',
    tag_strategic: '战略级',
    tag_attack: '武装',


    // --- 更新横幅 ---
    updateBanner: '<span class="banner-highlight">一封信 & AI 机型故事上线</span> · 点顶栏信封读作者告别信，详情页可听 AI 拟人故事；作者最后一次更新，我们寒假再见（2026.8.27）',
    photoAiTitle: '照片识机 · AI 识别机型',
    photoAiBtn: '照片识机',
    photoAiQ1: '第 1 题 · 飞机属于哪一类？',
    photoAiQ2: '第 2 题 · 发动机布局属于哪种？',
    photoAiStart: '开始识别',
    photoAiHint: '选完两道题后开始',
    photoAiUpload: '上传照片',
    photoAiCamera: '拍照识别',
    photoAiAnalyzing: 'AI 识别中…',
    photoAiResultName: '识别结果',
    photoAiOpenDetail: '查看机型详情',
    photoAiRetry: '重新识别',
    photoAiCand: '不确定？点选最接近的机型：',
    photoAiErrNetwork: 'AI 识别服务连接失败，请稍后重试',

    // --- AI 收藏分析 ---
    collectAnalysisBtn: 'AI 收藏分析',
    collectAnalysisTitle: 'AI 收藏分析 · 机库洞察报告',
    collectAnalysisLoading: 'AI 正在分析你的机库…',
    collectAnalysisEmptyTitle: '机库还是空的',
    collectAnalysisEmptyDesc: '先去收藏几架心仪的机型，AI 才能帮你分析收藏偏好哦～',
    collectAnalysisEmptyBtn: '去逛逛',
    collectAnalysisReBtn: '换一批解读',
    collectAnalysisErr: 'AI 分析服务连接失败，请稍后重试',

    // --- 反馈与建议 ---
    feedbackBtn: '反馈与建议',
    feedbackTitle: '反馈与建议',
    feedbackDesc: '你的每一条建议，都会帮助我们做得更好。提交后内容将直接提交至本站自营后台（仅站长可见，不再经过任何第三方平台），可在页面底部「我的反馈记录」查看处理进度与站长回复；如填写了邮箱，受理与处理结果会邮件通知你。',
    fbTypeLabel: '反馈类型',
    fbFeature: '功能建议',
    fbBug: 'Bug 反馈',
    fbContentType: '内容纠错',
    fbUx: '体验优化',
    fbOther: '其他',
    fbContentLabel: '反馈内容',
    fbContentPh: '请描述你的建议、遇到的问题或想说的任何话…',
    fbNameLabel: '姓名（选填）',
    fbNamePh: '便于我们称呼你，不填也可正常提交',
    fbPhoneLabel: '手机号（选填）',
    fbPhonePh: '便于我们联系你，不填也可正常提交',
    fbEmailLabel: '接收受理通知的邮箱（选填）',
    fbEmailPh: '填写后，受理与处理结果会邮件通知你',
    fbContactHint: '姓名与联系方式均可选填，仅用于本次反馈的沟通与受理通知，不会公开。',
    fbSubmit: '提交反馈',
    fbCopy: '复制内容',
    fbExport: '导出记录',
    fbNoteOk: '反馈已提交至站内自营后台，并已保存到本机记录。可点击页面底部「我的反馈记录」查看当前处理进度与站长回复；如填写了邮箱，受理与处理结果会邮件通知你。',
    fbNoteCopy: '反馈内容已复制到剪贴板，可自行粘贴保存或通过页面底部公布的联系方式发给站长。',
    fbNoteExport: '已导出本地反馈记录（JSON 文件），可用于自行统计。',
    fbNoteErr: '请先填写反馈内容',
    myFbBtn: '我的反馈记录',
    myFbTitle: '我的反馈记录',
    myFbSub: '查看处理进度与站长回复',
    myFbTip: '这里只展示你在本机提交过的反馈：不联网时读取本机留底，联网后按本机随机生成的匿名标识同步站内后台的最新处理进度与站长回复（不包含姓名、电话、邮箱等联系方式）。',
    myFbLoading: '正在读取反馈记录…',
    myFbEmpty: '你还没有提交过反馈。点击底部「反馈与建议」即可提交，提交后可在这里查看处理进度与站长回复。',
    myFbLocalTag: '本机留底',
    myFbRemoteTag: '站内后台',
    myFbProgress: '处理进度',
    myFbReply: '站长回复：',
    myFbStNew: '待处理',
    myFbStDoing: '处理中',
    myFbStDone: '已处理',

    // --- 涂装画廊 ---
    liveryGallery: '涂装画廊',
    liveryGallerySub: '同款机型 · 经典航司涂装',
    liveryMy: '我的涂装收藏',
    liveryDownload: '下载涂装',
    liveryCollect: '收藏',
    liveryCollected: '已收藏',
    liveryFold: '涂装详情',
    liveryFoldHide: '收起详情',
    liveryEmpty: '还没有收藏任何涂装，快去机型详情里逛逛吧！',
    liveryExport: '导出收藏图',
    liveryExportAll: '导出全部涂装',
    liveryExportSuccess: '涂装收藏图已导出',
    liveryNoImage: '该机型暂未收录涂装数据',
    liveryCollectSuccess: '已收藏该涂装',
    liveryUncollectSuccess: '已取消收藏该涂装',
    liveryDownloadSuccess: '涂装图片已下载',
    liveryDownloadSuccess: '涂装图片已下载',
    liveryCollectSuccess: '已收藏涂装',
    liveryUncollectSuccess: '已取消收藏',
    liveryNoImage: '经典涂装',

    // --- 收藏记录 ---
    collectRecord: '收藏记录',
    collectRecordSub: '机型与涂装收藏汇总',
    collectRecordTabAll: '全部',
    collectRecordTabAircraft: '机型收藏',
    collectRecordTabLivery: '涂装收藏',
    collectRecordEmpty: '还没有任何收藏，快去逛逛吧！',
    collectRecordEmptyAircraft: '还没有收藏任何机型',
    collectRecordEmptyLivery: '还没有收藏任何涂装',
    collectRecordType: '机型',
    collectRecordLiveryType: '涂装',
    collectRecordRemove: '取消收藏',

    // --- AI 问答 ---
    aiChat: '问 AI',
    aiPlaceholder: '输入航空问题...',
    aiSend: '发送',
    aiDisclaimer: 'AI 回答仅供参考',
    aiTimeout: '请求超时，请重试',
    aiError: 'AI 暂时不可用，请稍后重试',
    aiClose: '关闭',


    // --- 规格标签 ---
    specCruiseSpeed: '巡航速度',
    specMaxSpeed: '最大速度',
    specMaxRange: '最大航程',
    specRange: '航程',
    specCombatRadius: '作战半径',
    specCapacity: '载客量',
    specLoad: '载重',
    specWingspan: '翼展',
    specCeiling: '升限',
    specRotorDiameter: '旋翼直径',
    specEngine: '发动机型号',
    specSeats: '座位数',
    specMTOW: '最大起飞重量',
    specLength: '机身长度',
    specHeight: '机身高度',
    specSpeed: '速度',
    specCapacityLoad: '载客量/载重',
    specParam: '参数',
    compareHint: '绿色数值为更优者',

    // --- 分类标签（用于 SVG 占位图） ---
    catCivil: '民航客机',
    catFighter: '战斗机',
    catBomber: '轰炸机',
    catTransport: '运输机',
    catHelicopter: '直升机',

    // --- 16 款飞行器名称 ---
    name_a380: '空客 A380',
    name_787: '波音 787-9 梦想客机',
    name_a350: '空客 A350-900 XWB',
    name_777: '波音 777-300ER',
    name_c919: '中国商飞 C919',
    name_a320neo: '空客 A320neo',
    name_737max: '波音 737 MAX 8',
    name_a330: '空客 A330-300',
    name_e195: '巴航工业 E195-E2',
    name_a220: '空客 A220-300',
    name_f22: 'F-22 猛禽',
    name_j20: '歼-20 威龙',
    name_b2: 'B-2 幽灵',
    name_c17: 'C-17 环球霸王 III',
    name_y20: '运-20 鲲鹏',
    name_ah64: 'AH-64 阿帕奇',

    // --- 16 款飞行器简介 ---
    desc_a380: '空客A380是全球最大的双层宽体客机，2005年首飞，2007年投入商业运营。标准三舱布局可载525-853名乘客，航程达15,200公里。两层全通式客舱和安静的客舱环境重新定义了长途飞行体验。',
    desc_787: '波音787-9是787系列的加长型号，2013年首飞。机身大量采用碳纤维复合材料，比同规格客机节油20%。电致变色舷窗、更高的客舱湿度和更低的舱压大幅提升乘客舒适度。',
    desc_a350: '空客A350-900是新一代远程宽体客机，2015年投入运营。配备罗尔斯·罗伊斯遄达XWB发动机，客舱宽度比787多约13厘米，噪音降低30%，燃油效率较上一代提升25%。',
    desc_777: '波音777-300ER是全球最畅销的远程宽体客机之一，2004年投入运营。配备GE90-115B发动机，以出色的双发延程飞行能力跨洋运营。',
    desc_c919: 'C919是中国首款按国际适航标准研制的干线单通道客机，2017年首飞，2023年商业运营。采用先进气动设计和LEAP-1C发动机，与A320neo和737 MAX同级别竞争，代表中国民用航空制造业的重大突破。',
    desc_a320neo: '空客A320neo是全球最畅销的单通道客机系列，2016年投入运营。换装新一代发动机后燃油效率提升15-20%，噪音降低50%。截至2025年订单已超10,000架。',
    desc_737max: '波音737 MAX 8是737系列最新一代，2017年投入运营。配备CFM LEAP-1B发动机和先进技术翼梢小翼，燃油效率较737NG提升14%。经过全面升级后，安全性已得到充分验证和监管认可。',
    desc_a330: '空客A330-300是畅销的中远程宽体客机，1994年投入运营，经过多轮升级至今仍在生产。以出色的运营经济性和客舱舒适度在中远程航线广泛使用，是中国航空公司宽体机队的核心机型之一。',
    desc_e195: '巴航工业E195-E2是E-Jet E2系列中最大的型号，2019年投入运营。采用全新普惠PW1900G齿轮涡扇发动机和全新机翼，燃油效率提升25%，是130座级最省油的单通道喷气客机。',
    desc_a220: '空客A220-300（原庞巴迪CS300）是一款极具创新性的支线/窄体客机，2016年投入运营。采用大量复合材料和普惠齿轮涡扇发动机，客舱最宽、舷窗最大，燃油效率极佳。',
    desc_f22: '世界上第一款第五代隐形空优战斗机，1997年首飞。兼具隐身、超巡、超机动性和先进航电。',
    desc_j20: '中国首款第五代双发重型隐形战斗机，2017年服役，具备高隐身性和超机动性。',
    desc_b2: '全球唯一隐身战略轰炸机，飞翼布局，雷达反射截积极小，单架造价约24亿美元。',
    desc_c17: '大型战略战术运输机，最大载重77吨，可短距起降于未铺设跑道。',
    desc_y20: '中国自主研发大型运输机，最大起飞重量220吨，填补战略运输空白。',
    desc_ah64: '全球最先进武装直升机之一，可挂载16枚地狱火导弹，被誉为坦克杀手。',
    name_747: '波音 747-8',
    name_707_120: 'Boeing 707-120',    name_707_320: 'Boeing 707-320',
    name_727_100: 'Boeing 727-100',    name_727_200: 'Boeing 727-200',
    name_737_100: 'Boeing 737-100',    name_737_200: 'Boeing 737-200',
    name_747_100: 'Boeing 747-100',    name_747_200: 'Boeing 747-200',
    name_747_sp: 'Boeing 747-SP',      name_747_300: 'Boeing 747-300',
    name_a300b2: 'Airbus A300B2',      name_a300b4: 'Airbus A300B4',
    desc_707_120: 'The Boeing 707-120, first flown in 1958, was Boeing\'s first jet airliner. It ushered in the Jet Age and made Pan Am the leader of transatlantic travel.',    desc_707_320: 'The 707-320 is the intercontinental stretched variant, featuring extended fuselage and significantly improved range for transatlantic routes.',
    desc_727_100: 'The Boeing 727-100, introduced in 1964, featured a unique tri-jet rear-engine layout enabling short-field operations. Its quiet performance made it a U.S. airport staple.',    desc_727_200: 'The 727-200 is the stretched variant, seating up to 189 passengers, becoming one of the best-selling aircraft of the 1970s.',
    desc_737_100: 'The Boeing 737-100 is the original 737 model, first delivered to Lufthansa in 1968. This twin-engine short-haul design laid the foundation for the best-selling 737 series.',    desc_737_200: 'The 737-200 featured an extended fuselage and more powerful engines, improving both range and capacity in the short-haul market.',
    desc_747_100: 'The Boeing 747-100 entered service in 1970, with its iconic hump and double-deck design defining the wide-body era. Pan Am operated the inaugural flight.',    desc_747_200: 'The 747-200 upgraded engines and landing gear, achieving over 12,000 km range, making trans-Pacific nonstop flights routine.',
    desc_747_sp: 'The 747-SP (Special Performance) is a shortened 747 variant with exceptional range of 15,400 km, designed for ultra-long-haul routes.',    desc_747_300: 'The 747-300 introduced the extended upper deck, boosting capacity to nearly 500 passengers, with Swissair as the launch customer.',
    desc_a300b2: 'The Airbus A300B2, introduced in 1974, was the world\'s first twin-engine wide-body aircraft, proving the viability of twin-engine long-haul flight.',    desc_a300b4: 'The A300B4 improved range and payload, becoming Airbus\' first aircraft exported to North America and establishing Airbus in the wide-body market.',
    desc_747: '波音747-8是"空中女王"747系列最新一代，2010年首飞，2012年投入运营。机身长76.3米，为全球最长客机，标志性鹅头双层设计延续半世纪经典，搭载四台GEnx-2B67发动机，节油16%、噪声降低30%。',
    desc_707_120: '波音707-120是波音首款喷气式客机，1958年首飞，开创了喷气时代。Pan Am首批运营，四发窄体设计成为洲际飞行的先驱。',    desc_707_320: '707-320是707的洲际加长版，机身加长，航程大幅提升，可跨大西洋飞行。',
    desc_727_100: '波音727-100于1964年首飞，独特的后三发设计使其可在短跑道起降。因其低噪音和优秀起降性能成为美国机场的常客。',    desc_727_200: '727-200是加长版，载客量提升至189座，成为1970年代最畅销的客机之一。',
    desc_737_100: '波音737-100是737家族的鼻祖，1968年交付汉莎航空。双发短途设计简洁高效，为后来最畅销的737系列奠基。',    desc_737_200: '737-200加长机身并换装更强引擎，航程和载客双提升，在短途市场中大获成功。',
    desc_747_100: '波音747-100于1970年投入运营，以独特的驼峰外形和双层客舱定义宽体时代。Pan Am首航，开创大型客机新纪元。',    desc_747_200: '747-200升级引擎和起落架，航程突破12000公里，使跨太平洋直飞成为常态。',
    desc_747_sp: '747-SP（Special Performance）是缩短版747，机身更短但航程更长，专为超远程航线设计，续航可达15400公里。',    desc_747_300: '747-300引入加长上层客舱，载客量提升至近500人，瑞士航空为首家运营航司。',
    desc_a300b2: '空客A300B2于1974年投入运营，是全球首款双发宽体客机，证明了双发远程飞行的可行性，为空客打开市场大门。',    desc_a300b4: 'A300B4升级航程和载荷，成为空客首个出口北美的机型，确立了空客在宽体市场的地位。',


    // --- P4: 相关推荐 ---
    relatedTitle: '相关推荐',
    relatedNoMatch: '暂无相关推荐',

    // --- 16 家航司 ---
    airline_ua: '美国联合航空',
    airline_guide_tip: '长按航司图标试试',
    airline_dl: '达美航空',
    airline_ca: '中国国际航空',
    airline_mu: '中国东方航空',
    airline_cz: '中国南方航空',
    airline_hu: '海南航空',
    airline_mf: '厦门航空',
    airline_3u: '四川航空',
    airline_9c: '春秋航空',
    airline_zh: '深圳航空',
    airline_ho: '吉祥航空',
    airline_ek: '阿联酋航空',
    airline_sq: '新加坡航空',
    airline_qr: '卡塔尔航空',
    airline_nh: '全日空',
    airline_lh: '汉莎航空',
    airline_ba: '英国航空',
    airline_af: '法国航空',
    airline_ey: '阿提哈德航空',
    airline_cx: '国泰航空',
    airline_ay: '芬兰航空',
    airline_tk: '土耳其航空',

    desc_airline_ua: '美国联合航空成立于1926年，是全球航线网络最广的航空公司之一，星空联盟创始成员。总部位于芝加哥，机队规模超过900架，通航六大洲350+目的地。',
    desc_airline_dl: '达美航空是全球第二大航空公司（按客运量），天合联盟创始成员，总部位于亚特兰大。运营超过900架飞机，日均航班超5000班次，以运营可靠性和准点率著称。',
    desc_airline_ca: '中国国际航空是中国载旗航空公司，星空联盟成员，总部位于北京。拥有中国最大的宽体机队，执飞全球近200个目的地，以安全记录和优质国际航线服务闻名。',
    desc_airline_mu: '中国东方航空总部位于上海，天合联盟成员，拥有超过600架现代化飞机。以上海浦东和虹桥为双枢纽，是全球C919客机的首发商业运营商。',
    desc_airline_cz: '中国南方航空总部位于广州，是亚洲机队规模最大、年客运量最大的航空公司之一。运营超过650架飞机，以广州白云和北京大兴为双枢纽，航线网络覆盖全球。',
    desc_airline_hu: '海南航空成立于1993年，总部位于海口，是中国第四大航空公司之一，现由辽宁方大集团控股。以海口美兰、北京首都、西安咸阳等为枢纽，航线覆盖国内主要城市及欧美、亚太多个国际航点。机队以波音737系列与波音787-9、空客A330-300为主，其中787与A330承担远程国际航线。海航以客舱服务与东方美学著称，是中国内地较早获Skytrax五星评级的航空公司。其标志由大鹏金翅鸟的金翅膀、头顶日月宝珠、金角、鸟嘴与如意祥云等中式元素构成，底部浪花为写意表达。',
    desc_airline_mf: '厦门航空成立于1984年，总部位于厦门，是中国首家按现代企业制度运营的航空公司，现由南方航空控股。以厦门高崎国际机场为主枢纽，并在福州、杭州、北京大兴等地设有基地。机队规模超过200架，全部为波音系列，包括737-800、737 MAX 8与787-8、787-9，实现全波音机队运营。厦航以精尊细美的服务与高准点率著称，连续多年获得安全飞行奖励。其航徽为昂首振翅的白鹭，名为一鹭高飞，取材厦门市鸟白鹭。',
    desc_airline_3u: '四川航空成立于1986年，2002年完成改制重组，总部位于成都，以成都双流、成都天府为双枢纽。航线网络以西南地区为核心，覆盖国内主要城市并开通欧洲、北美、大洋洲等国际航线。机队规模超过180架，以空客全系列为主，包括A319、A320、A320neo、A321与A330、A350-900，是中国内地运营A350的航司之一。川航以美丽川航为品牌主张，其航徽为海燕环绕地球、下方四条波浪纹的图案，寓意百川赴海、上善若水。',
    desc_airline_9c: '春秋航空成立于2004年，总部位于上海，是中国首家民营低成本航空公司，2015年在上海证券交易所上市。以上海浦东、虹桥为主基地，并在石家庄、沈阳、兰州、深圳等地设立基地，航线以国内干线及东南亚、日韩短途国际航线为主。机队规模超过120架，全部为空客A320系列，采用统一机型以降低运营成本。其标志由三个相互重叠交叉的英文字母S构成，寓意安全、微笑与真诚。',
    desc_airline_zh: '深圳航空成立于1992年，总部位于深圳，现由中国国际航空控股，是星空联盟成员。以深圳宝安国际机场为主枢纽，并在广州、南京、西安等地设有基地，航线覆盖国内主要城市及部分国际航点。机队规模超过200架，以空客A320系列与波音737系列为主，近年来持续引进A320neo。深航以任何时候、自然体贴为服务理念，在粤港澳大湾区航线网络中占据重要位置。其航徽以红色为主色，采用凤凰展翅造型，配合中英文标准字。',
    desc_airline_ho: '吉祥航空成立于2006年，总部位于上海，是中国民营航空的代表之一，2015年在上交所上市，同时控股九元航空。以上海浦东、虹桥为主基地，南京为第二基地，航线覆盖国内主要城市及东南亚、日韩、欧洲等国际航点。机队规模超过90架，包括空客A320系列与波音787-9，其中787-9承担洲际航线运营。吉祥航空以中式文化与海派风格结合的客舱服务为特色。其标志由金色凤凰徽章与中英文标准字构成，寓意吉祥如意。',
    desc_airline_ek: '阿联酋航空是全球最大的A380和波音777运营商，总部位于迪拜。以极致奢华服务和"空中五星级酒店"体验闻名，机队全部为宽体机，通航六大洲160+目的地。',
    desc_airline_sq: '新加坡航空是全球评级最高的航空公司之一，星空联盟成员。以卓越服务、创新客舱产品和"新加坡女孩"品牌形象著称，连续多年获Skytrax五星评级。',
    desc_airline_qr: '卡塔尔航空是寰宇一家成员，总部位于多哈。以全球最佳商务舱Qsuite和哈马德国际机场旗舰枢纽闻名，多次获Skytrax年度最佳航空公司大奖。',
    desc_airline_nh: '全日空（ANA）是日本最大航空公司，星空联盟成员，总部位于东京。以精细的日式服务、出色的准点率和787机队规模（全球最多）著称，连续多年获Skytrax五星评级。',
    desc_airline_lh: '汉莎航空是欧洲最大航空集团，星空联盟创始成员，总部位于法兰克福。以严谨的德国工程精神运营超过300架飞机，法兰克福和慕尼黑为双枢纽，覆盖全球200+目的地。',
    desc_airline_ba: '英国航空是英国载旗航空公司，寰宇一家创始成员。以伦敦希思罗为超级枢纽，执飞全球近200个目的地，以英伦优雅服务和协和号超音速客机的历史遗产而闻名。',
    desc_airline_af: '法国航空是法国载旗航空公司，天合联盟创始成员，总部位于巴黎。以巴黎戴高乐为枢纽，将法式生活艺术融入飞行体验，头等舱La Première被称为空中最奢华的旅程之一。',
    desc_airline_ey: '阿提哈德航空是阿联酋国家航空公司，总部位于阿布扎比。以空中官邸The Residence套房和创新的经济舱智能座椅闻名，将阿拉伯式奢华待客之道带上天空。',
    desc_airline_cx: '国泰航空是香港载旗航空公司，寰宇一家创始成员。以香港国际机场为枢纽，以其卓越的亚洲待客之道和全球航线网络连接世界，多次获评全球最佳航空公司。',
    desc_airline_ay: '芬兰航空是芬兰载旗航空公司，寰宇一家成员，总部位于赫尔辛基。以欧亚之间最短北极航线而闻名，赫尔辛基枢纽是连接欧洲与亚洲最快捷的门户之一。',
    desc_airline_tk: '土耳其航空是星空联盟成员，总部位于伊斯坦布尔。以全球通航国家最多的航空公司著称，伊斯坦布尔新机场是连接欧亚非三大洲的超级枢纽。',

    // --- 国家名 ---
    country_US: '美国',
    country_CN: '中国',
    country_JP: '日本',
    country_DE: '德国',
    country_GB: '英国',
    country_FR: '法国',
    country_AE: '阿联酋',
    country_SG: '新加坡',
    country_QA: '卡塔尔',
    country_HK: '中国香港',
    country_FI: '芬兰',
    country_TR: '土耳其',
    country_EU: '欧洲',
    country_BR: '巴西',
    country_CA: '加拿大/欧洲',

    // --- 快捷添加 ---
    addAircraft: '添加快捷方式',
    addAircraftSubtitle: '自定义添加飞行器到收藏馆',
    fieldNameZh: '中文名称',
    fieldCode: '制造商 + 型号',
    fieldCategory: '类别',
    fieldCountry: '国家',
    fieldImage: '图片 URL',
    fieldSpeed: '速度',
    fieldRange: '航程',
    fieldCapacity: '载客量',
    fieldWingspan: '翼展',
    fieldDescZh: '中文简介',
    fieldAirlines: '关联航司',
    fieldProdDate: '面世年份',
    btnSubmit: '添 加',
    btnCancel: '取消',
    catCivil: '民航客机',
    catFighter: '战斗机',
    catBomber: '轰炸机',
    catTransport: '运输机',
    catHelicopter: '直升机',
    deleteCustom: '删除此机型',
    deleteConfirm: '确定要删除这款自定义机型吗？此操作不可撤销。',
  },

  en: {
    name_707_120: 'Boeing 707-120',    name_707_320: 'Boeing 707-320',
    name_727_100: 'Boeing 727-100',    name_727_200: 'Boeing 727-200',
    name_737_100: 'Boeing 737-100',    name_737_200: 'Boeing 737-200',
    name_747_100: 'Boeing 747-100',    name_747_200: 'Boeing 747-200',
    name_747_sp: 'Boeing 747-SP',      name_747_300: 'Boeing 747-300',
    name_a300b2: 'Airbus A300B2',      name_a300b4: 'Airbus A300B4',
    // --- Page Base ---
    pageTitle: 'Airliner Collection',
    headerTitle: 'Airliner Collection',
    headerSubtitle: 'by Marvis & Henry',
    searchPlaceholder: 'Search aircraft model or name...',
    backToTop: 'Back to Top',

    // --- Sort ---
    sortSpeed: 'Speed',
    sortRange: 'Range',
    sortCap: 'Capacity',

    // --- Filter ---
    filterCivil: 'Airliners',
    filterFighter: 'Fighters',
    filterBomber: 'Bombers',
    filterTransport: 'Transports',
    filterHelicopter: 'Helicopters',
    filterAll: 'All',

    // --- Search ---
    searchNoMatch: 'No matching aircraft found',
    searchNoMatchFriendly: 'No matching aircraft found, try a different keyword',
    searchFound: 'Found N matching aircraft',
    searchHintEmpty: 'Displaying all aircraft',

    // --- Collection ---
    collected: 'Collected',
    noCollection: 'No collection yet',

    // --- Announcement ---
    announcement: '16 airlines with new logo design now live, click cards for details',

    // --- Tags ---
    tag_double_deck: 'Double Deck',
    tag_super_jumbo: 'Super Jumbo',
    tag_quad_engine: 'Quad Engine',
    tag_twin_engine: 'Twin Engine',
    tag_composite: 'Composite',
    tag_ultra_range: 'Ultra Long Range',
    tag_narrow_body: 'Narrow Body',
    tag_wide_body: 'Wide Body',
    tag_domestic: 'Domestic',
    tag_fuel_efficient: 'Fuel Efficient',
    tag_regional: 'Regional',
    tag_fifth_gen: '5th Gen',
    tag_stealth: 'Stealth',
    tag_strategic: 'Strategic',
    tag_attack: 'Armed',

    // --- Update Banner ---
    updateBanner: '<span class="banner-highlight">A Letter & Aircraft AI Stories</span> · Tap the envelope in the top bar to read the farewell, or AI stories in the detail page. Final update, see you this winter (2026.8.27)',
    // --- Feedback & Suggestions ---
    feedbackBtn: 'Feedback & Suggestions',
    feedbackTitle: 'Feedback & Suggestions',
    feedbackDesc: 'Every suggestion helps us improve. Submissions go straight to our own backend (visible to the site owner only, no third-party platform involved) and you can track the progress and the owner\'s reply in "My Feedback" at the bottom of the page. If you leave an email, we will notify you when it is accepted and resolved.',
    fbTypeLabel: 'Feedback Type',
    fbFeature: 'Feature Request',
    fbBug: 'Bug Report',
    fbContentType: 'Content Correction',
    fbUx: 'UX Improvement',
    fbOther: 'Other',
    fbContentLabel: 'Feedback',
    fbContentPh: 'Describe your suggestion, the issue you met, or anything you want to say…',
    fbNameLabel: 'Name (optional)',
    fbNamePh: 'So we know how to address you; leave blank if you prefer',
    fbPhoneLabel: 'Phone (optional)',
    fbPhonePh: 'So we can reach you; leave blank if you prefer',
    fbEmailLabel: 'Email for acceptance notice (optional)',
    fbEmailPh: 'Fill in to receive acceptance & result emails',
    fbContactHint: 'Name and contact info are optional, used only for this feedback thread and notifications, never published.',
    fbSubmit: 'Submit',
    fbCopy: 'Copy Content',
    fbExport: 'Export Records',
    fbNoteOk: 'Submitted to our own backend and saved to your local records. Tap "My Feedback" at the bottom of the page to track the progress and the owner\'s reply; if you left an email, you will be notified when it is accepted and resolved.',
    fbNoteCopy: 'Feedback copied to clipboard. You can save it yourself or send it to the owner via the contact info at the bottom of the page.',
    fbNoteExport: 'Exported local feedback records (JSON file) for your own analysis.',
    fbNoteErr: 'Please fill in the feedback first',
    myFbBtn: 'My Feedback',
    myFbTitle: 'My Feedback',
    myFbSub: 'Track progress and the owner\'s reply',
    myFbTip: 'Only the feedback you submitted on this device is shown here: your local copy is used offline, and once online the latest progress and the owner\'s reply are synced from our own backend via the anonymous ID generated on this device (no name, phone or email involved).',
    myFbLoading: 'Loading your feedback records…',
    myFbEmpty: 'You have not submitted any feedback yet. Tap "Feedback & Suggestions" at the bottom of the page to submit, then come back here to track the progress and the owner\'s reply.',
    myFbLocalTag: 'Local copy',
    myFbRemoteTag: 'Our backend',
    myFbProgress: 'Progress',
    myFbReply: 'Owner\'s reply: ',
    myFbStNew: 'Pending',
    myFbStDoing: 'In progress',
    myFbStDone: 'Resolved',
    photoAiTitle: 'Photo AI · Identify Aircraft',
    photoAiBtn: 'Photo AI',
    photoAiQ1: 'Q1 · Which category?',
    photoAiQ2: 'Q2 · Engine layout?',
    photoAiStart: 'Start',
    photoAiHint: 'Answer both questions to start',
    photoAiUpload: 'Upload photo',
    photoAiCamera: 'Take photo',
    photoAiAnalyzing: 'AI analyzing…',
    photoAiResultName: 'Result',
    photoAiOpenDetail: 'View details',
    photoAiRetry: 'Try again',
    photoAiCand: 'Not sure? Pick the closest:',
    photoAiErrNetwork: 'AI service unreachable, try again later',

    // --- AI Collection Analysis ---
    collectAnalysisBtn: 'AI Hangar Analysis',
    collectAnalysisTitle: 'AI Hangar Analysis · Insight Report',
    collectAnalysisLoading: 'AI is analyzing your hangar…',
    collectAnalysisEmptyTitle: 'Your hangar is empty',
    collectAnalysisEmptyDesc: 'Collect a few aircraft first, then AI can analyze your taste!',
    collectAnalysisEmptyBtn: 'Go explore',
    collectAnalysisReBtn: 'Re-interpret',
    collectAnalysisErr: 'AI analysis service unreachable, try again later',

    // --- Livery Gallery ---
    liveryGallery: 'Livery Gallery',
    liveryGallerySub: 'Classic liveries of this aircraft',
    liveryMy: 'My Liveries',
    liveryDownload: 'Download',
    liveryCollect: 'Collect',
    liveryCollected: 'Collected',
    liveryFold: 'Details',
    liveryFoldHide: 'Hide',
    liveryEmpty: 'No liveries collected yet. Explore aircraft details!',
    liveryExport: 'Export',
    liveryExportAll: 'Export All',
    liveryExportSuccess: 'Livery image exported',
    liveryDownloadSuccess: 'Livery image downloaded',
    liveryCollectSuccess: 'Livery collected',
    liveryUncollectSuccess: 'Livery removed',
    liveryNoImage: 'Classic Livery',

    // --- Collection Record ---
    collectRecord: 'Collection Record',
    collectRecordSub: 'Aircraft & livery collections',
    collectRecordTabAll: 'All',
    collectRecordTabAircraft: 'Aircraft',
    collectRecordTabLivery: 'Liveries',
    collectRecordEmpty: 'No collections yet. Explore!',
    collectRecordEmptyAircraft: 'No aircraft collected yet',
    collectRecordEmptyLivery: 'No liveries collected yet',
    collectRecordType: 'Aircraft',
    collectRecordLiveryType: 'Livery',
    collectRecordRemove: 'Remove',

    // --- AI Chat ---
    aiChat: 'Ask AI',
    aiPlaceholder: 'Ask aviation questions...',
    aiSend: 'Send',
    aiDisclaimer: 'AI responses are for reference only',
    aiTimeout: 'Request timeout, please retry',
    aiError: 'AI is unavailable, please try later',
    aiClose: 'Close',


    // --- Spec Labels ---
    specCruiseSpeed: 'Cruise Speed',
    specMaxSpeed: 'Max Speed',
    specMaxRange: 'Max Range',
    specRange: 'Range',
    specCombatRadius: 'Combat Radius',
    specCapacity: 'Capacity',
    specLoad: 'Payload',
    specWingspan: 'Wingspan',
    specCeiling: 'Ceiling',
    specRotorDiameter: 'Rotor Diameter',
    specEngine: 'Engine',
    specSeats: 'Seats',
    specMTOW: 'MTOW',
    specLength: 'Length',
    specHeight: 'Height',
    specSpeed: 'Speed',
    specCapacityLoad: 'Capacity/Payload',
    specParam: 'Parameter',
    compareHint: 'Green values indicate better performance',

    // --- Category Labels ---
    catCivil: 'Airliner',
    catFighter: 'Fighter',
    catBomber: 'Bomber',
    catTransport: 'Transport',
    catHelicopter: 'Helicopter',

    // --- Country Names ---
    country_US: 'USA',
    country_CN: 'China',
    country_JP: 'Japan',
    country_DE: 'Germany',
    country_GB: 'UK',
    country_FR: 'France',
    country_AE: 'UAE',
    country_SG: 'Singapore',
    country_QA: 'Qatar',
    country_HK: 'Hong Kong',
    country_FI: 'Finland',
    country_TR: 'Turkey',
    country_EU: 'Europe',
    country_BR: 'Brazil',
    country_CA: 'Canada/Europe',

    // --- Airlines ---
    airline_ua: 'United Airlines',
    airline_guide_tip: 'Try long-pressing an airline icon',
    airline_dl: 'Delta Air Lines',
    airline_ca: 'Air China',
    airline_mu: 'China Eastern',
    airline_cz: 'China Southern',
    airline_hu: 'Hainan Airlines',
    airline_mf: 'XiamenAir',
    airline_3u: 'Sichuan Airlines',
    airline_9c: 'Spring Airlines',
    airline_zh: 'Shenzhen Airlines',
    airline_ho: 'Juneyao Air',
    airline_ek: 'Emirates',
    airline_sq: 'Singapore Airlines',
    airline_qr: 'Qatar Airways',
    airline_nh: 'ANA',
    airline_lh: 'Lufthansa',
    airline_ba: 'British Airways',
    airline_af: 'Air France',
    airline_ey: 'Etihad Airways',
    airline_cx: 'Cathay Pacific',
    airline_ay: 'Finnair',
    airline_tk: 'Turkish Airlines',

    // --- Airline Descriptions ---
    desc_airline_ua: 'United Airlines, founded 1926, is one of the largest with the most extensive route network. Star Alliance founding member, HQ Chicago, 900+ aircraft.',
    desc_airline_dl: 'Delta Air Lines, second-largest by passenger volume, SkyTeam founding member, HQ Atlanta, 900+ aircraft with renowned reliability.',
    desc_airline_ca: 'Air China, flag carrier of China, Star Alliance member, HQ Beijing, largest wide-body fleet in China to nearly 200 destinations.',
    desc_airline_mu: 'China Eastern Airlines, HQ Shanghai, SkyTeam member, 600+ modern aircraft. Launch commercial operator of the C919.',
    desc_airline_cz: 'China Southern Airlines, HQ Guangzhou, Asia\'s largest fleet with 650+ aircraft, dual hubs Guangzhou and Beijing Daxing.',
    desc_airline_hu: 'Hainan Airlines, founded in 1993 and headquartered in Haikou, is one of the largest carriers in China. With hubs at Haikou Meilan, Beijing Capital and Xian Xianyang, it serves major domestic cities plus international points in Europe, America and Asia-Pacific. Its fleet is built around the Boeing 737 family together with the Boeing 787-9 and Airbus A330-300 for long-haul routes. The airline is known for its cabin service and oriental aesthetics, and was among the first mainland carriers rated five stars by Skytrax.',
    desc_airline_mf: 'Xiamen Airlines, founded in 1984 and headquartered in Xiamen, was the first airline in China to operate under a modern corporate system and is now controlled by China Southern. Its main hub is Xiamen Gaoqi International Airport, with bases in Fuzhou, Hangzhou and Beijing Daxing. The fleet of more than 200 aircraft is entirely Boeing, comprising the 737-800, 737 MAX 8, 787-8 and 787-9. Its emblem, a white egret with raised wings, takes its inspiration from the city bird of Xiamen.',
    desc_airline_3u: 'Sichuan Airlines, established in 1986 and reorganised in 2002, is headquartered in Chengdu and operates dual hubs at Chengdu Shuangliu and Chengdu Tianfu. Its network centres on southwest China and extends to Europe, North America and Oceania. The fleet of more than 180 aircraft is entirely Airbus, covering the A319, A320, A320neo and A321 plus the A330 and A350-900, making it one of the mainland operators of the A350. Its emblem shows a petrel circling the globe above four waves.',
    desc_airline_9c: 'Spring Airlines, founded in 2004 and headquartered in Shanghai, is the first privately owned low-cost carrier in China and has been listed on the Shanghai Stock Exchange since 2015. It operates from Shanghai Pudong and Hongqiao plus bases in Shijiazhuang, Shenyang, Lanzhou and Shenzhen, focusing on domestic trunk routes and short-haul services to Southeast Asia, Japan and Korea. Its fleet of more than 120 aircraft is entirely Airbus A320 family, keeping costs low through single-type operation.',
    desc_airline_zh: 'Shenzhen Airlines, founded in 1992 and headquartered in Shenzhen, is controlled by Air China and is a Star Alliance member. Its main hub is Shenzhen Baoan International Airport, with bases in Guangzhou, Nanjing and Xian, serving major domestic cities and selected international points. The fleet of over 200 aircraft is based on the Airbus A320 family and the Boeing 737 family, with continuing deliveries of the A320neo. Its emblem features a red phoenix with spread wings.',
    desc_airline_ho: 'Juneyao Air, founded in 2006 and headquartered in Shanghai, is one of the leading private airlines in China and has been listed since 2015, also controlling 9 Air. It operates from Shanghai Pudong and Hongqiao with Nanjing as a second base, serving major domestic cities and international points in Southeast Asia, Japan, Korea and Europe. Its fleet of more than 90 aircraft includes the Airbus A320 family and the Boeing 787-9, which handles intercontinental routes. Its emblem combines a golden phoenix badge with Chinese and English wordmarks.',
    desc_airline_ek: 'Emirates, world\'s largest A380 and B777 operator based in Dubai, renowned for "five-star hotel in the sky" luxury.',
    desc_airline_sq: 'Singapore Airlines, world\'s highest-rated carrier, Star Alliance member known for service excellence.',
    desc_airline_qr: 'Qatar Airways, oneworld member, HQ Doha, Qsuite business class, multiple Skytrax Airline of the Year awards.',
    desc_airline_nh: 'ANA, Japan\'s largest airline, Star Alliance member, HQ Tokyo, world\'s largest 787 fleet, impeccable Japanese service.',
    desc_airline_lh: 'Lufthansa, Europe\'s largest airline group, Star Alliance founding member, HQ Frankfurt, 300+ aircraft to 200+ destinations.',
    desc_airline_ba: 'British Airways, UK flag carrier, oneworld founding member, London Heathrow hub to nearly 200 destinations.',
    desc_airline_af: 'Air France, French flag carrier, SkyTeam founding member, HQ Paris, La Premiere among world\'s most luxurious cabins.',
    desc_airline_ey: 'Etihad Airways, UAE national airline, HQ Abu Dhabi, The Residence suite, Arabian luxury hospitality.',
    desc_airline_cx: 'Cathay Pacific, Hong Kong flag carrier, oneworld founding member, renowned Asian hospitality.',
    desc_airline_ay: 'Finnair, Finland flag carrier, oneworld member, HQ Helsinki, shortest Arctic routes between Europe and Asia.',
    desc_airline_tk: 'Turkish Airlines, Star Alliance member, HQ Istanbul, flies to more countries than any other airline.',

    // --- Add Aircraft Form ---
    addAircraft: 'Add Aircraft',
    addAircraftSubtitle: 'Add a custom aircraft to the collection',
    fieldNameZh: 'Name',
    fieldCode: 'Manufacturer + Model',
    fieldCategory: 'Category',
    fieldCountry: 'Country',
    fieldImage: 'Image URL',
    fieldSpeed: 'Speed',
    fieldRange: 'Range',
    fieldCapacity: 'Capacity',
    fieldWingspan: 'Wingspan',
    fieldDescZh: 'Description',
    fieldAirlines: 'Airlines',
    fieldProdDate: 'Year',
    btnSubmit: 'Submit',
    btnCancel: 'Cancel',
    catCivil: 'Airliner',
    catFighter: 'Fighter',
    catBomber: 'Bomber',
    catTransport: 'Transport',
    catHelicopter: 'Helicopter',
    deleteCustom: 'Delete Aircraft',
    deleteConfirm: 'Are you sure you want to delete this custom aircraft? This cannot be undone.',
  }
};

// ===== 标签系统元数据 =====
const tagMeta = [
  { key: 'double_deck',   i18n: 'tag_double_deck' },
  { key: 'super_jumbo',   i18n: 'tag_super_jumbo' },
  { key: 'quad_engine',   i18n: 'tag_quad_engine' },
  { key: 'twin_engine',   i18n: 'tag_twin_engine' },
  { key: 'composite',     i18n: 'tag_composite' },
  { key: 'ultra_range',   i18n: 'tag_ultra_range' },
  { key: 'narrow_body',   i18n: 'tag_narrow_body' },
  { key: 'wide_body',     i18n: 'tag_wide_body' },
  { key: 'domestic',      i18n: 'tag_domestic' },
  { key: 'fuel_efficient', i18n: 'tag_fuel_efficient' },
  { key: 'regional',      i18n: 'tag_regional' },
  { key: 'fifth_gen',     i18n: 'tag_fifth_gen' },
  { key: 'stealth',       i18n: 'tag_stealth' },
  { key: 'strategic',     i18n: 'tag_strategic' },
  { key: 'attack',        i18n: 'tag_attack' },
];

var currentLang = 'zh';
function t(key) { var lang = (typeof currentLang !== 'undefined') ? currentLang : 'zh'; return (i18n[lang] && i18n[lang][key]) || (i18n.zh && i18n.zh[key]) || key; }
const specLabelMap = {
  cruise_speed: 'specCruiseSpeed', max_speed: 'specMaxSpeed', max_range: 'specMaxRange',
  range: 'specRange', combat_radius: 'specCombatRadius', capacity: 'specCapacity',
  payload: 'specLoad', wingspan: 'specWingspan', ceiling: 'specCeiling',
  rotor_diameter: 'specRotorDiameter', engine: 'specEngine', seats: 'specSeats',
  mtow: 'specMTOW', length: 'specLength', height: 'specHeight'
};
function specLabel(key) { return t(specLabelMap[key]) || key; }

// 硬编码中文 UI 文本
document.getElementById('htmlRoot').setAttribute('lang', 'zh-CN');
document.title = '民航客机收藏馆';
document.getElementById('headerTitle').textContent = '民航客机收藏馆';
document.getElementById('headerSubtitle').textContent = '作者 Marvis & Henry';

// ===== SVG 精美占位图生成 =====
function placeholdImage(img, name, code, category) {
  const colors = {
    civil: ['#0d47a1', '#1565c0', '#42a5f5'],
    fighter: ['#1a237e', '#283593', '#5c6bc0'],
    bomber: ['#263238', '#37474f', '#607d8b'],
    transport: ['#1b5e20', '#2e7d32', '#66bb6a'],
    helicopter: ['#4a148c', '#6a1b9a', '#ab47bc']
  };
  const c = colors[category] || colors.civil;
  const w = 800, h = 400;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c[0]}"/>
        <stop offset="100%" stop-color="${c[1]}"/>
      </linearGradient>
      <linearGradient id="shine" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="rgba(255,255,255,0.12)"/>
        <stop offset="50%" stop-color="rgba(255,255,255,0.02)"/>
        <stop offset="100%" stop-color="rgba(255,255,255,0.08)"/>
      </linearGradient>
      <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#bg)"/>
    <rect width="${w}" height="${h}" fill="url(#shine)"/>
    <circle cx="${w*0.15}" cy="${h*0.25}" r="${w*0.25}" fill="rgba(255,255,255,0.03)"/>
    <circle cx="${w*0.82}" cy="${h*0.72}" r="${w*0.18}" fill="rgba(255,255,255,0.03)"/>
    <circle cx="${w*0.5}" cy="${h*0.5}" r="${w*0.35}" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
    <g transform="translate(${w/2},${h*0.42})" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="0" cy="0" rx="140" ry="14" fill="rgba(255,255,255,0.06)"/>
      <line x1="-130" y1="0" x2="130" y2="0"/>
      <line x1="-20" y1="0" x2="-120" y2="-60"/>
      <line x1="-20" y1="0" x2="-120" y2="60"/>
      <line x1="20" y1="0" x2="110" y2="-45"/>
      <line x1="20" y1="0" x2="110" y2="45"/>
      <line x1="100" y1="0" x2="140" y2="-35"/>
      <line x1="100" y1="0" x2="140" y2="35"/>
      <circle cx="-80" cy="-35" r="8" fill="rgba(255,255,255,0.1)"/>
      <circle cx="-80" cy="35" r="8" fill="rgba(255,255,255,0.1)"/>
      <circle cx="70" cy="-25" r="8" fill="rgba(255,255,255,0.1)"/>
      <circle cx="70" cy="25" r="8" fill="rgba(255,255,255,0.1)"/>
    </g>
    <text x="${w/2}" y="${h*0.72}" text-anchor="middle" fill="white" font-family="-apple-system,'PingFang SC',sans-serif" font-size="36" font-weight="700" letter-spacing="3" filter="url(#glow)">${name}</text>
    <text x="${w/2}" y="${h*0.72+42}" text-anchor="middle" fill="${c[2]}" font-family="-apple-system,'PingFang SC',sans-serif" font-size="18" font-weight="600" letter-spacing="5">${code.toUpperCase()}</text>
    <rect x="${w/2-50}" y="${h-48}" width="100" height="28" rx="14" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
    <text x="${w/2}" y="${h-30}" text-anchor="middle" fill="rgba(255,255,255,0.5)" font-size="12" letter-spacing="2">${category==='civil'?t('catCivil'):category==='fighter'?t('catFighter'):category==='bomber'?t('catBomber'):category==='transport'?t('catTransport'):t('catHelicopter')}</text>
  </svg>`;
  img.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
}

// ===== 图片代理：解决维基图片国内加载问题 =====
// 注意：后端（管理端接口）返回的图片可能是相对路径 /api/image/xxx，
// 该路径只在后台域名下存在，直接放到主站页面会 404（页面命中整页 HTML）导致照片不显示，
// 因此这里统一把相对路径补全为后台 API 的绝对地址。
function proxyUrl(url) {
  if (!url) return url;
  var s = String(url);
  if (s.charAt(0) === '/' && s.charAt(1) !== '/') {
    var apiBase = (typeof P3_API_BASE !== 'undefined' && P3_API_BASE) ? P3_API_BASE : 'https://henry126923-admincenter.pages.dev';
    s = apiBase + s;
  }
  if (!s.includes('wikimedia.org') && !s.includes('wikipedia.org') && !s.includes('clearbit.com')) return s;
  return 'https://wsrv.nl/?url=' + encodeURIComponent(s.replace(/^https?:\/\//, '')) + '&w=800&output=webp';
}

// ===== 航空公司数据库 =====
// ===== 航线机场坐标 =====
const airports = {
  'PEK': { name: '北京', lat: 40.08, lng: 116.58 },
  'PVG': { name: '上海', lat: 31.14, lng: 121.81 },
  'HND': { name: '东京', lat: 35.55, lng: 139.78 },
  'NRT': { name: '东京', lat: 35.76, lng: 140.39 },
  'SIN': { name: '新加坡', lat: 1.36, lng: 103.99 },
  'DXB': { name: '迪拜', lat: 25.25, lng: 55.36 },
  'LHR': { name: '伦敦', lat: 51.47, lng: -0.46 },
  'CDG': { name: '巴黎', lat: 49.01, lng: 2.55 },
  'FRA': { name: '法兰克福', lat: 50.03, lng: 8.57 },
  'JFK': { name: '纽约', lat: 40.64, lng: -73.78 },
  'LAX': { name: '洛杉矶', lat: 33.94, lng: -118.41 },
  'SFO': { name: '旧金山', lat: 37.62, lng: -122.38 },
  'ORD': { name: '芝加哥', lat: 41.98, lng: -87.90 },
  'DOH': { name: '多哈', lat: 25.26, lng: 51.61 },
  'ICN': { name: '首尔', lat: 37.46, lng: 126.44 },
  'HKG': { name: '香港', lat: 22.31, lng: 113.91 },
  'SYD': { name: '悉尼', lat: -33.95, lng: 151.18 },
  'AMS': { name: '阿姆斯特丹', lat: 52.31, lng: 4.76 },
  'MUC': { name: '慕尼黑', lat: 48.35, lng: 11.79 },
  'DEL': { name: '德里', lat: 28.57, lng: 77.10 },
  'GRU': { name: '圣保罗', lat: -23.43, lng: -46.47 },
  'CAN': { name: '广州', lat: 23.39, lng: 113.30 },
  'BKK': { name: '曼谷', lat: 13.69, lng: 100.75 },
  'ATL': { name: '亚特兰大', lat: 33.64, lng: -84.43 },
  'EWR': { name: '纽瓦克', lat: 40.69, lng: -74.17 },
  'MEL': { name: '墨尔本', lat: -37.67, lng: 144.84 },
  'ZRH': { name: '苏黎世', lat: 47.46, lng: 8.55 },
  'MAD': { name: '马德里', lat: 40.49, lng: -3.57 },
  'FCO': { name: '罗马', lat: 41.80, lng: 12.25 },
  'CPH': { name: '哥本哈根', lat: 55.62, lng: 12.66 },
  'VIE': { name: '维也纳', lat: 48.11, lng: 16.57 },
  'IST': { name: '伊斯坦布尔', lat: 41.28, lng: 28.75 },
  'SEA': { name: '西雅图', lat: 47.45, lng: -122.31 },
  'IAH': { name: '休斯顿', lat: 29.99, lng: -95.34 },
  'BOS': { name: '波士顿', lat: 42.37, lng: -71.02 },
  'MIA': { name: '迈阿密', lat: 25.79, lng: -80.29 },
  'SCL': { name: '圣地亚哥', lat: -33.39, lng: -70.79 },
  'EZE': { name: '布宜诺斯', lat: -34.82, lng: -58.54 },
  'BNE': { name: '布里斯班', lat: -27.38, lng: 153.12 },
  'AKL': { name: '奥克兰', lat: -37.01, lng: 174.79 },
  'JNB': { name: '约翰内斯堡', lat: -26.13, lng: 28.23 },
  'CAI': { name: '开罗', lat: 30.12, lng: 31.41 },
  'TLV': { name: '特拉维夫', lat: 32.01, lng: 34.88 },
  'BOM': { name: '孟买', lat: 19.09, lng: 72.87 },
  'KIX': { name: '大阪', lat: 34.43, lng: 135.24 },
  'GMP': { name: '首尔金浦', lat: 37.56, lng: 126.79 },
  'TPE': { name: '台北', lat: 25.08, lng: 121.23 },
  'CTS': { name: '札幌', lat: 42.78, lng: 141.69 },
  'FUK': { name: '福冈', lat: 33.59, lng: 130.45 },
};

// ===== 航司真实经典航线 ====
const airlineRoutes = {
  'ca': { hub: 'PEK', routes: [['PEK','LHR'],['PEK','JFK'],['PEK','CDG'],['PEK','SYD'],['PEK','FRA']] },
  'mu': { hub: 'PVG', routes: [['PVG','JFK'],['PVG','CDG'],['PVG','LHR'],['PVG','SIN'],['PVG','SYD']] },
  'cz': { hub: 'CAN', routes: [['CAN','LAX'],['CAN','AMS'],['CAN','SYD'],['CAN','LHR'],['CAN','DXB']] },
  'ek': { hub: 'DXB', routes: [['DXB','LHR'],['DXB','JFK'],['DXB','SYD'],['DXB','LAX'],['DXB','SIN']] },
  'sq': { hub: 'SIN', routes: [['SIN','LHR'],['SIN','JFK'],['SIN','SYD'],['SIN','HND'],['SIN','LAX']] },
  'qr': { hub: 'DOH', routes: [['DOH','LHR'],['DOH','JFK'],['DOH','CDG'],['DOH','SYD'],['DOH','BKK']] },
  'nh': { hub: 'HND', routes: [['HND','JFK'],['HND','LHR'],['HND','SFO'],['HND','SIN'],['HND','SYD']] },
  'lh': { hub: 'FRA', routes: [['FRA','JFK'],['FRA','PEK'],['FRA','SIN'],['FRA','GRU'],['FRA','DEL']] },
  'ba': { hub: 'LHR', routes: [['LHR','JFK'],['LHR','SIN'],['LHR','HKG'],['LHR','SYD'],['LHR','DXB']] },
  'af': { hub: 'CDG', routes: [['CDG','JFK'],['CDG','PEK'],['CDG','GRU'],['CDG','SIN'],['CDG','DEL']] },
  'ua': { hub: 'SFO', routes: [['SFO','LHR'],['SFO','NRT'],['SFO','SYD'],['EWR','SIN'],['ORD','CDG']] },
  'dl': { hub: 'ATL', routes: [['ATL','AMS'],['ATL','CDG'],['ATL','HND'],['JFK','LHR'],['LAX','SYD']] }
};

const CABIN_SHOTS = {
  1: { code: 'A380', display: 'Airbus A380', biz: { img: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Emirates_Airbus_A380-861_biz_class_Iwelumo.jpg/960px-Emirates_Airbus_A380-861_biz_class_Iwelumo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', src: 'https://commons.wikimedia.org/wiki/File:Emirates_Airbus_A380-861_biz_class_Iwelumo.jpg', airline: '阿联酋航空', desc: '阿联酋航空 A380 上层商务舱实拍，座椅宽大并带专属娱乐屏幕，双层巨无霸营造出民航客机中最开阔的客舱空间。' }, eco: { img: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Emirates_economy_class_cabin_A380.jpg/960px-Emirates_economy_class_cabin_A380.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', src: 'https://commons.wikimedia.org/wiki/File:Emirates_economy_class_cabin_A380.jpg', airline: '阿联酋航空', desc: '阿联酋航空 A380 下层经济舱实拍，高密度布局配上个人娱乐屏幕，同一架双层客机能搭载五百多名旅客。' } },
  2: { code: '787', display: 'Boeing 787-9', biz: { img: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Eva_Air_Boeing_787-9_Business_Class.jpg/960px-Eva_Air_Boeing_787-9_Business_Class.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', src: 'https://commons.wikimedia.org/wiki/File:Eva_Air_Boeing_787-9_Business_Class.jpg', airline: '长荣航空', desc: '长荣航空 787-9 商务舱实拍，座椅宽大可平躺，专属娱乐屏与无级调光舷窗共同提升洲际飞行体验。' }, eco: { img: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/ANA_Boeing_787-8_Dreamliner_cabin_LED_windows.jpg/960px-ANA_Boeing_787-8_Dreamliner_cabin_LED_windows.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', src: 'https://commons.wikimedia.org/wiki/File:ANA_Boeing_787-8_Dreamliner_cabin_LED_windows.jpg', airline: '全日空', desc: '全日空 787 经济舱实拍，蓝色座椅排列整齐，顶部舷窗无遮光板——电致变色调光是梦幻客机的标志性设计。' } },
  3: { code: 'A350', display: 'Airbus A350-900', biz: { img: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Business_class_seat_of_B-322H_%2820250405151819%29.jpg/960px-Business_class_seat_of_B-322H_%2820250405151819%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', src: 'https://commons.wikimedia.org/wiki/File:Business_class_seat_of_B-322H_(20250405151819).jpg', airline: 'B-322H', desc: 'A350-900 商务舱实拍（B-322H），红紫撞色座椅辨识度极高，宽大屏幕与充足储物让长途旅行更从容。' }, eco: { img: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/3-3-3_seat_configuration_of_the_A350_economy-class_cabin.jpg/960px-3-3-3_seat_configuration_of_the_A350_economy-class_cabin.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', src: 'https://commons.wikimedia.org/wiki/File:3-3-3_seat_configuration_of_the_A350_economy-class_cabin.jpg', airline: 'A350-900', desc: 'A350-900 经济舱标准 3-3-3 布局实拍，座椅宽度在同级宽体机中领先，头顶大尺寸行李舱让登机更顺畅。' } },
  4: { code: '777', display: 'Boeing 777-300ER', biz: { img: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Aeroflot_Boeing_777-300ER_Business_Class_Cabin.jpg/960px-Aeroflot_Boeing_777-300ER_Business_Class_Cabin.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', src: 'https://commons.wikimedia.org/wiki/File:Aeroflot_Boeing_777-300ER_Business_Class_Cabin.jpg', airline: '俄罗斯航空', desc: '俄罗斯航空 777-300ER 商务舱实拍，宽体机商务座椅可调至平躺睡床，是长途航线的舒适担当。' }, eco: { img: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Emirates_777_Economy_class_cabin.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', src: 'https://commons.wikimedia.org/wiki/File:Emirates_777_Economy_class_cabin.jpg', airline: '阿联酋航空', desc: '阿联酋航空 777 经济舱实拍，宽体双通道客舱布局开阔，个人娱乐屏覆盖每个座位。' } },
  6: { code: 'A320neo', display: 'Airbus A320neo', biz: { img: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Business_class_seat_of_B-8500_%2820230927171659%29.jpg/960px-Business_class_seat_of_B-8500_%2820230927171659%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', src: 'https://commons.wikimedia.org/wiki/File:Business_class_seat_of_B-8500_(20230927171659).jpg', airline: 'B-8500', desc: 'A320neo 商务舱实拍（B-8500），窄体干线机同样保留两舱配置，红紫相间皮椅更显活力。' }, eco: { img: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/04-NOV-2023_-_PC5036_FRA-AYT_%28TC-NCK_-_A320neo%29_%2802%29.jpg/960px-04-NOV-2023_-_PC5036_FRA-AYT_%28TC-NCK_-_A320neo%29_%2802%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', src: 'https://commons.wikimedia.org/wiki/File:04-NOV-2023_-_PC5036_FRA-AYT_(TC-NCK_-_A320neo)_(02).jpg', airline: '飞马航空', desc: '飞马航空 A320neo 经济舱实拍，低成本航司采用全经济舱高密度布局，黑色皮椅简约利落。' } },
  7: { code: '737MAX', display: 'Boeing 737 MAX 8', biz: { img: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Business_class_interior_of_B-1385_%2820180212115025%29.jpg/960px-Business_class_interior_of_B-1385_%2820180212115025%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', src: 'https://commons.wikimedia.org/wiki/File:Business_class_interior_of_B-1385_(20180212115025).jpg', airline: 'B-1385', desc: '737 MAX 8 商务舱实拍（B-1385），米色皮椅配软隔帘分区，窄体机同样保留两舱服务。' }, eco: { img: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Economy_class_interior_of_B-1385_%2820180212154323%29.jpg/960px-Economy_class_interior_of_B-1385_%2820180212154323%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', src: 'https://commons.wikimedia.org/wiki/File:Economy_class_interior_of_B-1385_(2018021212154323).jpg', airline: 'B-1385', desc: '737 MAX 8 经济舱实拍（B-1385），3+3 标准布局配波音天空内饰，头顶屏幕清晰明亮。' } }
};

const LIVERIES = {
  1: [
    { al: 'ek', cn: '阿联酋航空', en: 'Emirates', cc: '阿联酋', color: '#dc1f2f', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/A6-ADT_A380_Emirates_%288557113059%29.jpg/1280px-A6-ADT_A380_Emirates_%288557113059%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '阿联酋航空拥有全球最大 A380 机队，金色沙丘与阿拉伯书法标志醒目，机尾红白配色取自阿联酋国旗，头等舱还配有机上淋浴间，涂装辨识度极高。' },
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Singapore_Airlines_Airbus_A380_9V-SKL%40ZRH_26_07_2013_6.JPG/1280px-Singapore_Airlines_Airbus_A380_9V-SKL%40ZRH_26_07_2013_6.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '新加坡航空首创头等舱套房概念，深蓝机身配金色飞鸟徽标，象征新加坡城市精神，多次获评全球最佳航司，蓝金涂装经典耐看。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/British_Airways_Airbus_A380-841_F-WWSK_PAS_2013_03_Trent_970_engine.jpg/1280px-British_Airways_Airbus_A380-841_F-WWSK_PAS_2013_03_Trent_970_engine.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '英国航空 A380 采用标志性 Union Flag 尾翼涂装，将英国国旗艺术化融入机尾，机身经典蓝白配色，伦敦希思罗是主要运营基地。' },
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Air_France_A380_F-HPJA.jpg/1280px-Air_France_A380_F-HPJA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '法国航空 A380 以优雅海魂衫条纹装饰机尾，蓝白红三色点缀机身，延续法式设计美学，被誉为欧洲最优雅的 A380 涂装之一。' },
    { al: 'lh', cn: '德国汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Lufthansa_A380_D-AIMC.jpg/1280px-Lufthansa_A380_D-AIMC.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '汉莎航空是全球首批 A380 用户之一，机尾深蓝圆环内是金色鸟形标志，机身洁白，德式严谨风格尽显，法兰克福枢纽主力机型。' },
  ],
  2: [
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/United_Airlines%2C_Boeing_787-9_Dreamliner%2C_N35953_-_Haneda.jpg/1280px-United_Airlines%2C_Boeing_787-9_Dreamliner%2C_N35953_-_Haneda.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '美联航是波音 787 启动用户之一，经典蓝色地球涂装享誉全球，机尾地球标志象征全球航线网络，机身白色搭配蓝色字体简洁大方。' },
    { al: 'nh', cn: '全日空', en: 'ANA', cc: '日本', color: '#0f204b', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/All_Nippon_Airways%2C_Boeing_787-9_Dreamliner%2C_JA873A_%2822246790425%29.jpg/1280px-All_Nippon_Airways%2C_Boeing_787-9_Dreamliner%2C_JA873A_%2822246790425%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '全日空 787 曾推出 Inspiration of JAPAN 特别涂装，以日本传统和纸纹样为主题，机身为纯白底色，展现东瀛美学与创新精神。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/British_Airways_Boeing_787-9_G-ZBKF_departing_Boston_March_2025_2.jpg/1280px-British_Airways_Boeing_787-9_G-ZBKF_departing_Boston_March_2025_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '英国航空 787 执飞首条伦敦-奥斯汀航线，延续 Union Flag 尾翼设计，787 是其远程机队现代化的重要成员。' },
    { al: 'cz', cn: '中国南方航空', en: 'China Southern', cc: '中国', color: '#008bd0', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/B-1128_-_China_Southern_Airlines_-_Boeing_787-9_Dreamliner_-_63982_-_VGHS.jpg/1280px-B-1128_-_China_Southern_Airlines_-_Boeing_787-9_Dreamliner_-_63982_-_VGHS.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '中国南方航空是中国首家 787 运营商，机尾木棉花标志色彩鲜明，木棉是广州市花，象征南航扎根岭南的独特地域文化。' },
    { al: 'qr', cn: '卡塔尔航空', en: 'Qatar Airways', cc: '卡塔尔', color: '#5c0679', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/A7-BHF_-_Qatar_Airways_-_Boeing_787-9_Dreamliner_-_64209_-_VGHS.jpg/1280px-A7-BHF_-_Qatar_Airways_-_Boeing_787-9_Dreamliner_-_64209_-_VGHS.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '卡塔尔航空 787 涂装以紫红色机尾配金色羚羊标志，奢华大气，Qsuite 商务舱首创者身份让其远程航线备受推崇。' },
  ],
  3: [
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Airbus_A350-900_%289V-SHF%29_Singapore_airlines_in_Brisbane_%28BNE%29.jpg/1280px-Airbus_A350-900_%289V-SHF%29_Singapore_airlines_in_Brisbane_%28BNE%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '新加坡航空是全球首发 A350-900 用户，蓝金飞鸟涂装经典，A350 执飞超长航线如新加坡-纽约，是新一代远程旗舰。' },
    { al: 'qr', cn: '卡塔尔航空', en: 'Qatar Airways', cc: '卡塔尔', color: '#5c0679', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/A7-ALG_Qatar_Airways_Airbus_A350-941_MSN-13.jpg/1280px-A7-ALG_Qatar_Airways_Airbus_A350-941_MSN-13.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '卡塔尔航空是 A350-1000 启动用户，紫红机尾配金色羚羊，标志性涂装辨识度极高，多哈枢纽连接全球六大洲。' },
    { al: 'cx', cn: '国泰航空', en: 'Cathay Pacific', cc: '中国香港', color: '#006f51', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/B-LRJ_Cathay_Pacific_Airbus_A350-900_%2855077965786%29.jpg/1280px-B-LRJ_Cathay_Pacific_Airbus_A350-900_%2855077965786%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '国泰航空 A350 采用流畅曲线波纹机尾，寓意祥云与飞龙，白底绿字配色清爽，香港基地执飞众多洲际航线。' },
    { al: 'ay', cn: '芬兰航空', en: 'Finnair', cc: '芬兰', color: '#006a9e', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Finnair%2C_Airbus_A350-900_OH-LWC_NRT_%2830222794141%29.jpg/1280px-Finnair%2C_Airbus_A350-900_OH-LWC_NRT_%2830222794141%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '芬兰航空 A350 涂装以纯白机身配冰蓝机尾，象征芬兰纯净自然，赫尔辛基机场是欧亚最短航线的重要枢纽。' },
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Lufthansa_-_Airbus_A350-941_-_D-AIXE_-_D%C3%BCsseldorf_Airport-1333.jpg/1280px-Lufthansa_-_Airbus_A350-941_-_D-AIXE_-_D%C3%BCsseldorf_Airport-1333.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '汉莎航空拥有欧洲最大 A350 机队，深蓝圆环金色飞鸟涂装经典，A350 是其远程航线低碳化转型的主力机型。' },
  ],
  4: [
    { al: 'ek', cn: '阿联酋航空', en: 'Emirates', cc: '阿联酋', color: '#dc1f2f', img: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Boeing_777-31H%2C_Emirates_AN1633283.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '阿联酋航空 777-300ER 机队规模全球第一，金色沙丘涂装配红白机尾，是迪拜枢纽连接世界的主要运力，商务舱平躺座椅广受好评。' },
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: '', note: '美联航是波音 777 启动用户之一，蓝色地球涂装经典，777 曾是其跨太平洋航线主力，美式简洁风格。' },
    { al: 'cx', cn: '国泰航空', en: 'Cathay Pacific', cc: '中国香港', color: '#006f51', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Cathay_Pacific_Boeing_777-200%3B_B-HNL%40HKG.jpg/1280px-Cathay_Pacific_Boeing_777-200%3B_B-HNL%40HKG.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '国泰航空是波音 777 首批用户，流线波纹机尾配绿色标志，777-300ER 是香港出发洲际航线的绝对主力。' },
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Air_France_Boeing_777-300ER_F-GSQM_IAD_VA2.jpg/1280px-Air_France_Boeing_777-300ER_F-GSQM_IAD_VA2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '法国航空 777-300ER 涂装延续海魂衫条纹机尾，蓝白红三色经典，法航远程旗舰机型，执飞巴黎至全球主要城市。' },
    { al: 'tk', cn: '土耳其航空', en: 'Turkish Airlines', cc: '土耳其', color: '#6e1f2d', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Turkish_airlines_Boeing_777-300ER.jpg/1280px-Turkish_airlines_Boeing_777-300ER.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '土耳其航空 777-300ER 机尾红白配色鲜明，伊斯坦布尔新机场连接欧亚非三大洲，涂装展现其全球通航国家最多的地位。' },
  ],
  5: [
    { al: 'mu', cn: '中国东方航空', en: 'China Eastern', cc: '中国', color: '#ce1126', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/China_Eastern_Airlines_COMAC_C919_Airplane_B-919A.jpg/1280px-China_Eastern_Airlines_COMAC_C919_Airplane_B-919A.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '中国东方航空是全球 C919 首发用户，机身以传统祥云纹样点缀，红蓝双色腰线，象征中国大飞机梦，2023 年首航上海-成都。' },
    { al: 'ca', cn: '中国国际航空', en: 'Air China', cc: '中国', color: '#a6192e', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/20260614_COMAC_C919-100ER_of_Air_China_%28B-919Z%29_taxiing_at_HKG.jpg/1280px-20260614_COMAC_C919-100ER_of_Air_China_%28B-919Z%29_taxiing_at_HKG.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '中国国际航空 C919 采用凤凰涂装，机尾凤凰展翅寓意吉祥，红金配色醒目，B-919Z 首架交付后执飞北京航线。' },
    { al: 'cz', cn: '中国南方航空', en: 'China Southern', cc: '中国', color: '#008bd0', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/20250731_COMAC_C919-100STD_of_China_Southern_Airlines_%28B-919J%29_taking-off_from_CGO_01.jpg/1280px-20250731_COMAC_C919-100STD_of_China_Southern_Airlines_%28B-919J%29_taking-off_from_CGO_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '中国南方航空 C919 以木棉花为涂装主题，木棉是广州市花，红白配色热烈奔放，2025 年交付后投入广州枢纽运营。' },
    { al: 'hu', cn: '海南航空', en: 'Hainan Airlines', cc: '中国', color: '#dc191b', img: '', note: '海南航空 C919 金鹿涂装标志醒目，机身红黄双色腰线，鹿角标志象征海南热带风情，是国产大飞机海南首秀的担当。' },
    { al: '3u', cn: '四川航空', en: 'Sichuan Airlines', cc: '中国', color: '#0072bc', img: '', note: '四川航空 C919 熊猫主题涂装萌趣可爱，机身绘有熊猫图案，成都大熊猫之都特色鲜明，川航特色服务闻名全国。' },
  ],
  6: [
    { al: 'ca', cn: '中国国际航空', en: 'Air China', cc: '中国', color: '#a6192e', img: '', note: '中国国际航空 A320neo 涂装以红色凤凰机尾为标志，机身洁白，A320neo 是其国内干支线网络的重要运力补充。' },
    { al: 'cz', cn: '中国南方航空', en: 'China Southern', cc: '中国', color: '#008bd0', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/%28SGP-Singapore%29_China_Southern_Airlines_Airbus_A320-251N_B-30EZ_%40_WSSS_2026-03-11.jpg/1280px-%28SGP-Singapore%29_China_Southern_Airlines_Airbus_A320-251N_B-30EZ_%40_WSSS_2026-03-11.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '中国南方航空拥有国内最大 A320neo 机队，木棉花标志色彩鲜明，新机型燃油效率大幅提升，绿色运营典范。' },
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Airbus_A320NEO_Lufthansa_100_Years_-_D-AIND_%28Unna%29.jpg/1280px-Airbus_A320NEO_Lufthansa_100_Years_-_D-AIND_%28Unna%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '汉莎航空是 A320neo 全球首发用户，德式简洁涂装配金色飞鸟机尾，2016 年首架交付，欧洲短途航线主力。' },
    { al: 'tk', cn: '土耳其航空', en: 'Turkish Airlines', cc: '土耳其', color: '#6e1f2d', img: '', note: '土耳其航空 A320neo 红白机尾涂装鲜明，伊斯坦布尔双机场运营，A320neo 是其中短途航线的主力机型。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Airbus_A320-251N_%28A320neo%29_from_British_Airways_taxiing_to_runway.jpg/1280px-Airbus_A320-251N_%28A320neo%29_from_British_Airways_taxiing_to_runway.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '英国航空 A320neo 延续 Union Flag 尾翼经典涂装，窄体机队主力，执飞欧洲各主要城市航线。' },
  ],
  7: [
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: '', note: '美联航是 737 MAX 8 美国最大用户，蓝色地球涂装，MAX 系列是其国内航线主力，机队规模达数百架。' },
    { al: 'cz', cn: '中国南方航空', en: 'China Southern', cc: '中国', color: '#008bd0', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/%28SGP-Singapore%29_China_Southern_Airlines_Boeing_737_MAX_8_B-1126_%40_WSSS_2025-01-27.jpg/1280px-%28SGP-Singapore%29_China_Southern_Airlines_Boeing_737_MAX_8_B-1126_%40_WSSS_2025-01-27.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '中国南方航空是中国首批 737 MAX 运营商，木棉花标志，MAX 8 投入国内干线运营，节油环保。' },
    { al: 'tk', cn: '土耳其航空', en: 'Turkish Airlines', cc: '土耳其', color: '#6e1f2d', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Boeing_737-8MAX_of_THY_Turkish_Airlines_at_Birmingham.jpg/1280px-Boeing_737-8MAX_of_THY_Turkish_Airlines_at_Birmingham.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '土耳其航空 737 MAX 欧洲大户，红白涂装，伊斯坦布尔枢纽辐射欧洲数百条航线。' },
    { al: 'nh', cn: '全日空', en: 'ANA', cc: '日本', color: '#0f204b', img: '', note: '全日空 737 MAX 亚太大户，蓝白涂装简洁，以东京羽田、成田双枢纽运营日本国内及亚洲航线。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: '', note: '英国航空 737 MAX 欧洲用户，Union Flag 尾翼，执飞伦敦至欧洲各城市航线，短途机队主力。' },
  ],
  8: [
    { al: 'ca', cn: '中国国际航空', en: 'Air China', cc: '中国', color: '#a6192e', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Air_China_Airbus_A330-243_B-5933_MUC_2015_01.jpg/1280px-Air_China_Airbus_A330-243_B-5933_MUC_2015_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '中国国际航空 A330 中国主力，凤凰机尾红金配色，宽体机执飞国内干线及亚洲区域航线，客舱舒适度高。' },
    { al: 'mu', cn: '中国东方航空', en: 'China Eastern', cc: '中国', color: '#ce1126', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/China_Eastern_Airbus_A330-200_B-5952_landing_at_Shanghai_Hongqiao_May_2026.jpg/1280px-China_Eastern_Airbus_A330-200_B-5952_landing_at_Shanghai_Hongqiao_May_2026.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '中国东方航空 A330 宽体主力，红蓝祥云腰线，执飞上海至欧洲澳洲远程航线，机队规模庞大。' },
    { al: 'cz', cn: '中国南方航空', en: 'China Southern', cc: '中国', color: '#008bd0', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/B-5939_-_China_Southern_Airlines_-_Airbus_A330-323_-_MSN_1494_-_VGHS.jpg/1280px-B-5939_-_China_Southern_Airlines_-_Airbus_A330-323_-_MSN_1494_-_VGHS.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '中国南方航空 A330 机队规模全球前列，木棉花标志，广州枢纽连接全球，远程航线重要运力。' },
    { al: 'tk', cn: '土耳其航空', en: 'Turkish Airlines', cc: '土耳其', color: '#6e1f2d', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/TC-JNK_-_Turkish_Airlines_-_Airbus_A330-343_-_MSN_1172_-_HSIA.jpg/1280px-TC-JNK_-_Turkish_Airlines_-_Airbus_A330-343_-_MSN_1172_-_HSIA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '土耳其航空 A330 洲际主力，红白涂装，伊斯坦布尔枢纽连接欧亚非，A330 执飞众多中远程航线。' },
    { al: 'cx', cn: '国泰航空', en: 'Cathay Pacific', cc: '中国香港', color: '#006f51', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/B-LAE_-_Cathay_Pacific_-_Airbus_A330-342_-_MSN_850_-_VGHS.jpg/1280px-B-LAE_-_Cathay_Pacific_-_Airbus_A330-342_-_MSN_850_-_VGHS.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '国泰航空 A330 区域旗舰，流线波纹涂装，执飞香港至亚洲各主要城市，区域航线主力机型。' },
  ],
  9: [
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Embraer_E195_D-AEBF_Bad_F%C3%BCssing_%288239506822%29.jpg/1280px-Embraer_E195_D-AEBF_Bad_F%C3%BCssing_%288239506822%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '汉莎航空 E195 欧洲区域大户，德式简洁涂装，支线网络主力，连接欧洲二线城市与枢纽。' },
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: '', note: '法国航空 E-Jet 欧洲经典，海魂衫条纹机尾，执飞巴黎至欧洲区域航线，支线网络现代化。' },
    { al: 'ay', cn: '芬兰航空', en: 'Finnair', cc: '芬兰', color: '#006a9e', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Embraer_E190_OH-LKP_of_Finnair_at_Berlin-Tegel_April_2012_%287107753%29.jpg/1280px-Embraer_E190_OH-LKP_of_Finnair_at_Berlin-Tegel_April_2012_%287107753%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '芬兰航空 E-Jet 北极航线，冰蓝机尾，执飞赫尔辛基至北欧及欧洲区域航线，冬季运行经验丰富。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/BRITISH_AIRWAYS_CITYFLYER_EMBRAER_E190_G-LCAB_%2851689032771%29.jpg/1280px-BRITISH_AIRWAYS_CITYFLYER_EMBRAER_E190_G-LCAB_%2851689032771%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '英国航空 Cityflyer 支线，Union Flag 尾翼，伦敦城市机场短跑道运营专家，商务支线定位。' },
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: '', note: '新加坡航空区域支线，蓝金飞鸟涂装，执飞新加坡至东南亚区域航线，短途网络补充。' },
  ],
  10: [
    { al: 'ay', cn: '芬兰航空', en: 'Finnair', cc: '芬兰', color: '#006a9e', img: '', note: '芬兰航空是 A220 启动用户之一，冰蓝机尾纯净涂装，2016 年接收全球首架 A220，北欧区域航线主力。' },
    { al: 'dl', cn: '达美航空', en: 'Delta Air Lines', cc: '美国', color: '#7b1e3b', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Airbus_A220-100_-_Delta_Air_Lines_%28N131DU%29.jpg/1280px-Airbus_A220-100_-_Delta_Air_Lines_%28N131DU%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '达美航空是北美最大 A220 用户，经典红蓝白机尾涂装，A220 执飞美国国内及短程国际航线。' },
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: '', note: '新加坡航空 A220 亚洲运营，蓝金飞鸟涂装，2021 年接收首架，执飞东南亚区域航线。' },
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: '', note: '汉莎航空 A220 欧洲大户，金色飞鸟机尾，瑞士航空执飞，欧洲区域支线现代化。' },
    { al: 'cx', cn: '国泰航空', en: 'Cathay Pacific', cc: '中国香港', color: '#006f51', img: '', note: '国泰航空 A220 亚洲新贵，流线波纹涂装，2024 年接收首架，执飞香港至亚洲区域航线。' },
  ],
  26: [
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Boeing_747-8_Lufthansa_%28D-ABYF_%22Sachsen-Anhalt%22%29.jpg/1280px-Boeing_747-8_Lufthansa_%28D-ABYF_%22Sachsen-Anhalt%22%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '汉莎航空是 747-8 全球最大用户，机队规模达 19 架，金色飞鸟深蓝圆环涂装经典，执飞法兰克福至北美远程航线，747 旗舰地位稳固。' },
    { al: 'ca', cn: '中国国际航空', en: 'Air China', cc: '中国', color: '#a6192e', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Air_China_Boeing_747-8_%2819379086980%29.jpg/1280px-Air_China_Boeing_747-8_%2819379086980%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '中国国际航空 747-8 VIP 专机，凤凰红金涂装，机号 B-2482 曾执飞领导人专机任务，是国航宽体机队中的旗舰机型。' },
    { al: 'ek', cn: '阿联酋航空', en: 'Emirates', cc: '阿联酋', color: '#dc1f2f', img: 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Boeing_747-47UF-SCD%2C_Emirates_SkyCargo_%28Atlas_Air%29_AN1813839.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '阿联酋航空 747-8F 货机大户，金色沙丘涂装，货机机队运营全球货运航线，迪拜枢纽连接亚欧市场。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Boeing_747_of_British_Airways_at_Hong_Kong_International_Airport.jpg/1280px-Boeing_747_of_British_Airways_at_Hong_Kong_International_Airport.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '英国航空曾订购 747-8 客机但最终取消，保留 Union Flag 经典尾翼，747 曾是其跨大西洋航线老牌主力。' },
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/United_Airlines%2C_Boeing_747-422%2C_N118UA.jpg/1280px-United_Airlines%2C_Boeing_747-422%2C_N118UA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '美联航 747 传统用户，蓝色地球涂装，747 曾是跨太平洋航线主力，现已被 777X 逐步取代。' },
  ],
  27: [
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: '', note: '美联航是 707-120 全球首发用户，1958 年首航，开启喷气时代，蓝色地球涂装雏形，航空史里程碑。' },
    { al: 'dl', cn: '达美航空', en: 'Delta Air Lines', cc: '美国', color: '#7b1e3b', img: '', note: '达美航空早期 707 用户，经典红蓝白机尾涂装，1960 年代引进，迈入喷气时代，助力美国国内航线扩张。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/BOAC_Boeing_707-336C_G-AXGX.jpg/1280px-BOAC_Boeing_707-336C_G-AXGX.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '英国航空 707 跨大西洋经典，Union Flag 尾翼，1959 年引进执飞伦敦-纽约航线，喷气时代先驱。' },
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/N90287_Boeing_707-328_Intercontinental_Stansted_03.80_%2851845245775%29.jpg/1280px-N90287_Boeing_707-328_Intercontinental_Stansted_03.80_%2851845245775%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '法国航空 707 欧洲经典，海魂衫条纹机尾，1960 年引进，执飞巴黎至纽约航线，法式优雅。' },
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: '', note: '新加坡航空 707 亚洲早期用户，蓝金飞鸟涂装，1960 年代引进，奠定新加坡航空国际航线基础。' },
  ],
  28: [
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: '', note: '美联航 707 跨大西洋经典，蓝色地球涂装，707-320 航程更远，执飞美国至欧洲远程航线，喷气时代主力。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: '', note: '英国航空前身 BOAC 经典涂装，红蓝白三色机尾，707-320 执飞伦敦至全球殖民地航线，英帝国航空标志。' },
    { al: 'dl', cn: '达美航空', en: 'Delta Air Lines', cc: '美国', color: '#7b1e3b', img: '', note: '达美航空 707 美国经典，红蓝白机尾，707-320 载客量更大，执飞美国国内及跨大西洋航线。' },
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: '', note: '法国航空 707 欧洲经典，蓝白红三色机尾，707-320 执飞巴黎至全球远程航线，法式优雅。' },
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Boeing_707-338C%2C_Singapore_Airlines_Cargo_AN1039810.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '新加坡航空 707 亚洲早期用户，蓝金飞鸟，707-320 执飞新加坡至香港、东京等亚洲航线。' },
  ],
  29: [
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Boeing_727-100_%28United_Airlines%29_%2816279316443%29.jpg/1280px-Boeing_727-100_%28United_Airlines%29_%2816279316443%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '美联航是 727-100 全球首发用户，1964 年接收首架，三发后置 T 尾经典设计，蓝色地球涂装，国内航线主力。' },
    { al: 'dl', cn: '达美航空', en: 'Delta Air Lines', cc: '美国', color: '#7b1e3b', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Delta_Air_Lines_Boeing_727-200_N523DA.jpg/1280px-Delta_Air_Lines_Boeing_727-200_N523DA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '达美航空 727 经典运营商，红蓝白机尾，727-100 执飞美国国内航线，是 1960 年代美国民航主力机型。' },
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: '', note: '法国航空 727 欧洲用户，海魂衫条纹机尾，执飞欧洲区域航线，三发设计适应短跑道机场。' },
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Lufthansa_Boeing_727-30%3B_N90557%2C_October_1975_BQO_%285288885994%29.jpg/1280px-Lufthansa_Boeing_727-30%3B_N90557%2C_October_1975_BQO_%285288885994%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '汉莎航空 727 欧洲用户，金色飞鸟机尾，执飞欧洲区域航线，德式严谨运营。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: '', note: '英国航空 727 欧洲用户，Union Flag 尾翼，执飞伦敦至欧洲各城市区域航线。' },
  ],
  30: [
    { al: 'dl', cn: '达美航空', en: 'Delta Air Lines', cc: '美国', color: '#7b1e3b', img: 'https://upload.wikimedia.org/wikipedia/commons/f/f2/Boeing_727-232-Adv%2C_Delta_Air_Lines_AN0200726.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '达美航空是 727-200 最大用户，机队规模庞大，红蓝白机尾，加长版载客量提升，美国国内干线主力。' },
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: '', note: '美联航 727-200 重要用户，蓝色地球涂装，加长版机队，执飞美国东西海岸航线。' },
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Air_France_Boeing_727-200_Volpati-1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '法国航空 727-200 欧洲用户，海魂衫条纹机尾，727-200 执飞巴黎至欧洲区域及北非航线。' },
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Boeing_727-200_Lufthansa_%28FRA%29.jpg/1280px-Boeing_727-200_Lufthansa_%28FRA%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '汉莎航空 727-200 欧洲用户，金色飞鸟，加长版执飞欧洲区域航线，德式运营。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: 'https://upload.wikimedia.org/wikipedia/commons/3/35/BA_%28Comair%29_B727-200_%286354343663%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '英国航空 727-200 欧洲用户，Union Flag 尾翼，执飞欧洲航线，区域网络主力。' },
  ],
  31: [
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Boeing_737-100.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '汉莎航空是 737-100 全球首发用户，1967 年接收首架，金色飞鸟机尾，开启全球最畅销窄体机传奇。' },
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/United_Boeing_737-700_N23708_BWI_MD1.jpg/1280px-United_Boeing_737-700_N23708_BWI_MD1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '美联航 737 全球首发伙伴，蓝色地球涂装，与波音合作开发 737，1968 年引进，窄体机队基石。' },
    { al: 'dl', cn: '达美航空', en: 'Delta Air Lines', cc: '美国', color: '#7b1e3b', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Delta_Boeing_737-900ER_N809DN_BWI_MD1.jpg/1280px-Delta_Boeing_737-900ER_N809DN_BWI_MD1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '达美航空 737-100 早期用户，红蓝白机尾，1968 年引进，737 系列助力美国航空网络扩张。' },
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: '', note: '法国航空 737-100 欧洲用户，海魂衫条纹机尾，短途航线灵活运力，欧洲区域运营。' },
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: '', note: '新加坡航空 737-100 亚洲用户，蓝金飞鸟，短途区域航线，东南亚航空网络扩张。' },
  ],
  32: [
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: 'https://upload.wikimedia.org/wikipedia/commons/d/d7/Boeing_737-222%2C_United_Airlines_AN1045540.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '美联航 737-200 早期用户，蓝色地球涂装，加长版载客量提升，1960 年代末美国国内航线主力。' },
    { al: 'dl', cn: '达美航空', en: 'Delta Air Lines', cc: '美国', color: '#7b1e3b', img: 'https://upload.wikimedia.org/wikipedia/commons/d/de/Boeing_737-2T4-Adv%2C_Delta_Air_Lines_AN0230160.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '达美航空 737-200 经典机队，红蓝白机尾，执飞美国国内航线，737 系列延续运营。' },
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Air_France_Boeing_737-200%3B_F-GBYK%40CDG%3B04.08.1996_%284734048913%29.jpg/1280px-Air_France_Boeing_737-200%3B_F-GBYK%40CDG%3B04.08.1996_%284734048913%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '法国航空 737-200 欧洲经典，海魂衫条纹机尾，执飞欧洲区域航线，737 系列欧洲推广。' },
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Boeing_737-200_Lufthansa_%28CGN%2C_1980er_Jahre%29.jpg/1280px-Boeing_737-200_Lufthansa_%28CGN%2C_1980er_Jahre%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '汉莎航空 737-200 欧洲经典，金色飞鸟机尾，737-200 执飞欧洲区域航线，德式严谨运营。' },
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: '', note: '新加坡航空 737-200 亚洲早期用户，蓝金飞鸟涂装，1970 年代引进执飞东南亚区域航线，助力新加坡航空网络早期扩张。' },
  ],
  33: [
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Boeing_747-...%2C_United_Airlines_AN0107266.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '美联航是 747-100 全球首发用户，1970 年接收首架，蓝色地球涂装雏形，开启波音 747 改变民航史的喷气时代。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: 'https://upload.wikimedia.org/wikipedia/commons/b/b9/British_Airways_Boeing_747-100%2C_G-AWND.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '英国航空 747-100 Jumbo Jet 经典，Union Flag 尾翼涂装，1971 年引进执飞伦敦-纽约航线，跨大西洋旗舰。' },
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Air_France_Boeing_747-100_Gilliand.jpg/1280px-Air_France_Boeing_747-100_Gilliand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '法国航空 747 欧洲经典，海魂衫条纹机尾，1971 年引进 747-100，执飞巴黎至北美远程航线，欧洲首批 747 用户之一。' },
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: '', note: '汉莎航空 747 欧洲大户，金色飞鸟深蓝圆环涂装，1971 年引进，执飞法兰克福至北美航线，欧洲 747 运营先驱。' },
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/9V-SFO_%2827748896656%29.jpg/1280px-9V-SFO_%2827748896656%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '新加坡航空 747 亚洲经典，蓝金飞鸟涂装，1973 年引进，执飞新加坡至伦敦、悉尼等远程航线，亚洲远程航线开拓者。' },
  ],
  34: [
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: 'https://upload.wikimedia.org/wikipedia/commons/9/9e/Boeing_747-238B%2C_United_Airlines_AN0634286.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '美联航 747-200 跨洋旗舰，蓝色地球涂装，1972 年引进，执飞美国至亚洲跨太平洋航线，航程更远载客更多。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/13aa_-_British_Airways_Boeing_747-200%3B_G-BDXM%40LHR%3B01.02.1998_%288196611385%29.jpg/1280px-13aa_-_British_Airways_Boeing_747-200%3B_G-BDXM%40LHR%3B01.02.1998_%288196611385%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '英国航空早期 747 涂装，Union Flag 尾翼，747-200 执飞伦敦至全球远程航线，1980 年代英航远程机队主力。' },
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/144ep_-_Air_France_Boeing_747-200%2C_F-GCBJ%40CDG%2C10.08.2001_-_Flickr_-_Aero_Icarus.jpg/1280px-144ep_-_Air_France_Boeing_747-200%2C_F-GCBJ%40CDG%2C10.08.2001_-_Flickr_-_Aero_Icarus.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '法国航空 747-200 欧洲经典，海魂衫条纹机尾，执飞巴黎至纽约、东京等远程航线，法航远程旗舰机型。' },
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: '', note: '汉莎航空 747-200 欧洲大户，金色飞鸟机尾，执飞法兰克福至北美、亚洲远程航线，747 系列忠实用户。' },
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Boeing_747-212B%2C_Singapore_Airlines_AN1040728.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '新加坡航空 747-200 亚洲经典，蓝金飞鸟涂装，执飞新加坡至伦敦、旧金山等超远程航线，亚洲远程运营典范。' },
  ],
  35: [
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: '', note: '美联航是 747SP 全球最大用户，蓝色地球涂装，机身缩短航程超长，执飞跨太平洋不经停航线，1976 年引进。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: '', note: '英国航空曾运营 747SP，Union Flag 尾翼，执飞伦敦至澳洲等超远程航线，短机身特殊构型辨识度高。' },
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/9V-SKM_%288376923713%29_%282%29.jpg/1280px-9V-SKM_%288376923713%29_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '新加坡航空 747SP 环球航线，蓝金飞鸟涂装，1989 年创下新加坡-伦敦环球不停站飞行纪录，航空史经典。' },
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: '', note: '法国航空 747SP 欧洲运营，海魂衫条纹机尾，执飞巴黎至南美等超远程航线，特殊短机身构型。' },
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: '', note: '汉莎航空 747SP 欧洲运营，金色飞鸟机尾，执飞法兰克福至南美超远程航线，747SP 特殊构型。' },
  ],
  36: [
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Boeing_747-300_%28Singapore_Airlines%29_12.jpg/1280px-Boeing_747-300_%28Singapore_Airlines%29_12.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '新加坡航空是 747-300 启动用户，蓝金飞鸟涂装，上层客舱加长设计，1983 年接收首架，远程航线旗舰。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: '', note: '英国航空 747-300 运营商，Union Flag 尾翼，执飞伦敦至北美、非洲等远程航线，747 系列主力。' },
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: '', note: '美联航 747-300 美国用户，蓝色地球涂装，执飞跨太平洋航线，上层加长版载客量更大。' },
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/48ay_-_Air_France_Boeing_747-300%3B_F-GETB%40SXM%3B03.02.1999_%284704887466%29.jpg/1280px-48ay_-_Air_France_Boeing_747-300%3B_F-GETB%40SXM%3B03.02.1999_%284704887466%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '法国航空 747-300 欧洲用户，海魂衫条纹机尾，执飞巴黎至全球远程航线，747 系列延续。' },
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: '', note: '汉莎航空 747-300 欧洲用户，金色飞鸟机尾，执飞法兰克福远程航线，747 系列忠实用户。' },
  ],
  37: [
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Air_France_Airbus_A300B2_Volpati.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '法国航空是 A300 全球首发用户，1974 年接收首架，海魂衫条纹机尾，空客首款机型，开启欧洲双发宽体时代。' },
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: 'https://upload.wikimedia.org/wikipedia/commons/b/b6/Airbus_A300B2-1C%2C_Lufthansa_AN1145377.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '汉莎航空 A300 早期用户，金色飞鸟机尾，1976 年引进，空客在欧洲推广的重要伙伴，德式严谨运营。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: '', note: '英国航空 A300 欧洲经典，Union Flag 尾翼，1980 年代引进，执飞欧洲及中东区域航线，宽体机灵活运用。' },
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: '', note: '新加坡航空 A300 亚洲用户，蓝金飞鸟涂装，执飞新加坡至亚洲区域航线，空客在亚洲早期推广。' },
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: '', note: '美联航 A300 北美用户，蓝色地球涂装，1983 年引进，执飞美国国内干线，空客首次进入北美市场。' },
  ],
  38: [
    { al: 'af', cn: '法国航空', en: 'Air France', cc: '法国', color: '#002157', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Air_France_Airbus_A300B4-203_F-BVGT_%2825815524052%29.jpg/1280px-Air_France_Airbus_A300B4-203_F-BVGT_%2825815524052%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail', note: '法国航空 A300B4 经典运营商，海魂衫条纹机尾，B4 型航程更远载油更多，执飞巴黎至中东、非洲航线。' },
    { al: 'ba', cn: '英国航空', en: 'British Airways', cc: '英国', color: '#0e2f6b', img: '', note: '英国航空 A300B4 欧洲航线，Union Flag 尾翼，B4 加长航程版本，执飞伦敦至中东区域航线。' },
    { al: 'lh', cn: '汉莎航空', en: 'Lufthansa', cc: '德国', color: '#f4c900', img: 'https://upload.wikimedia.org/wikipedia/commons/4/49/Airbus_A300B4-2C%2C_Lufthansa_AN0529576.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled', note: '汉莎航空 A300B4 欧洲用户，金色飞鸟机尾，B4 型执飞法兰克福至中东、北非航线，空客忠实伙伴。' },
    { al: 'sq', cn: '新加坡航空', en: 'Singapore Airlines', cc: '新加坡', color: '#f4a700', img: '', note: '新加坡航空 A300B4 亚洲用户，蓝金飞鸟涂装，执飞新加坡至东南亚、东北亚区域航线。' },
    { al: 'ua', cn: '美联航', en: 'United Airlines', cc: '美国', color: '#002244', img: '', note: '美联航 A300B4 北美用户，蓝色地球涂装，B4 型执飞美国国内及加勒比航线，空客北美早期用户。' },
  ],
};

// ===== 航司官方 Logo（PNG base64 内联，来源：各航司官方网站/官方 CDN）=====
var AIRLINE_LOGO_DATA = {
  ua: 'data:image/png;base64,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',
  dl: 'data:image/png;base64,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',
  ca: 'data:image/png;base64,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',
  mu: 'data:image/png;base64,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',
  cz: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgsAAABwCAYAAACQJTPlAADGMklEQVR4nOxdB3hURdc+c9u29F4InQAJPXSEJAKKivREpYgVEOwdUZNVLIiCioBEBaWpiQjSOwlFaqhJIEAKpPdstt82/zN3dyFAVPQTf8u+3xd32b07d26bOXPOe94D4IYbbrjxL8bChQsbVq1aNY+8T01NpeEfjNjYJIa8vpy8YeGIycsM8YmLFr8zb/u7jz7zbcfKSls7jDFq+pdJ1NW/VJq0k5S0h0lNxf/o8/FbIMdHjtNx3pRz5zwHN8JDx0F5PW49/rFl3U6ePKn763v798Yv3FhuuOGGG/8OzJw5s75Fixbrp02b9mBCQgKdlpYmwT8QxBBAiLyCz22jF5w9nV0T7OejA5oBoGReat0yGOobjIebtwgtbhXuUb7/YP73j0+6HQbHhRlahPpnk8GeogAk+Td2FJvExJjC0PDhkbgs7DwKLY3EAOmyXp+MHf24dnOEEL5Vx3v9Z+T4XUhKSqfDwjxRaakRpwOAaeO3KDMzRfi1Nhnn8csYazftvthtzqLNMKhnu/ty8mtD8vPLA5pHhN/etrlq3Tx9/MMI+Rowxrfs+P5pcBsLbrjhxr8ab7zxRn1ERMSPU6ZMeeSfbCyQ1XFGhl589LnU8emHS1ZZTHUiBkAS+Q8CmrdjUKlY4DiNMqPTNIaQYB8AzMtV1YajrVsE4s4dm6FLlyo3WSUhd9TQ7nR0ZHBJ/94R+1z78NBx2Gz51fm2CSTQAFGOuSQWgBgaf/QYMzNLnRNzDgb4/ddJp2HAZBGu7H/L7qyhuecb/DftzpYQsrXs3KH12OPZxXJ1jSHQx8+3TVmZAXhRBrtVhIBAPwgPlt/fnTpjptOgIu24DQUnFJeWG2644ca/GWSF+M8GRnFxyXJ6OtYNn/TV68YGI2YYsk6WKc653OY8EMgylkTRgsn2ggjoQp4RMCBKo9H2ybpQC6dza4Ch6D5aHQdffHcCRLsF6g0NhWGhPhAe7gcJj35Tf/BoQVpYmKfQqqUf7tyhJQryV9dlHi/ahhnB3LNXBzz+ts4A3lc6JrA0Momyc2bNAMj8H4+UtMMwALyAvQBACZMYyP8ue8OmTZvgQoUFnT5VgR6d0PcOO880O3H2spx/qYrKyS2HQf1ajxs/Y1XQpcv1uLS8DvkHeLUEpAKD0QpWqx3OnD8FFIVAkiQoLb8kqzgW87wkt2vbjB06MOLtd2fe/aYkJ9AYp8puj8K1cBsLbrjhhht/cyQkpFF6vV5SBd0Wdam4oSOWiVOBGAtXl75YVt7RDtsBKS57tZpTvsIyLyuTsBLGEHCDwQq1NTVkK5rl1C0vFhggN68WMFCgVqm7FZYKUFJVDUdOGQBkCerr6206LSfuPVgMXy7dDxotg329PZDNajNGxX64y2S1WSmMkJcnJ3l56gRRacmFm3A0UBhkUYbycgOLgKM9PVmP+6d9M4RCjLrBZAWrXQRBwNBgMIFdlMFotKHZC/frGEYFvEC+E0HAHGzYcVE5bpomIRcEl4qqiY9AZmgaKBoBjQARu5FlEKIRg2w2CbeICBAn39dx/BOTBv2geElwmttQaAJuY8ENN9xw42+OykqFcgD7DuY/XWuwY4ZlJAwyc5MeFeRaobsMC5pGwNAs+R7LWJDJxEo7LAmQRYtkETBgWbEyyK8ohmXVBqMdag1WkGWD0i5ZnSOa9lCrtRMRIm0B2Oow1BgsTXIMfrOvACCKHMhYBmO1FfKL6pRPEQVAkYYQBopmgAIZKERBVVWtLGMs0RQxjChlXyoW0a6dkr6rVMSgQtQVzxICjDDCNqtIcSwt9ujekkm4u/3TUyf1/8EV5nEH55uG21hwww033PgbIykJU3o9Eg8dPx/19BvbEu12C1apGOaqHfDHQH5P6HtkrnV8QP5PJmdE0eQjYl6Qmdq5tWJxUGS2dU7cZANMyIJ2idgU5HtJxkB8Hi7cdO+IneLwh1wxMHRahibcQsdEf6WLAEoChwwsSyuGwJUdKf1vtCUCEpZR3hPjQpZlSZBkmqJZ1KF9oC26Qyt1p9a+7z7xYP8vE5JSuTR9Iv+HT+Z/AG5jwQ033HDjb4x0SCcTovzZl4fGVNfaOYahCQORUlIj/heQOf+Gj36pTcfOruQnYARXkioQMFe78sst3ER3rnlPDJcmDSIlOQH9xvE4+oFkwBKWZKvAI43ak24eqpMH9W6+DgMaLgv2uU89PmAW8Si4DYXfRpP5pm644YYbbvwdgFGGPl7EGGvyLtdNNhrNmKHRv1ob4X+F03CRJVGS7IKEOM6D7tCuOXVb/5ab33rxtmHVBmvY6XNlCz99b+zLV0IPbvwm3J4FN9xww42/KWJjk+mMDBBnvb/xgRojbotAFDFmGHdc/Sqc3gQSd8CiJBMwNKOifP18wN+HbugaHZ4+qH/rjx5N7Lm3snLhEV9PlW1P6rTnExJS6bS0xH9kGu3/B9zGghtuuOHG3xQZGUQ/CKMRk758rL7OCBRDWIj/PSg8S8Vl4BJAwIAwLcsgY0EQMUYUgxCDvL28KB8vGgf7eR3s2bXZnriBLb+O79/u4kKM6UV3LDwaHuwdvmJBYtvkiOZMcnKchEhDbtwU3MaCG2644cbfEESaOjExUfo4ZXCfwhJLHyzZZUSxDlbhf8y1QCPAsoxlJTdDxsCLArAcQ9NIBUGh/qBRiWLzQO/zfkEea0bd3evHxLsiT25aLYAeAAoLq6PuvP/rDSoNxb42vU8MQsiSlJREIRTvNhR+B9zGghtuuOHG3xBpaUrqI/PQU9+9Um2wUAxDSYiw+/8tjIVrCZYOKiNShKXI/8h/FIFqSZIQydLU6rS0iqJJOiSEBHkCRYl5zcN9ckMDfdYOj21/9LbbWp1BCMlfziUtxTIAGWJxQWX3Sa+s3dBgsKsnjY2IjopqWeHMLvkt0Ws3roPbWHDDDTfc+JuBrHz1+kQpv8IYfK6g+l7BZgEVx1C4qUwAZ8ojAUkRxODMF1Qc9xSWiRoBBtmVXkhSI4kqgaOtRo3ckMvg0F1wfHT182sKRFz3XeN2ZEWYyZXX4Hwl3gElG5IUaFBqNJD+MIiikCTJSqqjSqWh1RoVqFU0YFkEX28t+HtzdoPRljGgZ4RUbZSW3T24Q/2YOzvuY2hkI9LMc5x7j03aw3SptdILFtxt37Tj5PAHX173jSAwfu+8HDtu2O2dK/bs2cPEx6MmCY0k3JOcnIwgORly0tJQQkICZKenozBPT+UAI2NicJXzALPJazKQTV1Gzr/eS+E2Ftxwww03/mZIT4+jAPRykn7D5PIqK8NwjIgRGa+bCj8Qa4GSyUxsF20YY4pmGI4iE68MGHEcB2pWpUgnkE2tdisIsnStYYBd07p8VRpbWXwjxQC5Zq9XDASH3kLjdhTdRkyMAiK8gEBU2iObkW0RqNUaiuMYYFnyR9QiWbBbjUQDwR4U4A2hwR64tta8F9P48oDe7SgPNc6QsebE9Cn9rBqELu5f79jPV4r3QAGVlLSHAoiTibegfdl5tCBlqn3Tjpzh877YvybvsoF7eHTn6cNu77yGVJ+Mj48XGxWpQolpgKICAenjk4lqoxLlAD0JXgCk3cR10js2hYRUTEcFpqOcqjgclZ2M9Xq9fCuKailGCcYoFYDKTgb8V3pI3MaCG2644cbfrrokkjDG3nfcv+R5s8UKHEuUiND1LnwsSVgWeAExnIpiWTUEhwaCiiF2g1japlUgCvb34GvqTIfz8muyKQohUca4S3TbAWq1Klhp4opYA/FBYCxIksrYYPdS3BIUAqtNgtraBgDKGftAAIY6K1htdqfNQESaGvdeBn8/T8UQIMaKl4cGe3qokFbNCJ4enPF0Vuk2hmENLZoHQkiIFiJbBQAtSQdPnCs9PWpkX9Q7Oghr1XSF1S7D1pVXW31hqjIj0wnOf5NVf0ICKBO8Xh+vTJhTpixhU1KmCh8u2jN89oK9P1RUWrkxQ9t8mPzqsMUxU5awhNAYnYzpxDRl0iVZEFe8ASwA8Bh7WgA8D102+VZZsY+ARX+GAW+jDbeVKQa0SLKxNJOLsCR7q1QVgRyUxIRpiOZFFULXeStSMZ2aAJBAcl8dRsj/hGs8FwjhRIC/PIvDbSy44YYbbvyNkJycTmZmceYH6+8uKbcHIyAloVjGNbWR+VkUJFkGmvb08KSDm2kgKNTzbLNgj0xvD+2uwYPaXL69fxtSSVJJH+BYJAqNprKTuyhgGbZJJ0WD0Ua0d36TFZGZCRAT87sOi/Re+jV3/XuzrrxFsbF76Lg4gJycKhwVlaD8Rq9HUlojPkdjEL0EYijMW7L7ntT12WtyC+u4scPa/zzv7dGza+k96m+iq4TGkzbG2PNIPd/mWJGle5VFHFRslIIe2lncyS7ToQ02ibYBUDbMAhGJZFQax6mXEfA2M9AUBWpsAQ2SRe9sRmYQznrlUN2FFho5t0WI3/a7gyAfIVSW6NpZEqaS4tKp5DiSffE7wxXEIpQVc0xN/pmcDPbRyaA5nieNo+21px+MCjyZlgaU03C6paEQt7HghhtuuPE3gl6fLpNCSIeOFD1cU28GlmYQWaVTRL5YBImXZDowwJduFqwt694pZEvHjoHLH0not5doI5PZ8N0bm6RiYpZcMQAyM6eKNru9yYnFOaHeQtd2EhMzJQy57IyYmBjw9c2XExMSHGWwnKvojIx4MSPj5rwwiYlp1A9pieKcBTumfP9T1mdn8+rYQb0icmdMbHcPQsjgmugEjNusuCT1zS2puW/i9vJoO822rrDKIFJqEHgBrLwAINkVpUJHkEXAJDUTGc2SMg0TegWFKRJ4qcNA6mYxklECjlP1UNugB9mHb0Xdm6tkW/Vz+8oPdQ7x/WlcBPezrxrl6PUgk4hF0p49zO8yGmRMlDrlB7cXf+Op5jp/rg/q2OdRPupnnv26rsD48eTooBPO66WEJ4jXAW4R3MaCG2644cbfBE6hIPmr74/FL/jiwBBJsEo0R5Oaidhqs0s6T2+ma2v/+i6dwt9/7un+S8O8vKrI7x5Vfp1EJSXFUdHRVTgxMZGUgXK2iuTMzKm/ZABcz068xTmZejEzpeky1uiPhWuUkhRzFux85vsNZz8+n1+F+/ZuCTMe7T6te/fu9Rgb/Feep4dn1fLjH9he3q8GtJ41ZgyCXQJBsIgcjWRADTLhXXCkzoSDFICIJUCMAorUpQKsEDAdxE4HQ4MYbshF0RBt2GayK3oYdQYZAcMEqO2q4acstuHbC+qtL/1cvb1PMJM6qrX3jwghGzEaUjEmIZWb8QaQWl/ssJ8ud8AM20HE2HNPnkU2GmmZplk7yZY5WQge3VoCTyFEapPfMriNBTfccMONvwnSHP51vCs9d3pZtR1xzirUVjsPrVqEMz27hKx5aUrP5LZtm2fNfd1hXCQkABA9BkKIvJZYd1PT7/Xzyz+C1e8yFFiGkt//NP3pFWtPfpx/uVIKD/HGfYLgrmFx3Y7PPV43+/E9tkmX7GzzchMPFosFVCoBNAyjpF9qtCqGJVUsadppJTkOXRQlECXRUYQKIRDsPEgCLzFKdUuEaaQkeVAkkcOVC0EKY5JtGYYiVTOxZLbKVQ1mKEdIc97iNTLLDCN3ldaeX3qu4ZOH23suRwiZyC+TMKb0TXAaXJ/XWKHZ3Oz6izYJ2Is1BvGlQ7ihuxfMry2tlgO1zLMv7a98wSTIDF/M1ScdrJyX1DdwdjIAaqrN/xVuY8ENN9xw4+8zAcrr1m0PS1p0Ol6yWzFNISwICLVvHcjfNaTdE++8cufSJR/ISopguqJAiKTr4/f/drgMBRVHy7Pnb1+2en3OQ4VFFXyglwf96Lgumz0TYzuP21b5XZGk9hdlNTCSHUI9EIQE+kGD0ZTrrUbGlp408lJRtdUmYe9li7XQ4cDnMUg0dAjS9lSzVEyVRdLmN/AyUkEzRhsUUmayAw8UmC0WkGw2UqNDomklV5VyJYw6khZI/zDNMDQoBbctDXKBEcMllSoyy0wtPFRR8/yKC+ZPJrbVLkEI8SSTIvU6zoHeabRdsICBU8E0joLXfVVcqxA1elijUZl1vuwzlXX1O8O1cloYB3KWWXjnkE1IAoAP9QhZb0VIwm0suOGGG278DZCcnExjjKWnXvvhSZOR9gck8bzEcLcPaGu5b2SHUWPv6bGDxPyTkpJJmqCInGl7/z1DIRlpVIycPG/7qm9+zB5fVFRqpzBSdYjrCJd79RqRd4EaIYs0tGMMRi9vXUY7NV1Yg+U19wSrcL8InwMkc4H4a1xiFE1gpTMx1EEGwDh4Yzl0PFNia2HFaMzlOuhkpPxbVwuYqTeaQeZtmKZomUEy5SiG7fo1AUWSSmg1Q1JXeLm2mscHGa7NJTv16Zlq60OZlfxzMUFoL7rey+Cc6PsGoAYAWDZs/aVHvdSo9Yvdfb/ecske7eGlobC59vDcgaFLyXbvHK2dvruY97uVniG3seCGG2648TdJl0xOTvbMza9+vL6+XiJiCQP6NMt//eXeiV3ats10pQbqXcn9/zE4JJqTQad9T9bPS/9maerx8ZcvlUNIsK8qpG97sfkdvet5gdoyWmPc5xnokTGslT/vq0GFrt+/c6UhIkqRTMwzSIgGVBl4bbwmowowzibyEMkuwmUFAJA/gm8wxl57aqFz+sXq+ytY5p4iybtVlQ1os9EILMLE20A7+A3XHwFFMeQbzMvFVYJcblD3KDQZ0j85Xf/h0529kxUZ6j17GL1TC0IBxlRSOlCHjZdZifwUF6g35COtJBEtC9Al7cEM6WWSWMvdar6J21hwww033PgbeBVIuPzF5PVDLpWYAiSMIbZ3y8trvpw0GCFUSASF9Pp4ktP/XzamQKth5KdnrV2dsurEA3W1tTCgZ7PyuMHRO257fNCc2+qhBPmi+pTGP0zFdGxgOgqqisOE2+EkFTrj+fqbEl4i+04DoEi4pzIwnfSDrPYPkD+M8avfnrfHnbOKz+RU4sFldpY2GOqAo5BEIafR4ATZKRFHoAFRKsJYFS3y6QqEyiWfl8osdXcVG2xjm3mrz5MQEylL7vqdPh6Jt6+7JFEYiwi1sm0uxWZEgYgBi+Q7kv0y81ANafqWltp2GwtuuOGGG//f0DuqS45+9KtXq2rsMPi2tvbkFwePJ4bCnj34FyWK/zsehUSkVjHSo8/9sPqnXeUPBOik2hnjBu5R61QRLZr75w5EKJtsG7sHM3GQDhAXpxgEeoQkVwbmH6V2OLkE0jXGQxpQ2YHkK2QGgE0MwKY95XzfTYXG8fkqzycLLJi2mYwySyOSPqHkThBig0sLk6hkIqAoTxqBobpO3G726lRibjiws7DhiSEtvX6I3bOHySAeBodzA1p5MNpaTTCz6GTNWsybNwOtY2hEe17pI2Ado9LoAK44Uv50/OuNBUcciJxx/Z8Yy3FlGCUhjJMVNsuf17Ybbrjx36sumSBHb8zude58Q/d2LXyNCcM7jencIfyAQ6L4v20okKgLx62RHnwmdd3ZC7aRXVqqlyU9O/jQ56tyXiitKStKe+y2OSREExpaKpGV9k3IM/xPQI2MB5fhkJgA8kCEDgHAoZ9LLN+vu2xOPqMNGFJc2wCULEiEt0CKc1BXW1H+SxphGIbBdqOUWcEGiIw67cuc2hmPRfktIoZPehzIhJtyV3Pt25urrOMPVdl92gcwYoBg+JHy5o6SNsjNoVPBiuZqvgtAy1um7PivNhZchBESzKGVpNg/CZjYhAB2WY/Rf5Fl5IYbbvxpSFTSGRLxV98teszbL4C5d2jow/eP6rFzypJjrH5qT+G/bSjoZYam4KmZP+0sLW3odd+Q8AkDe7UyT35l4xdqNUMtmZ84LPULTLge6M+ux/B7DYfU1FQ6DRKgfzg6wAIMXXTefO8xtceSE/VSqLWhTuZohmg33MArIF4GTFG0CkT5xOVqbJT8Fs47XqV9vgf6MG4PJnO0PC7Sdw0AkD9Y7vjZsiu/B4CXuwcolIwvrnbsT1/A/muNBYUogpC4/Hhx/xN2j1etZhOLlLyWP4EDQrJrJZkJ9FQJEyI9Hm8foCtxxtTcHgY33HDj5scpZ7nkfceONZ/5zskHO7XlVsx+8a41Cplxaq//vKFQgku0X3946kBdjVSyOmV866+WHZg66dWN72CWhslj2g/q0NK3wCFkpf/LayVcD4fWhWuRCvjxSLQBY3wg+UjV0qOaoJGXKutkFZIwQjSRcrqWj+gsGqpjEM4vqZUEMXDuO8fK8aye6KMpx46xQ/Jj5IUKETMd4uLi5PR0oOLiQHZlT6SmYnphYDpSQhe3CP9KY0GxyON7CqtOl/f75Cy/9XhNvackC6Qyyp/SPhFVlSk19PRuuPR8vyALYdf+9WImGF0pDuc2Utxw4x+JnJw0JUNv+fcFbzYP1Zq//Oi+yV/Nu59asmSKmJJCqif9dz0KWVmX/bYsy1/FUczaee/f/Rar/emT7ftKny6pMsDk0Z2Spjwcv89J/PxbhWn0zgmcLFgRQrUswKj5pw2PHGa8vjxdbUUUb5OIElTj2chhNigaT0jLAFVUVSMeQn4ffplTZX0sKnBRqIvDQLI1HD+RG4dbEhOVwli3FMy/0VBImdpTSM0p7zf3tH370WKzB2C7COjPCkQQ4Q1J0nizbJQ3954PQnWEcftnVBb7nf3ANzq0/l0gK4bKyuwrR5mRob+lgwLxDsXFKax0BUFB0TgtzbFa+DNA3JTkNSEh4SYq0WEUm5RMO7haClv+9xeh+ZV+7NxZp4xVoQ9EYn18/DUV+Nz4a0WYEpKyOFvtmZE9OwUnkGc6NTVV+fy/eR0w0usRzvr5sp/ZYH830Mdj6WOPDEx77a2NKRt35T9+ubIGxg7r+PO8t0a8JUoJtF4f9//uUfglkBRI5RonA3qyC1qaXlJ7IUVkF1+waKNtplqRpRnmSjnwRpCAQhok0hcqasUdXODCjbk1dcPb+397Q1rlX4x/lbFAck718UhYk1Pd990zlq2ZJWYPSrbLMk05jxP9KaYCBhY1V2Pj8528t3+DMUomdcXhr4VOowKTxaaof3AsIwui9IeteOL+yomO/tMni8rsbBQHioDMHxr4/syJ+mbgnIzFW+2mvMne4Ay9oy+koM6fmVvv7IejL9fkmbnxVyIxLY08e1K0V8kLosprzfPTB+8mBvLvu0/+XSBzZ2FhgYpvYDpJZuvbI8d0L3lDv+Hzten5j18uqxJ7d2tW88A97RO/Kk6gk6KiMDEs4G8M5BhTMJmb4sLRvpxiQ+yn+cL2U5RvD7OhXuQYugmDAYMMFNIyInWmpFZawasXni6vP9wlxCcfY0dhqf+PY/nXGAtTlixhiaHwU05139lnbNszi4yeCHhZvtbb87+BEFEAS7TOg/Gl7Su6tfQtIF4F0N96F1Bj99zcLze2qCitWzlj5hcUp9aopr6c8sZn7z66JYEQbH7nQOMkBd2ymy+DCJf+wTjum/PTHjAYrINsVisp62IMVrWf5XQ5Kpqqf1YfXXyTS/X1vosWb369odagYdVaylOryn5n5v0LXOf9f2sfYNPu44mhgf5F3Tu1qASAQqIkd/22rn09+vIXHbVq1ZM2cwMODw1Bfbo3//Suwb1zXefmj/TD1fbilZsebzDKnZEs4tCwgLrbe7f+IDw83PJHj8+NP4bUhASZ3MjtW/scuX9U749nvwYoNTVB/rd7DH8N5DksKMCw+sf0I3p9vO3D+bsXr9iQNbXgUrm1Y5tg9ejhUS8PGdK9hIx1eqVY1j8D+ngkEoMhqhmqwbh+yMuH5R0HKb8YQ12102BwFKhygNAgiSOcpTQgyGfrGd/FZ6WtGOPeKBka/r/4ccy/KfRAOAr605Ztx0uIoSDIGJEqLH/eOSU5srKEUbCagvEdvdcdwhglJaf/5fkQR49k++86eOG2mvJqALUWgG8IIZ+nJS686WHGNel8u2FfnCxRd4mClZdlJClZwf8DlHpt5L7CACzHqjRabuOYO3pnkIkqOTkZT01J+c17LufcPGbKkiXi5rVHRp0rNCSKopWUjrVFR5fppyxZgupKS5FvWNivXtjQ0kh8s7FMkvpEVniGSkPP9IMXnj91NBtoL09oE+ZJUqEW6PU5/9M5IfK0pMjPc0kzZmrUmq4tmgVCz26RjwPAl84qg1cMPNe+vv1xZxtEe0yXTEZo1b41eHtqNgJAbk60EuNuEuQch4WF0ZmkpJ+rBnAjbDt3Tjmvny/fPaGw2BQrmRugV79u0L55cOaUJUu2hpZG0mVh53/R2FwyZYro5sf8eXCdywdG99n1wNXP4L+Ol19OE8gz8cWS9DeXrb8wLa+o1NIsvJm2f0zIxzMeHLhcIX8mJv7jyJ96YjA4PAN1GNcNmX2S2r5J9utlbnCFJFxbuu4BkiVBU4i3iietAe1e3Fc2m3kr7MnkOCVD4i8PRzD/FkPhm9Pl/eZl27cfJ6EHLEgyRdF/dhgWI1kGlZYOomxHnuoesetpMgXAXx9DkiQkYlmSAGEBYcxhxPzuB2fjxqkkfi6nLN86Ib/Y9pjdZnQm9fyvg1Vjhi+C8WP6DqIp6KPX612pTTfTV2WbDgOfKjNbGkTMWwBkuiJzo96SSabM3wliiZPUKvKeGCzXf5+eDohsc+b8ZWyxGkWbpZ4HCnMWu6qOGFUbN06ljh3Dv7iKIW2Tdq+fSAk3IDsb6LKyOpyUVBLZb+Tb4eePnhBzw8MZNctIZNCrqytikpKw3SW+srFnCnXsWCpGEWMFkI0iWKy80WjgBAkLZKAJS8mkopIcSrTXV5a7CS+RQKyf1gOmlxsMdSIYDLay8ip1eEhIXcrUqcJvXZuUqf9Nwt2tBnEtu6oPwX8cDs2JROm7lQcGfbzy2Ju5BZW8l4enNqqtZ+Yn74594xSXxCxJ/ueSP/UIyaQ8NUKoHuO6O4xW2LEX/HtaDbUizdDKIqsxSIiCoRFTX1cjnOP8ZyzNqtr5YDRa9//BX2D+DRyFH8/V3jb7hGnT8TKTB8K87DAU/nxgCUmefjqqb5j0A3mwY5YcYzOn3tTkd3PtKwIfShyzSdTV1VGE/PRtRgGDEBBjSFJkwFia/i41lV66dB/9yCMzfnXAuT4eWlFttFy6XCmB3SICllmiX65YDX/U0S8r85UEDC2BiGib2S7SFAJJxvLarRkRJWXWCZJEeD+/bJWIkkR567Ty8rV7+p/PK2MwYkGlpfzeWvTTayoVkskuqEbyJtcCyRzDUZ7eTPGDY29f2chlpxzNL8T+lYfu59PnBRoxDCBKpmiGASwTspVyQAj9anAfO9u95qw15gYMiNuhUalVAZRaJYYFe9R8v+T5zQgh5wT9glJmznUGEZoKQMfaqfBQRqYxyTNnrDar3WkcOIyBRofhOsYde09GFhbVjDGZSdiGeLipG86rp04rp6zc1oWSMSOrVWqL1cL8tPPnRz/+av1tSKYRVqLGV7pCiu86i/DSuEULn29GDulX4U4T/nPx3yUzXgtimBNWv7WurtX9M37ceKGolqIoWmrd3M8+/eE+z5KyzsSY+KcbVYkISY7j8K3HGN/xeHr1zhOiVw9sMUmIQs5Fris/wsHj0FBAX6ozyRsF+ARjvCs5Gcx/9XPI/MMNBXHZsfK+75wybT5eavJEWJAx4SjcgtOnVClHDOsnGKqf7hqw8nPA6NgUEMm4/mfhelnRJqB8Fz3sKYPjLnJM6qRwumti2rp1we/aJ8MwFKdiaUEACA0PwTFdW+aKIgaJtHbDdPPLwCQAARRmVIzq0NHcltXVdQBqjkbk0VZcFhhfKjY9/9nyvc821NWQHf9KYxgoigKDwQgylpSUV0GSPT9K2fQOUVa/Mh83YW4oH4kYenSLqNaouZUWqx1jjAMVSXYHmhqYFV1+A28NUvZHJLwkCXy8vXQY43Dn97ZfPHTHcyQghKobcwOWrNjyWFmlOQZRsrR578mwgkslGKtUhI2K9PO/f23meysonYc33SLEZ83EcQOLymqMjLnOjNq2DZGGjn+77a69Z8gBIVI0pl3rsHY2m62qos5Ma3U6SQUAnp6qC6T40NSUTGX/O/edunfdrtz3airKgGI4IOXuHKfqqluTXAuDwUBsKkypOaaoqALPmpP6EMcR6bJrTyph6JBqNVgQISA0FF6aGkfOw3tTHaGkf5wb2I2/D26c6JCSRooxZh+e9m3KsZxKTxJ7DA0NUw3qG/Hq0IEd9k+ZcoxNTPx3iFQlJiZKRBuBhCQMBsMdTx7jj53k2RasRMLnzsKVijy0AxgQxQh2sVj2aT7zQMV77+tDnsyJVrKr/jIy7D/SWIh1GgpLjlT0//SCfeuJUqMn8SgoHIUmUlH+DMgYSbSnF9PBT9gcFRRURvrQFEHtfyLYXar3LS4r715vN4HaeWka7wBJElKpVPhg5tk2cxZvJFMYmUWh75CYmI+TFtRWVNfRao1Gcl1U129pmlZ2IIp2kZMbfo6/wX1FaJuYbhEWVL1+2awuWjXDMzStcHJvJihBzjhN0SCKEpisQky/EW8cqyqpkEHDXePhkWRBlV9QJMm1NSIwrgyVpkAmOQygYijgOGVIkUUZKvOLJSCLMKVmPDGUmrjWiJKBF6iqZt4mu12AT1fsHPjUG8tSa2rqFA+MLBFrADe5upMlWVt4uYIYOaws2KHBZLrtsZcW5lh5EUDCNmXybKKnsgx0YJCPsGbDkTvG3ts7a+PGMppGIG/cmfn0rp/zOlNIBrvdDqLNLgHNUIXFVX5zFm96mhwKp9FAXO/W9Mof0ifWGa1aIgVCUxTU1psAJBGQimPLK6rgg4U/fvXpV5tBcavIMug8PWDUsB6vkck7tPQMOc+CxS7wpaWlgrGiSgCWYcFmcxrOzqtILAWHX5MGilKSuokxUldSJpPKBNf6RUjGN4VBzWKwS4JIUaysiJq54cafZyi4wg5JSbsVvYTZsze9cfRczRC7YLGrVR6q6LYe29559Z75rI3oKcT8rfQU/lcQLwoJSXgjVJNx0fjo5zS781RpnazBGBGfnms7ZbRDMnlkaYuxQcqhdY9tPm9bdHek+uw1Za1vMZh/qkdh6fGK/gvOWbedKLV4EO1tmab/dI6CC05XEOVH2eWhEZ7Lt4GS+36NKMb/guTkdGVl+/3WvXdt3pm1qqKsDCiWJXfItZ5tIjONMFgFAeobTGRWYbDIQ3Fp3atTZn71qijdOLkrv5QdelSiYJcFlVLz3GC11l3d1PlOBFHpx9SXPp9fb5VieZuF3ISUqx1Zvnp+SWjhys8RyBRiaRWH8ypqGj4k/XB2/hr4aD3ybh8QjY1GA6Id1kiTIJMyy9BQeKkaLpeUA0Y0cBwDPWIiaRJhkkliUeOOX3scWBRl3L1TS3xsiwzFJRXh3/10KKS64JIMKo5S/AqNH8PG72UJgKMlpXGagvO5l+H86UteQJG4B+XlMFKuAzlMq00O69iaimwWGND4K0HA9ZaGehEwFnU+HmqdJpC22Myg02rBbDYDb7LxgihQVbUN5gM/Z1mhzsSS/SqGEnlVOVb7AmA4ue+0sspXIEki+PkyQ2M7tyb/bGioVTpGmFMcx7KIZYAYC0MHDxC9dFqQiHcAgJIkSWBomiWn6IpNrZwCYjeQkrcYaJqiZQwSSyGormugMg7mUEqyMENuSDfc+DOKQiH58uXLfqIVRbSKbJblMBjixfQd2d2TP0mfWVpZKVAImMjWfvWvTOv/FEKId6R4x/+jww+/FJIg/IPYtp67Pzpa/VB1gM83ZVX1opoiJEZ0ZRQlVSWIhaVCANUiUm0qrnqfQTAix0HO/kvA/BMNhZWnSgfNP8tvPlFq0pGsB4ehcAugjKjKCksCTk210OLMV/uG7CKKjX+uNZeu/Le2ph6dzMqT6i+XiqCmGLCJ0rWeEmd/KBaBl8YxeDMMFOcVicU5wlVjVFkxOlfgLEMBo5weBBgZAAk3PnCuT2RAPl5aWdUyoUPlpfruIItX53zX5EX+TVa3NvvV35FFgkQB7avyXPTeNOd5uwpJ4TEA9ciEwfN79Ir8zovhxNatgw2/wopQ2L797nppcWml6WFRtIAoQPnBDe+3c7q/f41RoT5/vsbDAjWwZA6AVqXCOq0aanUailKpFW/JFauCNCErVeKVLjOMBiHKacSQSZSkhni6tmx6lxRCIGnUlK+vL7ks11gTiLhbKJrhOIYaNqjrmtj+HRskSR4ryfLajduOx2T8nBVNBgAfLzUXe1t3/zojDwyFQHYyB7DLOFD6QjscKQiDLMmsl7cvyZAwKd83i3D1xnXtiQsBoiMjBs5LfqjYYgEg9gkAEGOmFgA01x0Mcp5XMvCYyurq/EJ9feXV6/c+d/pc2XO1peUiAsSC/JeNS278C+EKz+ESrD1adOF5hodPIBLk7OxAGmOsmjR1+ZJzRfUcTYE9JDiEHTKg1Ws9erS98HdUafwz8dbt8SIxGF7pFbB81sHKMTvsXiPtJoNIiI3kmSfqe2ScIWAA0XZLg1Si8rl3zVnj7SM7oN0knOFWcGzKo3CkuP8HOdL606UNOgSijBWd7VsHZdUlSaD10qB+IfQPxzBAQjKgtFuQL0lsHo1WRTfoVBhYim7ZoQ2t1agV17PSD+KcwjTYeSvkF5Q6JhSJh/A2zRh/Px9weBacq0TAwCAaKmuqobKyDiOaJXmftKwRHNPFtQfpeEEIBFGEIf2i6bpoAN5mUeLeDrd4A5zJyZeJEcKqWejRpyOl4rgr3mtE+s7IDOE+NL3gv8LJKCkowOrFK3e8aedFEpckdIdrfiGJEuXloZVVOlUfWbAoBopKjTw/WvzTHFrFySALCK4tFU9C8LLWQ0v5equ3Jdwz4ErORJcOEZcfHNsvq87QCRMChYxkskBHajWLL+SX6X7adKQVMBgzDIvGj+5/OLJ1aKnFLtL0lXjqFedK00AYy7KMPLQeDe3CQnPJR5keudhhvTpi/izLkHzSoqWrdw+XkUrr7UEtDwnxsQCr7kTOOY254teeufPhqjqzmsZYFkAC+grF4spZUYKTNHCIYZCsYlnw9vXfQL4xe7RWBlJRBMzzkoh5WWGQztd/XT5f/3AxcQK99ekPs3Jyiicmv5I4NrJlWM71h/Hae8vH2uzU9KFxnT8ZfWfP9TYSwvlyo0HGFGAbL/GCnTgolOvURFamG27cVOiBZH58993Br1o2C1zSe1C7qqSkVE6vT+Q1Hlsnnb5g6CWIVl6t8VT17uy/+61Xhy126CkoCqP/WmAMkBwXJ+kTUunkvoH3Fe+pPJMl6doh3iqR0IMjDOHIaSevakBgEERIr7QncRTanZ3916ivMv8kjsKiYyUDPzkvbj5dRtIjiSyA0xnuDHH/2XBKDihsu3CGr/l0cJsUQh9MJYx1uDUgg7wsy5gYBV07Nnvy7tu755nNNophWFnEAqVm1PKFvEutv/q+fmF9vVFEFMcE+Ok+fPbxu3bV1RlojlMrD5bNamf8fbzEr9O2PV5TYx4jycQb/ot+f8fxIpDMFl51+Pi5mRStXWA2N2C7JDJeOrWUfjB7aFFZzVN1xRVSRKdQ+tUn733S31N3mVwFClEyy7G0mmVrBEGQKaUGx407W7JkCVNaWipdKjs9ZuXawzPP5xQArVFdXUE7HwZigBADhRDxZACJnGs7L2rnpmyZrkQCMOH/OAwix4+ICx0RzwD07x7aPikpafPGsjI6MyVFGHNXn4MMjToTwmQjV4jyXtdu8m2I4/ZhwSZovbVcSVndrG8+fnrXzV4r0gpplryKjf1MGRlX40HkpEoCIFrWXCqrbVtXVANj7xv4iIdWw2FBAFqthpLquuo7Y7t/DX8QoaVG5cB8PFlV84gQplrFMBKSobpypxFj3Oa191bPXZG6b3TuuSKorDP+lJq6Z2B2dnolQBwFkC5Pnz49aMQjnyzOPH4hcOf+U7c//tKSkw9NHDiztLhO8PPVAieHeES0ag5qjepfPWi7cSsNhWRiKUDSB9t3+WmY9Q880C49NTWVS0zMJoatx13jFiWXV9VKCBiqbXOvmicn95y29BMJRWVnX8lk+jcDIYRTUxUCsn1jgXGq4aKwvZi3I5oiC0QHP8vhXVC2oSWLTSrXeg5aW9Aw9J7msDM1GdMkpPGfNhaIoZBBsh5OlMV9cta28VSZVUfJvCQjilbsVOLiJotbmpKdrJlGvniCPz6tO66RJDEaX6arj5zBIqTk3f8FqU7EQIG1X67evvbLly9c/+VtY5Ja0ySELJNlKwenDmYfenjH/K1NNdRp8HMDEcuR1eEvnwvXGXNYE0zfmI5E1of8XcFrs1eBRqN9qk4WJTWnokfe0Wc5Qsh4fVPV1fW9m+RNAEBkZCSeOnWqPHDwaLmsvEqsLi4VQasisTnmSnhDlERgaRKXB+BUDGJYmoQOMKahorhcoSQo/nhRooFVIUcIRJQAUTxQHHtGzTes+XKRDLGxLncAEkmkQUnvuAKFRcxX1LBIo1E6SPiAPbu20+34ThE8uRmWMaVWczwhUTpcD0mAsUNrYcqUKfSSJQ9Qd0/aTwiFCueiRUjAGQ81e7YO0R3P55V27RTVPN9h5CJQMQy7Z88eJi0tW13FWzZRLB0gS1gm6SXKnmSZlA2TGUpFtW0ZvOetl+9/NjktjUpOSCAZGBggTomt9O3Zfm9IUMBXZrOlISjEV0dTE6aPfOjdZ3cfyPUzGeoFECTpyOlLbe+M6zJHr9dPbjuslr24dYFYJzf/ODuvMlC0mO2nj+fQ2ecuddt76PSW0XcOKP9U/+BBipKWG8wCS6nhRzLwK7wWt+aCGzdtKCRSHLtGevz56G0sAts7H98/n4QWAKokIlb27uxuL+aX880FkecjwsO4O+PaJTvCD0mMXn9r68H8nZCYiKTYPXuY4a0898w9VvmFEXk/Ya2rl2iGpGc5PQvKliSyjHGDAJBeaHgcWnjuSPzFleB/xFhwhR6+OFox4NNcYdPJUrOGIYJLNFKIaqRGA+fBglbNgsFsp7Dd7jihWFLEM4l3mxgP2BHs/d37V+w4mUK+Klno18xrzg8Yo5y0P6PG9c2Biejgvfqj15SiP0OG+MpEZ8HX11f+dmexz9nzl52HhIHy9fT4bqmis8A88shA5eHatCmbveeeaOHdLw9pftPtcpV7QFqUjpWUaHetPTpD4AUvXpIokhxQXF7draHBCMCqGEODGZI/TJ371ry0KglLiJzgkCCdfeqke96vrq5Wrsyvnm8agGEZBqlYwsxnxt3T70SL5oHVgMFLFOVe367bR4UG+wsj74jZU1NvIiwCGoDiKaB8vvxud492rYLgnsE9K81W/hxFI0hdd6BX0eVyFaXmKJq5ISzVxMEnYIA0TOtoIrNFiAe0xWyC+gbjwjc++K6BJ9x/wiT9BShKrDKo35z7bWX/zi2Hx8f3rME4+YoiX0pKipCSkgJ3TXpfIOderVLD3mMXjqg5Nr5NlzYdJZnPsll57BgCiM0nYZKh0qzvc1JxXl5XoDhvhcwoic5UE3L45Eg48PFVbX33tQmiJL3B6CHRqR3hMF7vHdLrCMfCkRNnywfP/3ztzD37sqbk5ZH7BPEgyWyHLu3ZfjGtVo24e8BrpqQkKicnWpyQ5EcFtgmef99dPVRHTniPyr5wCSSbhT914iJ1OutySKcOEd533N6z9JWnRr8b5OtR8us3khtu3EBmBK2akSY9nfZDVZkpfu5LkRGL58mQkBBIdep0O4/NpT3HPfrT85W1BlGt0nHdo/wPznxq8KJtNUnMW2+99Z8xFFxIj4uTkjGmXgR4IS+jctg5TtWSlgVCQlLSl66GIzAt2ExyNasZtiO3vvVQhPJvdWYE83cPPSw+WjLg0zzb5jOXDVpylkSkognbjdgC0RHqgg9amKpDTJejd3hEHpt/luteUd3ggWkVkUVwxJtlkVC8/+AEL8uI1dIdtXzB8z39M18g0sAJt66OwvUQJUFy6Cck4ZSUqXJSUpKyMh899aNrVr2yjGXHdrFo69YFyncxMVOob77RS92HPv/b/XVxFiiaYmjKdjArL/annac/yMrMAfBQK7YGz/Ngt1pIWiFVXFoFc1M2TiWrcYqmQLbaoUuXVjB10j0f2DFDCrY31fy1ICtupSoKA+cuFj2+eeWszF37T8W8+Pa3xypLqkSOUzERzfx/mvP6hE+sNknl5am2T5jxyWpRwD1On8mTWkaE+K354sVnPbTqE2HdH8/FFB35e41rqdJihQCOGAtgtQrw+fJtzeC39LxcdpDJCj36dWqVMKJ/EHGoJCcDyRpANE3L3206+Ji3h7r/J0s2tCUeDYvVDIP7RifHdG3dWZIpuWW4N/PhFxu7IBsvI632GuMGcYwJEHgSJqZPgD/DcjQYDWaw2Ww2xFJcfW19OSjZJmWosTrlQw8963UyO3fszgPZzz044+PoE1l5INts5EFBWi8vrnf3lvaEEf1femHKyAXL5j91peKhc7eHGRpGb951asTqtfuS9x093z2voJhwdYQz2QWa3ILKsUcyz4+dvWDNyscT73wpKEhXofT1Hy6O48at5yioVTR+Jmn96n2Hasbe3t1zepsu/Sqqz5/3klQQiHF15MbVmS+ezDN4yrJd7NQhlH/+sT4PkwlxypQlKHn3bmV+Sk9Plxsrr7qoxo4KnQ4Ru39L8S1EwhEOSWjrsqz6NxpodmVFZY3EsEpsV1kzOIZXGlFYlqy0xvOk0fwIALwO6enk6/+WseAKPSw4Whb3+Xn7hjNlJg9/Lw7HR3oXNNdImp3FCBca7AEb2KNrWz0+b3pDaZWqR9dI79q3Un5ajPwnxYainHbesk9mFS0duWyJsNvMzlI+vw9YRrJWx1DtfOkPyUWITQea9Av+IjAqmnlkyhL28mUb1bz5Erm21kZNmbJErqSM11w3iqLpx6YsYU+fPsd06TJeOc7S0lJ2ypQlcKQw97cJoLjxKwZOpghlAHiQgVUm9UZPp9NLQzz/NqtNkskbUeZIas9vNd8kEMCZU5dpsPJAwh997315Ha3VjSy6cFmc/8W2uV98t/s4Qmjfx0vXj5+7aPMD1to6Xhvoy1ps1hSE0AnSBE+Mx9+D2EpEisJPf2r0PZ9/l+54usi8aSeX9lfaIieCY2SaZYBwQLw8VFS7FqHK4UVHK5lNEsZY9+Czn8zff+C8R3WDARBLg8Dz8PUPe+9euXYf2O02UKt14xrMRhJaEEhK7vVnBEsypfNQo6kPDl7ePbrl5dfeXTUyL6+sEzAYAXdtCmNycjJNXLVIG33v2l0nvjx1IodkeBA9B0RrNGxU+5YQ16/D2imThuo7t4841XbYU6oJjwzEU6em4ClLlihtRNsiqC0XL8AdcV3XE3W4xd9se3Dd9mPPZWUXtystLQNBsPH7th5CjFo38e7BPZcHB3uUO8tt/ysGaDduCUeBZDjAJ1/u/XbxyuxxHYOpHH3SxG+mPZDb0d9H1dlqs7aE6sq4jXsLbyuuMUgdW4cz8f1aP9+1a2uFJEwWRymNRFOvV151DeaJif++ezCRpFNiTE2jqVXT0kun1ntpbwObVaLgKtmRgLg/7TYrLpL5uzHGycnJybd0Ifu3MxamHDvGpvREwtcnSu6Yf5b/6VSJQe3hqeXfjeLTpqxO7gWlpaqSwUPypz389FuevcbFm3KrNXUg2dVHL3YbdnrtDs/4hz99fcmrAyC/OBhuH3QuPmrCifQc4V4kC8TXcNOZEyQJTQaKacnxwpfD2q8lFl9SUtKfpq1wMxALcqtSUlJvmL2GT3q/yimK6BA5qLXWp6Q4tP0PEfF/B5TfdRnyvLkJyYOmgbEsSlh14ULNsdv7RX7Yo3OEJ8gyxbEMrqg2dFiz+cggS71BDgoPpB5KjPuJpqm4xUu3enft3Kp0/Ojeq8gKoFP33r9DQdNB2qFxneVUzsVOpbViX4vVeOnFt1ajC9kX0MWCcuZCfsVnOzMOLXrxnTR9SVElAIOYkUN7Si89Napk6oQ7Hxs1rPea5j2n8IqQxE3uNxbiIAMywNNH3ZMwZGUJYy8vHR45tpetkZTEdaeGpFYi2LH3lLq8rJbEFqjKirpC4lUgz29CwpW90zU1JrrgxDmAAC/SX6VfFcXVROgCQOQBiNQB0UIgdc5+YWdqToVOnbjwzvuvTjwPIWNCgFN1dii6EZUJuEIp0euTSdwXTU4cuiH9yJlCIIqTiGaDAnyE3r3a75gwduC8B0bctn3BbEfTF7cusOt/ReUTIURSLBerOWpx8sepSWk/HXnp+IkLutCoVhDTMWBKj6gWO/7rZZTd+HVDITExjWJovfjpl4O/XJqWPU62GORHxg1IBajv66OVRgmWhggNJfa4lFMbkZ5ZIXt5aOkuHf32vfbMkM/efIGCl9/a8EFgoEfomLu6/FRX10B1aBeUqVarzc75ilRHtTrtBTnrXGWPw8cuah6d2H93cnIaCxCoPB7R0XE4IYFIpzft/XJwJuJkEsIjPDSAdEqvjyNysU1tj5KS9tCu7Z1HipKS0q/77NrzQPRzoqOr8B96VtLTKbuM5b5B2vfqKvHmKivJ+3MQux1q/ESDAdMib5NtKlWn9fl1UXq9/rRL5OpfbywoRaF69hRSjpUM/PCs9ENWmZFDNIs9/b0OTEl5gW1YmRFZBzYIzCzx25DQZhx/e3QrpvoENNRU0XLzQBw/ffAPA554Zjy/dF9MGW8C3c6j/T5YFDb3Ht8BI6rKa4iL96azJmRAEqXzYFp4SysAoAb+0sIdxAKQYNQj41+Pbv9Kud1OeGwKnZNkQOK66vpgu43MjwyNeRv0jYt6eGjsxJ5mk5XE7JUbVxREWuuplvbuPzlEspNaAZTCRm56d40qcAMwkZEBDQDwUuNN3vr4u/u9vb0HWapqsZpjrI+NH7J1yospI+sraqV8L6231SwcHTJ4uHgpr5RzSAPe0HyTICLRYl2D8d3FmxLOFhjmGmrLoaS8TsQMhWTRLn/zfXqXtI3az8+dv0QkLEUyY+8+cAodPX7+rZZtWgDD0rmCIFkasX9+ExlOXYvjZy5ZFeOAohgPLX1u+afPDPoVDQfl88hBT+7DgNojlRpyzuQRr0cVQCxR83Q9oLZmYQHHe93eo2VZrcG/uLhKTbEMxPRqld+xXbis4ri2JrO19PS5y77ZZwquU2Zw7kaWQathoV1kmLclKYk5sPSMmpA0GRULLcP94EIJCTPFQKZSXpIYsZhq1QrVb9x2eLJVkDK0LFMxbnj/qrAQvxNl1XVdP/1qYxxD5LVvIp6prAoB06Ik28OCQ8zvvd5u1rJv0x8MC/YuXfje4184ByN3LQM3msTUqSnMj2umCp99czD5q1XHHz2Xe1l6/J4OpnuHNw+y5hVNZ5HQQ7DaQ1kPrN51sBjnVVlgQM8I6/OPDnmM1ErBGGsGjlr4cIMFBRw4fHkiLxFj3m4hEWhyb1IUJXAqWqAooK1WgQ8JDg3r1tErGSFEspj4Ju/nJgyGxroNrvov5D1J1VRKh1/7G+za3knwVcIFev1Vgd3ri4E5X13fIxJagDSA7MB0FF0Vh9PS0iAtLYHI5TU5KJO5hngX7gfYcbyy/KRRo+sGvF1CSFJIWa6ifxwCmac17MUGyzgAOJ0dmHDLOHXM3yn0kBKPBBJ6+DRX2JBVZvKgQeRlzoOzIlwBFt6PZJpToBHF6nrqwGHqxc+mfhm8UJp2yHfviZicl6bsnJkV/egakWop8zagkVqSrRaaqzNTdDD1B4iNMhXKiXhEK/9PyURAbqK0W3b0TXUBw64DZx9NP3xBSXm8KjSIQRJlMJqtCjGP1JI6c650RG5+7Qii09eouKmyardYrCAT4SElFn9TlpJrInA2FcMAZIrVtWadIjWMsazWqNV5+VV7/H11H3iGBLxclFWoW7P1ROrZc5IafOptDs7CTVplymZqKCgsx9m5lWAzGUClUTEabx+wWaxwKb9IBomSQE2zap03WacDES+qKKsHkVGB2WRjiD//d53djCDMMDRknbvMKBkYMkD7yAiGQqjqtxryaDdedKks+ob4crW1ZHyIu3IkRG0OYzyQeBhGPTJnb3FxbT+VipPvHNy9wmYS6lmNpu20yX2mvfvJtwk5F8onKefUieKyWjISkdxZ0GhU0LlDS/nTCVNFCBphJ54IEhry9lZUoq6Bc7BDw+/ss3flj7tHTRgdf9I/evLXHl7+r1JIUlJRrznlSljparaQIxp6LZTVi8zA8MEdD65e+HQfcjwfJT2EEhLIAPfvT2Vz449XAJ63JGPyN9+fSbpQWCqGB3gyjwyPwFBXOwbZzYFkNUzxVhCqeLzxQJkUGhrEDB3U9p1u3YLOk9vuvc/2JFbVCd6Xiyqs53IljhjzDEVrFVKxUjWPqLlywAtW8PbyhRHBvtuffXy4HmMcvPT745Nr6hoGYExJHdqErB9xR+QqpwGiGAxEvCgwENDWw2m6jq1aJLdp6fflwD4rz67ZMGY4xag7jRoW+R4Z6xvNtsrb8+erPfdn5s8O9/Mgoc8s8tmxY+cCdh+rfN9PQ33+2OTbMl38H1cxwISEBPTh53vmtmjmvSfx3pj1fyitMR0oFI/Ej4/XflxNq7+us5uBJXWmnOnajj8iLIehxCj2IXU10tL+5ZwF5SaLR8KXJyru+DjbtC6rwqahsUDEsFkkWGSmgbrrxPQZ33eqMTfgUwVeXtOHHXxDjoo4dUkemd5zwAdjLp8Nf7b7xKwTWcbnNjww7ZMxBeW9VEdzfQMnjj79fq+7YyqOGmWaYxQ+nWLyXYnB/2KXJOC0VFstPjatu+/ZJzCm0m5xDqsLCtuVIppDFBirqjBIjUZ61xxME2UONSkxBMQIMNfVyWYl0d+ViIsb1VfgEMU5paMx+tU7yclOICeKKP1RTsuY3CPWj5ducBgLTlnhZs29/X/44sW3Hn7us7gzZ0t73Tmo86p27UBjMJDeX3tyf52zQL61cqOG98rpHWP7qc5UIxDdJxL6uJhf0T3jYFYLiReptq3DbEMGdttms9swUdcQJJCbhQRR3bq2KgMa3bQUsXPgkITi8uAO42bHlRVXycCwFMdxx0jtg7i4ODo9Pf2Ga01IhER9zmSwACi0AQSBAX6OlURsLHFXNL6GSnph3LhkxXojZ/18Xkm71B/2BwCthtVrd3r26dpWcORMX/3dlCf6q5Yu2sGIjvxfbBRsNjIA9LrnlYHHDuVgSqNGRFTzlw6NsM8njrn9p4nkX77DNbUltaToB0mpuJa1yTCyohvuOCEAgnhFtbLRQWCwY8rSv42viqFEXsLKnv8A9ceN/wBIuXViKMz5dOuo1I1ZX1zMrxLJ4DSwozf0iNT52GuNQIwEO2/HKiSgy0Um+VSZzAzoFXRg1tND565dPoU9dfIL4dDhvIfNZpnt0akZG9HMG7w9tIooncMBSIMo8RY1x5zMLajr76XjDiybP+7O1A2Zj0x6Ju0Djmb8Y7oGriqtMrb+8vvTy/YeOn8fxnhcYmIaeY6It0B5rld8e7D7V2sKno1sfimaQvo7tuzq0Pd8MczcnpE14bv1WetGDIleotFAUXJaGqtPTOR/2HrywU17ap7q2Bo6YYzvIpImL+s3PL/jUO2jwwb4d/Xy4Hpt3nWqp7UBFyQnpxv0+kRxwbKMad+tL3jWz1Ockp1d1O1sYV10gJ+Wr6uq58pqbQE0ovv06657uXPnzvWkT015P5LjgGRGIIMB1r95qqLczGlCKJIZAYQA6XxcEWLsZgNQWnrw3ioISExEZcTT2FRo5J9vLKRiOiURCSnHqm7/LMe0IavczBDtewlkBhR5bIxqzeA92t7l3l1dY55tfuxYwlOT54plpyoGr252bkXsukMTa8/ZArb8vKj/Bz0Tdz12NmhChxlPrOv+8exBH77+Wcaag7ansFgHEglOK8q+IqGsk0GcXB6lkO81VfkU0T2MvbxVqJ0f+oysFBMw/ku8CnbRji0Wu4itNhHzNNwz4jY+LNgXC6SQkcJzxUCzhB1vpNZtz9TwZFaxC9CzVzT06NrGytsFZ60gWanjoFZzcOTEeebkgSwKVCz5QlQiftfDWWwIAdjmLfix9ea9J7fRDIMkktOnqBZTYoPJ4llfVw+Uh5opLq2GZ15btpHlKJ63i1qdjkEHM88OHPnw+5lzZk1aZLHYRMXr8Zsg0RYJwroPCHhxyugdPl7aLcpD4BB1gklPf7rkwImLU0RLHYSH+NVuWv7qqAbT1QMgHpfZr1iJGBQZUW5qvRsXl6wQ855N2divvMbsAYBtXn6+aoSovQ5eyp4bH1xyt+iV5A2dtu0DWqtZUPgGQb5eQJZDNyJJqSF9mRTTIpxEjqNq6owpKi33jGgXdf26dZig9VBZMFHe1iiK3MpzOLRT9L3bw84EFp48Jwb4ezOJQ/qTCVob6OcdCbxAbmGaIpUiMEY9e95Y7pQYM1OWLGFDS0ultfsMJsRwFkkkjlyHHKTCu2ABCi9Vqo0GG0OyQCgGQZsWwTaW4ySiWXKFPEVUp2WKCgzwyLOLspJxQdr/7TPsxn8NTjlmIe3H4yMXrTz6Y+7FMtBpWRCMCI0aEADAm4A3mjArSUi22xCtEvG+E7XIJ8jP9NJjfac7S7XD+wu3d9y8uzA28Z7IQ3cMbKXv0j3kkp+/P6gc3k7Em4DmPKBy+ZoTSWpVVczs5F7jV9y+/7lFy3PmUWC3zHnljj7duzc/4qFjof9dH2ds3E0N89RsezYtLfGdqSlL2NVph0eXVkstT+eW33kh75IY4B3a8rU5m3efyCpWnz1XITYPa8N89Pmh146ezB/+4Rv3dtcnphHCstcd930x69iJAqljq24xHy7cXVFTb7Vvycj1KC4zgTVG1/rVdzYX/LSrqmXHVqoP9Pr4V3ZknB37xtxdn5hNAgzp13ZNbl711Mo6/EJ5eZlksfK0wSyDyNuruncMeAsB1P/SsEXGoYRUTKclorq3D1fubKA0EwWL/UpRSlcogqUwNkhAna6uDyVpUjk5tya9///NWFAmtXHf0ygRSd/m1Dz2dmbDp9nlJobw8NUeOirck5FUGrZcpFhba0+28G623OLrpx5tV3v6+2Nr0ZstDV/fOWHy/VUXagLsgCTv5xb00Q/csLUobccXzMaj3XiK87wzZ39XS3in1LWasLZms9lfg5CuxiwFlBvsSLLbnMMnWcY3cskisr6k6BaszfDFgHbbviTxpluo2OgAcWPrISQ4RN2jW3um2EfLMBoNtAj3Hbbw3amE8e9KiVFeF36zvdOun89l1NTUiYBYpm+vtlkL3no8vtF2BGT5Kzz1WsqH/oEhD9ssFpBEq79gq0OZO6+/GI4XQoFYvzOTzdh+LFhxtTvqYjg3IspFSkUlMJlr8e7Nh31dcsZKLNzGt/Bq2wKMJnNbSVJyW9XXNX8jKMRgm9XWu1vEyKmvfLFp6ANvkYKIFHGbq1gGDh+/qLGZTMpK/mJhWeig0bPqSeyezOUYyxLHedCz5qxYz8uC4YqU4k1Ao+ZwXkHFS4qXgEaMisX2B8cNOb515RvE93fDhJiahqlEQNLx7IsDW7do1ir7eA5PeXtzfv43hgRcwBgzvh0nqhVtacD4rtt7eF24WKG6nHtZOnG2MKB7lzalSoGqRhcs42CuymaTKNCq0OXiipzw8ACia6ATJZEnsmNK4gQ5TIRw27ZPKama1xs2KVMVoitUV1ePYfz9GSDlqJ3Izi5k+vfvKmpa378KaHqYbLfxYWHNuKcfu/uhCQ8O2GEps9BarfaKV8Xb25u8WJz7cIce3LgBrroNx3NKhs6ev2fNqZwirNNwYOUFqm2QGga240CsqwfaZkMyGRYEO8hWm5xv4OjO3Zu9ExPT5vTkyUnqr79Ots+Y+eNHvbs2W7Hkg1EPznvrBvqBgrkLd7+XmWOc4aGu7Ll7W3DUt+vz5xVdrhCTX4gfTQyFiS8s16386EFz/37tjp399sxt+4/lz8AYk/BBVf/v94d7e2tnHDza4Gmor6f8fFvRLcL9AotLGtoH+BrpFZ+MHD9w9Nff8jahUsUxslqF4fGXv1tSVm0P6dDGVzh7ocqrV9dmX+3YX/Boy+Z+wsBeLUo2pReHTxrjfbJZkOrzEG+8Kiu3uNtr7+3+gWY5mDk9Rv/YpH7Jiz8/69m5feg7R44cQuEhYfi+iZ2hubfyXNl/iVPhQlRgOhk+UPi5htTyBjTeYCYal46BzuVdkBESvbx8WQ0yJxAq1pBXMqm0tD8/S+T/xVggJyguPZ3eHx8vLsupTno/m0/OLjHIGp2O6tjc8+SMMPvPd1adHR1w4mylUGtq8OjmVw6A7uB3ZgTWGUR4+aFRbdjpYyoM/XsHSBc2AY04VCPLVmbgoMilc1/xNazd37v+/GUUnbo6qPPo2JzXjuaesRo4nu7Uwq8sukPpArrVhY3n7bcXVhp9ZdFOsteuTDNYRhLn6ck008nfIE9UQSy7RuS1W4Lk5DiJZAYNiOm4u0V44PjKyhqZVauoQ8fyjjSlkjjg3tdrHGEFh3lgt8mEAXl9xQcFBzNPf6z18N9RW1cHNEiClhEsPXumgEbje/UGdbqgJUGEyKiWyGAnYXlHierGfnLC4yBSy2SSc4kLOqscUbIggo+vjri4q0g1psZzyy8+CeQLlsKnsgvVBUVHfcGgVNJsnKYIoFEp/yy+XI1W5273Vi4VCWQqpjUHLaLCvNQc21T16Bvg0qFf+u3ukUkf/9BfEiwCUCzTKty34OH7Bh0mLer1+iZaSlPu2WXfZ7CKdAFFKdsE+HvcYJ642MhHjj/SIzw0KKa+KFv0ah3KdItuWyjJUk1Iq9bBHhqGk+wCBqfzhaSgkCPqf/qiT3VtHYDOA/G8VIgQMmGMfR3qYpiQOSEiPBCOYuxJ7guEFlxD4HKRr5SrghAhqTaNsNF2RKuUuBMJGtU1WOt9kE+T90/jdp0rGbfR4Eajez1etFgsLR567scV6Qcu0moVLRHD1m5HENteCwEaKxiNdmBEHmSeB1rmJZNFpHwDg3JmvzPqfefzYvv662Q6tn/rHYn3dkv58E3+SrZCcjLAp59uYV96aYT9kyUZH23YU/58ZAQ9Z/7sx87cPeGLolNZVdKQAWFbHrq/1/aEhCROa7QSzhBKWXlIq2Jp6nJJQ/DTycn2TVuyp1VbYbCXyn7UaDJ3CG0W5qvVsEZR5IsLi2paUzTNvrvg4Gd9Y5qHG+pt7ey86D1j1g9xpZXM/ePuiny/stZUWVJpfF+j5tp16Ri8v3f3iAPn8mrGdmgnQEQLn48fGdd7w6VL5a3npBw55KGmsrt2aKZat7vwwWXfZe6eOK7j3qZuGVLf77e0SvTxSl0M/DDGu0/uLa/k1KoQEF0iTY5nknKqxJ6ocsjJXiO9+082Fq4xFM5VvfPBaf61rAsVvMpLw93TLWhX2sXvT8jJKyfU5pWEmBr4UFJnwBzoCfa+0cBOGSWytauY+kPH/DW5pf703CcK2OIyht17IgLemZbDZ+W2bFixp7UZG4Ede0+toVM7T/TC51HMpaoo0WwBG4UgKMhD+HhIDP3wi68+c4fg8WZ1HbTFEu/Q8VMmRKBCOQkejvL9bgvGiJhqtzoE4bph+nVvRVLxCq8/X673TuKMnPj4XPZcQckVXgJFY5LpgBITE6nU1NRrVsYIodOEJfubnSCTEU2pUj6cnpdXWnkbEgHRTFNTsIvGoBSGvPKpjEhtCMocGuDNenro3gAZkxv3t7kEIobgQG/kG+ADxnqTI52Q1IagKaitNUJlVZ1ymBovDUR0iFDmTSV2hIhLXQWtI/zYrJyCK8fQ9KFhFKfoESSSgSS49z0z5xYVVMiIorDOxxN1bN9y7uFNvLJNhkteFmM0ZWoKkwmZRA1TGdDumzrf2KAQSx19DA3ws1+/L8JyJuSQ2Z++pSqpqEGEM8LzdlN0VJs1d8R39evRraNviKd66eoNB5NcRFS7LBITDMep2QkiT0IcCO6M686tOOPQXVI4IE5J6tDAgJqpLyx8cfZnP3WZNWMEceGWuQyGmxBJcnieyB3i4rtiIkjFX6lk0ZRt5xZfcuN6EKY+Ie2Rug4Tn/xuzd5DhcEqhkjnUjQJZ5ES53HtKMBWI2CzHSSJJ1XOMBatlCxrUM8uQY9JgoBco6tzQTb/vqu8IufgQjwXd9u/W3vssYUrcp739xaOL/7gsVctUqr+XL4pKCSAg15dWy5KkzCqrATZ11ehDOHkD7aSWRTqG8zCgk83o+Hx95d4U5TtXF5Fx0sVQlRcTEh6t+hmFYIIAYZ6q8ZitdWHBHrwYUHeJSaLbUtRUXVkaJDPwuBgqkzLUHcFgI7SajimxmAf1KKZ94XF3xx86FKZGDxiSLO1rfzNW5KSsrgzF+padI9uqe/Z0ev0hOfXrRYF8BrSr9nyz78+XCvKNhUA3UAhEBmWVpVWW70MVQ1n580eeX9yMgi/wjEgblREIWR+90hVXgHPhGDZUTmYBCMcYVugSNG/CA03AGNMo2SSTv0PNxYcg3Y6vU8fL35zti75vZOW13IKqwSk5thgX+35tNpvv7a9vXRFbX4RkQMiGlWyhAXKXGngYf12VlVvZLinRpxBzxd1tNXV0dRzC4LUyROPy0G+RlxSKtHLd/ibQJLYnj2s6hG96q1PzvO2G20yBYThyrCyzGBruYGRV2ZERxUUPjdn9dqFz24W5hpMgqLui8kNq9JQESrpaEJHv0OQnIwS9fq/LJ9cyc1NT6edmX1A8n4bD9REwTExMRGPnvqRY2mtECwci3g1R2O7IN8wYRBSZ7pD2Utp9pfTP7FUXWcM1M///pDAi0ZSjZgik/JNJpJgpaAUjRgG/IpKKwHYm6kGiiVgVWqGRTs+1j++r7SillUxFC+KIhUS4i+mLN/x3DffZQwUrWbo3L1Z/cK3H55eUWdT+sTbeAshUHVs75kdn/Dhd78UgnBKzpIHUSwsLIwaNundH06eLmxHMbIgi4jr0Dqw+Ot5M1aTQjeA9RK4tF8QwilOrYpMAMKoZh589tNBhnoz8YYgSZJg9ZoMR/GnjKAr57yyMkq5MJxq3v1GEw+gUtE8L5SH+mqIEThrmXO7sdM+tJE+U0CDzQJmGeOgFr2ntwfBLmk8/Oj6etOKK6muTu+OIPLQtmWI+uMvfupi3nxyVFZ2ft9DmReHIwQkhZMQwXSNzICmoFh4Hq0nshZilCjmsQzdo1vpMMYkpvJbQkvEderWV/iPw1nvgSxQPJ+YuW7zviMlMbJslzjKkbdtlzEEeSDoFCQCX28HZOUBBB6wJGBKsFBI51E2YPSQ0+Q5SUi4WkWOEPOSk6+mH7o8F2u3HBs457Mj8212bH/z6UHTNq2g4PLl2seqaw24a/uASy/NiDvw8pOkfpteMrVfosxpGQfzLaIoA00zMvjcoY5sod6x61Cl/5btZ0OIAGpEhE9W7oXKGg9P1US/AF84k3vuiF2EpMPHS9Mmjuz05aFDWQXTJvTvXVRU5fPWwkPZUa08z/lp1R0v5JfK7VsGtq2ps27x82bsb7w05E1/T0+R1HaJj4/fw9Kw547xS7NJ4dyJI9u+6+WpOnsip36IVm0TCwqNEw6frlEPiPE96Onh9bO/j7ralc30a+GIKSmZTApgsUGuWuOh0w6w8FbHYOs0GEhNAlm0A6NCvQDK1aDXm38rvPG3NhaUzqcBhfTx4tc5NW+/d9L6ek5htUSxGHE6HRrcJWALPPvTZEt+BUasWqJFgZHbBFKaXlE2euMxtdGMZHpvJhLah9azQ3uXSesPRKiNNp19Z6bO+9MXVtlue3qWBShJRUozj+17yPL+qm7IyNM0UFjdtiUr9QivxT8c9ROBBaMsCdqz9d0fmjnpzRlDF6XTkm6IbDMTghf28VWj25rRS8mJjlmyhMm8hfKZ1+O63Nw/q80rOcS/BEVrgGPxhbxyOvn979sptQgcnKLfuzdHPQMiHsIyoNAjf60VQg9hWLR/e2Zx33Xvn7z+6/HT5w1h1dxA0WoiTGhL/15R3wrOqYqsaABAVVVa30LNcC1A4CVEs7QkXZVVckkak4yClRsOPjLltZVzd+454YlBkjAvoRbtWsCE0f1fJkJERGgoTSl46XjIFqfuDD+fXfKCwdggEx71jJkpww4fvxjFW83EzKe9vXQQFuRvIj6NhIQEh0cBY5Th2J+qQ+zT98h2HoOMUY9Orazbz2D06ZcbhttENLS+3iis23KgB0h2CYOODgn0MD/+wuJnq2rMWsAgBPvr8CP3DzqzfrnjMBpMFgwcR5sNBnz81MVHvTw9Ii+fzZG2pgshw27rTAO0xas3HOg/64Pv1zYYGhhSBrSps06KmWrULA4I9NBdKigjYR5VZXUtrN925JsDh3MEgZQ4byLbgfhySM0Nf2/NMYzxnc58cqVvv/MGceMfDvJ8EC0FjXqt8OacTd/t3l90m8VsEFQsyyqp7QgDL9HQ0Q9BKGsB3kjCD4SrwAMWbLIXTVP1FYXbEUWZcZKiT3KN3oFLqJEYDqSwEsaWFvdN/XFdYYnJY9TdrZYNjet89ItVh2I+XLTX39NDi7SerBKqjY1NYvZmvCVmppQqKqrDJnwxsKbWADGdQtQbZt1NGSkfzYW8nLmXykwBbZt71Z/IqXuyT5eAnQyNv6lvMM/sFB0Svnnr6Y/yy6lmA/vV3P5YYvwnRNT9qVd/ePHQ8RLRUxucsWLBRIXP/PzsjbfVGLA0emjoz6t/OPVEaurht9PTe1eShdmzr6/7cc22gihPDX/0/TdHzbIQQwlgJfnP6Ee/6qjVafsOGdjx40kJPVOVY37Zcby/NrHHKDXhEe4RZJROmyhFkco1cSssfaV8DAUNgmwvLXWMf7eCY8f8lR4FRh8vfplTPWfuadvLOYVVIsUhmnhNeGODGK2hthht/GQbEhDIahpjJHtVWJDQJexBzPaZ4vv9gSENvADMsbyezLAu2/EmOsIiC0CXGFrxW7cFI6NJK4MEQqtQC6qquKQqrB5iQkj0DglgYOFzn+GvNnWkZXGwSNEyRdGUubZB9gloN+mOSH9Yd6wcSAlLCTNMCBir3xvUbM37GKNjpBTF37m6nlOe+c9qjGRa+Pr6KTfgbxaDaqovRDlFlKC+npDqboKzoLQvAePnwa7+OpVOS8umExKipX37ypiBA0PFtfuKVYQdSOY+4mXnRaxJS0vjExIS1K/N+bagrLw24FJJFZSUVBPjRCC2R6C/j4o80cO6dKGJ/Om36/cPffyVr+bu3neqS/75AqDUKhFbRQhv1Zy5796YV56bMuZbZ6qRYoYQ1j95bdsiQLd8ZcZzp07lA6VmwUSKaEm8zKhVSDRa5QB/TzTnzftMt216BxISSPgBICExjVrH0tLUF5a8WlJW3wpAtqs8PTmKpn8kg8GsOau7rtuR/VR5cTHUm6zkweAtDfXQMXLAA9vSTwy1GutkUGvY5uG+GYkjBylS1kVFNWC12h0UEkB4zbajnUVekJFGBx3bBBdOHj84+6EJAOcLSsO/+j4jqCLvElGXVDgOTZ5v8jlLAeJYJbzB8wIs/2637mrmdhO/I4aBXYL+Azt2mfVsoqumhDuH8j8Ios6YljZV0H+449XUTWfvrq6pFDQqliUFcAkBl0IyiCJAhyAR1KINrEYeKMlpLPB2hayMWA9SRtZJ7G5CExcD0js8F+yTM39ckH6o2K9Nc03N80/Ev/n5u4AajObbOZVaJZsboE/XllXbVztL6pE69QjJO488rq43WLqxDIM1OvpwTEyLhpnJa4J/2pOHQwJ1EBrsdeHQ8eKe3Tv4MjaEKUG01SJgoy8WWaF7lN/hJx7o/QmZs7Kzy+PfXnTouebhHtCqmf/w9xfsOMWxLD6eVdIxIkxHI5oZ9OlXx+IHxAREL/+0T5yF2fBaSZU0UpQt2G7H9cRQSEhK5SCHjA+J/JmcCh1DsxAR6HWBpJqqom3UgmeeuSGUeT1KY2KUscmLZzaYDHXvMQytJcUSicvUUY2SViKjgoTRxjK4ZWD+Mo6CPl5cerZ2ztwz9pezCqpESoVo4jQnm1A0TdlVPhosyzZE8v4Q8U9jWSUCazl5mdfOe0PPbH2gH13Fa4XsPIkZEFJIB/iBWFEBks3AmpZuA84iAA0CplpFGBAXcLvNWi97MV6MUYf3Nn90xlNlbfsdpZVFOysRkSKGYjiQ7RX1VskDUQyp9iyxnr5MtJ/0HUJeVUQkighiwN8U5Oa4soD8H9xNDvEJkMEu4A5Rza3PPz5ii513rN8d9c1ush2FYoPItfR7/7O18XnniyTgKCST+MT125KUBvJkU4R9gGQRUU5JVLJC10uxsUlowYJnpHFTP0JWM4/AQvKzJUX3gYRhMMbWrPNFGzZsPPIw8DY7icGAjZdVAR5s7x7t8g/8BOBZ7of1C/Ryysp+3OHjF7rkZ10UKU8Nli12JrJTWzTurp6vffDGpA/IikSvb7y6IemBCfTQPt3Oj37og48OiuJTUNnAA2AWaEolGq2gCwhgO7UPXRs3oOsxSEqiSN+dBZ1waqrITHv18+EkYxFbbVRIixD0+PjBO7ategNmv/zAoiWrHplac7k8hJTm5nQeXEzXNnA8u2jMxTN5xHsghIb4cUPjYt7a+6PjEkRE+FsCfDyNsk3yAbCD1WLDIPOyOiiU6di2JSkTTmRwiSr3VXLLr1wl5ZIKylh99aZxpqpe+f4X8EtS2G78tzIfFi/b+/iy1Kz3SssrRZ2GZQg911UNUcYUcBRAlKcdJIsJZIsASCSGguDwMHA8UC3b/up+YpOT6AzQi58uSZ/+8/Gye2ka445tgpZHRgQUk+/rq+0CSQ0nUbTtGReJwi7OCMrBscnpdAaAuHnLsRFlVTbw9/NAvbtE/ESekekvplri+rerD/bTnt65/8Jgu91az4uUWca8t5fGQz59vgp37xRaPnvmPS8N6LsrGiGUjRDsXrcx+xW7vcXhC3lVNVaLyJllGd3dv53cZpIn/dmqkx/YBSpW4OVjktzQ4c05+x8aOih83dmLFaM6ttSqC44iqEzPljMy9ER9MqLL4E8ijEZDTVxcpLIQuFmDO5koSBIym0ldwVENPCBai0QileISWyBULwpESYRS+IcaC67QA50YLy7Lrn3vvVP2l88WVIiUimJcAw+JtNJqDzo9V5z8Wt9Wy3SXDDOryyrAT6OhqW6B2dtnfzpi088NKxZVFl9m6YCOAm/RcN1jH7b8dEFRr8I2AZMMNLLU8QAtajic8zMVzDbjQNuKpVjw0tkKwo9XDKhY9umm1hcKuotlBpZI37Ltguorxwz9/khe3ZeUaCNEfzqYFcRRkd6r1gCgoKq0v+3QyJt5aDDaRNlkEskcJgkS80fXeSxQKkQxFFAs5a314J+aPGysRSmo9MeAMY76Zs2B7LxzlzigOKBp2vP6E0mRsqAUS2FJUmMyJ9ps1/IbnAuOVuH+1tv6dABzgwGi2oZZXbsgq/TcS+Wzz18onZSbU6hSa7TQsm0EE39bdNYj4wfMnZ8EKDU1WUhMjKanTBy2cf6XG0Z+zlvWFOSWsoPv6Sck3tt3xqP3D/5CHhTLkAf5+mNISE2AtMQ0lDiyz4/Z+ZUvVFdUc6HNgogxKrdoHtzQqX1ExruvjH8UNbNTODkZI71ecSMmJSUpq+5Kk2kExrB13brjXbp3anFo7N39fk5ISKA1aq72oWc/Ew4dOSu3bBVa27pFWPpd8V12rd92bHBDg3lMfkEVFz8gctPsF+/bTbgW0dFkzEJ1r87+ZhYwzJya6loNTbOEt8WEh/nlJD13z5IIb4cAS2Sr4JJHEgdV1te7whC/co2u+/dv3Tok/4SiGSrAz4MQZRXZcbc4038LLv7A9r05sZ9+dSLlfH6J5KHh6OsjV4RnwzEUtFSZQWgwAbKKgAWBlK0FbOdBVnFAa5SU3CZB7ntS76S6+uVmDz61+oNzF0vk7lHh8owH+36x9BOH6ys0yFvgJUny0qnoyFZBFEljSiULjZwqcm/SD0xb8VxtvZ0ZMiC06IVpd33lpzrkpQug7uNo+K66zuJpMdtvwwhrJVnqGNUusGbvz3kQHOiHEu+KeujL1YcSBZG3FxTUzU4/enlGUXlNLUNRXbwCNEDTrGg1W/lDZ8t6NfASc/FCBaVR0XDHbdFrTp0yF731yl29Jjz5zX2ixIwKDvI6R85FUFC08iyu3Xy6k0aj84sI0VUWHMFqhJDt93pvp8QA++EJDpVbZSDCdE5VJiAqg4TAQF1N6vtnGQsuQ4FKRNJX2dUfzsmyv3A2v0Kk1FcNBQUI0bzZiI/l2u/5dPpnl5/uvjw1OPN4CwgNMmbfM2n3ayfRY6bi2m9UwFAWLBEGFqJ1Gi+yjnWSuUEh4ymJfsRnTTFIJBQWrLDTvCiRv7y2suuE1uP7n1oQ8Lr26KExIGKrZeSYvRMMUUsE3txBFu0iVnswLXXy/okd/Q9PSkil0v7GhXK6R7egtB46pqamnmE5DYSG+tRIEiaxcyI1elNtDB/+AM7MTIEHH4jLM1qki1aLBfx8PM+u+vSC+uuvC50TqJNpeRMoCwtT7tQLF8qqhsV13hPbt30zluVQiL/napH4DBJSiTqiwp3QqbXHhgxqfyqmc7ia41iatxutqxduuuLOT09OlsgEPPPJEbPsdnqFDVkpNVaVuaRbE9PS6A4tQ/IffPLDBQP7Rt0bEuCV27pVyLqHE+LISpsECV3kHmnKlCnsc4/du/7pWV9MYW7v/eiMR4Y+0aZ5yBniPYCMtCatIte1v3/UoMzCyzWLag2G/N59OgvtI/yPdu7YMkvFMcb3Xp1wg+488Uo4PyMZCoNatdyYqmbEeU6xJ5SamoouFFaNZZ8eY20ZFlDKMqhhXhIR2aQXLVqxc+Lx7IKRn+kfnrR6wQuKl8Lh7sfo/dfRIozx2vyi8giGYSQVp2WD/bXZJFZL9kfivBNG3HYQY9z6NwiO/ysIwdEtzPQfA5nAExOzcdWlqrCHX9v4xc8nCmSdhkXEUFCqtTayTWWMQMcIEMjUg9RgAdkuAhJEp7FgB1lQA+bUROSmSeTkRCv5Tq/NSXs962KN2tvbA3do67e1b582Z5OIFzBDL942uM0PX6QdnldbLyNBsAqEb7ReZVOnrXzQnLL858mZ2dWdO3cIhrF3dXjGywtVvf3J5jZr11Z/XFVrAV8fNZRWmiGma5i1fVvflVlnK16orQedpaFeLiirfTj3fOWI0GCmi8lk9lSx8LSsVWnIZMw6onQegf4hiFNxFxkWG2ob7N29PGjzg+N7nHBM/gA97pgXyvMq2PXzBWUgrqw0U6R/32/INFVUm+TgAI9sZ5E/Jenxd14KWauUeHGqrDm9OeSV6OA7Jqww+EcZC8qA6eQofHG2asGHZ8Qns/PLRVpFMWQab2xMKbYVhVCdxc68tbfy6bVho7JCJk3MNTTY1GeP1LxTIpuQn4axiE5OuMLWE3jHz8hscDWz3NmshAnDXNnAUVaZAlpbf75WGDrQc2D7wOHDjyLAKP9y7fSsyno/0W6TySbeOhUMCmO+JQN7bNIe9FdWl7xZkAmElGp95rGhF6sM/Bi7ncc+/j6ooaHq6NsvYmL9E0nTm2rLVRjlhSkjPuBY9gMlLG3n4cX/cSpIgalVNAW3q1REHwGDk+BDYnaSq2t9+0bmsCxFYopK6NJO3JOOtEOH7905Afv5+RHyA1k4XIHLCCDvVy16+XmVin3ebrcDMUhIUffrJ/CUlBTBsVp5fBlDw7J5ycroR8FNZLkQ0RQKwYwm3O9KUa6mSElODwMJJxoQwJ240fl2krdcLkgCKilpD6XXx0uP3he/kgJYufAtchSNZZWVfZD2SDTymojk9cfqCkm44cafXEUSYZyAn5m1duvJc1XtOEbRwqUVyZVGgzkZj+2AoCWLwdNmBoG3KmXfZcWzIAK22QntB2Sroip6A1zcodOnSzpMe33dQw31DVLbNqH0sPio+Us/llH0jGScEBRNd24dXBXbr81363eXPIhBHpOWlngMAMwFReV9H39hw2eEfDz6zsiXJt/XZy3pfw1AVXXVmt0e2kBDy2beZe8urnvcz1e1PCunMiz3UgM8fH+XtJQVP49esznv/qjW2vwlcx8tRQgRT2awsoB3lCCGNT8dfyz/Ul1KfnHp6ZpaW4cGC0MNjWu1zTH5J9AYp0LC48tHZ+Wa5Emje+pm7SUZGl+LABnSxOnLx9KMhvLSeqSTjCJFHttRKfg34XzGyYk2i4BOqdWqQWBXZlLaGfxRQjIci6Az0XC8Rfh9FZZ+L5kxu3b+h2ekJ7MulguUimaIWseNXhdnjUKaQjW19XL62dpOqUcqx249W39PYZVZSbfBmPgOGqWCK8Gaq04cpQrXlQO67pDIPymZ4i0mef+F2uY/nawZu/ZkzZiTRSY/UbDJSqAdMXQoYyt5Z2Cowj9PTyalSv9+cE0MgYGBxqi24Wu7R7da1yrEd23XyEgllvdHUmWIR8Jq45VJXVkp/AnXn7RjsdqVNsnE2dQ2giAr35N9k/jjL7VFKBXEBdpUO8SBZLYohgKZdJlfrjCnyBRTokRKzWJiKNy0SURCo0lJSQxJjSL9cOpe/KqmgcvDQBgA1/ebHA/5zNmO7DTaMClUpshjKr6yJrrhPBeu89HUsTq3uWV/v9A3N/7FINojxNB/5s11b21OL+hstxkFiqZpJbn/quawA8TLS5Q/KQFYYiyYrCAbrYCNNsBG8t4GVIOdbKRtal85eoXUiN5euOO98wV1KorR0qH+2oMJI7pmJCSkKtkRqamOipDz9SOeGz20xRGjlZs5d8HO9xYs3fv8/C+OHfT39YRnHu329Msz4j8cOy6VCOrhAIQaFrwzbvA7r9015qsfjh0OCw1kw4MDRqpUXI/H7uty56xn4hKH39lpvSzRYBMlV7hTud/J0CRJgGScRGGNeq2nj3q6yYwGph+ujOrZ1bcycUSHWQ5vWxR5FuXc/IrmLVt4U2NHdCVCOIBxuuq9RbtfyS+yPhPTQVsy66nB35F2lyyZcoNXs7Gmzg1IcmR22QWxREVIos4CEa4/srjwYCh0r9OxgP/ungVH6CGNovWJ4pfn6j6ec5J/5mx+hUCpEXsz5CilYDcIsmzhlQo7FENRylL5Cuu/ibQuMmA6ztivMrAQQhTFULxsaVA8OBSNKExoghiLnIcH081P3EgjZCKD9t8hl9xVvWzhwuwbDjoujqy6+9ADBgTJRqMRf/vteZQbWorjlMnnlyZCjGJjk2nCB1Dc/IrueCpduTAbkfaSnZ8psUlSWfA3DI9G1dWuKefqKqUdF5es3Fs5OdF/SOSHTKhpaWmo0fGj2NgkKmhGNE5zlEhu3AaZdInLnkpITaXIMbnKUMdCHMyYEX2lprxe33jfGMUmJSu6FunpjuNvoiuuc0qOB5M0SXLemlTqIgpeTiQmphFPD2RnZ2PihqyszEak7657i3iIGoOUxU1OSqLT05MhIx1L5PyT3zVurzEc5z5V2Wea83oRprrShyb6RkI8jevcO8M5NxVuc/EnMCbX+re2duPfRmj8ctW+Z7749uysutp6Ua1mWCLH3rQHk2QK06CjBFBZzWDnecWzoHAWbDKAmXckQZiuiIBdgzRQPIssQ1FtenYNrfH20KI+XcIXK1V/nc+Ca3whirUY49j5X+1/UuRxHNFUiAjRvfOJ/p4vEUKFkJCgGDmutrv3WMJmtt4pd4sML24b4Tt/9NCYz9u19T7vmDIS6HlJ907z0O4QGFZu4/D4EcIy4Li4JMY1fowZqq8BgM837s4u69Am/N1+fQMmDuoded5VuCk5OY65d2h0ZssI3zUd2gQeJS1/terIJAZpZg++rcXXk8f3eLdtRNCFX1rUOD4jCwklBHnt947aNGjxmbrmNkkgLgUHv1FWluDK1Oipoogb95aFCdGfT2ZE0hdnaz776IwwI/timUipaUYpVnize7qS8kWqPAHGXlrkhw198qcPXyHSnpE2yS77rHiTMs36AvClQozDfG2IxQuZSw0vqpAaTB7sOvWwbsF4zaF+pL6QZ2f5K/T8sXS6oWGFZKpzqgo68/+JHSJhuZm/TvpgoH+f8ZF+JxKwTP9VFSZ/CUo57P9nzsStEPW4WTjCBje/+lf6mphIgTOMAU0nARKvAroV1dj+Sfi95/bfgDfeeKO+WbNmP06dOvURQjR1hbvc+O0xaNuenE5zFx88fPz0JZVajSiMSfWxpodzEvw1yBzcqS6DlOADYOMFQDYRwCIBNkkgm3jRD6kYe0LCMp8P33sEx8YyKCOjqRU2iWEyrtCaI9MoXVnouGhUYWGeaOrUnuQ63nAvK5opjQwFRzsOnREVizCpy9d4TCD5BuSZIMfEcQzYlQ3I59cI4lF6fTIuLm7wCw/3EjVq2mCzy9c8TxhjzkPH8GaLpIRUIC6dCswG9YwZcfhmQoQY4yCEUOUvjcVEBGtpjuFSsQX70lggBaUQp2ZJbUSRVWsZhjeueLqr/4PjbtH8wfyZHAVWHy9+nlW5eF6WMC07r1yg1LTDo/B7TJKrsVpiNjllbhkAbFXkihw1fykZSzJFArnM6DtruNtjutjn/4Dx/p8R0CEk4xcjmcTLZAC7Eoe42oVrqkyChDQ6qpVWPvxIe98TJJb9/2koOG8KRC40ER1as+lo3+KSqofO5xdrTDYbljEgPx8dUfHjaUb3fVTbwKzzxWVVxlrLMq3Ogwnw1yxLvLv/Wld9AtKm6/2HS9b259S6V2kki20jQt68M75b1lerd8+wyvSdgt1w6dlH7n0ZkpPtqzoPuT/YW7OJxNybKnXqunE3bz7UzALMRLPN9NPkMXFnybbR0WlEclr65IuNMWVV5iSjxQStw303vPDEmC9udpJybYcxDlu1/tAdWecu3VtdXYdZGlGtIoIlf1/P1c38A7bfcUdXpcARkZ11ku6kcwUlHfYdPPfQz8fOtT17vggH+XtTA3p3tHVs2+ybccN7bydeBUdYgAwOSP5uw4FOtbXmd4mutUZLLX5oTNyWxueu0UPKffXtrmVVdfW5QeqgxTaa79RgMkmyJBONUcQr620RgBGBo1RYpmhMYRlzag86snlQcXF59UjMaAdh3pg9ffKw5OTkZMFZgwK7jjfj0MlWOefL50iIVVsshs9enjpm+9Jvt47HMttGRKIIMi05HoirQFiWWY2a4+3iuqkT4s+lrNw2AyHaX5Zki7NIFaYoxIkiNoYG+WSPHz1oj+saHDt2LiArv/zuKROGLOeFWeScKDoOTV2LNZsP9eUl+Z4Wzfw/79+9fcn/pyHpxq2H8twnJpP7vsWEJ1fvOJFdpNVoaLLmuwlKlOwQYyNhB5MIlEkGbBEA27Ai7Y5UMghlZei3uEIK/eHKP51iddc64xQQLYbUtSfGPzC2xzdvvJnK5eSAFBWVfUPCz/ffp5JxQpr90fZ5tfX26H4xLWaNG9n5OKk94XomxjmNjCVLlrC+vmnymcub43grvDTstrDZcXFdD8yejfA7C9I+s9ih6ytv/TgELHx1sj5ByEnIoX9IS5M++HTXZ88mbwmcPa3vFOSFqkCvGDKmJ590dOLYscJQ31Avtk2432WXZ7aurjVVWpqPkpMT5JnvbdyU9OHOivGJ3aambymsnDp1jgz4Gvl+SpYxzWCkZD6QasT71x+CNl3b4Pa9OoDNKpWTh3hI69ZU2q8rsf7/GAuNDYUlWbWLPswRp+VcLLtqKPxPjTs9DSyA5wevYlNBOfA/bEdqikLE+cI/OiqLUlM0PefrO7iXJpWDJITgQ2dZkCUV3bED1j4yCkEYDVBWCeCpvrF5SQZvDYd6hcKyfRij2DigMv6fVl2uAZhjafz5N9sfGf3I3NdP5VxuVV1vAj//AAj08wReFMFsLgGb7RRgYO/v2t5/6ZaVy6b7RA0YrdH6wPC4DkQ+dO2cnTsV7idpNzFxofJgvvPJ2hayxN3bLCIIRg3t/D3HQNbhk+fe+nbFXr9+8d1h8ujbv/RNTj63fOL7qyTJfgBjPMxZyOiaiUGx8AHEQ1mF9+w4XPSemqohsbmz6enJlF7vMPv3HTn78Nb9ufeKdh6i2ge1wRgripi/dQ5ck9P29OPtxj/16Y6MA7ktTHYe1GoNEHllm9UMHlrVOA9fplPenYuyFY0EhEgOc+Cz+uWzH5z+yYS8SzU6D19f8PbUQO7leth/bAv4e3LjJzz12d7nptz5VJcObU7HxISRmhVy6voDIcfOlNxrE2ToFOm7CwC2NBX2ATD5Ll97eHzmzyfX+gf53ikyuhWSaAHkzMEhETCaoZVy2xKZ0pXImQQUpYG74jt8b7PygzasORg65J4+906fPGyJXq8vdB4rJu59sofTOUWRX6UeTCgsqATAwjYKYPvCr3e9X1xhjCADMMl6uXGgxkCxGuBNFeS6n5s15zs9xar9sSQBp9ICCbQJvAQ2sxlatwiCyc98dnzKxNhHu3dqf7Laarljadqhb8ZM+aDX9wuffwpD+rXFPpRQSY6yy4OZF5O37b9458zpQ0hRsw+mpqSQbW+KnOXGPw3E+5ZM0ZRenPZKpwX7j5aGMJQsYsQwJCvgN0Hi58RYKLcCJoYC4aIT4g954Aj5H2OQs8/wv9WHq0rnZGFyXpV9oShRZoGVBUcRO5nCitM66cNt7Q8er3x52ss/9k5OHv0kQyPcOCGMpFIyNJKcWig+A0ctGl9rUgeHh3ueRojo7inb+NTXl/v6+oYWEENp6lRHyexT58/nTn1h5+Cz+bV3Moxni43bTgXM/GDfWI2aQpNHxEbcfnt0adwezESlTwcZp9J97lnQB1MeXWJ7Fn+8el3mBYuBuqeqvloCSWa8fTnru4v3JPn76i5hjIcmJyveDDJGO8OSAM276zUt20Xec3u/qk5Tp/bcxtIAglIw0MFlKCIq9xQtqzQANKsBW2kt7F29D8ovlqPusR1wB7XuEk0DLjXG3BJDnvkzOAqMPlH8PLtm4dxs8YmzF0oFSvMnGAoukJFYkpBt3U5EDewNXh89ZxS9vLLEQZ1aM22COenNpZG1gkWiXzUFer90/3kq94JBNWNyHZwv6iocOsvQx87JEDcRA75WKItI3GGGo5vR5oqPYjukzQME6XH4anLFXwvFyiTnc+6i9Us/+mLLpOxjORDWtjkk3N0tJ7J9ix86t2sJFosFCorKoaS0Rl1RbXnQypsqAcJRfXW9zaQRGbPV+ouurrpaEw+8LKo1FFhsdp6cVovFbjJWVXjVG+qRAOT51aHisjJjYW71gCdnfbUZY3wPQokWUpPieq9AjcXIXyoqkQK0YqMHP4N4BLiOcc/0N1XXCCDyUmW1ts1X36d3BICsptyDjUHcfBgns3dPfDdty/ZjLaI6RtjuH9lzI8UwOaIAOovVem/mqYttakzVJFNI0YK3Yxz9xMylP61avasNpeVgyIDoc7EDo1Kj2oah6qoGvPvnrF479+fctezrbYNKymqObdx59KnhQ3otIftrMBmF6qoakbgdTcHML6ZzAXjg2tp6yVxaYdbPmtBQbRTKrdYGEWRg1BoGrd+W6X/2YDYKi24FE0ffViuS2VoGmWZUVM9uzc+vSEvvbaysEesb6m4o9ewa12yiLFRX10n1VVUYVGAnFlllbYOhorA0LKJNaG3C3V23mCyCTFg90ChQp1JrGNHW+syik19DVVVtLdixT0yfyOrbB0Rvq2+wSh5abbN9R7NvP7b3pHz63OUepZW1azDGHbbszER5BUXSqVPGJ6fPXFK18L2pbxHj63rdCXKerXYbLioul3jeEWtW1Gfd+FciITWNWnOfXnxr/o4FK37Muddiqhc5TuVIW7pZiBLIdUSM6YponFPwCyHebgNEc62JRwAQKXjUVN4ZKYp2lfDHcTYfiqEWCLLs6dAgxUiWZcCMjAqLjGj/oXNYtIeNBoBPXvtg95KenYPeHnlnp93kty+9sf6Btz/ac//MZ3tPef6tnx4z25ngMXeE7hzQLeyT12ZvCA+NCLK99t6WV4xmeHDRiv2xT0yE8yEtD7b00Gm7YLva3irCs+J8viVcrWOefP2j/Xe0bhnKPjim3df7s6ompKz6uW18PFpF9tOly8lOoki1pyhD6dD4jkczjhe2yK4tXyRKGOk0GiHrgkG9Zdd56NatfZvFy39+SK/XL123+cRokdL0FMwmWUTAJr+/tVnRpQJ7WVXkyJU/HhuQfa4+FsmWDxFCG8g+Du270KqiAal5wiDHAJWXyoHmOBJeYfKP59kriqv6P/XKmr5v344mOTO+5L+FsXCVo5AoLTpduegjYihcLBVoDcVenx75h+HMlayQJDv/82GQfs4GvnmwRvvUA2r14/eWGcbOjMICwsD6IjaviDJ+twO81n7gh7/4Kcq4dg/SmW1YPShE6xeiUhvKLK6OO14AJEbnwXQK4NdQpAx00p5rdMr/SiQlJRHXtzh7ftrTy9YcmpSXedoe0aE19dyTd7393CMjSJ7+DUYAxvgtsrpDO44EIIEChsRqfkWMh+MwEoiRTfSXlLKNhOTJKD8kL67ykFqVhrOYqqVvf/p5oLcHs0Gr+SlOn15JMg2uId2oKA5xHEMD61jvajS1isfh86U/djQarV00WpYWMUNXVBmpA0eyRhJjgZD8fql/DkMCSS++v2zAwRN5XT19tPbXn02Y9tB9sd/wguOexxjPLC6uicnNLS0fMmSZEiN85MVFP6xcnd5Gp2GlaQ8OWfTezAnJjct16zQcrFyb8cJr76yas/2nA2x9g3nenswLu+Jj2uax9Ps0y9KKAh3FqX71jqVIPq6Xxv+FJ0ZuImrQjWKl2qKimgvnDmT7RrdrBh++OTkeAPKvVHgEUH239sAzwJCinkqdnWuP22kwIJlFNEMplbiwM2rGkDtSo6XVGtWlhbMfmUzSQ5uCq1FSxwdTHB0e6n/+U/3DyvYqNQuHMvPvmfzUJ2tOHM0WDh7Pb33/9I96Pf3oaIOHVk2XnLtg25Keo3/nkzXUrGfGJl9vMJALTgRfOJascxy4VSVw3fh78BTmLdkx5PuNF56srKoSNSoVIxO+7U0nzmHgEY0RxSKidONSdiQgHHMzbwUmKDDeAhCoA33pr4W0XJ8PGdKlAmPsf92sQjokDBz52c5m4RG3D+gR8dqzb6ydvGZrUdzly8HEmxlJIWRrsIkT0747daeI+QIaUVTvLoHQopnP7Yezys+GhHpRapbSnswq4jPP1HET6Q6fI4Ti53y6I8EuUw9syci1Nw/xvmQy8/jld7e/pNWpTN06aPdfvlwb0WCwtfP1pC7sOJzjHx3ROnjhsp2jKuvsqrtjI0489+aG46LMP7lg9litTqcSdqSffeTbdWe+6topXLp/eOQ2m916WMm0kE/d3WCwjZRlQayqNfnwMq0J8uMEg8k6CksU4lRg5Wi1xXWOtFrt3UU/56lLS8uEdl1bsiXny0DiedB6aqCusILNy64ZHxrIbSQnjZS0bSJq89enTl4JPSQiadGZ6sXzz+EnlNCDhmYlhRfyJ/WOpIeIGMb2btNa1bc7wpQWy5erGPm9FT2ked92p2rNKhlohESR4hEDUnZxO/v7q+6yrtzaQjBLQKl9EMT0LmvN2RIkgSdOY2elLkWOgQ5meP7e5h6fk5ObEF31/0nmk4zG8uAfNh1Kyjt9TvRqGapKGHXbh88/OvJtYiiQnFwSRyN/5D0Z0MnnigARVpF6mY5S1c5r0zo09Eq6W0xMe+VVojnndr/UE075LykvC7SKri2rtC9ekRH76POL3qL3ZYgkheqG6+oslEpgDfZTvj1+rnx0ea2V7tcn6qS3t7ZGsNrgQl7xPRhjNZFk/SUz0iUm9dHHP1L1tQ2YohlZouxHiaEwJWmJ1nnMQkREwCEyeJBtX39/9cwfNh3tIIq8fO+9fdPnJ018mhgKU5YsYUmq45Ilx1izlWdGD+v30dTJQ98PaBkKRw7lahcs+vEbhkLYTkrmkqWKK+fr1+ASBEFIcp57qzMX22LjBcIPB8Exmyufu7ZRqncridpXWlKuhyO7AKPAwEDllSJGl+MyXt2l83KJokhv3RHLSD2msNKgJOb6P9cKzOG2wISgRdlEoCQcw1qsAtMlKmJTRHPfr5BOx9bUmfD3i5dSISGeIJFrzXBU/rkL/LfrDyet+mHvm3v36kWSKnqls8p/iDIJvgWJ1m78XUDc78RQOH+pos2uAyU/XrhYLms1LE3uJ+X+vRkgBKIgQrc+UYjz0ihBrWtIDrIMSMWBeDFfrL93vMMjeZPpNc7nTmz0x1uqLaEGk70jhUy4RWvfV7fsLXytcwdv6BQV+C15bGgaQVlVfZBaheSWLfxXjhoW/d7H+ruG3TW0Y89OkSHfhAR6rnxsXOsB/v4eVo2Gkb281cvJs/TyU0M+VHH2iZ46L32XLs2SqqtNe0/n1Mp9YiLSoyL99eW1Im7ur3n4qYcHLcg+XTV9U0ZB9rGs0rdpsIHdLt7x7caz7fML6z9EKFlasGT/xKSP9i8KCFLXJb1059hnHut/z/NTBmeTYWDM8G6PP/JAt6DHJvQL+2nzmaEYWNyhTWDpc48NDJs2uX+o/oUhrWc9e8cuUomY9EuMCLe2i4mE3EN5wFtF8Av2BYvRCr3v7Aw+3p54995s4DhOzTC35kGl/qhHgXAUFp6uXTQ/W5529mKZQKspVsl6+BOBEZIpWgW5pTBW0yH0W52KRUCrRHOtEddvyMAiooEmhBplVGUAVTUg85YDmKfVshKADVHbCseO2Hz+ckM0JZIBXRnyyLwggVqL2ntQmRO6BGeD80GB/wekpzvm+NfeW//AhUtVfiRxqG1E8KWP3pyoJxMkeYiJeMfUqY4/8p6s/Bqn1bkgSI4S1Wl6vZIGSP4yM1OU95LJfFNXR5AE0Pl4QUBYkKqutJRfs/XEG9Nf/2pGhl4vxjy+xOWAuAGmrDISE+ROnr08iFQpGHdXvy9bNQ8uBqsNqmotfY8fLwgm2QpEErmp35PUPoIuHVuzGq0aWeqN6g3bT/+AMW6eop9qISEHci5SU7GiuUAqy+3Ye+ohY1kVbt22GT9l0u2P2AVQvk+ZOlWIj48Xp07tSUQ6JIiZwr4yfezrke1CT5GM6cMnLvY+deZiO6vFarrpgdAJsjW5Lk7NA6Xgm2NAvFJXQXmw9+zBrknc8Skx1RyGgJJqmpiYqLzGx8crrwaD5RevD4n6xsdniJCZIgBZ9V//dx0xkTw5mVOm0G3bBioH52B5q0NIQxzLgEdAWwqI9C6WwcvPg9P4+nJZR08JHyxZr1+zcd9dej0xGPb8peXr3fj/A7lzSRl78vy++/GeRZlnSj3VHEXWDTe97CP+A0HCEOitEobfGb1M5lQkK/36hCRSRlLW8DznFddvsPJRQupNPYCN9T5cmirfbjvT3sPDM7S21iCs3Xy+/QMjOu9L++qBHi9NG/wKQskyKUB7JqeU4W0mc0WZ+ZuZ72x9/YmZa97akZ73yCdf7r/93c8OPLBma0HLi/m1ZRFh/lSfmFYXXeMmBezznlpurc3C/6jRaMYDZaJAlgYYTHgdoqD7+QvVJI0S/Py8l/h4ifeWVtik7lFhm+28uE2rVosdWgW8CaCXl6cdana+yKzq1jF0w12x7X4imR6EnEgWMmSM6Nv3Iw35rFdMyxGihFB1nXWz+Wy+OiEhiZv4wjZd0js7R4UZPTnSJ7PFEtG6awj4BnuhXav3QVFuEfgG+UJ9WR1e9fkOuXN08KU+vUOWSqIMhLh509dfGa/2MLgJLZvGoP6IocAkImlhVvXCeWeFJ87llyqGghJ6+JNBeGOipQHnX6oZsX/u/GN8ZFANLdlYxKgwQ+mc+guOulvklicSgTSjQ7IkSH5qLe19R9SaqfTgISJSNSP11h0ECGW4xt5aBnfxZxYSJn1sXPr/25rJpQeQdb54mNlixbROTXlo2BUUQvagoBz8S6l+aWnXMn5JqkSwvzdLYoHk5iMPvvNPTUg+0Z3bsb8Wd3Sy1WQKsRwl2feOH9k/RRcYwpXm5ds37Tz12ewFadMyU6YK6YUKEe4GZGamCKfK83yKSypjA/1U8hMP3fG1v5fHPtbXGxeW1sA3P2UMaWQc3YCoKEXUBBZ/8HBJ65b+WDCbxQ1bMjveNendzOVr9j5MSiuTc5GWnUwT/sTbc75tefFSRQRSq5CGozcP7tf1MiQkICLc0rhdRZHTIxTbeRG1aR78NaXlUK2RZ56YuXRgQIiPMzb1+5CRoXhIXGGZK1VOnA5X5fOqquuEm8gi3mHxk+tDDAryyrhe4/pGO1w7jfuutCaDWsWRbUKa+At2vl7D3lWpWKF3Sopw8eJWu1bDiZv3HB9yKrvgDmxoEMKCfdC8j59rqKi3kBwL6NEzMn9YbNds2sOLPXXsLP/2pxtSU9fu70by64c9dZvbYPgPYOqSJUxGRryo/2DzUyfP1N0h2i0iotENi5FfAwYsIUoFPdqH7O85NnZ6Q7WxQkMkBUlhwEZbAaIlT0Qhfl8G4TFBpq9Cxv5NuCZx8qfPqVJe35q3p6GotBoHBfhylTVWOJtXEfH5VwcSjh0rCSATdW5+ZffAIP+Oag1dXVljYHMLDKiqwuytU2FktFrDGoy8Z1W1xaewqEbd0FBfPaxXZMG0F5YHTZiyItRgkd4D2dbDP9AztrS8tjY8JBCCgnyne2vpnmMGh/T1a+bZY9FXB4Y/OLZb5Z69uR1Vag09blT0d5lnSju0a+nNdI4Ou/+jz9PnAkJDTfW1uKHBHPnepzvmvvbujsplqzPvVvvJn5wvPm6Y8EjPS7Pe21yYk1vxstVcDyIWExbtKc6/bejg2shwKMNq3dogtabfnj1ZIRU5xdPOZxZARNsguuft0WA38cogsf+nY+iBe3qwzz3W7/jhzKrHPvo8fRZCeplkdt3suSWLK0Sy0K4Kz90A5o8YCgtOVy+aly0+cS6fpEdSLCG/3oqCtY5QjSTzIvJ4bD/79LnXHniWmb16hfFMHiUCLSHEOu4e1w9kURZFAfxUGpYd1uHUD8mf/nh6c9k3FrNJRhRFOyWgMfFxt+Ts1fOHtPrpYzKBxcX9fxEbr/B70n/OspCp2svXA9q0DircC4CioqJuqltEbspuNcHR03kJE57+uI/dKgJNRKcUt7aMOIa2eai5IBDspNJjkw+n02WAaYZBxrJa6yezH33awgu9vvluT/f8rIt82nr14lXr9+EJIwYScmCT/frysz3xJILQoZXXYYBsoXNkxJ5DJy8+bTCY4fipC3dgjL+OQyRZ+kYQA4B4DAb26Zb1VPLS2UaT9Mbls3nC1i0HA/ILK5ZOfXXpuPlJEx9CCFWR7SgtN85OUhfVGmjTJrQ4K0NCMb6+VGYTKUNBQYowFLbI1P5gPz8ou1QKAYEdh3Xu2DJnz94cuNVQQjsqFnIvlqBJT3+y1moTrIgk/hIRNrJ8Yyhss0u+VdU1MvEsgeygDFCEKSGLUF/XED360Q8KJSLA0shtS5LROE7H8LzlQZIlixDiiCMl92JJ+77DX/uSVdEQEuzd+sW3VsRfOFMALTp3gGGxndY98eDgk1v3ZEZTNANGg7lyz/f6MQPHvLlv//4zrU+cuMDO/XLT5nWbDw0ZdXffHPLcP/PGV78Wv3LjH85TSElMFEiBqHfmH3insKhU0GoYRRvn5iIEpHwpBTaex80j/OSh/SJnkzoJFTEDRFRYSJR5G3F6iUg0TTfU1wOWpHiM8WzF2eDY1U3fYC6ez9h7OvT5flMe8vamv+0ZHWhP21H0UO6F+pkV1eIyAKj+5rujvhYrYjq0CTK0aeUz3i8gELp1C9syOaHXcwPHfP54gA9tHdivncXzy0MRFovxBNKhYv3cbTmBQdCutqpeqK+l5KoTl+XaOqtHRDM1FJfVfXOpCMOx09jKy6y35M0vwRhvGnr/0hlBXtJmo1GiRfBoGxao2uThofLlOKqrzksTRaMaUhbbq1mYz7C6emkvomznW7cI+aTBZDscEhQcMPPd7R8eOJqPA/09wcczMKB5qM8yDx39ox3L3gF+XtUxZyPSf/DPHVPTIHqXVZSILduFM/u3nICKSzVgFSXo3zrIFBXplX2xsLarh1pN6TT0dnKefqtKUKPUcFbKPDtF9KB2oQ4dzl29soCAeIIddWow83vTIz8+Wfn5xzny1NyCMiLh/OdlPTQFBw2PkiwWubiCHfJI10lo6Ts+j+s+S002nc4Lt5UbQFQqWjtitVpWTeMWwaC7MyZjY9LbH0zbYl5Qa7R7IFnGJOHc2abEaXV0Ox+02qHYiP8Wio1k4iDhFJamoUXLILJSxI7yi79NU3FoT0iQe6HMt6ra5ithMtm4POCYMOugwWgmp1IE/Ot+d0JmAi+NjuQ6Y4xH8bx0cPUPGWGnDmXZP/fWfb5hz0HDvfH9vpMl+ZqVsLI6HvfmaLLPbtEtNiDUiccYr1+/+1hVfUltYH2D+U7CN8yAjIbrBU8aGwwkvLLwrcQ3P1y8wbZx54l3Mg5kwfmT5/nS4pq7Cy9XHP9hfcaz40bErnn0pUUemJiLFIYObcK59U4/06+NLsPiOnmcPnMRQJQhNNCnE1DAyX/aJEjuwF+QrVbEQigoLquB3T9f7EyzVzkMxKAj9pvNZiXZKQLQaspl7kjkDaLBaLFT5/LKVNe3TjxIDKsB0W5SroVCnMAyVNY0hPj7Bz5aUFQFGfuyyL0hj59wR/GAPh2XT39w6LyF704hFfSAMMo5TuVF6k4cPpw17sU5aO++PZma4yfOh36+aufukzkXhyCEsp55c+kvhp/c+MfXfVBSB8c9tmJBTn65iugpKKl6Ny3ViUg4S+I4Ld0l2n//M08M2J1K0hUnTLLDxfMArOaKsi7xvGGQkUAhwKUVXcgaBQFYf70w+i9DreY0FM2CxSI0fDk/cdqIR1f41FRb4mIHhN/3Acbv3nH/YpXRLMOlQlPa1p0X1byNl4tLGjZa7JiLuWsRV1FWu/5w5iWaVnvTXdqFcRcOYpR9oWxcuxb+VH29mQ4K8oWZ761/GXG68f1imv/8zst3PVFVb2asDTY/SUK+rVr5rZmTstOrvMbWon/XgHPfrz/+rLcWbPcO7TRr7L2dT5EZp1Ps3IuR7Vq2uXNI1IxenSOur8yXO2H6qi+Ly8wQHuKPbXa+2t+HOrJ6/fnh+pcHpES2Ctnouk5sUZjYK8oTyxAJu388ApdzK4Bwodu1C5E5jVp98WLFnNdfuHstyZZy0QEah9Zd3gLX2toVIiVzjvHHnV97WmzjrXWlRut3362z33ffM96JiQ2IiJcRPRin2izzezgKH5+uXvRJjjT1fJ6DzHjr69s7GF+IAcpiaBC/Py4NPhk+2PONr+5ZODp9bYTHqVM9oL4uTLTwQHlpMBUacRCGDcmbE3Sb9+LtxcsMtbYgJPIyphwJZ8rUKWI6hOXR5O6hX/yg7OPmqjTeatA0yQbCQGRLCy5UkzS+m3+AMJYYTsckDO+z4cXpY97PyStQ+3h4KsvTepOViW4TYX/0+UXxFZerSAbFb4CkqmLRaXVerqqqur3WYNq9ZfvRsH07jwp2nl+MMd4x/bVllYgia1/R1U/v8oq6YSwl4l7d/6+96wCPomjD38zu9fSEhCQkNOlFIEgTTILYUEGBiyACgkqkWRAVELgEEBXpIEJQ/EUQzVGkIwgk9JJCgISSkFAT0pPrZXfnf2bvglSlqZR9H6Mmd7e7t2Xmna+8b325dnvaWwcysiGkuv+5k1kX/fNLzJpJs3/tCgC/6HRJTHz81T39VXC1VurwB4NfnnLqfN72aXO3TP0j+Win3JOn+d9+21WjpMKs33PwRNs/9hwrYFmWWJwcyjpd4BAnypvBXTy5LSndZDRaqCgCnC8oOuwX5GWvqjcQF/r/EJDYp+qAJzo1hy/G9ltYYTBXILeYFBXaUigwc6GgrNaYKctfLSkxXb7yLks/gLBQv+MZWybFnD9vQjKN/PJTR3MTnp7+qKio/ELduvPo+O4gwECniAYZa3786LWxk/U9Fyzd9rnJZMYqJXNg2IBnxw8b4HrmqdA5JZi8IFRd68O79x0dOBbjFTu3HHBs3X44KCDA+w9CSMvYTxZWYkQ/9kgJPz70oB4+yfoY7qOJv83NOF7WDHFODrEMK84jl72L/gaIGkpyULtWIOr2dPO4H2cAxLAyvrBl65+9FOpxdp6jNTni+OvaoiiMwvuYTRrD59O6EID1oNMxEH+9VfzNoHeP2ct+ObbDARzUahr8erpVeD8j49IbacfPLli78egbL3ZuPKVp47ABeQUXod0Tfs6tybl1MeuJA3xV00dOWKsoLuOgTctaznk/7ioymuSgVvlmYozIzAU7mqf7V5tcWVkuIBaMaRkFjxkrDYARqbf450M/2xx2Ze55gy+DuJNTx3fX05qoiiLH6o3JJ18tuGSCrtF1jg/oHZHx/IjZijG9nvHr/9HqamZH/sV6YZ5H6Lim00Xh9QWnUPqiWOfU+TsnLVmZ9VZ0++AjB9LzmxYXOZjY/k/EDx+z4cDoz7ft+X3vyV5dOzVYTSf4FVnlPTxCAe3ecAStXLgFHm9bixzLyEeP1fQ9HeKrTF6z/cKqhf/b9e6wtzotpB4ziYmUCLoWwdd2nIhEQa8Xr4mjQUQTeaXp9fK8HI43l2kCKlX97LNn2ZFe/w4VBrRfvBiqCA0tQnJ5OXurqYeZR0q+mX2cG3KKRhRU7mLGfzx277L8Elt3WMRaLEbh8Fm+zaD8ijbTar54oom21zHM8hk0NkDsTlLpZBuknDF1Ksk4G2Iw0AUsR6jBxGVvCYR4rPLAdTyE3S+FeRy/H2SVIdKVing6KkK1efthUllpROcuFNej5Jv6BNwSiEBkMhmYLbbcerWC9t7wPZ4v+IKK1nnc2oBPTyktsqlWrdrJrKzT0eWVlu179h4JOXTwlM/jXT5a/0bMU+v5HU5gKLUHgEkzlr9QbLB7mAxGNPd/2yawjAwoR7uQfwmAEXhjpYk9mJbbhRDya1xc3N8cBO0P1jL1w2rvV6vkT81bsnns/5Zvn7B3fyaze/dh9PW3slmjhrw6aPqC1VN5O8dknz4fLGMxSS0vv+F2i4pc6RwZyzxVVGIEVTUfKKwwb8k4ctHIMpg4nQI1vnLbxt4Q9GET7ZxufsyXaxZu9GGR9Hpo1CSyXeNPqTrmte/5ZvHGJzw9NT1LCg1VjSmuiARmwWZzWhQKT2pt+5eg8UTADDgEwYCQ8iQhZNq2fZn9Du491uD3nYdf+XFVUqMBPXac/DNaReVtWKD1ILQItGP7ZitXrds92Gi0JaTvP2JP/G1vEMug7+uGB6kdTrv7JEh4GCC2KtMi9f/tHJiwNL1veXkpp1AyLB0eqJjXLUNAnEyuYsJrqHb1eeXx7TqtTh6vj3fIOkdZ2DUbAKhuCFXgrfJPpfcpyxBUaZA5Mo8+gwCtI1liDdAtIxG0EAN6iJ/8tHzuvL1wJLNE9fWs5NfGfRK1pOfbS1tk5xVtpUS83QtzVDJGBu1a1aKrASY4yH9ft2cfG5m8N7dhn5cbD9ONiPxy6PgVo3YcKoXUjHPr6NNdrZqmQC5Hv3movMpO5hV/cOjoJa8m9f2c5y7ZqrV+nOzz9NTsU3loPORykpaSkiJzy1H3Tc+6mJ97rtwn9VhZgw/GrUqYPOalwW90SW1fLSjEi7MU5/j4+NB2bpwEUUCJwuLlB8b9uvHCuBaNvFb6eCvGnL1gONmmZah3q2bhh59sGzJh1aazk8dN3KgfNXH90m4vtpht9PfolLErB77/aj164bX2EBLqx6fuu8CaKm3J0+e8PuaZPotfWrA8c8HUb5IiPoyNHEY7x+i5cneRcTS7uWZtSrWuXVsVX+nca1i0npPbzcDxdozBKVjOFxK7wD1mWrxojmXom71NZwrVcjuyV44YmcHeis309PSSb+dkce+eyhPdI29fwvkuIA6YyD3fMwwmnE2osBO891Rpw/05bEPEIprzFXmBwPFAqEaQwPM0N0/oixT03NB/OAG8vFnUIoiZTVMPkfdBxTc1OkqGZHiiea11+w/lPl9RXCyUmS19eIFMoMd4M5lkrbYJatyY4PjvY8Tf6TxBAMlpUcs3mZmywCZNxJslffEudsqgTlzfT/Rqp5W/raC7Xp/F08rjxo3rntqw9UDnCTZub+rBo36Zp863W7F2X1uzxQC+nt5i2Cbt2JmOFUUVTLPGtfLq1w0ssTkcwGBMGtZuqPw92dHAUGpg8s5f6kwnJpv92irpP1Elg0oV19zSy2SQtvOU0xeLdg0YOm/17qRUv/SscxFPPtHQXDss8GRGUU4jnicv78/IqRnRpM75GxBAVBwImKZ3sk/nawW7nXj5abiPBnXfXVBaFnjsxFmUV1oACkYRQHdvahCCrtSJEeWhK8Fhs9lB7evNWg23cQIvfylXSoiG/QEgQKfbYQYoxgDVBD8/K1PWXMWbT1t9r3ffdEU9EMai2yS1Cm7cWHv1m6hcrfimy0Mx/Zf4ftpeNvarJTNP5BUuzM+vkC1NTB7NMhPdeg3u2qeqDFxqAhcxeLCsx8sdF81etJaYzNZF2UezuRVr97/QoHaQQDN1TicvNU8+BHCNKTGC2VxSo8fbq7++WFABSgVN6NF7jb7jVtsZARxOJw4O8kZPdagbv2oRD00au17DYbW2VtocOoQxDYW5GurdDb5Ub8HisBNSWNSNEGEs0An3NuoWYtzRxze7RaRtWp95cNs+U5vlG1JmjZ68ue/utMKm/XtErDq0iTCtn58dVllRyv9vxa7lu1Z/fNHh5MVo3g/L9tRSKfjyhb/uHHTxkuEFOeMkg/u2JzuHJDJ9e7ShT3/y78knOn+37JDzsdqhMHpou6H6tUff+GbJkQaxfZv+PHRA+19tV0jRvTRg8WSnA7ze7dv66NLVWc0qLOSdz2dv8Tl48CzKv1gkPBMZzqRvp6v7GJQcH819PuePKbvTTWNqBZHE+VP79B47ecNwlUqDLhVWrpOxDOfk+JkYb34hcd3JJ7NOFPTv07+T87d1qaErvt9OevZ/EscMiobFszcStUpOCkrMqQih0o3JWW/OWrDv95nfpbyTduxiK/3azPG9Xm68mRKFvPJynw2rT/xeaHCspAqsxuy8KFxmGANG+yUwmg5YM3MI5myI2Cys2WYBRsZGkQ0roqw5Z4AUWsBeYdT4WMzR7E2JQpKrRmFaWsmCeceF2Owzl27ZPfIfg6v7ASOqliA4iMA7BdH/wU0o3P8ggpFYzHjl50RLcoZh6rD2splR9XfMIgQlUW+Ie61ccZtwuR3Go4mjXv9xc/KRsYcKLwXl5BaFfzBxyQIWwyDqTkh1A7r4+grUwVBkp0liuN4Vtgvti0CsUaBPGxHd0SIGD6ay1e5ZIBLFbJ7LM+HaW4whX2N2Fh8tttG9+EzbU3/sOtLno0mO9RkHj6OD+7OI2t9PrlDIeZ4Q1DT6g6fVnh7Qtk29uKUz31tCUxS0sE+plEPN1kOOHS01NSksNQfFfZ3YZvR7PQ7eTM3xCtaLMjOrIW1iIkBSkUfd0MBdrw78ajn28RlusVjp6xe7dWn90+nz5V+czrmk+HLOqukYoJc+JgbT8xWcP5gHSMLr1y9Hqfp4x+Q5K4fOTNjQDngCrZvX3vla9w45lcRQMWfR5gJid1T39lIPIYRMp4ycalkEB9cn9eq9x+TkzLWzAY27XSqzClEdmxdtPPvrbdcsVL3uXpdzrnPqIoGJiYnk/eiu/LTvNt48wkVTLKkJDEA+KigQVSD/RCyALjifFwnDFZAxNIWhZT7/pN+SPQdOfJC8vbhh9tmifstX71um7dZuCyEcc63jdGpCgvjd33+n23djvlyKfrLaEy6cOe9MLS0jgbXCr+vWkPDAArMM4t4ft21uVk65P8PQ5CfrXlndFniGVTE1glX73n+zU9KejVpGGxfnpDlu7+GxJ4tWrODw4QwFr1SRayKa2C4IvFdJSc3KefPaewP8AYmJGG4jyqvTxYmCkDsP5YxUqdJX7Tx4PnD+TweflcuVsN+fgREAvjK5sqWfFwejBr6Mtus/AhQVR+3dkU+gV0ZRmcGydXfukP3pF0ib5qHm4W912DhC7OwkIeOm/jFm0qz9w0NDq0PP5+rM0L7U7LtN204cn/vD/l0zFx/9ZcCH+oktmwbPa14/NHvekgOdBaIY2aaZutuEUc8mWW3Cjka1/bafPlPywqaknKauAk9hFcNQR18C6dkbvq0w8O+0auwxZkj/nl/T8S72E/0TBLOcHAkXOarOiJCNyu03rFv9a85h9Zg9f/vzBaVmZqSuJzRpURPA6YTzucW8XM6yLz/TyCtlA6H10lu27T3e65vvUmanZxkjTp3ZvXHRsl1H+r+33Dxzxu6m3mr5WmzbO82YUxAoN5VPlfP8E6SwBCzG8v68wwJgMwNxmIHwTuBLisBYUcYTm6jfx6m8PVlzi2Zr2ZtJOMtiYrjpGUXz5x7n3ETh30o9/D2qPCMBAeM2VXcJx1zvNHhFEQ7hWS8PNtwbz6VMTFRsjI/+TxQbrzoyt1U0DWd99e2aj0sr7D/nph5zJK7aOXDSzJXO0e/1+BghZEj48yNVDmfVMg8fDm36/NB8wNXvqRLWtagiDF06Nd+6/LedY6ZhxfTUPSlWGa2mN5qMv+892aCwzBKmVjOmHi88cfy7r2hzSUeG5ldsDivXqUa1XUePn2tcabCo96VnvQwAB/VFLs+KKlTl1ZYt21UnONi7UdfnW22g+3W/TD0q5G26jmklVFYKYQ0bCvlG8J8WN/BL7ZCv+y5bvrPplm1HXun38dwJq7/9ZGJCbKwgzqJiKyjA4l+Suk6ZvXJyaW4+tOvc0jludO8hres4sRfyKuk3YvbmcxdKBu7ZcyR0zBfLEwkhQxBCl+iHGQTcmeyiVl3f+WKyp1qGX+v+xKKNy2hUR3tbaYi7vRwYIydqHXtbXgzuhAm9r2yfz9SPy8wuXHk25yL8smZXHEKwxWF10BN+3eeojgeNMHwx+o1F46cuq71w6Y4xRWfyrf9gSYeEfxFUcIvqaHw9e1u/peuOv2I2GZ0qOSt2tN3uJXY6eRQY4A0dW4RPEW2kXeMY2REZSecVes9s0KhUMRXU2AWJRS8uiH4/MoCiYuBTj7yBALaSGFeE9FZB26jdYwb1sYmYvnDXuKyT+d3NDuyl0YBi7bajTM0QP65Bp5p7X3ihXgUl53Fxl23oj2OAVz6ZvD7NYm/Y8qWnq39ISfyshF2T3/105diiMkCN63pmv96j+eTOT9Zb8vY7C2XPdW64Z//+k5GL9MeW70strp991jkn+4wAIcHeZe1aBXbr1TVine5jcRzr6J7sJ+9Lm1veKtQvd+LIZ7/7cTYgszlJ1qBOoDmyXdhjtWsHnxk6IIKWHQnNoqfL6tetyz7bzvP03s0A06fvVVBfnsU/7l5HFF4rm7b1Ur7eMhzkSgU4bXZRIsBmxcr6dX3g2Y719oqGerpEeef2jaiU+8FFPx8ann703DMAzONeXspjtUI8vhg+qNMX3HiCQX7e6OD5TdaC4tbO/ALOWVnCALFjoPJbTjtgTgDeaQMw2xhisBClySITOj3Jaz58bwx7vdWvHrP6GH7akZJv5mQ5h+TQ1MM/ILh07/D3d7gY3+IJE8Zy/IiWvolrgCBdHAjuIs//HPqYGLEntn8/7fLPv1nx3GKZbEDm/gyYumDD4AOHsyNnJWxY8XjD8GNnLxXuCvAP6Lw3Jat5dEz8QDkIK6Fw3wgIfoWmq7lr6fvV4GnTKOcKwshccwkReBAIRwSCwEkVpTX0T5yrDP9q0Imb5r/6vPLUjG9/2KyqrDRNzr1YzIeG1HD8/vueF8vLzLLHmwSf6N6lnejjDpDMDR48WJaQkACP1aj2R1B1v9jCvEvOwmIDVXOkypRX7YOmHuhBni0ubPjT5v3rX+w/aeOLz7ZJr1HDd2txgbld1wFTumRk5HTwCQqEp9o2WRLiCWVWW3fmxxmxMRqlcvPSn3eGr1i5Pz76lTEvvvhcmy11agZtNhotrddtTW8T9/Uvr5/PLYBnu3Ugwwe+MKJDk8eyJ+zYwVJJ1Li498YhhLot+3Wn/8yF6145diIv4sOJi5c3rBXKpR3JDX1h0Oe9S8utiu7PNZ/RX/vMzlxXCJd35xbcoC0khBNu0p9MC1Bd5/7mNQ+EDn0C0PdcThoT6jDhcHBOuzPkvc8SJjsctHTpz8/QAhSF0hPbHZWJ334x7IhLNp9uQ3Cf28aUbOGxH/RavWXn4dTk84Ut0zLPtF22Iamlr5d3KULiPXPdtU5ZuJCLCg5mp+sGjh058ceG3y7e8qrZYuVZd6pD8oZ4MOF2keXPFheHvPvhhq/P5xcJKnebpCvRe2tsQSyNofkrwuIa1VWHx3z03Jaxo3RYr3VFL6OiougiiDN8NDqN5ORpidNMbRJd0d+q5RxG2Gq3AzqRQ1uqfQGhCiqah27QJXUzuCZJHU0tXACAdwkhn7qL9s1z5mwiS+ZoW8jlcMI91iC302uVEy9p/FjArFbNQ5mYbi1/6N7lUpBGrWgRFur31du96+5v3TKc1j1QHRZRFE9HCG6H0C5CSItlK9L6nTxdoAivpSh5+7VOP4vvo0JxrhZDG42aJqWelA/URkzr/WqzaV5eXsV0vBg4ENHC9VFVx6B3C7TpvlizoVHjsJTXurWc88kIgJEj29siI1NkRUVeu2s+WXsWr2Q/KS2yEuJwMiolS0d6bkCvFhsCvdAPHZ6otcdNmhx0mwih8wDwKSHkM1qpplax5Vab+IjTALZA4ohNER6uq0hKOanIv7REsCLCO3hAhAesUlEJIvE6AdIQObKDvOuzpczgtz9UNmx4nL2uPVIfw32ZVvTt3Ez+XRdR+HdrFG4bt3JcdPBUezK1VPyWp2v6HwcdoHiXrfH9AqLVaoWYmBj82bCeby76+Y/D+pp+Ew6ln/b9bfPhBnsPn/9MLqNuawByhQasNgfIFSpo3TSAANTEDKtUsnIFYGA0N9sBRowcWJaVUTdC4m57RMiHkdGPKgHJNeI0JFeoWcwi7xttgypHUsIwZODzn+umrXD+sj7tK4Vc4bsnPfsVucYbB/n6r0l18rh161iGijQtXLiQo2Th83Gvp6xPOmwvYbCyrFJo+cMv21sDwN4bpSJCw73MlzZXwPGss10PHino6nRYPgOsgNKSSqhTuwZ07dJi64y4AWNoICkxUYsQUh4nhHQKCvD7bOv21IEH0i+0ycw1tAHkHIcRA+WVVgj0VsLgt58/MOLtZ99r2qDuQZrvjI+O5ggRB5p8YrdHeXh5LkzaeaTD78knwvYdPv+Jt5cncFY7BAd7QvfnIqZP0/UftWg6rTNwDThXgD5avgyrEM/jDYTOaIjQl2GVIFMobvS6CBYcMplSzjIyBSDglHQnnhqln2eAH2u0CTXWJp347NqPUnbByNRgN146R40rGYQDiFzJIsDu6xdPC5zod+S+mL1q0ukLlb+dO18Ki5ckz0iYMewHQCyLMfheeyzu3msexcczk0b1HmA0Wbw2Juc+bXciqYXyAUZWlh7JWEaYOHX7F1kni4PkMnESdQeNbn2Ap80NDoeD+Ferhto+UZsK2zkidTo2+U9vHXFslbdvvca8PelLyK1kQKkSBcYubwMQsiHgq5WVVDd8OfVNb4CZRBfHwk26pG6GKn0WKvZ2beHw++/DlUXBl5/bKgv6/r3bLXH9RYfr1q1OJeRfor+Nc7/vSrv6eIQESrYQQtThdWbVtt7p/aenBhJXn7TmCvF6PdD3fTp4wNXdCLodO1hISqJj/eVxL35M96X0v70vnxsAEhFBz4Nld77pVTmnxgpMOISRRY5ZOauAiYNfazFZ3J6LLIkn1u2siagzsNvnqNz1nh0sXewR93uteXm10NGzLzjUDAflvAIxDF0zAlYqARxWEFgVYSwGUD3TxSj/X0KkAqFMotUy7LU6Cl+lFS6Yf5LE5uTlc2JE4QHXYhFPPA8QoGagfW2P70VFvx07mGSX1/h9gyo1QJvdifv1jJxFCFmtX3dgQMrR3Oan8/K9MSPU5Tk+VylXVDRtUINv1aLphnYtau/p0rKmIvOCYYVa7cnWqeG7+Sd6h3bpIsQkuBIXWu0wotcnw/v9nzuDWeVvMiVLmjUOPeHkAJo0CJs0evTrHVk5KbDZNKfo/rt3eXx52yZBeXO/3AA6XWNybfQlOTmOj4wENn5Ur6lfztFrvLzUZVnZFzc9Hx1Q0vgxv/X0ZtRqE1FqasLlnl61Wn12ykz9nOJKc33qd3X24gX6IMGVvvOvuW90ADjkofAanp51Nvr4ybwglpU35AWhPCzE/3hkh+abuj/T6ge3BgQtGKKfoQ8AnSxjC8vK5q/bkj5of9rJ4EuXKtQqBWtv0aKu/ck2DZdGtm5MVwrOKwkKVTkTHzaF4hgNH+44cKrrodTM18/nl4n2WI3q1ijr2rXlT3WqB+2hLruE0JWDiyxUrWpouPXxpnUn1P8svA2jEM64nGQBxcSAuG2aQmnZrM6ExuPCWrFynA0ABe7BQ7z/3HUo0Khe0OnXX26zwm4nLOcwn5wxSQ/D3nzuJwdAQ95m53naWHttnJgQQe3pjS0mU+YnQ76DEQO6rpBrPKpXD1Af3PyzOJDQwVQcfMeP7LVm0qzE+aVl1hBWBhflrLC/x/PNVgT5arIPrL8+VewmDHTlYySEvFT7u01zBJ5bQ1/Lz8//z3VJJNwequ77hB/3PPd94pH+JqOBV6pY5nbMJKuACBIIMExINWVB3IfPrIgfCZBEQ/zuwQJNnCgkUoeZnj3Pmhd9n6o6J2tlIwJ1qGYux95odIJlwVFWRixbt/cghMyCmFuPKlwJdwG4mJYQ9+/6N6HRgLg/lVavA5WGz8xMQuJEKj6TcYi2NjZpEkW0WnHVz98o9RGXlMSIwrtRAHFU0O+q9/25L3rOExO1YvTg8jair09903EiKioKUxVF+vuOpCQGRUdzKcXGGA+NqoHDajMoZFAiEOTNAL+mub/yS9BqGd3Qoeja7bn3JX4f8XcX0bn8O4mLUxt+Wv+Tl9HQ0ZR/mic2EwdgYxlvHyBmAwhFhSBknUWk1MgLqWme5qEjahGd7ri7JO5yjQL/VWrR/G9OCUNOn6GCSzT1cA9T4f8RkFiuwODmAezZjP71G7nNfe5rXLviVitlYLY6vJVyXGl33i/sjU6Et2aB+lfOcn8FLw8VVBotgQBgxwhVkptsz1UsmIUA9JfPGa0rulaC3E0shJuEZ//qu1Q5SD7IcBtY3B7u9NrdTxg/fnxFjRo1VsXGxg7SarWMnorNPEKomggJiVN1G7D40L60ggYKhqchZ/o83Pb2BJ44lUoPWWS70Mk/zukz/kbW5rRuITo5mTN+/GmcLHG1rsxk4BDj7qGsOi6XSIOgrh6ISb9enX0+0yWBVotFMaBHGDqdDmvj4lhbiW0L4kkNjFExRsSIEbJ6MPB+bV/VGUqEbic6XhUlqVyf3EF1Jn9PZX6OVW4xqFQKACM1CAUQnKkHQMjKIcTEI4Iw5y8QeaXT0b+6sXQpEU1wRR2FGP7L9JL5805wQ3LP/Pvtkf8kiEAEhacHru8rLKFEIXIHYZOj/xsr6lsFJQr0hqHOhN98k4moiZI7xIYhUoepNMOwYU0IXZVSVk0fVvq5qChah3GzCZygyMg45s8ODKqjkMhU2UZX/U188Kk75N8+sC61RRodyMrKQlTL4Gb7v3Zf9PvcdOIiBCXq9dj9vam7XJHrBS1l6bS48CqmLh6Je5+UDETFxeHkpCTgkwPF90RGNkb0XLk/d8Nz4yYKKDExUdzv5ReiAIY1aSJ2mPzVmbjmu3E3fp0WdEbd8HX3saOoKNf1SU6mxMR1fv/K1vvKaA9d0dCJkF4HKm99g06Ty9eAvk6vGw3d3uS910YYEHUdjYK/ur8k3K+gYWmAeG705IhPs89YGgEVpRF9Tm+/E5aSCyfHsTUDZMLIt7os/XEO0PtWSE6+OgQZFRUlQHIyYrQ9v7du2zmSqazQcCyiMrVX6JUTIHKWMMXlxLLzUBximMgHmpXeA1QtaF4b9ml7FiFPzKDDGMBMhd3UQBbU9lXfNlG4ErjCqJBxFgjw8VSV+yjzHY83XiPfv28Im3mYAY0HsI8/Ac5TueA0GBhFtSCQd3yqAr75mg5iBNHk9ZSUornzTwrDc88W2LESs2JE4SGAq7ARSC1/lbD8hbAW7UOUx+/mRP+XeBhWeLeLKw1NHrXvLuHe4VGOLLijZuTMifJab3yy9EhmdpFapWCo57ireee2h3qa1FXgyDZhG39e0PflmBg9vhnZpKmIGIbhi17rs1mzNek5AzWtRn+qBospEKo+53TyngEB2BHbXxvw0ScraX78UYwuEPd4l3HpklrB+nwGDPJhBKGAtkNhhkl5zFu28WbR0VvZtkj8Dxyobsq9+B3SqFdqXn5uHa3BMP1vwUBZQcE7FiwvU3R4cgl3NLsBazW24ZHsvNfoj4YKDoc4lbKf7r6g/yaP7ZWXfwmwl6dCFKl7SNqkCM8D4+MDYeqKtR1DlMdpuyTN38ADiEdxsnwUv7MECfe6qJHBIHzx/fZv8y5YPFRyzIvNDKLux+2N86iqXTJQiVo9HjbDHYm86UbEFmO9HrHNm07mUzI6k+JijOTsFT6tNPgtAGFliCsqBjb5wAxCyO9xCFkexcURBf3OOeXOtlRikEFCBmYRjwCfqOkl231lrdPt4vK5bNu20BPgJfPKle1Men1LotNtQ2+++wMg/MPNmumqxLJYBYsbddYYt2taeTJ8VUThYblGhAhKDzlu4uk3exe9eZsUk/vDCUKCBAkS/p3ap7k/7Ir64ZeMZ2xWM69QYcYlSEP5wq1bOLm6fpEgIBkOD/Y4NWrIU/tMhaKw2E0XXzQ6IC49x4/bXdTlxcOa0rLWZgJUw41BQA0AXfo4GACbMeIDDmeGlw/9YOREhpkYFxdHIxAP5MLuTlBFjvLKiQ/CjhAEJEVkcwjlhHvITt4teRKjFlFRDEpO5uzzvo2xF5aMxE0avgqZmbBDp2OjqtKLO3ZgmD+f6PV66r9HQx2XGQQ7uUNIU5Y6Vd2p9dd9DnqPW27gwiVBggQJDyto0EDfOJPWm8h7vP3DzIv5ZVhOqxqrxvnbmHdEKXkiFjYKXl6e+LE6/lTYzuqulfrrla5Wi0liomD4amY8k5O7ni8tRiy1S4SrratZmYIpKy/hvY4eizcuS1yDevfMIFQ34BEZs7G7NuicyRHKMigPsLyUM1oMNatp8u922yJRcBm7cOaps+L5ouL+oGDaeERGFtPXoq+MtkdH3/R6sjax6QQeatzMX0GCBAkSHkZMmODqrZ8e3DE2O9fcghccPMPKmTtoiHEtcIEQBxGYYH9V0cSPOi+bM4kgWkeM/kYvn0YXEhFitIRsLPxj2x7vstInjYR+TqgyJ7kshYNUKmQ/clTAK1ZSN8d2QDugHpF0BAGAM2dAwQZylaxKfTYLwBat1Nx1ZEUkXLS1U6Mm1hd7xNtzTo0SXnq+kV+3bsW3W/+ARe9y1xV7aH8koiBBgoRHBXSCjY9PopoAntt25o4pKColCpkMURGvO9sgAoEHXqXyRE0aB2z19fEpB4jBtzqJa7WJYs7cu/tL41BIMHWfAoIoV/gzlk2XvQgQtsuw4JGSVq8i9v0pCAFPQ+cPR1/e36NWLbCHaTQXghAyXbXav0OQyEiWRmbKCfFxDhq8S2BlE9T9tZF+3bqdc5OI27ohRN8lN7F5mH8kSJAg4ZFAlKtVUhg+Rv9O9jlLMIN5XiC0SOHOQKcIThCwv6/c9kTrGlOpLPON/VFu8nl9DE87HJTD3012tI5Y6ytXMkTgqUT6Ne8UALMytqSi1KnZszu2fPb8yWjXLi4lYvB/7g78b+BeRVAoWRRrRZKTOdOmP1rJn+26m79U3IYfM7KjvGN0Cq1RuJP0jmQ5K0GCBAkPCehEkRwfRZVNvTMyi0ZVVlYShmFF++m7AI+QDFcPVJ4Y0bfjEbrQ/yttjhsiMVHUR1GOGTWMa9SgUuFwUuGf6w+KFkcoVWzZ+Qs8/mnZ2ALdZ21bpyY4ic6lJSPhryG2nSJEkFpNyidPfVMxdVqqIFd6Wmd93t6rWbM9lChE/0VR6l9BIgsSJEiQ8JDAJeyFyMAPlo24WGwPxiCu4O9IqbEKHE8Eb29PqF/bb4nVzqHBgxfe9sQt9vhrtYymfv0LXNfOY5TVgjDtw7xRmz7tueBVSmQ7lQPKtX9sKP90XEsUH8+lRERI3iR/HU0Q1S/NhIRUvjl4pY9+xQ9WH/VhvH5VB9/QWml3QxQoJLIgQYIECQ9LVCE5nq+oqPA9ebp8mMloJoyMFQsJ75QsUMM2gScyH09kHdi39Wo66QcH36E3iF4vUMLg99ln3zqf7rTdWyZnOZqOIFWtmVfslwiYk8sIOXPWn9m5a2u5bmqL1qmpTjJ4sEQYrgGNuojRBIwF26LFXbkXX0332rK1h+nJDvu4VSujNAhdJHdJFCgksiBBggQJDwHccuHkfd2moYXFzuoYO6mmgatp7g4JAyHAyxQqUj1Qs+OJZnXOUO2GOy0YF8V9EhOFHR07snjBlF6OFs1PeTg5hgfEX3to9FeMAFsZxHOncvzxprVbCydPboESEqg7jruT4tEGobbY9DTFx1OjKL+KIe/9aJs2c50qOzvQ1Cdmscc3M5/xox0ltJjxLokChUQWJEiQIOEhiSoczskJzMoufs9oprUKDIPuxFbyCvA8jz00MhQW6rOI4wjcilfJX4GugKOGDSM+yKec/eCjYWzLlsBYLUgA9oYHygBiLAwI3OncAPmKDUmV8xf2QwxDxZ4YOlnCo5tyYFB8vIAYRjDOmDus8vkX05W/JPZXBgZh+4jhIz2/mPQWQsgstp7eI62KR/JkS5AgQcLDhNjYBFpHQGbMPvhWWTkXiDHVUabdiHdOFsQUhMDgaj5s6fgRHfbQNntqOHe3x0onL5qO8Hwh+g+uaxet5rE6wNosPLlBNwD9AwMYWzEmttwcb83Sn5cYPpk4FTGYWmILj1LhIyEEUTdPMeUAwDs2/P5k+WsDtvALFs3zSMsIt3Zof5afNK6753tDZiZyHHOvNSoksiBBggQJDzDopJCQEMsRUuJ1+kzxMIPJSFhGhmgc/04lCqgkA88RXqFQQHiNgI0hISHFkVFxYqX9vThmUQpap2N9P/54BffKK+95h4ezyOYQeJeS4TVdlQQYBEhQKUlxZhaHf136sbXfO4mWCxfCqgofrzSdeygjCZEukkBtv83p6aGm2KHTLVO+TGY3rH+G5Z1g6//6Vp+1K57SREWtpe+NETtY7q2YlUQWJEiQIOEBt6CmUYAJX6cMKjGgUNoBQUTzh7sAJsDxAvL0kJNmDasvpX8aFtjknk4+Yq49MpL1mzT+G2vPVz71CA5msM1OBIzJjSIior21UslWlpdyaOtWrePNd5IqZs/rSwsf6cRIV90PE2kgtCahqhWSaiYQUr3yg5FTrB+OPias2zgSHT7KOJs1teCP3x/tMW/Oswghl9hScvI/4qkhkQUJEiRIeIARHx/NKxUspBy+MLisvBxYGXX7uTvQhTxgFgf6KXPHvNd5p5g9uF1thVvZT3IyR3iB8Z04fqrzlZdHeIeHY8ZiIwLCNy6iJASQTMkW26y8My29Drv4p6WGt4b+aLVaa9FV92XS8ICqPhLaCKLVMu7CRUGMwJw5E2wfo5vIdX35mGztxjHcvgM+jEoN8pieuzzmz3pK/e67XxG7HVNy8U96aUhkQYIECRIeUNDuBDrHjJy0OirvgrEeEngqyHTX4zrPEcFDrUG+fpolCCFbZKTun+tAIEQgvbSM31eT5zn79uqrbtYIycxWyhZoHcN1Qo+Y8MBilnGyrFBxJo+XbdnS39mtV4p55KcjCCEakTTQrT5AkQZCowg01UDFtfV6HjFYIFu31re+NeRz09tDMvgVq8abd+z2t1ZWgvKpDhbyzuAxpxcv6CJv3jxVrGMAECi5+CePUSILEiRIkPCAQq8XnSXRiayi0QajlWWYu5/T6YQlCDz28pRZu3Vtsp7+bdiwe5uCuGp/NMyu1/MprVrJfEaP/pnVTeip7hJtUDmdjOBwckSsvfgTIoFAtHoTMKOUM2UWM2c9eMgfr904p/SlHketU74aSghRoqpIAwArrtbvM+JA3GmGy1EEGmUhRGacMaeL7e0hmyo+m5RCtm0ba9h3oJrhUj74NW0Kst69N6l++b6Nx+gPvmyKkINug5Kjf+N4JbIgQYIECQ9sVCGerN16pO2FItuzdqtZQJjcC7ZAAMlxkL88990+bdLon2JiYv5x115ae0BXyZrnuqzm5818Ar/YdX+Qvz8rWGx0mr+h2qMYt2cYllcqSElZMY/27q+Nlv7yjbFbryOG4R/GkspK/2gATlyt0+JJ2nKZmEgnaPSfFComivu+Ks2AWFYgezJrGj4YNbpM2zuT+2HJVsf6jc+bso55VJaUg29YGHi99FKGbOzHMV6LF3RV+AdnkkidGDX5p6MJV+KRaTuRIEGChIcJbs0D8uuajH75hRYkk8uoCBO+C2VnETxPeA9PDfL3Vq+023ncOjaBSU2IdcK/ALpKFhUJa9Q4RQjpbNHFj/XYtHU0ys1jTYTnQKZgxEJHoHMkdmUoCBEnYszKGDuAYM0vENSXCuops44vKD167POyd4au9I1+dhH06X4YUTfHmBhxXzoAHEe1Gpo0IUDJEK2HuAcdBIQeH70IOp2oLZUUHw/Rf3YnuGoKWAYMa9c1hn0HomTHc54vGfnuc5qSErm9ohJsdgeHEWb9g4KRrcFjeVyXyC89P/xQTAeJJEenoySBg7+xB7/XuK/CMhIkSJBwrzF+/PiKGjVqrIqNjR2k1WoZvV7/jxWB/Vtw99DDgQN5QcMnrMrKu2jylbN04YzQXY7qhBcE8PX2IAN6tWo15r2nM3Q6guPjb8/O+G4hFuu5V82WvXufdMycN02RcbSdubAI7AzmCCtjMJ1/KW+4UcABgUA4jsg4YDQaNQih1QGF1DjC1Q1PgvqPbfKOjd2G5DInOK+O4NOUhWfEYAQRABARARH5+TzEx9OJ/7p9xMXHQ5xOB6khIQykpgKkAkSkniQIbpAWkMuB2O0e5gULnnJkn+6sOJUbYS4u6ehRUsryFjNUWC0EeMGpYWVyub8vCA0aXmA7tl+oGj1qPkKoTPxOtNPhHyxg/DtIZEGCBAkPNR5GshARsVCWlhbrHDF25diNyec/N1SWcizDsKIO012M6gghwcEhXDfc59i+dcMjEEI0ovCP1Sv87Qo9KkpsBaT/b5o+50OydesHslOnwkylBnCwiEMyGUa0TfQmSpUCYIIEjicOJ1axCizXyAECg8Dp6XWarxWerdGo1ghdulxUh4Vso+QAYWS5229LCFHSiIJj++7azOmcTpVbt3qDRt3feSzTwxsz4UJ+PggcBwabnSYmnEQA1lvGYqZ6dYDatQ/jtq1nKz8bvR4hVCJuT6tlqK/G9aWe/y6kNIQECRIkPGBITaUiTARH9Zzb21BBRZhYLIoZia7Pd84WeEEQNGpPVCfMZy9CyDF48EJZwr+UgrgW7rA9TUtQ10waZZhBCFlsHT9pCD6w532/02eDTCVl4GQQj2QyGmthEI0pXDGl0pSFgDCLVUqwCUSwWO2EyT4Nchlblz12rC4bEPC8efc+KGZlJUyTRqioY5dECA+uULRqgeRhtQXnrkPLDIdTjerO7RGpWZOorFYAFYDt5Dlk2ZtOPF58LpipFfYS5OTKHEePE0dutqxsUKwWnTmrsReXeAbK5QpVcRHYzVaQYYBSjndihhWI04nkGMs9Pbzk5uqBDqZJw51sx8jv5W/1WykStHFjXCTBZe19X5BbiSxIkCBBwgOExETCxMQgftGSvc9WmFBTQpwCIExFDu8qCECAgMAjrFZg1LxpyO8/A0B5F18BEuA/hSjr7MrVU4GiCgD4ghDynfnLqbHylMODFCdO1GZKSsFks4GTwQJmMNWIoN0PQPMUlHIIAqHV/BhjDESpBDsRBCpkZS4sFEAQGBmLA/icU+Ch1AxhL1wAlHYUiFwGFQbDWIbneefqEgClEoy8IDpcCRYrwkYzcXz3HeOt0gByOkButwPYHGDIzgYByQCBAJeI4ASZTKCVJALHM3JEZB4MA0JoCDhCg0+j5s0S/fpo9ah9u3T43/cAb/e/miTcbQHKPYREFiRIkCDhAYJerxeVnP/Yk9O9vNyOWBkWACF3F8QdyjuLttC0XoHDajUU9WjfaNdoAJSo1dLw938OMQTvcld0pSYQKgaAyYSQWYaE7yNte/YNxNmno/1KSv3AaMRGkwUEOQaBECdiZQhhjHki0JJI7GqhcHUCYjm18EbA0T+ycqgQOB4ZKgmpKHcJQLGsDNHuBZNJ/P3y8SBMUxbAmQmUlpTR9k4a2SAIM4AVaszznIAIMJgHmZojIFOrgA/xBXtQ0Hlr7dpJXk89uVzTt/dOavYEX33uOqLERAz0fN9nJKEKElmQIEGChAersJEKL6mffGX+q1aridbOiaWNd7ll6gchKJUaJsDXM61+q5BiiNRRP4J/pYf/tlMTlDTExND0hAkANtAfQkzB/OwfIrm0o8/gokvdSG6eXyDCMkdFGVhtNkCsDCy8g2ABaLsiAINBbB6hpEDculgfigjLUjJyebamThVEJFOERjiuASE0RAE0rcDKZJjjgSUO8PD1BROWAQRXM/LePkedders9n+63SqP7r1OitGRhHkAb/Sh22ZApyNiMed/WLx4K5DIggQJEiQ8IIiKimNow8KnUzZ1LS1zBCIQOELozHe3bIGm+unKG6BGkNfv9A/awCZED/cnqtoQq0hDkr4IIeRRAAC/0B9CiLd56dK66HxBZ+uB/XWxQvm87VgWeLDyWmoGWGIwgWA2Ae/kQMC0KNRdPogArHY7OJ0cXeFfTs9gjLFKoaAeHLSElBIHoNSBpjUYD09gff2gxFBeJg8PM3DVAnMdDN7MREWe8Rj81h/Y26ucbDACzHUdO9WSiAoMJJdTDbTb4gGARBYkSJDw0OOKheIDjeTkLNE+IOf0j6+bzDYsk1F9n6qV8V2ATpKcAOE1vKF5q8BUVxE+TXnAfY0rtQuqiAM9aIRQJQBQQak0YBggHFWABrDt2tVZnnG8WtnO7cRpsQUra9fpTi5dUjnyL4BQWi4jRhNhaoTVC/Tz8+I4V1CFwQhMTgdYzl04CqyMY/28HSggkMgeq40cpeU7UWFhqnefPsircbNd6vYt8pFGQ8BiAVj+E0Ds2+I2qIgSRIEAcXE0NOTa8AN2T0pkQYIECQ816KDP8/wDP9ZV6R3sSy+oNeTTn6ONRjORyapUeO924iGEE1iGc1pyR7wReeS9foC0Wu2/qq1wz4lDXBxKLShgchMSruwo2HbVhxhmlphkoJ7cDL1FCJCLeTXh4sVQKCsjVC9azirBz1NlwfXqHSaUQOTS5hAqNo1p5aQrSbFt01WHkhIRwUZ8+qlAaxBE6YvkeA6SRdcveFDxwD9AEiRIkPBXqFGjBvby8iql/6/VasUCwQcRWU30lBEIS1akhtQJq+7j66kSGAbjm+gS3W4KQsBYyTSs53vCtSoXrZHv6xz6LRAH+nMV4aHCRpCZiSApCZKSkyGKp+0NbnCcmMtBCJ0FAPpzHYjrVLtyFrx4ehBERtKiS4gDEOJdQlKESldXKUU+LPg/aMcMr2Eqve0AAAAASUVORK5CYII=',
  hu: 'data:image/png;base64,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',
  mf: 'data:image/png;base64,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',
  '3u': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALkAAAAuCAYAAAEDyYgxAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA3NpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMDE0IDc5LjE1Njc5NywgMjAxNC8wOC8yMC0wOTo1MzowMiAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDo3ZmIxM2RjZi03YWU2LTRhMGMtYTUzYi00NDhiOTQ0ODM5ZjUiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6Mzc4MDJERTYxMEZFMTFFNjkwMjdEMDM2MDBBQTVFRjIiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6Mzc4MDJERTUxMEZFMTFFNjkwMjdEMDM2MDBBQTVFRjIiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIChNYWNpbnRvc2gpIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6ZGEwYzIyOTctZWYxYS00MTZiLThjYzYtNmI5MjFiZmIwMzI3IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjdmYjEzZGNmLTdhZTYtNGEwYy1hNTNiLTQ0OGI5NDQ4MzlmNSIvPiA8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',
  '9c': 'data:image/png;base64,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',
  zh: 'data:image/png;base64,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',
  ho: 'data:image/png;base64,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',
  ek: 'data:image/png;base64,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',
  sq: 'data:image/png;base64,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',
  qr: 'data:image/png;base64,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',
  nh: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIwAAAAkCAYAAABbj9K9AAAEAElEQVR4nO1bQW7bMBAkBX0ggB7QngK0x/Ye+wEpkFO/0JPTH6j6QdoPhf6P32AVlODWlpfk7nJXEg3vIQikRNSKs7MzpGTNPcqMZvfLGPukcu0f34358gk40Xe1yoD3mCE8WPqNyqUDYDEvD65SGfAeM7CLEli+bUNnnP9xB0yZ0apd+XkbZBf/m1xLan7iEH94GwZeJKB7XPJ+2OyiFCF2eXn4N2Ytl8QRi3obv9brO55uqy16wgewHN8nR7sT1coKTdspArFVA0uIXc6iXl8SSr3ZHDcCld0a02P/wxXFLs9pdpHRMNQksK0LFX0mUCu3Ct1AAuycQveSXfIBI50EGUyZbIRuZ4qVjQ6lNZe40L3KO5dh2sXbBh5kOffaLtpWmwVsNACWPMCsoupytIktiF2MTit6/IgSulIMAyXRDc6FPcEQ7aYmFkHVIAv1e5OVp3WzaDVNwD5+ILELHzBwEp05/MlMDqDdw+9tfHIwVM1kodBkHXyeNliFt2SjpRjmOokTWETXH05ASUwOq5pRDinALjPF/DbaxdiFB5gQu6Aj0EJibSMJwpS9BsZMXTPKLjdro5NtuhJJQuQhptoGUqSCwXIYmexy3NyCjZ6GxOZjJzu5obYRQ3+/obUlm88uB8U9qBXZaD5gQHaxTo6iU22DtCqb65AEtIt9ugUbncMwbYY1RUSiotg6htgaSA7QlrVfxLDRPMCI2mgAGHA7IbY6CoVH2WrZPSOzLhvNZRii0KUyD5YFOPaa4JC0C2N1NhondGmAybbRcwbUlqYTF20j1D2jvSnaRtMDwzDyNhrlaIC2MTADQTdQBK/G6nVDcm6rtNE0wLDZhexoAFBybOvUXpME73LapVmvjcYDRt1GxyLGIgp7OGx2qaRc0mptNIFhIIrE9mxCZVPXSXK3CWAQtIpgKNpGT6MmUKR/dcGlE6R+YMVZQvcMFBrj4njLZ5c3l9YgR8x5V7KNnkZNErrDG/0m8ZAwL0mnHmSqun1bioDSTzTIRGCrC+RK+hKCFwXY6DRgQhWnJswGRro8lL1P07em2aVbXVzUC4DFPq3MRme32Ypgo5WqjQHCtI7ZIO83wi7aYZew0cKAibLLXA8Lu87C2cc5a3Xq7HIbNjrcksYvA2OLdPgBsXQ7jsl0Ygkdk2amALsM90QRhm34VPD+ihK6AQ0DKn7eQKNARriljJeMBhez4/1vjF1GUBFWk19prnCJrxCE2OV/S4IZIfOlbu4+C2X9w3L/VnC7o4/neW3Ni2WXcw2j9NplKE4VyXjXlj/mXmcztSJ+zF+WjZ5GPVZA7+R3Yf2DnOqTVOVTxx10zJ44sTMXhxljfM6+QOQL4utn+LgwWPwl/wJh+tZYoRxLTwAAAABJRU5ErkJggg==',
  lh: 'data:image/png;base64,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',
  ba: 'data:image/png;base64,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',
  af: 'data:image/png;base64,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',
  ey: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALgAAAAaCAYAAAAE55YiAAADPElEQVR4nO1ca26EIBCeNd6r+LOnEn/1OD2C9GRttmHSWcqbAUH9EmO6XWWAj2Fe7OPz4x0OhIB+oCJlwu/VRi9yHDmPxX2cEzuxGn/nYAMAqZ/foR88HP00ZcdBl4HvPf9fCtf4qILJlwDwBgAL8KHFPGJ/v/Q9anwfERocJ5xjldKJ/4Z+YBJyt/RXWUgR+71c2N5PF2MqBCEjp5xHKavnvHnJPmcMbi4UEYRDu3GBS9v2DmGQUOh+j9x3uoPKWILHauzYLRLfsxhbe+4W65JLZbznKuQGhzmFn0lGbcqFpxmFCHFx1ddi8sAkuM+uBP0wtUNjYBPunyAJ4DILRtdesRBk3kQlkpf4BClAGVcPN16U1mQ87HOaHpnENDsvO4kAXIHcUk+6DCiBlXk8sF3z4niv1Fx07Rgv1gfV4LUjAjfaQpI5pVp6cZCN01xpEQL2afMdHfEp0Kmb3GPCthuvkZq8p9xECNKjySVqcFfc9yY3D0QBaXKe85maitw3j/Yr8ZFaA+P65lj9BjKQ4K4HYxzPUpx5IdUeu5T2FosvBCchudOBnoxwTOsJorHxs8GXEa2BUJBAOZ7xOWujwLkQXRpcNeokd+y0J7TM7IXKCyTZylPeiZp8VIg5In7K3qi+p8bTRwI6c1g3kQubbZmSJt9I3U+Oshqe5LOeCHMQRUUbDJ2us5omnKbXzkTuvUCGkVP6G030tCyBHHGwUqAamXUxuYudoU3uRFAzTCdxMq4Ck7giIiq16KRHyqUGI7lLLjV5tM3ZzYgrkDt3N2mV0ueAN+6PJso2UIeuCEpctKtrm37LAJwIhUZfUvVqgA5dESa5bRPKeXgB0XNKHx3noA9CnUxf1GTVJ3CwMq0mbtPoD18HkRuMlH6LAzExkTdamehq+8VMM+PgS0DtY0NrxagBHkS4EVcuUXusJGNKPyWik7N4/vkgc0ZROZcwV6xNqV1fUlMG36mg1NNd3HDuYq44OC0qb6lNb3L3R+5Q3cpRB47xIM3iM9F8iR7bCYra6fWQ5nZFEDjt9tg2assSKnQ7wsl7c3xOSV6jQE9ZCI2XKv3ZiBC4T96XtMWx+GLbGOmHeYAJw/X5B/il+YAY4sqGAAAAAElFTkSuQmCC',
  cx: 'data:image/png;base64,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',
  ay: 'data:image/png;base64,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',
  tk: 'data:image/png;base64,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'
};

const airlines = {
  'ua': { id: 'ua', name: t('airline_ua'), nameEn: 'United Airlines', country: '美国', code: 'UA', logo: AIRLINE_LOGO_DATA.ua, desc: 'desc_airline_ua', website: 'https://www.united.com' },
  'dl': { id: 'dl', name: t('airline_dl'), nameEn: 'Delta Air Lines', country: '美国', code: 'DL', logo: AIRLINE_LOGO_DATA.dl, desc: 'desc_airline_dl', website: 'https://www.delta.com' },
  'ca': { id: 'ca', name: t('airline_ca'), nameEn: 'Air China', country: '中国', code: 'CA', logo: AIRLINE_LOGO_DATA.ca, desc: 'desc_airline_ca', website: 'https://www.airchina.com.cn' },
  'mu': { id: 'mu', name: t('airline_mu'), nameEn: 'China Eastern Airlines', country: '中国', code: 'MU', logo: AIRLINE_LOGO_DATA.mu, desc: 'desc_airline_mu', website: 'https://www.ceair.com' },
  'cz': { id: 'cz', name: t('airline_cz'), nameEn: 'China Southern Airlines', country: '中国', code: 'CZ', logo: AIRLINE_LOGO_DATA.cz, desc: 'desc_airline_cz', website: 'https://www.csair.com' },
  'hu': { id: 'hu', name: t('airline_hu'), nameEn: 'Hainan Airlines', country: '中国', code: 'HU', logo: AIRLINE_LOGO_DATA.hu, desc: 'desc_airline_hu', website: 'https://www.hnair.com' },
  'mf': { id: 'mf', name: t('airline_mf'), nameEn: 'XiamenAir', country: '中国', code: 'MF', logo: AIRLINE_LOGO_DATA.mf, desc: 'desc_airline_mf', website: 'https://www.xiamenair.com' },
  '3u': { id: '3u', name: t('airline_3u'), nameEn: 'Sichuan Airlines', country: '中国', code: '3U', logo: AIRLINE_LOGO_DATA['3u'], desc: 'desc_airline_3u', website: 'https://www.sichuanair.com' },
  '9c': { id: '9c', name: t('airline_9c'), nameEn: 'Spring Airlines', country: '中国', code: '9C', logo: AIRLINE_LOGO_DATA['9c'], desc: 'desc_airline_9c', website: 'https://www.ch.com' },
  'zh': { id: 'zh', name: t('airline_zh'), nameEn: 'Shenzhen Airlines', country: '中国', code: 'ZH', logo: AIRLINE_LOGO_DATA.zh, desc: 'desc_airline_zh', website: 'https://www.shenzhenair.com' },
  'ho': { id: 'ho', name: t('airline_ho'), nameEn: 'Juneyao Air', country: '中国', code: 'HO', logo: AIRLINE_LOGO_DATA.ho, desc: 'desc_airline_ho', website: 'https://www.juneyaoair.com' },
  'ek': { id: 'ek', name: t('airline_ek'), nameEn: 'Emirates', country: '阿联酋', code: 'EK', logo: AIRLINE_LOGO_DATA.ek, desc: 'desc_airline_ek', website: 'https://www.emirates.com' },
  'sq': { id: 'sq', name: t('airline_sq'), nameEn: 'Singapore Airlines', country: '新加坡', code: 'SQ', logo: AIRLINE_LOGO_DATA.sq, desc: 'desc_airline_sq', website: 'https://www.singaporeair.com' },
  'qr': { id: 'qr', name: t('airline_qr'), nameEn: 'Qatar Airways', country: '卡塔尔', code: 'QR', logo: AIRLINE_LOGO_DATA.qr, desc: 'desc_airline_qr', website: 'https://www.qatarairways.com' },
  'nh': { id: 'nh', name: t('airline_nh'), nameEn: 'All Nippon Airways', country: '日本', code: 'NH', logo: AIRLINE_LOGO_DATA.nh, desc: 'desc_airline_nh', website: 'https://www.ana.co.jp' },
  'lh': { id: 'lh', name: t('airline_lh'), nameEn: 'Lufthansa', country: '德国', code: 'LH', logo: AIRLINE_LOGO_DATA.lh, desc: 'desc_airline_lh', website: 'https://www.lufthansa.com' },
  'ba': { id: 'ba', name: t('airline_ba'), nameEn: 'British Airways', country: '英国', code: 'BA', logo: AIRLINE_LOGO_DATA.ba, desc: 'desc_airline_ba', website: 'https://www.britishairways.com' },
  'af': { id: 'af', name: t('airline_af'), nameEn: 'Air France', country: '法国', code: 'AF', logo: AIRLINE_LOGO_DATA.af, desc: 'desc_airline_af', website: 'https://www.airfrance.com' },
  'ey': { id: 'ey', name: t('airline_ey'), nameEn: 'Etihad Airways', country: '阿联酋', code: 'EY', logo: AIRLINE_LOGO_DATA.ey, desc: 'desc_airline_ey', website: 'https://www.etihad.com' },
  'cx': { id: 'cx', name: t('airline_cx'), nameEn: 'Cathay Pacific', country: '中国香港', code: 'CX', logo: AIRLINE_LOGO_DATA.cx, desc: 'desc_airline_cx', website: 'https://www.cathaypacific.com' },
  'ay': { id: 'ay', name: t('airline_ay'), nameEn: 'Finnair', country: '芬兰', code: 'AY', logo: AIRLINE_LOGO_DATA.ay, desc: 'desc_airline_ay', website: 'https://www.finnair.com' },
  'tk': { id: 'tk', name: t('airline_tk'), nameEn: 'Turkish Airlines', country: '土耳其', code: 'TK', logo: AIRLINE_LOGO_DATA.tk, desc: 'desc_airline_tk', website: 'https://www.turkishairlines.com' }
};


// ===== 飞机器数据库 =====
/* ===== 规格(specs)归一化：后台返回的 specs 可能是 JSON 字符串，统一解析为对象，
   避免被 Object.entries / Object.keys 逐字符拆开渲染成乱码 ===== */
function p3SpecFallback() {
  return { cruise_speed: '--', range: '--', capacity: '--', wingspan: '--' };
}
/* 用户提交 / 智能填写可能使用中文键，统一归一化为标准英文键，
   否则卡片摘要、排序、对比等按下标取值的位置会取不到值（显示 --） */
var p3SpecKeyAlias = {
  '巡航速度': 'cruise_speed', '速度': 'cruise_speed', '最大速度': 'max_speed',
  '最大航程': 'max_range', '航程': 'range', '作战半径': 'combat_radius',
  '载客量': 'capacity', '载重': 'load', '有效载荷': 'load', '翼展': 'wingspan',
  '升限': 'ceiling', '旋翼直径': 'rotor_diameter', '发动机': 'engine',
  '座位数': 'seats', '最大起飞重量': 'mtow', '机身长度': 'length', '机身高度': 'height'
};
function p3NormSpecObj(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return obj;
  var out = {};
  for (var k in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, k)) continue;
    var v = obj[k];
    if (v === null || v === undefined || v === '') continue;
    var key = p3SpecKeyAlias[String(k).trim()] || String(k).trim();
    if (out[key] === undefined) out[key] = v;
  }
  return out;
}
function p3NormSpecs(raw) {
  var fb = p3SpecFallback();
  if (!raw) return fb;
  if (typeof raw === 'object') return Array.isArray(raw) ? fb : p3NormSpecObj(raw);
  if (typeof raw === 'string') {
    var str = raw.trim();
    if (str) {
      try {
        var obj = JSON.parse(str);
        if (obj && typeof obj === 'object' && !Array.isArray(obj)) return p3NormSpecObj(obj);
        if (typeof obj === 'string' && obj.trim().charAt(0) === '{') return p3NormSpecs(obj);
      } catch (e) {}
    }
  }
  return fb;
}
function p3SpecEntries(a) { return Object.entries(p3NormSpecs(a && a.specs)); }
function p3SpecGet(a, keys) {
  var sp = p3NormSpecs(a && a.specs);
  for (var i = 0; i < keys.length; i++) { if (sp[keys[i]]) return sp[keys[i]]; }
  return '--';
}

const aircrafts = [
  {
    id: 1, name: 'name_a380', code: 'Airbus A380',
    category: 'civil', country: '欧洲',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=A6-EDY_A380_Emirates_31_jan_2013_jfk_(8442269364).jpg&w=800',
    desc: 'desc_a380',
    specs: { 'engine': '4× Engine Alliance GP7200 / Rolls-Royce Trent 900', 'seats': '525 人', 'mtow': '575 吨', 'length': '72.72 m', 'height': '24.09 m', 'cruise_speed': '0.85 马赫', 'max_range': '15,200 km', 'capacity': '525–853 人', 'wingspan': '79.75 m' },
    airlineIds: ['ek', 'sq', 'ba', 'af', 'lh', 'ey'],
    tags: ['double_deck', 'super_jumbo', 'quad_engine', 'wide_body']
  },
  {
    id: 2, name: 'name_787', code: 'Boeing 787-9',
    category: 'civil', country: '美国',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=Japan_Airlines_Boeing_787-9_JA861J.jpg&w=800',
    desc: 'desc_787',
    specs: { 'engine': '2× GE GEnx-1B / Rolls-Royce Trent 1000', 'seats': '290 人', 'mtow': '254 吨', 'length': '62.81 m', 'height': '17.02 m', 'cruise_speed': '0.85 马赫', 'max_range': '14,140 km', 'capacity': '242–330 人', 'wingspan': '60.12 m' },
    airlineIds: ['ua', 'nh', 'ba', 'cz', 'hu', 'mf', 'ho'],
    tags: ['twin_engine', 'composite', 'ultra_range', 'wide_body', 'fuel_efficient']
  },
  {
    id: 3, name: 'name_a350', code: 'Airbus A350-900',
    category: 'civil', country: '欧洲',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=Airbus_A350-941_F-WWCF_MSN002_ILA_Berlin_2016_17.jpg&w=800',
    desc: 'desc_a350',
    specs: { 'engine': '2× Rolls-Royce Trent XWB-84', 'seats': '325 人', 'mtow': '283 吨', 'length': '66.8 m', 'height': '17.05 m', 'cruise_speed': '0.85 马赫', 'max_range': '15,000 km', 'capacity': '300–440 人', 'wingspan': '64.75 m' },
    airlineIds: ['sq', 'qr', 'cx', 'ay', 'lh', 'tk', '3u'],
    tags: ['twin_engine', 'composite', 'ultra_range', 'wide_body', 'fuel_efficient']
  },
  {
    id: 4, name: 'name_777', code: 'Boeing 777-300ER',
    category: 'civil', country: '美国',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=Qatar_Boeing_777-300ER_A7-BEP_IAD_VA1.jpg&w=800',
    desc: 'desc_777',
    specs: { 'engine': '2× GE GE90-115B', 'seats': '368 人', 'mtow': '351.5 吨', 'length': '73.9 m', 'height': '18.5 m', 'cruise_speed': '0.84 马赫', 'max_range': '13,650 km', 'capacity': '368–550 人', 'wingspan': '64.8 m' },
    airlineIds: ['ek', 'ua', 'cx', 'af', 'tk', 'ba'],
    tags: ['twin_engine', 'ultra_range', 'wide_body']
  },
  {
    id: 5, name: 'name_c919', code: 'COMAC C919',
    category: 'civil', country: '中国',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=COMAC_B-001A_May_2017.jpg&w=800',
    desc: 'desc_c919',
    specs: { 'engine': '2× CFM International LEAP-1C', 'seats': '168 人', 'mtow': '77.3 吨', 'length': '38.9 m', 'height': '11.95 m', 'cruise_speed': '0.785 马赫', 'max_range': '5,555 km', 'capacity': '158–192 人', 'wingspan': '35.8 m' },
    airlineIds: ['mu', 'ca', 'cz'],
    tags: ['twin_engine', 'narrow_body', 'domestic']
  },
  {
    id: 6, name: 'name_a320neo', code: 'Airbus A320neo',
    category: 'civil', country: '欧洲',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=Frontier_Airbus_A320neo_N353FR_BWI_MD1.jpg&w=800',
    desc: 'desc_a320neo',
    specs: { 'engine': '2× CFM International LEAP-1A / Pratt & Whitney PW1100G', 'seats': '165 人', 'mtow': '79 吨', 'length': '37.57 m', 'height': '11.76 m', 'cruise_speed': '0.78 马赫', 'max_range': '6,300 km', 'capacity': '150–194 人', 'wingspan': '35.8 m' },
    airlineIds: ['ca', 'cz', 'lh', 'tk', 'ba', '3u', '9c', 'zh', 'ho'],
    tags: ['twin_engine', 'narrow_body', 'fuel_efficient']
  },
  {
    id: 7, name: 'name_737max', code: 'Boeing 737 MAX 8',
    category: 'civil', country: '美国',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=Southwest_Boeing_737-8_MAX_N8847Q_BWI_MD2.jpg&w=800',
    desc: 'desc_737max',
    specs: { 'engine': '2× CFM International LEAP-1B', 'seats': '178 人', 'mtow': '82.2 吨', 'length': '39.52 m', 'height': '12.3 m', 'cruise_speed': '0.79 马赫', 'max_range': '6,570 km', 'capacity': '162–210 人', 'wingspan': '35.92 m' },
    airlineIds: ['ua', 'cz', 'tk', 'hu', 'mf'],
    tags: ['twin_engine', 'narrow_body']
  },
  {
    id: 8, name: 'name_a330', code: 'Airbus A330-300',
    category: 'civil', country: '欧洲',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=Swiss_Airbus_A330-300_HB-JHM_IAD_VA1.jpg&w=800',
    desc: 'desc_a330',
    specs: { 'engine': '2× Rolls-Royce Trent 700 / GE CF6-80E1', 'seats': '277 人', 'mtow': '242 吨', 'length': '63.66 m', 'height': '16.83 m', 'cruise_speed': '0.82 马赫', 'max_range': '11,750 km', 'capacity': '277–440 人', 'wingspan': '60.3 m' },
    airlineIds: ['ca', 'mu', 'cz', 'tk', 'cx', 'hu'],
    tags: ['twin_engine', 'wide_body']
  },
  {
    id: 9, name: 'name_e195', code: 'Embraer E195-E2',
    category: 'civil', country: '巴西',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=Embraer_E195-E2_PR-ZIQ.jpg&w=800',
    desc: 'desc_e195',
    specs: { 'engine': '2× Pratt & Whitney PW1900G', 'seats': '132 人', 'mtow': '61.5 吨', 'length': '41.51 m', 'height': '10.9 m', 'cruise_speed': '0.8 马赫', 'max_range': '4,800 km', 'capacity': '120–146 人', 'wingspan': '35.1 m' },
    airlineIds: ['lh'],
    tags: ['twin_engine', 'regional']
  },
  {
    id: 10, name: 'name_a220', code: 'Airbus A220-300',
    category: 'civil', country: '加拿大/欧洲',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=Airbus_A220-300.jpg&w=800',
    desc: 'desc_a220',
    specs: { 'engine': '2× Pratt & Whitney PW1500G', 'seats': '130 人', 'mtow': '67.6 吨', 'length': '38.71 m', 'height': '11.5 m', 'cruise_speed': '0.82 马赫', 'max_range': '6,300 km', 'capacity': '130–160 人', 'wingspan': '35.1 m' },
    airlineIds: ['ay', 'dl'],
    tags: ['twin_engine', 'narrow_body', 'regional', 'fuel_efficient']
  },
  {
    id: 20, name: 'name_f22', code: 'F-22 Raptor', category: 'fighter', country: '美国',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=Lockheed_Martin_F-22A_Raptor_JSOH.jpg&w=800',
    desc: 'desc_f22',
    specs: { 'engine': '2× Pratt & Whitney F119-PW-100', 'seats': '1 人', 'mtow': '38 吨', 'length': '18.92 m', 'height': '5.08 m', 'max_speed': '2.25 马赫', 'combat_radius': '850 km', 'ceiling': '20,000 m', 'wingspan': '13.56 m' }
  },
  {
    id: 21, name: 'name_j20', code: 'J-20', category: 'fighter', country: '中国',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=J-20_at_Airshow_China_2016.jpg&w=800',
    desc: 'desc_j20',
    specs: { 'engine': '2× WS-10C 太行', 'seats': '1 人', 'mtow': '37 吨', 'length': '21.2 m', 'height': '4.69 m', 'max_speed': '2.0 马赫', 'combat_radius': '1,200 km', 'ceiling': '20,000 m', 'wingspan': '13.01 m' }
  },
  {
    id: 22, name: 'name_b2', code: 'B-2 Spirit', category: 'bomber', country: '美国',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=B-2_Spirit_original.jpg&w=800',
    desc: 'desc_b2',
    specs: { 'engine': '4× GE F118-GE-100', 'seats': '2 人', 'mtow': '170.6 吨', 'length': '21 m', 'height': '5.18 m', 'max_speed': '0.95 马赫', 'combat_radius': '11,000 km', 'ceiling': '15,200 m', 'wingspan': '52.4 m' }
  },
  {
    id: 23, name: 'name_c17', code: 'C-17', category: 'transport', country: '美国',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=C-17_Globemaster_III_4.jpg&w=800',
    desc: 'desc_c17',
    specs: { 'engine': '4× Pratt & Whitney F117-PW-100', 'seats': '3 人', 'mtow': '265 吨', 'length': '53.04 m', 'height': '16.79 m', 'cruise_speed': '0.74 马赫', 'range': '10,390 km', 'payload': '77 吨', 'wingspan': '51.75 m' }
  },
  {
    id: 24, name: 'name_y20', code: 'Y-20', category: 'transport', country: '中国',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=Y-20_at_Airshow_China_2016.jpg&w=800',
    desc: 'desc_y20',
    specs: { 'engine': '4× WS-20 / D-30KP-2', 'seats': '3 人', 'mtow': '220 吨', 'length': '47 m', 'height': '15 m', 'cruise_speed': '0.75 马赫', 'range': '7,800 km', 'payload': '66 吨', 'wingspan': '45 m' }
  },
  {
    id: 25, name: 'name_ah64', code: 'AH-64 Apache', category: 'helicopter', country: '美国',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=AH-64D_Apache_Longbow.jpg&w=800',
    desc: 'desc_ah64',
    specs: { 'engine': '2× GE T700-GE-701D', 'seats': '2 人', 'mtow': '10.4 吨', 'length': '17.73 m', 'height': '3.87 m', 'max_speed': '293 km/h', 'combat_radius': '480 km', 'ceiling': '6,400 m', 'rotor_diameter': '14.63 m' }
  },
  {
    id: 26, name: 'name_747', code: 'Boeing 747-8', category: 'civil', country: '美国',
    image: 'https://commons.wikimedia.org/w/thumb.php?f=Lufthansa_Boeing_747-8_(16278601112).jpg&w=800',
    desc: 'desc_747', airlineIds: ['lh', 'ca'],
    tags: ['double_deck', 'super_jumbo', 'quad_engine', 'wide_body'],
    specs: { 'engine': '4× GE GEnx-2B67', 'seats': '410 人', 'mtow': '447.7 吨', 'length': '76.25 m', 'height': '19.4 m', 'cruise_speed': '0.855 马赫', 'range': '14,816 km', 'capacity': '410-467 人', 'wingspan': '68.4 m' }
  },

  {
    id: 27, name: 'name_707_120', code: 'Boeing 707-120', category: 'civil', country: '美国',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Boeing_707-121,_Pan_Am_JP6888703.jpg',
    desc: 'desc_707_120', airlineIds: ['ua', 'dl'],
    tags: ['quad_engine', 'narrow_body', 'pioneer'],
    specs: { 'engine': '4× Pratt & Whitney JT3C', 'seats': '140 人', 'mtow': '112 吨', 'length': '44.22 m', 'height': '12.81 m', 'cruise_speed': '0.82 马赫', 'range': '5,000 km', 'capacity': '140-179 人', 'wingspan': '39.9 m' }
  },
  {
    id: 28, name: 'name_707_320', code: 'Boeing 707-320', category: 'civil', country: '美国',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/06/Boeing_707-321B_Pan_Am_Freer.jpg',
    desc: 'desc_707_320', airlineIds: ['ua', 'ba'],
    tags: ['quad_engine', 'narrow_body', 'ultra_range'],
    specs: { 'engine': '4× Pratt & Whitney JT4A / JT3D', 'seats': '141 人', 'mtow': '151 吨', 'length': '46.61 m', 'height': '12.93 m', 'cruise_speed': '0.82 马赫', 'range': '9,300 km', 'capacity': '141-189 人', 'wingspan': '44.4 m' }
  },
  {
    id: 29, name: 'name_727_100', code: 'Boeing 727-100', category: 'civil', country: '美国',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Boeing_727_N72700_%28P38325%29.jpg',
    desc: 'desc_727_100', airlineIds: ['ua', 'dl'],
    tags: ['tri_engine', 'narrow_body', 'regional'],
    specs: { 'engine': '3× Pratt & Whitney JT8D', 'seats': '106 人', 'mtow': '72.5 吨', 'length': '40.59 m', 'height': '10.36 m', 'cruise_speed': '0.81 马赫', 'range': '3,500 km', 'capacity': '106-131 人', 'wingspan': '32.9 m' }
  },
  {
    id: 30, name: 'name_727_200', code: 'Boeing 727-200', category: 'civil', country: '美国',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f0/Boeing_727-2J4-Adv%2C_Dan-Air_London_AN0654211.jpg',
    desc: 'desc_727_200', airlineIds: ['dl', 'ua'],
    tags: ['tri_engine', 'narrow_body', 'regional'],
    specs: { 'engine': '3× Pratt & Whitney JT8D', 'seats': '145 人', 'mtow': '95 吨', 'length': '46.69 m', 'height': '10.36 m', 'cruise_speed': '0.81 马赫', 'range': '4,800 km', 'capacity': '145-189 人', 'wingspan': '32.9 m' }
  },
  {
    id: 31, name: 'name_737_100', code: 'Boeing 737-100', category: 'civil', country: '美国',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Lufthansa_737-130_D-ABEL.jpg',
    desc: 'desc_737_100', airlineIds: ['lh'],
    tags: ['twin_engine', 'narrow_body', 'short_haul'],
    specs: { 'engine': '2× Pratt & Whitney JT8D', 'seats': '85 人', 'mtow': '49.9 吨', 'length': '28.63 m', 'height': '11.3 m', 'cruise_speed': '0.78 马赫', 'range': '2,850 km', 'capacity': '85-103 人', 'wingspan': '28.35 m' }
  },
  {
    id: 32, name: 'name_737_200', code: 'Boeing 737-200', category: 'civil', country: '美国',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/d3/British_Airtours_Boeing_737-200_Marmet.jpg',
    desc: 'desc_737_200', airlineIds: ['ua', 'dl'],
    tags: ['twin_engine', 'narrow_body', 'short_haul'],
    specs: { 'engine': '2× Pratt & Whitney JT8D', 'seats': '115 人', 'mtow': '52.4 吨', 'length': '30.53 m', 'height': '11.3 m', 'cruise_speed': '0.78 马赫', 'range': '4,200 km', 'capacity': '115-130 人', 'wingspan': '28.35 m' }
  },
  {
    id: 33, name: 'name_747_100', code: 'Boeing 747-100', category: 'civil', country: '美国',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Boeing_747-121%2C_Pan_Am_JP5894156.jpg',
    desc: 'desc_747_100', airlineIds: ['ua', 'ba'],
    tags: ['double_deck', 'super_jumbo', 'quad_engine', 'wide_body', 'pioneer'],
    specs: { 'engine': '4× Pratt & Whitney JT9D', 'seats': '366 人', 'mtow': '333 吨', 'length': '70.66 m', 'height': '19.33 m', 'cruise_speed': '0.84 马赫', 'range': '8,560 km', 'capacity': '366-452 人', 'wingspan': '59.6 m' }
  },
  {
    id: 34, name: 'name_747_200', code: 'Boeing 747-200', category: 'civil', country: '美国',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/bb/KLM_Boeing_747-200_PH-BUF_%287491686916%29.jpg',
    desc: 'desc_747_200', airlineIds: ['ua', 'ba'],
    tags: ['double_deck', 'super_jumbo', 'quad_engine', 'wide_body', 'ultra_range'],
    specs: { 'engine': '4× Pratt & Whitney JT9D / GE CF6-50', 'seats': '366 人', 'mtow': '378 吨', 'length': '70.66 m', 'height': '19.33 m', 'cruise_speed': '0.84 马赫', 'range': '12,700 km', 'capacity': '366-452 人', 'wingspan': '59.6 m' }
  },
  {
    id: 35, name: 'name_747_sp', code: 'Boeing 747-SP', category: 'civil', country: '美国',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Boeing_747SP-21%2C_Pan_Am_JP5893131.jpg',
    desc: 'desc_747_sp', airlineIds: ['ua'],
    tags: ['quad_engine', 'wide_body', 'ultra_range'],
    specs: { 'engine': '4× Pratt & Whitney JT9D', 'seats': '276 人', 'mtow': '315 吨', 'length': '56.31 m', 'height': '20.06 m', 'cruise_speed': '0.85 马赫', 'range': '15,400 km', 'capacity': '276-331 人', 'wingspan': '59.6 m' }
  },
  {
    id: 36, name: 'name_747_300', code: 'Boeing 747-300', category: 'civil', country: '美国',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/GENEVA_MARCH_1988_SWISSAIR_BOEING_747-300_N221GF_%2815326066783%29.jpg',
    desc: 'desc_747_300', airlineIds: ['sq', 'ba'],
    tags: ['double_deck', 'super_jumbo', 'quad_engine', 'wide_body'],
    specs: { 'engine': '4× Pratt & Whitney JT9D / GE CF6 / Rolls-Royce RB211', 'seats': '400 人', 'mtow': '378 吨', 'length': '70.66 m', 'height': '19.33 m', 'cruise_speed': '0.85 马赫', 'range': '11,000 km', 'capacity': '400-496 人', 'wingspan': '59.6 m' }
  },
  {
    id: 37, name: 'name_a300b2', code: 'Airbus A300B2', category: 'civil', country: '欧洲',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Air_France_Airbus_A300B2_Volpati.jpg',
    desc: 'desc_a300b2', airlineIds: ['af', 'lh'],
    tags: ['twin_engine', 'wide_body', 'pioneer'],
    specs: { 'engine': '2× GE CF6-50C / Pratt & Whitney JT9D', 'seats': '270 人', 'mtow': '137 吨', 'length': '53.62 m', 'height': '16.53 m', 'cruise_speed': '0.78 马赫', 'range': '3,400 km', 'capacity': '270-336 人', 'wingspan': '44.8 m' }
  },
  {
    id: 38, name: 'name_a300b4', code: 'Airbus A300B4', category: 'civil', country: '欧洲',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Airbus_A300B4-603%2C_Lufthansa_AN0520385.jpg',
    desc: 'desc_a300b4', airlineIds: ['af', 'ba'],
    tags: ['twin_engine', 'wide_body', 'regional'],
    specs: { 'engine': '2× GE CF6-50C / Pratt & Whitney JT9D', 'seats': '270 人', 'mtow': '165 吨', 'length': '53.62 m', 'height': '16.53 m', 'cruise_speed': '0.78 马赫', 'range': '5,300 km', 'capacity': '270-336 人', 'wingspan': '44.8 m' }
  }

];

// P2: URL slug mapping for hash routing
const aircraftSlugs = {
  1: 'a380', 2: '787-9', 3: 'a350-900', 4: '777-300er', 5: 'c919',
  6: 'a320neo', 7: '737-max-8', 8: 'a330-300', 9: 'e195-e2', 10: 'a220-300',
  20: 'f22', 21: 'j20', 22: 'b2', 23: 'c17', 24: 'y20', 25: 'ah64', 26: '747-8',
27: '707-120', 28: '707-320', 29: '727-100', 30: '727-200', 31: '737-100', 32: '737-200', 33: '747-100', 34: '747-200', 35: '747-sp', 36: '747-300', 37: 'a300b2', 38: 'a300b4', };
aircrafts.forEach(a => { a.slug = aircraftSlugs[a.id] || ''; });

const AIRCRAFT_BAIKE = {
  1: {
    history: { zh: "空客A380的研发始于20世纪90年代初，为挑战波音747在超大型客机市场的垄断地位，空客于1994年启动A3XX项目。2000年12月项目正式启动，2005年4月27日首飞，2007年10月25日由新加坡航空投入商业运营。项目研发成本一度超支至250亿美元，是航空史上最昂贵的民用飞机项目之一。", en: "Airbus started the A3XX project in 1994 to challenge the Boeing 747 in the very-large-aircraft market. The program launched in December 2000, first flew on 27 April 2005, and entered service with Singapore Airlines on 25 October 2007. Development costs ballooned to about USD 25 billion, making it one of the most expensive civil aircraft programs ever." },
    tech: { zh: "A380是全球最大的双层、双通道客机，全机长约73米，翼展79.75米。采用四发设计，可选配罗尔斯·罗伊斯遄达900或发动机联盟GP7200。机身大量使用GLARE铝锂层板与碳纤维复合材料，客舱配备全功能双层结构，标准三舱可载525人，高密度布局理论可超850人，航程达1.52万公里，可直飞悉尼至伦敦等超远程航线。", en: "The A380 is the world's largest double-deck, twin-aisle airliner, about 73 m long with a 79.75 m wingspan. Powered by four engines (Rolls-Royce Trent 900 or Engine Alliance GP7200), it makes extensive use of GLARE laminates and carbon-fibre composites. Typical three-class seating is 525, with high-density layouts over 850; its 15,200 km range allows nonstop flights such as Sydney-London." },
    trivia: { zh: "A380的机翼在设计时曾进行\"水毁测试\"：为验证机翼强度，工程师将机翼加载到极限的154%后整体断裂，试验数据帮助其成为首款获得\"延展式\"大角度俯冲认证的客机。由于销量未达预期，空客于2019年宣布2021年停产A380，但阿联酋航空至今仍是其最大用户。", en: "During certification, Airbus bent an A380 wing to 154% of ultimate load until it broke, proving the design and helping the jet become the first airliner certified for \"extended\" steep-descent operations. Sales fell short of expectations, so Airbus announced in 2019 that production would end in 2021; Emirates remains its biggest operator." },
  },
  2: {
    history: { zh: "波音787\"梦想客机\"项目于2003年启动，最初名为7E7。波音希望通过数字化设计革命重塑客机制造流程，2009年12月15日首飞，2011年9月26日交付全日空投入运营。787-9是787系列的加长版，2013年首飞，2014年投入服务，主打航程与载客量的平衡。", en: "Boeing launched the 787 Dreamliner program (originally 7E7) in 2003 to revolutionise airliner production with digital design. It first flew on 15 December 2009 and entered service with All Nippon Airways on 26 September 2011. The stretched 787-9 first flew in 2013 and entered service in 2014, balancing capacity and range." },
    tech: { zh: "787机身与机翼约50%采用碳纤维增强复合材料，是首款以复合材料为主体的干线客机，比同尺寸金属客机节油约20%。配备电致变色智能舷窗（无遮光板）、更高客舱湿度与更低舱压（1800米等效高度），大幅缓解长途飞行疲劳。787-9标准三舱载290人，航程达1.41万公里，可覆盖上海至纽约直飞。", en: "About 50% of the 787's airframe by weight is carbon-fibre reinforced plastic, making it the first composite-primary mainline airliner and about 20% more fuel-efficient than metal jets of similar size. It features electrochromic dimmable windows, higher cabin humidity and a lower cabin altitude (1,800 m equivalent), reducing jet lag. The 787-9 seats about 290 in three classes and flies up to 14,140 km." },
    trivia: { zh: "787在研制中一度遭遇锂电池过热问题，2013年1月全球停飞三个月，波音随后重新设计了电池系统。首架787原型机ZA001由全日空涂装，而波音在埃弗雷特工厂的\"梦幻客机\"总装线曾以三架并行移动装配闻名，总装时间从初期的21天压缩至11天。", en: "The 787 was grounded worldwide for three months in early 2013 after lithium-ion battery incidents; Boeing redesigned the battery system before flights resumed. The first prototype ZA001 wore ANA livery, and Boeing's Everett line pioneered moving three-aircraft parallel assembly, cutting final assembly time from 21 days initially to about 11." },
  },
  3: {
    history: { zh: "A350是空客为应对波音787与777的挑战而启动的全新宽体项目。空客最初曾计划在A330基础上小幅改进，后在客户强烈要求下于2006年彻底重新设计为全新机型。A350-900于2013年6月14日首飞，2015年1月交付卡塔尔航空投入运营。", en: "The A350 was Airbus's answer to the Boeing 787 and 777. Originally a modest A330 derivative, it was completely redesigned in 2006 after customer pressure. The A350-900 first flew on 14 June 2013 and entered service with Qatar Airways in January 2015." },
    tech: { zh: "A350机身与机翼大量使用碳纤维增强复合材料，占比超过53%，是空客首款复合材料翼盒客机。搭载罗尔斯·罗伊斯遄达XWB发动机，这是全球推力最大的航空发动机之一（推力高达9.7万磅）。A350-900标准三舱载325人，航程达1.5万公里。其客舱配备更大的舷窗和先进的机舱压力系统，巡航高度客舱等效海拔仅1800米。", en: "Over 53% of the A350 airframe is carbon-fibre composite, including the first Airbus composite wing box. It is powered by Rolls-Royce Trent XWB engines, among the largest ever built (up to 97,000 lbf thrust). The A350-900 seats 325 in three classes, flies 15,000 km, and features larger windows and a 1,800 m equivalent cabin altitude." },
    trivia: { zh: "A350的机头设计灵感来自A380，而驾驶舱侧窗与A330一脉相承。首架A350-900测试机MSN1的发动机在首飞前因高空结冰风险更换过叶片材料。A350家族还被戏称为\"墨镜侠\"，因为其黑色风挡与机头线条酷似戴墨镜的造型，深受飞友喜爱。", en: "The A350's nose design echoes the A380 while its cockpit side windows follow the A330 lineage. MSN1's engines were re-bladed before first flight over icing concerns. Enthusiasts nicknamed the A350 the \"sunglasses jet\" for its black cockpit window surrounds, making it a favourite with spotters." },
  },
  4: {
    history: { zh: "波音777于1990年启动研发，是世界上首款完全通过计算机三维设计（CATIA）诞生的客机。777-300ER是777-300的远程增程版，2003年首飞，2004年投入运营，凭借超长航程与高载客量成为跨太平洋航线的主力机型。", en: "Boeing launched the 777 in 1990 as the first airliner designed entirely with 3D CAD (CATIA). The 777-300ER is the extended-range version of the 777-300, first flying in 2003 and entering service in 2004; it became the workhorse of trans-Pacific routes." },
    tech: { zh: "777-300ER机身长73.9米，是当时最长的双发客机，标准三舱载368人，航程达1.37万公里。搭载两台GE90-115B涡扇发动机，单台推力达11.5万磅，是吉尼斯世界纪录认证的\"全球最强商用航空发动机\"，直径达3.4米，几乎与波音737机身相当。777系列还首创\"电传飞行控制\"与\"折叠式起落架\"等多项先进技术。", en: "At 73.9 m, the 777-300ER was the longest twin-engined airliner of its time, seating 368 in three classes with a 13,650 km range. Its two GE90-115B engines each produce 115,000 lbf — certified by Guinness as the world's most powerful commercial jet engine — with a 3.4 m fan nearly as wide as a 737 fuselage. The 777 also pioneered fly-by-wire and folding landing gear options." },
    trivia: { zh: "波音为设计777曾向8家主要航空公司发放\"设计调查问卷\"，这在当时极为罕见。777的绰号\"Triple Seven\"来自机型编号；GE90发动机测试时曾在地面试车台达到12.75万磅推力，创造了纪录。此外，波音747-8的机翼后掠设计也参考了777系列的经验。", en: "Boeing famously sent design questionnaires to eight airlines before building the 777. Nicknamed \"Triple Seven\", it set records when a GE90 test engine reached 127,500 lbf on the ground testbed. The 747-8's wing sweep design also drew on 777 experience." },
  },
  5: {
    history: { zh: "C919是中国商飞于2008年启动的大型客机项目，是国产大飞机\"三步走\"战略（运10-ARJ21-C919）的关键一步。2017年5月5日首飞，2022年12月9日交付东航全球首架，2023年5月28日完成上海至北京商业首航，标志着中国民航正式进入国产大飞机时代。", en: "The C919 is COMAC's large-airliner program launched in 2008, the key step in China's strategy of developing its own jetliners (Y-10, ARJ21, C919). It first flew on 5 May 2017, was delivered to China Eastern in December 2022, and completed its first commercial flight from Shanghai to Beijing on 28 May 2023." },
    tech: { zh: "C919采用常规布局、下单翼与翼吊双发设计，机长约38.9米，标准三舱布局载168人，航程5555公里。机身大量采用铝锂合金与复合材料，其中复合材料占比约12%。航电系统采用IMA综合模块化架构，驾驶舱配备5块大尺寸液晶屏。动力选用CFM国际LEAP-1C发动机，并预留国产长江-1000A发动机换装空间，体现自主可控的产业布局。", en: "The C919 uses a conventional layout with low wings and two underwing engines, is about 38.9 m long, seats 168 in a typical layout and flies 5,555 km. It makes extensive use of aluminium-lithium alloys and composites (about 12% by weight), features an IMA avionics architecture and five large LCD cockpit displays. It is powered by CFM LEAP-1C engines with provision for the domestic CJ-1000A." },
    trivia: { zh: "C919的机头涂装灵感源自中国国宝大熊猫，原型机首飞那天正是\"5·20\"表白日的前夕，被网友调侃为\"国产表白机\"。截至2026年，C919已开通数十条航线、通航数十座城市，并首次执飞国际商业航线，中国商飞还定下2029年实现年产能200架的目标。", en: "The C919's nose livery is inspired by the giant panda, and its first flight fell right before 20 May, a Chinese internet \"confession day\", earning it the nickname \"confession jet\". By 2026 it serves dozens of routes and cities and has flown its first international commercial route; COMAC aims for annual output of 200 by 2029." },
  },
  6: {
    history: { zh: "A320neo是空客A320系列的\"新发动机选项\"升级版，项目于2010年启动，2014年9月25日首飞，2016年1月交付汉莎航空投入运营。neo（New Engine Option）是空客应对燃油价格高企与波音737 MAX竞争的核心产品。", en: "The A320neo (New Engine Option) is Airbus's re-engined upgrade of the A320 family. Launched in 2010, it first flew on 25 September 2014 and entered service with Lufthansa in January 2016, as Airbus's answer to fuel prices and the Boeing 737 MAX." },
    tech: { zh: "A320neo可选装CFM国际LEAP-1A或普惠PW1100G-JM发动机，比上一代A320节油约15%-20%，噪声降低约50%。配备\"鲨鳍小翼\"（Sharklet）进一步优化气动效率，驾驶舱保留A320家族高度通用的电传飞控系统。A320neo最大航程约6300公里，标准两舱载165人。得益于客舱宽度优势，其经济舱座椅通常比737宽约4厘米。", en: "The A320neo offers a choice of CFM LEAP-1A or Pratt & Whitney PW1100G-JM engines, burning 15-20% less fuel and cutting noise by about 50% versus the original A320. Sharklet winglets improve aerodynamics, while the fly-by-wire cockpit stays common across the family. Range is about 6,300 km with 165 passengers in a typical two-class layout; its wider cabin gives economy seats about 4 cm more width than the 737." },
    trivia: { zh: "A320neo项目启动当天，空客就拿到了包括IndiGo航空180架在内的巨量订单，创下航空史上单日最大订单纪录。为了区分不同发动机构型，A320neo机身尾部会喷涂\"CFM\"或\"PW\"字样标识。A320家族还是全球销量最高的单通道客机家族，截至2026年累计订单已超1.8万架。", en: "On launch day the A320neo won huge orders including 180 from IndiGo, setting a record for the largest single-day order in aviation history. To distinguish engine types, airlines paint \"CFM\" or \"PW\" tags near the tail. The A320 family is the best-selling single-aisle family ever, with over 18,000 orders by 2026." },
  },
  7: {
    history: { zh: "737 MAX是波音737家族第四代产品，项目于2011年8月启动，2016年1月29日首飞，2017年投入运营。MAX项目最初为对抗空客A320neo而生，凭借更省油的发动机与改进气动设计，迅速成为波音最畅销机型，但两起致命空难令其遭遇全球停飞。", en: "The 737 MAX is the fourth generation of the Boeing 737 family, launched in August 2011, first flying on 29 January 2016 and entering service in 2017. Designed to counter the A320neo, it became Boeing's fastest-selling jet until two fatal crashes led to a worldwide grounding." },
    tech: { zh: "737 MAX 8搭载两台CFM国际LEAP-1B发动机，采用更省油的大型风扇与锯齿状短舱降噪设计，比737NG节油约14%。机尾加装\"翼梢小翼\"（Advanced Technology Winglet）提升气动效率。MAX家族引入MCAS（机动特性增强系统）辅助飞行操纵，但该系统的设计缺陷正是两次空难的导火索，波音随后对其进行了重构与安全强化。", en: "The 737 MAX 8 uses two CFM LEAP-1B engines with larger, more efficient fans and chevron nacelles for noise reduction, saving about 14% fuel versus the 737NG. Split-tip winglets improve efficiency. The family introduced MCAS to assist pitch control, but flaws in that system contributed to two crashes; Boeing redesigned and reinforced it after the grounding." },
    trivia: { zh: "737 MAX的两起空难（2018年狮航610、2019年埃塞俄比亚航空302）导致该机型在全球停飞近两年，波音为此付出了超过200亿美元的代价，并导致CEO换帅。为纪念危机后的重新认证，波音曾组织媒体试飞展示修复效果。MAX 7于2026年8月正式获得FAA认证，为家族补齐最后一块拼图。", en: "Two crashes (Lion Air 610 in 2018 and Ethiopian Airlines 302 in 2019) grounded the MAX for almost two years, costing Boeing over USD 20 billion and its CEO's job. After re-certification, Boeing hosted media flights to showcase fixes; the MAX 7 finally received FAA certification in August 2026, completing the family." },
  },
  8: {
    history: { zh: "A330是空客在A300基础上发展的双发宽体客机，1987年启动，1992年11月2日首飞，1994年交付法国航空投入运营。A330-300是家族标准载客量最大的成员，凭借高可靠性成为跨洋航线主力之一，也是全球最成功的宽体机家族之一。", en: "The A330 is Airbus's twin-engined wide-body developed from the A300. Launched in 1987, it first flew on 2 November 1992 and entered service with Air France in 1994. The A330-300 is the family's highest-capacity member, a reliable transoceanic workhorse and one of the most successful wide-body families." },
    tech: { zh: "A330-300机身长63.66米，标准三舱载277人，航程达1.18万公里。采用电传飞控技术（是空客首批全面采用电传操控的机型之一），配备两台罗尔斯·罗伊斯遄达700或GE CF6发动机。A330的玻璃驾驶舱与A320家族高度通用，飞行员可在两种机型间快速转训。其衍生型号A330neo换装遄达7000发动机后航程进一步提升。", en: "The A330-300 is 63.66 m long, seats 277 in three classes and flies 11,750 km. It was among Airbus's first fully fly-by-wire airliners, powered by Rolls-Royce Trent 700 or GE CF6 engines. Its glass cockpit is highly common with the A320 family, easing pilot cross-training; the A330neo derivative re-engined with Trent 7000 further extends range." },
    trivia: { zh: "A330与A340是\"孪生兄弟\"：两者共用机翼与机身设计，区别仅在于A340为四发。为适应远程任务，A330-300曾在2016年推出\"零燃油重量提升\"改型，货机版A330-200F则采用全球首创的\"前货舱鼻锥吊装\"装卸方式。A330还经常被改装为加油机，全球多国空军选用A330 MRTT。", en: "The A330 and A340 are siblings sharing wing and fuselage design, differing mainly in that the A340 has four engines. The A330-200F freighter pioneered front cargo-door nose loading, and many air forces operate the A330 MRTT tanker derived from the airliner." },
  },
  9: {
    history: { zh: "E-Jet E2系列是巴西航空工业公司于2013年启动的支线客机升级项目，是E-Jet家族的第三代产品。E195-E2是其中最大的型号，2017年3月29日首飞，2019年交付荷兰皇家航空旗下KLM Cityhopper投入运营，也是该家族中航程与载客量最均衡的机型。", en: "The E-Jet E2 program is Embraer's third-generation regional jet family, launched in 2013. The E195-E2, the largest variant, first flew on 29 March 2017 and entered service with KLM Cityhopper in 2019, offering the best balance of capacity and range in the family." },
    tech: { zh: "E195-E2搭载两台普惠PW1900G齿轮涡扇发动机，比上一代E195节油约24%，噪声显著降低。采用全新设计的机翼与\"香蕉形\"翼梢小翼，最大航程达4800公里，标准两舱载132人。其客舱采用2+2布局，无中间座，旅客舒适度优于同级别3+3窄体机。E2系列还是同级别中唯一配备电传飞控的支线客机。", en: "The E195-E2 is powered by two Pratt & Whitney PW1900G geared turbofans, burning about 24% less fuel than the E195 with much lower noise. A new wing with raked wingtips gives a 4,800 km range and 132 seats in a typical two-class layout; the 2+2 cabin avoids middle seats. The E2 is the only regional jet family with fly-by-wire controls." },
    trivia: { zh: "巴西航空工业公司曾是全球第三大客机制造商，E-Jet家族全球交付超过1800架，是支线市场的销量冠军。E195-E2的首发用户KLM Cityhopper以\"橙尾\"涂装闻名，而巴西人则称E-Jet为\"航空界的桑巴\"——飞行平稳又富有韵律。", en: "Embraer was once the world's third-largest airliner maker; the E-Jet family has delivered over 1,800 aircraft, leading the regional market. Launch customer KLM Cityhopper is famous for its orange tail, while Brazilians affectionately call the E-Jet \"the samba of the skies\" for its smooth, rhythmic flying." },
  },
  10: {
    history: { zh: "A220的故事始于加拿大庞巴迪的C系列项目（2008年启动，2013年首飞）。2017年10月，空客收购C系列多数股权，并于2019年将品牌更名为A220。A220-300是加长版，2015年2月27日首飞，2016年投入运营，是全球最先进的百座级客机之一。", en: "The A220 began life as Bombardier's C Series (launched 2008, first flight 2013). Airbus acquired majority control in October 2017 and rebranded it A220 in 2019. The stretched A220-300 first flew on 27 February 2015 and entered service in 2016, one of the most advanced 100-seat airliners." },
    tech: { zh: "A220-300搭载两台普惠PW1500G齿轮涡扇发动机，是同级中燃油效率最高、噪声最低的机型之一，比同级传统机型节油约20%。机身大量采用铝锂合金与复合材料，机翼采用先进空气动力学设计。标准两舱载130人，航程达6300公里，可执行跨大西洋的窄体机航线。2+3客舱布局搭配18.5英寸宽座椅，支线机也能享受宽体体验。", en: "The A220-300 uses two Pratt & Whitney PW1500G geared turbofans, among the most fuel-efficient and quietest in its class, saving about 20% fuel versus older peers. Extensive aluminium-lithium and composite use plus advanced aerodynamics give 6,300 km range with 130 seats in two classes; the 2+3 cabin with 18.5-inch seats offers wide-body comfort in a regional jet." },
    trivia: { zh: "A220前身C系列曾因波音向美国商务部投诉\"倾销\"而引发美加贸易摩擦，空客接盘后在美国莫比尔设产线化解僵局。有趣的是，A220的翼尖采用了\"斜削小翼\"设计，与空客自家A350颇为神似，被飞友戏称为\"小A350\"。A220-100的航程甚至比部分远程宽体机还长。", en: "The C Series once sparked a US-Canada trade dispute after Boeing complained of dumping; Airbus resolved it partly by building an Alabama line. Enthusiasts call the A220 the \"little A350\" because its raked wingtips resemble the larger jet, and the A220-100's range beats some long-haul wide-bodies." },
  },
  20: {
    history: { zh: "F-22\"猛禽\"源自美国空军1981年启动的先进战术战斗机（ATF）项目，旨在取代F-15。1997年9月7日首飞，2005年12月正式服役，是世界上首款量产的第五代隐身战斗机，由洛克希德·马丁与波音联合研制。", en: "The F-22 Raptor traces back to the US Air Force's Advanced Tactical Fighter (ATF) program of 1981, meant to replace the F-15. It first flew on 7 September 1997 and entered service in December 2005 as the world's first production fifth-generation stealth fighter, built by Lockheed Martin and Boeing." },
    tech: { zh: "F-22融合了超音速巡航、超机动性、超级隐身与超级态势感知\"4S\"能力，是世界上首款具备超音速巡航能力的现役战斗机。搭载两台普惠F119-PW-100发动机，单台推力约15.6吨，不开加力即可超音速巡航。其隐身设计结合雷达吸波材料与内置弹舱，正面雷达反射截面仅相当于一枚弹珠。", en: "The F-22 combines supercruise, supermaneuverability, super stealth and super situational awareness — the four \"S\" capabilities — and is the first operational fighter able to cruise supersonically. Its two Pratt & Whitney F119-PW-100 engines each produce about 15.6 tonnes of thrust without afterburner; stealth shaping, RAM coatings and internal bays keep its frontal radar cross-section about the size of a marble." },
    trivia: { zh: "F-22因造价高昂（单机约1.4亿美元）且冷战威胁消退，产量从原计划的750架被砍至187架，生产线于2011年关闭。美国国会曾立法禁止F-22出口，使其成为\"只供美军\"的传奇机型。2023年，一架F-22曾在阿拉斯加附近击落一个高空侦察气球，成为其首个\"实战战果\"。", en: "With a price tag of about USD 140 million each and the Cold War threat receding, F-22 production was cut from 750 planned aircraft to 187, and the line closed in 2011. Congress banned exports, making it a US-only legend. In 2023 an F-22 shot down a high-altitude surveillance balloon over Alaska — its first air-to-air kill." },
  },
  21: {
    history: { zh: "歼-20\"威龙\"是中国成飞研制的第五代隐身战斗机，项目于2011年1月11日实现首飞——这一天恰逢美国国防部长盖茨访华，外界普遍解读为\"献礼\"。歼-20于2017年正式列装空军，2021年首次在珠海航展公开展示，是中国航空工业从追赶迈向并跑的标志性装备。", en: "The J-20 \"Mighty Dragon\" is Chengdu Aircraft's fifth-generation stealth fighter. Its first flight on 11 January 2011 coincided with US Defense Secretary Gates's visit to China, widely seen as a pointed debut. It entered PLAAF service in 2017, debuted publicly at Zhuhai in 2021, and symbolises China's rise in fighter aviation." },
    tech: { zh: "歼-20采用鸭式气动布局与菱形机头设计，兼顾隐身与超音速性能，机长约21.2米。早期批次装备俄制AL-31F发动机，后期换装国产WS-10C\"太行\"发动机，未来将换装目标发动机WS-15实现完整超音速巡航能力。其机腹主弹舱可挂载多枚中距空空导弹，侧弹舱则专门装载近距格斗弹，实现\"隐身+火力\"平衡。", en: "The J-20 uses a canard-delta layout with a faceted nose for stealth and supersonic performance, about 21.2 m long. Early batches used Russian AL-31F engines; later ones use the domestic WS-10C \"Taihang\", with the WS-15 planned for full supercruise. A large belly bay carries medium-range AAMs while side bays hold short-range missiles, balancing stealth and firepower." },
    trivia: { zh: "歼-20首飞消息公布后，全球军事媒体为之震动，西方将其比作\"中国版F-22\"。由于保密要求，歼-20的许多性能数据至今仍是猜测对象。2022年珠海航展上，歼-20首次以\"双机对冲+垂直爬升\"动作进行飞行表演，其机动性让观众惊叹，也让\"威龙\"的绰号更加名副其实。", en: "News of the J-20's first flight stunned military observers worldwide, with Western media dubbing it \"China's F-22\". Many performance figures remain classified and speculative. At Zhuhai 2022, J-20s wowed crowds with head-on passes and vertical climbs, living up to the \"Mighty Dragon\" name." },
  },
  22: {
    history: { zh: "B-2\"幽灵\"隐身战略轰炸机是美国空军冷战后期\"先进技术轰炸机\"（ATB）项目的成果，由诺斯罗普·格鲁曼研制，1989年7月17日首飞，1997年服役。B-2是世界上最昂贵的飞机之一，单机造价高达约24亿美元，曾被称为\"会飞的黄金\"。", en: "The B-2 Spirit stealth strategic bomber came from the US Air Force's Advanced Technology Bomber (ATB) program, built by Northrop Grumman. It first flew on 17 July 1989 and entered service in 1997. With a unit cost around USD 2.4 billion, it is among the most expensive aircraft ever built, nicknamed \"flying gold\"." },
    tech: { zh: "B-2采用独特的飞翼布局（无尾翼、无垂尾），通过翼身融合设计将雷达反射降至最低，雷达反射截面与一只鸟相当。搭载四台GE F118-GE-100无加力涡扇发动机，可在不加油情况下飞行约1.1万公里，经空中加油后航程可达全球任意目标。其武器舱可挂载核炸弹与常规精确制导弹药，具备\"全球到达、全球摧毁\"能力。", en: "The B-2's tailless flying-wing design blends wings and fuselage to minimise radar reflection — roughly the signature of a bird. Four GE F118-GE-100 non-afterburning turbofans give about 11,000 km unrefuelled range, extended worldwide with aerial refuelling. Internal bays carry nuclear and precision conventional weapons, enabling global reach and strike." },
    trivia: { zh: "B-2机队仅量产21架，其中一架（\"堪萨斯幽灵\"号）2008年在关岛起飞时因传感器进水失事坠毁，损失惨重。B-2每次任务后都需在恒温恒湿机库中维护其隐身涂层，维护成本极高。2022年，美国公布下一代隐身轰炸机B-21\"突袭者\"，将逐步取代B-2。", en: "Only 21 B-2s were built; one, the \"Spirit of Kansas\", was destroyed in a 2008 takeoff crash in Guam. Its stealth coatings require hangar maintenance in climate-controlled conditions at huge cost. In 2022 the USAF unveiled the B-21 Raider as the B-2's eventual successor." },
  },
  23: {
    history: { zh: "C-17\"环球霸王III\"是美国麦克唐纳·道格拉斯（后并入波音）研制的战略战术运输机，1981年开始设计，1991年9月15日首飞，1995年服役。C-17旨在同时取代C-141战略运输机与C-130战术运输机，实现\"战略投送、战术使用\"的兼顾。", en: "The C-17 Globemaster III is a strategic/tactical transport developed by McDonnell Douglas (later Boeing), designed from 1981, first flying on 15 September 1991 and entering service in 1995. It was meant to replace both the C-141 strategic and C-130 tactical transports, combining strategic reach with tactical flexibility." },
    tech: { zh: "C-17最大起飞重量达265吨，可运载77吨货物或102名伞兵，航程约1.04万公里。具备短距起降能力，可在约900米长的简易跑道起降，并支持反向推力让飞机在跑道上倒车。机尾采用T形尾翼与后掠上单翼，货舱可并排装载两辆装甲车或一架阿帕奇直升机，尾部跳板可空中投放物资。", en: "With a 265-tonne MTOW, the C-17 carries up to 77 tonnes of cargo or 102 paratroopers over about 10,400 km. It can operate from roughly 900 m semi-prepared runways and even reverse on the runway using thrust reversers. The T-tail and high swept wing allow a cargo hold that fits two armoured vehicles side by side or an Apache helicopter, with an airdrop ramp." },
    trivia: { zh: "C-17的绰号\"环球霸王\"源自二战传奇运输机C-54；美军士兵则昵称它为\"驮马\"（The Mule），因为它在历次人道救援与战争中任劳任怨。2008年汶川地震后，多国C-17曾向成都运送救援物资。C-17生产于2015年收官，全球共交付279架。", en: "The C-17's \"Globemaster\" name echoes the WWII-era C-54 transport. Troops nicknamed it \"The Mule\" for its tireless work in wars and humanitarian missions; after the 2008 Wenchuan earthquake, several nations flew C-17s of relief supplies into Chengdu. Production ended in 2015 after 279 deliveries." },
  },
  24: {
    history: { zh: "运-20\"鲲鹏\"是中国自主研发的大型运输机，由中航西飞研制，2007年立项，2013年1月26日首飞，2016年正式列装。运-20的诞生填补了中国战略运输力量的空白，是\"大飞机三剑客\"（运-20、C919、AG600）之一。", en: "The Y-20 \"Kunpeng\" is China's domestically developed large transport aircraft built by AVIC Xi'an. The program began in 2007, first flew on 26 January 2013 and entered service in 2016, filling China's strategic airlift gap. It is one of China's \"three great aircraft\" (with the C919 and AG600)." },
    tech: { zh: "运-20采用常规布局、上单翼与T形尾翼设计，机长47米，最大起飞重量220吨，最大载重约66吨，航程约7800公里。机体大量采用大型整体壁板与复合材料，降低结构重量。动力初期使用俄制D-30KP-2发动机，后续批次换装国产WS-20大涵道比涡扇，油耗与推力显著改善，未来还规划了加油机、预警机等衍生型号。", en: "The Y-20 uses a conventional layout with a high wing and T-tail; it is 47 m long, with a 220-tonne MTOW, about 66 tonnes of payload and 7,800 km range. Large integral panels and composites lighten the structure. Early batches used Russian D-30KP-2 engines; later ones switch to the domestic WS-20 high-bypass turbofan, with tanker and AWACS derivatives planned." },
    trivia: { zh: "运-20的绰号\"鲲鹏\"取自《庄子·逍遥游》\"鲲之大，不知其几千里也；化而为鸟，其名为鹏\"，寓意大国重器展翅高飞。2020年新冠疫情暴发初期，运-20首次执行跨国运输任务，向多国运送抗疫物资，被网友亲切称为\"胖妞\"。2022年运-20还首次参加欧洲航展，亮相国际舞台。", en: "The Y-20's name \"Kunpeng\" comes from Zhuangzi's fable of a giant mythical bird, symbolising China's aerospace rise. During the early COVID outbreak in 2020 it made its first overseas missions delivering supplies, earning the affectionate nickname \"Chubby Girl\" among netizens. It also flew to a European airshow for the first time in 2022." },
  },
  25: {
    history: { zh: "AH-64\"阿帕奇\"是美国休斯直升机公司（后并入波音）研制的重型武装直升机，1975年9月30日首飞，1986年服役。它诞生于美军\"先进武装直升机\"（AAH）项目，旨在对抗华约装甲洪流，海湾战争中的表现令其成为\"坦克杀手\"的代名词。", en: "The AH-64 Apache is a heavy attack helicopter developed by Hughes Helicopters (later Boeing), first flying on 30 September 1975 and entering service in 1986. Born from the US Army's Advanced Attack Helicopter (AAH) program to counter Warsaw Pact armour, its Gulf War performance made it the archetypal \"tank killer\"." },
    tech: { zh: "阿帕奇搭载两台GE T700涡轴发动机，最大速度约293公里/小时。机鼻下方配备30毫米链式机关炮（备弹1200发），短翼挂架可携带地狱火反坦克导弹、火箭巢等武器，一次出击可摧毁一个装甲连。其目标获取与夜视系统（TADS/PNVS）可在夜间与恶劣天气下低空突防，\"长弓\"型号更配备毫米波雷达，可同时攻击16个目标。", en: "The Apache is powered by two GE T700 turboshafts, topping out around 293 km/h. A 30 mm chain gun sits under the nose, while stub wings carry Hellfire missiles and rocket pods — enough to destroy an armoured company in one sortie. The TADS/PNVS sensor suite allows night and adverse-weather low-level attack; the \"Longbow\" radar version can engage up to 16 targets simultaneously." },
    trivia: { zh: "阿帕奇的绰号源自北美原住民阿帕奇族，美军所有武装直升机都以美洲原住民部落命名（如黑鹰、奇努克）。1989年美军入侵巴拿马时，阿帕奇在\"正义事业\"行动中完成首战；海湾战争期间，阿帕奇首战即摧毁伊拉克两座预警雷达站，为联军轰炸机开辟了\"隐身走廊\"。", en: "The Apache is named after the Native American tribe; US Army helicopters are traditionally named after tribes (Black Hawk, Chinook, etc.). It saw combat first in Panama in 1989, and in the Gulf War led the opening strike by knocking out two Iraqi early-warning radars, opening a \"stealth corridor\" for the coalition air campaign." },
  },
  26: {
    history: { zh: "波音747-8是747系列最新一代，项目于2005年启动，2010年2月8日首飞，2011年交付汉莎航空投入运营。747-8分为客机版（-8I）与货机版（-8F），其设计融合了787的先进技术，是\"空中女王\"的终极进化。", en: "The 747-8 is the latest generation of the 747 family. Launched in 2005, it first flew on 8 February 2010 and entered service with Lufthansa in 2011. Offered as the -8I passenger and -8F freighter, it incorporates 787-derived technology as the ultimate evolution of the \"Queen of the Skies\"." },
    tech: { zh: "747-8机身加长至76.25米，是当时全球最长的客机。搭载四台GE GEnx-2B67发动机，比747-400节油约16%，噪声更低。采用787式锯齿形发动机短舱、翼梢小翼与全新机翼设计，最大起飞重量达447.7吨，标准四舱载410人，航程约1.48万公里。上层客舱进一步加长，可增设更多商务舱或休息区。", en: "At 76.25 m the 747-8 was the world's longest airliner when introduced. Four GE GEnx-2B67 engines save about 16% fuel versus the 747-400 with lower noise. Chevron nacelles, raked wingtips and a new wing give a 447.7-tonne MTOW; typical four-class seating is 410 with about 14,816 km range, and the extended upper deck adds premium space." },
    trivia: { zh: "747-8的机头保留了747标志性的\"驼峰\"上层客舱，但驾驶舱重新设计为玻璃座舱，并采用与787相同的舷窗风格。美国总统专机\"空军一号\"的新一代（VC-25B）正是基于747-8建造，预计2027年前后交付。由于四发客机市场萎缩，波音已于2023年交付最后一架747-8F，747家族就此收官。", en: "The 747-8 keeps the iconic hump, but with a modern glass cockpit and 787-style windows. The next Air Force One (VC-25B) is being built on the 747-8 and is expected around 2027. With the quad-jet market shrinking, Boeing delivered the final 747-8F in 2023, ending the 747 line." },
  },
  27: {
    history: { zh: "波音707是世界上第一款成功的喷气式客机之一，源自波音1952年自筹资金研制的367-80（\"Dash 80\"）原型机。707-120是707的第一个生产型号，1957年12月20日首飞，1958年10月由泛美航空投入跨大西洋航线，开启了全球喷气式民航时代。", en: "The Boeing 707 is one of the world's first successful jet airliners, evolved from Boeing's privately funded 367-80 (\"Dash 80\") prototype of 1952. The 707-120, the first production variant, first flew on 20 December 1957 and entered transatlantic service with Pan Am in October 1958, opening the jet age." },
    tech: { zh: "707-120机身长44.22米，标准布局载140人，搭载四台普惠JT3C涡喷发动机，巡航速度0.82马赫，航程约5000公里。采用后掠翼（35度）设计以提升高速性能，机翼下挂载发动机吊舱。707的机体设计直接衍生出军用KC-135加油机，两者共用大量结构件。", en: "The 707-120 was 44.22 m long, seating about 140, powered by four Pratt & Whitney JT3C turbojets with a 0.82 Mach cruise and about 5,000 km range. Its 35-degree swept wing enabled high-speed flight, with engines in underwing pods. The airframe also spawned the military KC-135 tanker, sharing much of the structure." },
    trivia: { zh: "707的研发是波音的一场豪赌：公司在没有订单的情况下投入1600万美元（相当于今天的上亿美元）研制原型机，险些破产。传说1955年8月7日，试飞员Tex Johnston在华盛顿湖上空驾驶Dash 80做了一整圈桶滚机动，震惊波音高层与观众，也成就了航空史上最著名的\"违规表演\"之一。", en: "The 707 was a gamble: Boeing spent USD 16 million (over USD 100 million today) on the prototype with no orders, nearly bankrupting itself. Legend has it that test pilot Tex Johnston barrel-rolled the Dash 80 over Lake Washington on 7 August 1955, shocking Boeing executives and spectators in one of aviation's most famous \"unauthorised\" stunts." },
  },
  28: {
    history: { zh: "707-320是707系列的远程增程版，1959年1月11日首飞，同年投入泛美航空跨太平洋航线。相比-120，-320加长了机身并增大了翼展与载油量，航程大幅提升，成为第一款能稳定执飞跨太平洋航线的喷气式客机。", en: "The 707-320 is the long-range version of the 707 family, first flying on 11 January 1959 and entering trans-Pacific service with Pan Am the same year. Compared with the -120 it featured a longer fuselage, greater wingspan and fuel capacity, becoming the first jetliner able to fly trans-Pacific routes reliably." },
    tech: { zh: "707-320机身长46.61米，载141人，换装推力更大的普惠JT4A或JT3D发动机。其翼展从-120的39.9米增至44.4米，最大起飞重量151吨，航程达9300公里，可覆盖洛杉矶至东京航线。后期-320B/C型号换装低油耗JT3D涡扇发动机，是707系列产量最大的型号。", en: "The 707-320 stretched to 46.61 m, seating 141, with uprated Pratt & Whitney JT4A or JT3D engines. Wingspan grew from 39.9 m to 44.4 m, MTOW to 151 tonnes, and range to about 9,300 km, covering Los Angeles-Tokyo. Later -320B/C models used fuel-efficient JT3D turbofans and became the best-selling 707 variants." },
    trivia: { zh: "707的远程型号奠定了\"跨洋干线客机\"的竞争格局，也直接刺激了欧洲各国联合研制空客。美国总统专机\"空军一号\"长期使用707平台（VC-137系列），约翰·肯尼迪是第一位乘坐喷气式专机的美国总统。中国空军也曾引进707作为专机与试验平台。", en: "The 707's long-range success reshaped global trunk routes and helped spur European cooperation that led to Airbus. Air Force One long used the 707 platform (VC-137), and John F. Kennedy was the first US president to fly on a jet. China's air force also operated 707s as VIP transports and testbeds." },
  },
  29: {
    history: { zh: "波音727是波音研制的三发窄体客机，1963年2月9日首飞，1964年由东方航空投入运营。727-100是初始型号，设计目标是在较短跑道上执行中短程航线，同时具备出色的高原与高温性能，是波音早期最成功的机型之一。", en: "The Boeing 727 is a tri-jet narrow-body airliner; it first flew on 9 February 1963 and entered service with Eastern Air Lines in 1964. The 727-100, the original model, was designed to operate from shorter runways on medium routes with excellent hot-and-high performance, becoming one of Boeing's early successes." },
    tech: { zh: "727-100机身长40.59米，载106人，搭载三台普惠JT8D涡扇发动机，其中一台安装在机尾进气道上方的\"S型进气道\"内，这种布局使机尾显得高耸，也成为727的标志性外观。采用后掠翼与机翼增升装置，起降性能优异，可在当时的小型机场运营，航程约3500公里。", en: "The 727-100 was 40.59 m long, seating 106, with three Pratt & Whitney JT8D turbofans — the middle one fed by an S-duct inlet above the tail, giving the jet its distinctive tall tail. Swept wings and powerful high-lift devices gave short-field capability for small airports, with about 3,500 km range." },
    trivia: { zh: "727是波音首款产量破千的客机（共生产1832架），曾被誉为\"空中三剑客\"。其独特的机尾S形进气道让维修人员必须爬上机背才能检修中置发动机。727退役后，许多飞机被改造成餐厅、旅馆甚至教堂——德国一架727被改造成\"机场酒店\"至今仍在运营。", en: "The 727 was Boeing's first jetliner to exceed 1,000 units (1,832 built). Its S-duct meant mechanics had to climb atop the fuselage to service the middle engine. After retirement, many 727s were converted into restaurants, hotels and even a church — one in Germany still operates as an \"airport hotel\"." },
  },
  30: {
    history: { zh: "727-200是727系列的加长版，1967年7月27日首飞，同年交付东北航空投入运营。相比-100，-200机身加长约6米，载客量显著提升，成为727家族产量最大、运营最广的型号，也是20世纪七八十年代全球中短程航线的绝对主力。", en: "The 727-200 is the stretched 727, first flying on 27 July 1967 and entering service with Northeast Airlines that year. About 6 m longer than the -100, it carried many more passengers and became the best-selling and most widely operated 727, dominating short-medium haul routes in the 1970s-80s." },
    tech: { zh: "727-200机身长46.69米，标准布局载145人，最大载客可达189人。搭载三台普惠JT8D-9/15/17涡扇发动机，推力更大，最大起飞重量95吨，航程约4800公里。后期\"先进型\"（Advanced）换装静音发动机与改进航电，延长了使用寿命。", en: "The 727-200 was 46.69 m long, seating 145 typically and up to 189. Its three uprated Pratt & Whitney JT8D-9/15/17 turbofans gave 95 tonnes MTOW and about 4,800 km range. Later \"Advanced\" versions added quieter engines and improved avionics, extending service life." },
    trivia: { zh: "727-200曾是全球产量最高的喷气式客机型号之一，直到被波音737超越。由于三发布局油耗高，随着双发延程飞行（ETOPS）标准放宽，727逐步被737与A320取代。中国民航也曾大量运营727-200，直到20世纪90年代才逐步退役。", en: "The 727-200 was once one of the most produced jetliners until the 737 overtook it. Its tri-jet fuel burn and relaxed ETOPS rules let twins replace it; China's airlines operated many 727-200s until the 1990s." },
  },
  31: {
    history: { zh: "波音737是全球销量最高的客机家族，其传奇始于737-100。1964年波音启动项目，1967年4月9日首飞，1968年交付汉莎航空投入运营——汉莎因此成为737的启动用户。737-100是家族中最短的型号，仅生产30架。", en: "The Boeing 737, the best-selling airliner family ever, began with the 737-100. Boeing launched the program in 1964; it first flew on 9 April 1967 and entered service with Lufthansa in 1968, making Lufthansa the launch customer. The -100 was the shortest variant, with only 30 built." },
    tech: { zh: "737-100机身长28.63米，标准布局载85人，搭载两台普惠JT8D涡扇发动机。采用翼下吊舱式双发布局、下单翼与T形尾翼设计，机翼前缘采用全翼展缝翼。为适应短跑道起降，737设计了独特的\"肥\"发动机短舱与贴近地面的低矮起落架，这一外观特征延续至今。", en: "The 737-100 was 28.63 m long, seating 85, with two Pratt & Whitney JT8D turbofans in underwing pods, a low wing and T-tail. Full-span leading-edge slats aided short-field performance. The distinctive flattened engine nacelles and low landing gear, designed to keep the jets low to the ground, remain 737 hallmarks today." },
    trivia: { zh: "737-100的\"最小身材\"让它几乎没有市场，波音随即推出加长版-200。有趣的是，汉莎航空为感谢其启动用户身份，后来还专门为737-100举办过告别飞行。由于数量稀少，737-100如今成为航空博物馆的稀客，NASA也曾将一架737-100改装为训练与研究平台。", en: "The tiny -100 found few buyers, prompting Boeing to develop the stretched -200. Lufthansa later staged special farewell flights for its 737-100s; with so few built, survivors are museum rarities, and NASA converted one into a training and research platform." },
  },
  32: {
    history: { zh: "737-200是737家族的第二个型号，1967年8月8日首飞，1968年交付联合航空投入运营。相比-100，-200机身加长约1.9米，载客量提升，成为737家族真正打开市场的功臣，也是20世纪七八十年代全球最成功的窄体客机之一。", en: "The 737-200, the second 737 variant, first flew on 8 August 1967 and entered service with United Airlines in 1968. About 1.9 m longer than the -100, it carried more passengers and was the model that truly launched the family, among the most successful narrow-bodies of the 1970s-80s." },
    tech: { zh: "737-200机身长30.53米，标准布局载115人，最大载客130人。搭载两台普惠JT8D涡扇发动机，最大起飞重量52.4吨，航程约4200公里。后期型号可选装反推装置与改进型发动机（JT8D-17），并推出\"先进型\"（Advanced）版本增强航程与载荷，货机改型也广泛用于支线货运。", en: "The 737-200 was 30.53 m long, seating 115-130. Its two Pratt & Whitney JT8D turbofans gave 52.4 tonnes MTOW and about 4,200 km range. Later \"Advanced\" variants added thrust reversers, stronger engines and more range, while freight conversions served regional cargo fleets." },
    trivia: { zh: "737-200是737家族中产量最大的早期型号（共1115架），直到新一代737经典型（Classic）出现。它曾服务于全球上百家航空公司，中国民航早年也大量引进。如今737-200仍在加拿大、非洲等地作为货运与灭火飞机服役，被称为\"长寿老兵\"。", en: "With 1,115 built, the -200 was the most numerous early 737 until the Classic series. It served over a hundred airlines worldwide, including many in China. Survivors still fly as cargo and firefighting aircraft in Canada and Africa — true old-timers." },
  },
  33: {
    history: { zh: "波音747是全球首款宽体客机，1966年波音在输掉美军大型运输机竞标后，将其技术积累转向民用，推出\"空中女王\"。747-100是初始型号，1969年2月9日首飞，1970年1月由泛美航空投入纽约至伦敦航线。其双层客舱与巨大尺寸震惊世界，也奠定了波音在宽体机市场的统治地位。", en: "The Boeing 747, the world's first wide-body, was born when Boeing lost the US military's big transport contest in 1966 and redirected the technology to civil aviation. The 747-100 first flew on 9 February 1969 and entered New York-London service with Pan Am in January 1970. Its double deck and sheer size stunned the world and secured Boeing's wide-body dominance." },
    tech: { zh: "747-100机身长70.66米，上层客舱较短（仅覆盖机头至翼根前段），标准布局载366人，高密度可达452人。搭载四台普惠JT9D涡扇发动机，最大起飞重量333吨，航程约8560公里。其机翼后掠37度，机身直径达6.5米，经济舱每排可布置10座。747还是首款采用\"双通道+双层\"客舱布局的客机。", en: "The 747-100 was 70.66 m long with a short upper deck, seating 366 typically and up to 452. Four Pratt & Whitney JT9D turbofans gave 333 tonnes MTOW and about 8,560 km range. With a 6.5 m fuselage diameter and 37-degree wing sweep, it was the first twin-aisle, double-deck airliner, with 10-abreast economy seating." },
    trivia: { zh: "747的诞生源于泛美航空1965年向波音提出的\"比707大一倍\"的构想。为满足适航要求，747的驾驶舱被抬高到上层——这个\"驼峰\"反而成了它最标志性的外观。波音为生产747建造了全球最大的厂房——埃弗雷特工厂，如今该工厂的屋顶面积相当于75个足球场。", en: "The 747 came from Pan Am's 1965 request for a jet \"double the size of the 707\". Certification rules forced the cockpit onto the upper deck, creating the iconic hump. Boeing built the world's largest building by volume, the Everett factory, to produce it — its roof area equals about 75 football fields." },
  },
  34: {
    history: { zh: "747-200是747家族的第二代型号，1970年10月11日首飞，1971年交付投入运营。相比-100，-200换装推力更大的发动机并提高最大起飞重量，航程大幅提升，成为首款能稳定执飞跨太平洋航线的宽体客机，也广泛用于政要专机。", en: "The 747-200, the second 747 generation, first flew on 11 October 1970 and entered service in 1971. With more powerful engines and higher MTOW, it gained much greater range, becoming the first wide-body to fly trans-Pacific routes reliably and a favourite for heads of state." },
    tech: { zh: "747-200机身长70.66米，载366人，可选装普惠JT9D、GE CF6-50或罗尔斯·罗伊斯RB211三种发动机，这是747家族首次实现\"三选一\"动力配置。最大起飞重量378吨，航程达1.27万公里，可直飞东京至伦敦。747-200还衍生出多种改型：客机、客货混装（Combi）、纯货机以及\"特殊任务机\"。", en: "The 747-200 was 70.66 m long, seating 366, offered with a choice of Pratt & Whitney JT9D, GE CF6-50 or Rolls-Royce RB211 engines — the first 747 to offer three powerplant options. With 378 tonnes MTOW and 12,700 km range, it could fly Tokyo-London nonstop. Variants included passenger, Combi, freighter and special-mission aircraft." },
    trivia: { zh: "747-200是各国元首专机的常客：美国的\"空军一号\"、日本的政府专机等都曾使用该型号。中国民航在20世纪80年代引进747-200，用于国际航线与专机任务。1991年，中国空军的一架747-200改装机还承担过\"空中加油机试验\"等特殊使命。", en: "The 747-200 served as VIP transport for many nations, including US Air Force One and Japanese government aircraft. CAAC/China's airlines acquired 747-200s in the 1980s for international routes and special missions, and a Chinese-modified 747-200 even supported tanker trials in 1991." },
  },
  35: {
    history: { zh: "747-SP（Special Performance）是波音为应对远程航线竞争而推出的\"缩短机身+超长航程\"型号，1975年7月4日首飞，1976年由泛美航空投入运营。它通过缩短机身、减轻重量，换取跨太平洋等超远程直飞能力，填补了747-200与707之间的市场空白。", en: "The 747-SP (Special Performance) was Boeing's shortened-fuselage, ultra-long-range 747, first flying on 4 July 1975 and entering service with Pan Am in 1976. By cutting length and weight it gained extreme range for nonstop trans-Pacific flights, filling the gap between the 747-200 and the 707." },
    tech: { zh: "747-SP机身长56.31米，比标准747短约14米，载276人，但最大航程高达1.54万公里，是当时航程最远的客机之一。其机翼、垂尾与发动机沿袭747-200，但机身缩短后飞行更灵活，爬升率更高，高空巡航性能优异。747-SP也是少数能轻松爬升至1.3万米以上的民航客机。", en: "At 56.31 m, the 747-SP was about 14 m shorter than standard 747s, seating 276 but flying up to 15,400 km — among the longest-range airliners of its era. Sharing 747-200 wings, tail and engines, its lighter airframe made it nimble with excellent climb and high-altitude cruise; few airliners topped 13,000 m as easily." },
    trivia: { zh: "747-SP仅生产45架，数量稀少，如今已成\"稀有动物\"。NASA曾将一架747-SP改装成\"索菲亚\"（SOFIA）机载红外天文台，机腹开了一扇巨型舱门搭载2.5米反射望远镜，在1.3万米高空观测宇宙，服役至2022年。中国民航也曾运营过747-SP执行国际航线。", en: "Only 45 747-SPs were built, making them rarities today. NASA converted one into SOFIA, the Stratospheric Observatory for Infrared Astronomy, fitting a 2.5 m telescope behind a huge fuselage door to observe the cosmos from 13,000 m until 2022. CAAC also operated 747-SPs on international routes." },
  },
  36: {
    history: { zh: "747-300是747家族的第二代加长型号，1982年10月5日首飞，1983年交付瑞士航空投入运营。相比-200，-300最大的变化是将上层客舱大幅加长（延伸至翼根后方），载客量显著提升，是747家族\"双层客舱\"特征的成熟定型。", en: "The 747-300, the second stretched 747, first flew on 5 October 1982 and entered service with Swissair in 1983. Its key change was extending the upper deck back past the wing root, markedly increasing capacity and maturing the 747's double-deck identity." },
    tech: { zh: "747-300机身长70.66米，标准布局载400人，高密度可达496人。上层客舱加长后，经济舱也从下层延伸至上层的后段，形成真正的\"全双层\"客舱。搭载与-200相同的发动机选项（普惠JT9D、GE CF6、罗尔斯·罗伊斯RB211），最大起飞重量378吨，航程约1.1万公里。747-300还是747家族首款采用数字式发动机控制的型号之一。", en: "The 747-300 was 70.66 m long, seating 400-496. The stretched upper deck let economy seating extend upstairs, creating a true double-deck cabin. Engine options matched the -200 (JT9D, CF6 or RB211) with 378 tonnes MTOW and about 11,000 km range; it also introduced digital engine controls." },
    trivia: { zh: "747-300是747家族中产量较少的型号（共81架），因为推出不久后波音就启动了下一代-400的研发。747-300最著名的用户之一是日本航空（JAL），其高密度布局让\"双层飞机\"成为日本旅客的集体记忆。如今绝大多数747-300已退役拆解，极少数作为货机仍在飞行。", en: "With only 81 built, the 747-300 was a transitional model, soon superseded by the -400. Japan Airlines was a prominent operator, making the double-decker a collective memory for Japanese travellers. Most -300s are now retired or scrapped, with a handful still flying as freighters." },
  },
  37: {
    history: { zh: "A300是空客公司成立后研制的第一款飞机，也是全球首款双发宽体客机。A300B2是A300的初始生产型号，1972年10月28日首飞，1974年5月由法国航空投入运营。它的成功不仅奠定了空客的生存基础，也证明了两发宽体机在跨洋航线上的可行性。", en: "The A300 is the first aircraft built by Airbus and the world's first twin-engined wide-body. The A300B2, the initial production version, first flew on 28 October 1972 and entered service with Air France in May 1974. Its success secured Airbus's survival and proved twin-engined wide-bodies viable on transoceanic routes." },
    tech: { zh: "A300B2机身长53.62米，标准布局载270人，搭载两台GE CF6-50C或普惠JT9D涡扇发动机，最大起飞重量137吨，航程约3400公里。采用双发翼吊布局、宽体机身（直径5.64米）与超临界机翼设计，经济性优于同期四发客机。其电传飞控与二人制驾驶舱设计也为后续空客机型奠定了基础。", en: "The A300B2 was 53.62 m long, seating 270, powered by two GE CF6-50C or Pratt & Whitney JT9D turbofans with 137 tonnes MTOW and about 3,400 km range. Its twin-pod layout, wide fuselage (5.64 m diameter) and supercritical wing delivered better economics than four-engined rivals, and its two-crew cockpit set the pattern for later Airbus jets." },
    trivia: { zh: "A300项目初期几乎夭折：1972年首飞后订单寥寥，空客一度面临解散危机。幸运的是，1975年法国航空等客户的订单让项目起死回生。A300还被戏称为\"欧洲联合的空中纪念碑\"——它由法国、德国、英国、西班牙四国联合制造，是欧洲航空工业一体化的起点。", en: "The A300 nearly died young: after its 1972 first flight, orders were scarce and Airbus faced dissolution. Orders from Air France and others in 1975 rescued the program. Dubbed \"Europe's flying monument to cooperation\", it was built by France, Germany, Britain and Spain, kick-starting European aerospace integration." },
  },
  38: {
    history: { zh: "A300B4是A300系列的加长航程型号，1974年12月26日首飞，1975年交付德国汉莎航空投入运营。相比B2，B4增加了中央油箱并提高了最大起飞重量，航程大幅提升，让A300从\"短程宽体\"升级为真正的中远程宽体客机。", en: "The A300B4 is the longer-range A300, first flying on 26 December 1974 and entering service with Lufthansa in 1975. By adding a centre fuel tank and raising MTOW, the B4 dramatically extended range, transforming the A300 from a short-haul wide-body into a true medium-to-long-haul type." },
    tech: { zh: "A300B4机身长53.62米，载270人，搭载两台GE CF6-50C或普惠JT9D涡扇发动机，最大起飞重量165吨，航程约5300公里，可覆盖欧洲至中东、亚洲航线。B4还衍生出A300B4-600（后期称A300-600）等改进型号，换装数字式驾驶舱与更先进发动机，成为空客首款实现\"二人制\"玻璃座舱的量产宽体机。", en: "The A300B4 was 53.62 m long, seating 270, with two GE CF6-50C or Pratt & Whitney JT9D engines, 165 tonnes MTOW and about 5,300 km range covering Europe-Middle East and Asia. Improved A300B4-600 (later A300-600) variants added a two-crew glass cockpit and newer engines, Airbus's first production wide-body with that layout." },
    trivia: { zh: "A300B4的\"超远程\"能力催生了著名的ETOPS概念：美国联邦航空局正是基于A300等双发飞机的优异可靠性，逐步放宽双发客机跨洋飞行的限制。A300系列还曾广泛用作货机与\"白色工程\"试验平台，如今仍在飞行的多为货机改型。", en: "The A300B4's capabilities helped birth ETOPS: the FAA progressively relaxed transoceanic rules for twins based on the A300's reliability record. Many A300s ended their lives as freighters or testbeds; survivors today are mostly cargo conversions." },
  },
};


(function() {
  try {
    // 恢复 i18n
    var savedI18n = JSON.parse(localStorage.getItem('custom_i18n') || '{}');
    if (typeof savedI18n === 'object') {
      Object.keys(savedI18n).forEach(function(k) {
        if (savedI18n[k].zh) i18n.zh[k] = savedI18n[k].zh;
      });
    }
    // 加载自定义机型
    var custom = JSON.parse(localStorage.getItem('custom_aircrafts') || '[]');
    _customIdCounter = 100;
    if (custom.length) {
      // 过滤损坏数据：必须有 id 和 specs
      custom = custom.filter(function(a) { return a.id != null && a.specs != null; });
      custom.forEach(function(a) { a.slug = ''; a._custom = true; });
      [].push.apply(aircrafts, custom);
      custom.forEach(function(a) { if (a.id >= _customIdCounter) _customIdCounter = a.id + 1; });
      // 恢复自定义机型的生产年份
      custom.forEach(function(a) { if (a.prodDate) prodYearLookup['' + a.id] = a.prodDate; });
      // Auto-fill prodDate for Boeing 727
      var patched = false;
      custom.forEach(function(a) { if (a.name === 'Boeing 727' && !a.prodDate) { a.prodDate = '1964'; patched = true; } });
      if (patched) { localStorage.setItem('custom_aircrafts', JSON.stringify(custom)); }
      custom.forEach(function(a) { if (a.prodDate) prodYearLookup['' + a.id] = a.prodDate; });
    }
  } catch(e) {}
})();

let collection = new Set(JSON.parse(localStorage.getItem('aviation_collection') || '[]'));
let currentFilter = 'all';
let currentCountry = 'all';
let currentMapCountry = null; // 地图筛选：按飞机制造国，与currentCountry（航司所在国）独立
let currentAirline = null;
let searchQuery = '';
let sortBy = 'speed';
let sortDir = 'asc';
let userSetSort = false;
let compareSet = new Set();
let _skipHashHandler = false; // P2: guard against hashchange loops
var _pageScrollY = 0;
var _renderCardsToken = 0;
function saveScrollState() {
  _pageScrollY = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
}
function restoreScrollState() {
  var y = _pageScrollY;
  requestAnimationFrame(function() {
    window.scrollTo(0, y);
  });
}

function getAirlineCountries() {
  const countries = new Set();
  aircrafts.forEach(a => {
    (a.airlineIds || []).forEach(aid => {
      if (airlines[aid]) countries.add(airlines[aid].country);
    });
  });
  return [...countries].sort();
}

const _countryNameMap = {
  '美国': 'US', '中国': 'CN', '日本': 'JP', '德国': 'DE', '英国': 'GB',
  '法国': 'FR', '阿联酋': 'AE', '新加坡': 'SG', '卡塔尔': 'QA',
  '中国香港': 'HK', '芬兰': 'FI', '土耳其': 'TR', '欧洲': 'EU',
  '巴西': 'BR', '加拿大/欧洲': 'CA'
};
function translateCountry(cn) { const k = _countryNameMap[cn]; return k ? t('country_'+k) : cn; }

function renderCountryBar() {
  const bar = document.getElementById('countryBar');
  if (!bar) return;
  const countries = getAirlineCountries();
  bar.innerHTML = '<div class="country-chip active" data-country="all" id="countryAllChip">'+t('countryAll')+'</div>' +
    countries.map(c => '<div class="country-chip" data-country="'+c+'">'+translateCountry(c)+'</div>').join('');

  bar.querySelectorAll('.country-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      bar.querySelectorAll('.country-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentCountry = chip.dataset.country;
      currentMapCountry = null;
      currentAirline = null;
      document.getElementById('airlineFilterBar').style.display = 'none';
      updateAirlineLogosBar();
      renderCards();
      if (document.getElementById('timeline').style.display !== 'none') initTimeline();
    });
  });
}

function matchesCountry(aircraft) {
  if (currentCountry === 'all') return true;
  if (!aircraft.airlineIds) return false;
  return aircraft.airlineIds.some(aid => airlines[aid] && airlines[aid].country === currentCountry);
}

// ===== Airline Logos Bar (always visible, no popup) =====
var _longPressTimer = null;
var _longPressTarget = null;

// ===== 航司标志：点击筛选 + 长按查看官方简介 =====
var _airlinePressTimer = null;

function bindAirlineChip(chip) {
  var fired = false, sx = 0, sy = 0, moved = false;

  function cancelPress() {
    if (_airlinePressTimer) { clearTimeout(_airlinePressTimer); _airlinePressTimer = null; }
    chip.classList.remove('longpress-progress');
  }

  chip.addEventListener('pointerdown', function(e) {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    fired = false; moved = false;
    sx = e.clientX; sy = e.clientY;
    cancelPress();
    chip.classList.add('longpress-progress');
    _airlinePressTimer = setTimeout(function() {
      _airlinePressTimer = null;
      fired = true;
      chip.classList.remove('longpress-progress');
      showAirlineModal(chip.dataset.aid);
      if (navigator.vibrate) { try { navigator.vibrate(18); } catch (err) {} }
    }, 550);
  });

  chip.addEventListener('pointermove', function(e) {
    if (moved) return;
    if (Math.abs(e.clientX - sx) > 10 || Math.abs(e.clientY - sy) > 10) { moved = true; cancelPress(); }
  });
  chip.addEventListener('pointerup', cancelPress);
  chip.addEventListener('pointerleave', cancelPress);
  chip.addEventListener('pointercancel', cancelPress);

  chip.addEventListener('click', function(e) {
    if (fired) { fired = false; e.preventDefault(); e.stopPropagation(); return; }
    filterByAirline(chip.dataset.aid);
  });

  // 桌面端右键同样呼出简介
  chip.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    showAirlineModal(chip.dataset.aid);
  });
}

function showAirlineModal(aid) {
  var al = airlines[aid];
  if (!al) return;
  var mask = document.getElementById('airlineModalMask');
  if (!mask) return;
  document.getElementById('airlineModalLogo').src = al.logo;
  document.getElementById('airlineModalLogo').alt = al.name;
  document.getElementById('airlineModalName').textContent = al.name;
  document.getElementById('airlineModalEn').textContent = al.nameEn || '';
  document.getElementById('airlineModalCountry').textContent = al.country || '';
  document.getElementById('airlineModalDesc').textContent = t(al.desc);
  var site = document.getElementById('airlineModalSite');
  if (al.website) { site.href = al.website; site.style.display = ''; } else { site.style.display = 'none'; }
  mask.classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeAirlineModal() {
  var mask = document.getElementById('airlineModalMask');
  if (!mask) return;
  mask.classList.remove('visible');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeAirlineModal();
});

function renderAirlineLogosBar() {
  var bar = document.getElementById('airlineLogosBar');
  if (!bar) return;
  var ids = Object.keys(airlines);
  var html = '';
  for (var i = 0; i < ids.length; i++) {
    var al = airlines[ids[i]];
    html += '<div class="airline-logo-chip' + (currentAirline === al.id ? ' active' : '') + '" data-aid="' + al.id + '" title="' + al.name + ' | ' + al.country + '">' +
      '<img src="' + al.logo + '" alt="' + al.code + '"></div>';
  }
  bar.innerHTML = html;

  // Attach click + long-press handler（长按 550ms 弹出航司简介）
  bar.querySelectorAll('.airline-logo-chip').forEach(function(chip) {
    bindAirlineChip(chip);
  });
}

function updateAirlineLogosBar() {
  var bar = document.getElementById('airlineLogosBar');
  if (!bar) return;
  bar.querySelectorAll('.airline-logo-chip').forEach(function(chip) {
    if (chip.dataset.aid === currentAirline) {
      chip.classList.add('active');
    } else {
      chip.classList.remove('active');
    }
  });
}

// ===== 首次打开 · 航司图标长按引导（仅首次，6 秒后淡出）=====
(function initAirlineGuideTip() {
  var GUIDE_KEY = 'aviation_airline_guide_v1';
  var SHOW_AFTER = 1200;   // 等航司图标渲染完成
  var AUTO_HIDE = 6000;    // 展示 6 秒后自动淡出
  var timer = null;

  function start() {
    var tip = document.getElementById('airlineGuideTip');
    var bar = document.getElementById('airlineLogosBar');
    if (!tip || !bar) return;

    var seen = false;
    try { seen = localStorage.getItem(GUIDE_KEY) === '1'; } catch (e) { seen = false; }
    if (seen) { tip.parentNode && tip.parentNode.removeChild(tip); return; }

    var bubble = document.getElementById('airlineGuideBubble');
    if (bubble && typeof t === 'function') {
      try { bubble.textContent = t('airline_guide_tip'); } catch (e) {}
    }

    function place() {
      var r = bar.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var h = tip.offsetHeight || 74;
      var top;
      if (r.bottom < 0) {
        tip.style.visibility = 'hidden';   // 航司区已滚到视口上方，暂不显示
        return;
      }
      tip.style.visibility = 'visible';
      if (r.top > vh) {
        top = vh - h - 16;                 // 航司区在视口下方：贴近视口底部，箭头朝下
      } else {
        top = r.top - h - 10;              // 航司区可见：紧贴其上方
      }
      top = Math.max(12, Math.min(top, vh - h - 12));
      tip.style.left = Math.round(r.left + r.width / 2) + 'px';
      tip.style.top = Math.round(top) + 'px';
    }

    function dismiss() {
      if (timer) { clearTimeout(timer); timer = null; }
      tip.classList.remove('show');
      try { localStorage.setItem(GUIDE_KEY, '1'); } catch (e) {}
      window.removeEventListener('scroll', place, true);
      window.removeEventListener('resize', place);
      setTimeout(function () { tip.parentNode && tip.parentNode.removeChild(tip); }, 700);
    }

    function show() {
      place();
      tip.classList.add('show');
      place();
      window.addEventListener('scroll', place, true);
      window.addEventListener('resize', place);
      timer = setTimeout(dismiss, AUTO_HIDE);
    }

    setTimeout(show, SHOW_AFTER);
  }

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(start, 0);
  } else {
    document.addEventListener('DOMContentLoaded', start);
  }
})();



// ===== 国家分布地图 =====
var _countryCoords = {
  '美国': [37.09, -95.71],
  '中国': [35.86, 104.19],
  '俄罗斯': [61.52, 105.32],
  '法国': [46.60, 2.21],
  '德国': [51.16, 10.45],
  '英国': [55.37, -3.43],
  '巴西': [-14.23, -51.92],
  '加拿大': [56.13, -106.34],
  '意大利': [41.87, 12.56],
  '瑞典': [60.12, 18.64],
  '日本': [36.20, 138.25],
  '荷兰': [52.13, 5.29],
  '乌克兰': [48.37, 31.16],
  '以色列': [31.04, 34.85],
  '澳大利亚': [-25.27, 133.77],
  '印度': [20.59, 78.96],
  '西班牙': [40.46, -3.74],
  '韩国': [35.90, 127.76],
  '瑞士': [46.81, 8.22],
  '波兰': [51.91, 19.14],
  '欧洲': [50.85, 4.35],
  '南非': [-30.55, 22.93],
  '阿根廷': [-38.41, -63.61],
  '土耳其': [38.96, 35.24],
  '伊朗': [32.42, 53.68],
  '印尼': [-0.78, 113.92],
  '埃及': [26.82, 30.80],
  '新加坡': [1.35, 103.81],
  '中国台湾': [23.69, 120.96],
  '国际': [48.85, 2.35],
  '加拿大/欧洲': [56.13, -60.00]
};

var _countryMarkerColors = [
  '#1565c0', '#c62828', '#2e7d32', '#ef6c00', '#6a1b9a',
  '#00838f', '#ad1457', '#283593', '#4e342e', '#558b2f',
  '#e65100', '#4527a0', '#00695c', '#bf360c', '#1b5e20'
];

var _worldMap = null;
var _countryMarkers = {};
var _mapInitialized = false;

function getCountryCounts() {
  var counts = {};
  aircrafts.forEach(function(a) {
    if (a.category !== 'civil') return; // 只统计民航，与点击筛选一致
    var c = a.country || '--';
    counts[c] = (counts[c] || 0) + 1;
  });
  return counts;
}

function getColorForIndex(idx) {
  return _countryMarkerColors[idx % _countryMarkerColors.length];
}


// ===== 自绘世界地图底图 — 简化海岸线（Natural Earth 110m）=====
var _worldPolygons = [
  {name:"USA",c:[[-125,49],[-124,48],[-123,47],[-122,46],[-121,45],[-120,43],[-119,40],[-118,35],[-117,33],[-117,32],[-115,32],[-111,31],[-105,30],[-100,28],[-97,26],[-97,28],[-94,29],[-89,29],[-88,30],[-85,31],[-83,30],[-82,25],[-80,25],[-80,27],[-81,30],[-80,32],[-76,35],[-75,38],[-74,41],[-72,43],[-70,45],[-68,44],[-67,45],[-67,47],[-69,47],[-70,46],[-75,45],[-79,43],[-83,45],[-86,46],[-89,48],[-95,49],[-97,49],[-105,49],[-115,49],[-123,49],[-125,49]]},
  {name:"Canada",c:[[-141,60],[-140,60],[-136,60],[-133,58],[-130,55],[-128,54],[-125,50],[-123,49],[-125,49],[-123,49],[-115,49],[-105,49],[-97,49],[-95,49],[-89,48],[-86,46],[-83,45],[-79,43],[-75,45],[-70,46],[-69,47],[-67,47],[-65,47],[-62,46],[-61,47],[-60,47],[-55,47],[-54,49],[-56,50],[-58,52],[-60,52],[-62,53],[-64,54],[-64,57],[-66,59],[-67,61],[-68,63],[-70,63],[-72,63],[-73,66],[-75,66],[-77,67],[-79,68],[-80,70],[-82,70],[-84,72],[-87,73],[-90,74],[-95,74],[-100,74],[-105,75],[-110,73],[-115,71],[-120,69],[-125,68],[-131,69],[-135,70],[-137,69],[-140,64],[-141,60]]},
  {name:"Mexico",c:[[-117,32],[-115,32],[-111,31],[-108,30],[-107,25],[-105,23],[-104,22],[-100,21],[-99,18],[-97,17],[-95,16],[-93,16],[-91,17],[-90,18],[-88,19],[-88,21],[-87,21],[-87,19],[-89,17],[-91,16],[-93,16],[-98,17],[-103,19],[-106,21],[-109,23],[-112,25],[-115,28],[-117,32]]},
  {name:"Brazil",c:[[-70,0],[-65,0],[-60,-3],[-56,-4],[-53,-4],[-50,-2],[-48,-1],[-45,-2],[-42,-3],[-40,-4],[-37,-5],[-35,-7],[-35,-9],[-38,-12],[-40,-16],[-43,-21],[-45,-24],[-48,-26],[-50,-28],[-52,-30],[-55,-32],[-57,-34],[-58,-36],[-57,-38],[-55,-40],[-53,-41],[-50,-41],[-49,-39],[-48,-38],[-47,-35],[-46,-34],[-44,-35],[-42,-35],[-41,-35],[-39,-33],[-38,-31],[-37,-29],[-38,-27],[-40,-24],[-43,-23],[-46,-21],[-48,-18],[-50,-15],[-52,-11],[-54,-8],[-57,-5],[-60,-2],[-64,0],[-68,2],[-70,0]]},
  {name:"Europe",c:[[-10,36],[2,43],[3,43],[6,44],[7,47],[10,49],[14,48],[16,44],[18,42],[20,40],[22,40],[24,41],[28,42],[30,46],[33,48],[37,50],[40,50],[42,42],[42,40],[52,38],[50,35],[46,36],[43,37],[38,36],[33,34],[30,32],[26,34],[24,36],[20,39],[16,42],[14,40],[14,38],[12,36],[10,37],[8,36],[0,36],[-10,36]]},
  {name:"UK",c:[[-6,55],[-5,54],[-3,53],[-1,51],[1,52],[2,53],[2,54],[1,55],[-2,57],[-3,58],[-4,58],[-5,57],[-6,56],[-6,55],[-10,52],[-9,52],[-8,53],[-6,54],[-6,55]]},
  {name:"Scandinavia",c:[[5,60],[8,58],[10,59],[12,58],[13,56],[15,56],[16,57],[18,58],[20,60],[21,62],[23,64],[24,66],[25,68],[28,69],[31,70],[29,69],[27,68],[24,67],[21,66],[18,64],[15,62],[12,61],[10,60],[8,61],[5,60]]},
  {name:"Africa",c:[[-17,15],[-17,22],[-17,28],[-15,32],[-10,37],[-5,36],[0,37],[5,37],[10,37],[12,36],[14,36],[17,35],[20,34],[23,34],[25,33],[28,33],[32,32],[34,32],[37,33],[40,35],[43,37],[45,38],[46,38],[51,10],[48,8],[45,2],[43,0],[42,-3],[41,-8],[40,-12],[38,-15],[36,-15],[35,-20],[35,-22],[34,-26],[33,-27],[33,-29],[32,-30],[30,-32],[28,-33],[25,-35],[26,-35],[18,-35],[15,-35],[13,-35],[10,-34],[8,-32],[8,-33],[5,-33],[-5,-34],[-10,-35],[-12,-35],[-17,-23],[-17,-15],[-17,15]]},
  {name:"Madagascar",c:[[44,-20],[47,-21],[49,-24],[51,-25],[50,-26],[49,-26],[46,-25],[44,-24],[44,-20]]},
  {name:"Russia",c:[[30,46],[33,48],[37,50],[40,50],[42,43],[42,42],[45,42],[48,43],[50,43],[52,45],[54,47],[57,50],[58,53],[60,54],[63,56],[66,58],[70,60],[75,64],[80,68],[87,70],[96,72],[105,74],[115,72],[125,68],[130,64],[135,62],[140,62],[143,60],[145,55],[143,50],[140,47],[135,44],[130,43],[128,44],[125,44],[122,46],[120,49],[118,52],[116,54],[113,54],[112,56],[110,56],[108,57],[108,58],[107,59],[105,59],[104,60],[103,60],[102,58],[100,55],[98,52],[99,50],[98,48],[96,47],[94,47],[92,50],[90,50],[87,48],[85,48],[83,46],[80,46],[78,46],[76,44],[74,44],[73,43],[70,40],[66,40],[62,40],[60,42],[57,43],[54,44],[52,45],[48,46],[45,46],[42,47],[40,48],[38,47],[34,44],[30,46]]},
  {name:"China",c:[[74,40],[76,40],[78,43],[80,45],[84,47],[88,48],[91,50],[97,50],[98,48],[100,46],[102,42],[104,38],[105,35],[106,30],[107,28],[108,26],[107,22],[105,19],[106,18],[107,18],[108,20],[110,20],[111,22],[112,22],[114,25],[115,30],[117,31],[119,34],[120,35],[121,35],[122,37],[122,39],[124,40],[127,41],[130,42],[131,43],[133,44],[134,47],[134,49],[132,51],[130,54],[128,56],[124,53],[122,49],[121,45],[118,46],[117,45],[115,42],[114,40],[113,40],[112,42],[108,45],[106,44],[105,41],[104,40],[102,38],[100,36],[99,34],[98,33],[97,32],[95,32],[92,34],[88,34],[85,35],[80,36],[77,37],[75,38],[74,40]]},
  {name:"India",c:[[68,23],[70,22],[72,22],[74,24],[75,27],[78,28],[80,28],[81,25],[84,24],[86,23],[88,23],[89,22],[91,22],[92,22],[93,20],[93,18],[91,16],[90,14],[87,12],[84,12],[80,12],[77,10],[77,8],[74,7],[72,8],[70,8],[68,10],[68,12],[70,18],[68,24],[68,23]]},
  {name:"Japan",c:[[130,31],[130,33],[132,33],[132,35],[133,36],[135,34],[137,34],[138,36],[140,40],[141,41],[141,43],[141,45],[140,44],[139,41],[137,38],[136,36],[135,34],[134,33],[133,32],[131,32],[130,31]]},
  {name:"SEAsia",c:[[99,3],[100,6],[101,9],[103,12],[105,14],[106,18],[108,20],[111,22],[114,20],[116,12],[118,10],[120,9],[121,7],[119,4],[117,2],[115,0],[113,-2],[110,-3],[108,-4],[105,-5],[104,-7],[106,-6],[108,-6],[110,-6],[111,-8],[113,-8],[114,-4],[112,1],[110,3],[108,3],[106,2],[104,3],[102,2],[100,2],[99,3]]},
  {name:"Australia",c:[[115,-15],[120,-12],[127,-12],[135,-11],[140,-11],[145,-13],[148,-18],[150,-22],[152,-24],[153,-28],[153,-32],[150,-36],[147,-38],[144,-39],[138,-38],[133,-38],[128,-37],[123,-35],[118,-36],[116,-35],[115,-34],[114,-33],[114,-24],[115,-16],[115,-15]]},
  {name:"NewZealand",c:[[173,-35],[173,-37],[174,-38],[175,-39],[175,-40],[177,-40],[178,-41],[179,-42],[178,-43],[176,-44],[174,-45],[172,-46],[170,-45],[169,-44],[169,-43],[168,-42],[166,-40],[167,-38],[169,-36],[171,-35],[173,-35]]},
  {name:"Indonesia",c:[[96,6],[98,4],[100,2],[102,0],[104,-2],[106,-9],[108,-10],[110,-9],[112,-9],[113,-8],[115,-3],[117,1],[119,2],[118,5],[116,7],[113,6],[110,7],[108,7],[106,6],[104,5],[102,5],[99,5],[96,5],[95,6],[96,6]]}
];

// ===== 自定义 Canvas 瓦片图层 =====
function createCustomTileLayer() {
  var countryColors = _worldPolygons.map(function(_, i) {
    var shade = 0.02 + (i % 7) * 0.005;
    return 'rgba(255,255,255,' + shade.toFixed(3) + ')';
  });
  return L.GridLayer.extend({
    createTile: function(coords) {
      var tile = L.DomUtil.create('canvas', 'leaflet-tile');
      tile.width = 256; tile.height = 256;
      var ctx = tile.getContext('2d');
      var z = coords.z, x = coords.x, y = coords.y;
      
      // Ocean
      ctx.fillStyle = '#0a1220';
      ctx.fillRect(0, 0, 256, 256);
      
      // Lat/lng grid
      var n = Math.pow(2, z);
      var lngMin = x / n * 360 - 180;
      var lngMax = (x + 1) / n * 360 - 180;
      var latMin = (Math.atan(Math.sinh(Math.PI * (1 - 2 * (y + 1) / n)))) * 180 / Math.PI;
      var latMax = (Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n)))) * 180 / Math.PI;
      
      function proj(lng, lat) {
        var px = (lng - lngMin) / (lngMax - lngMin) * 256;
        var py = (latMax - lat) / (latMax - latMin) * 256;
        return [px, py];
      }
      
      // Grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 0.5;
      var gridStep = z >= 4 ? 10 : (z >= 2 ? 20 : 30);
      for (var la = Math.ceil(latMin / gridStep) * gridStep; la <= latMax; la += gridStep) {
        var p1 = proj(lngMin, la), p2 = proj(lngMax, la);
        ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
      }
      for (var lo = Math.ceil(lngMin / gridStep) * gridStep; lo <= lngMax; lo += gridStep) {
        var p1 = proj(lo, latMin), p2 = proj(lo, latMax);
        ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
      }
      
      // Draw countries
      _worldPolygons.forEach(function(c, i) {
        ctx.beginPath();
        var first = true;
        c.c.forEach(function(pt) {
          var pp = proj(pt[0], pt[1]);
          if (first) { ctx.moveTo(pp[0], pp[1]); first = false; }
          else { ctx.lineTo(pp[0], pp[1]); }
        });
        ctx.closePath();
        ctx.fillStyle = countryColors[i];
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });
      
      return tile;
    }
  });
}

function initWorldMap() {
  if (_mapInitialized) return;
  var mapEl = document.getElementById('worldMap');
  if (!mapEl) return;
  _mapInitialized = true;

  _worldMap = L.map('worldMap', {
    center: [25, 0],
    zoom: 2,
    zoomControl: true,
    scrollWheelZoom: true,
    attributionControl: false
  });

  // 世界地图剪影底图
  var imgUrl = 'data:image/webp;base64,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';
  L.imageOverlay(imgUrl, [[-85, -180], [85, 180]], {
    opacity: 1,
    className: 'world-map-silhouette'
  }).addTo(_worldMap);

  var counts = getCountryCounts();
  var countries = Object.keys(counts).filter(function(c) { return _countryCoords[c]; });
  var maxCount = Math.max.apply(null, countries.map(function(c) { return counts[c]; }));

  countries.forEach(function(country, idx) {
    var coord = _countryCoords[country];
    var count = counts[country];
    var color = getColorForIndex(idx);
    
    // Radius based on count: min 14, max 36
    var radius = 14 + Math.round((count / Math.max(maxCount, 1)) * 22);
    
    var icon = L.divIcon({
      className: '',
      html: '<div class="country-marker-icon" style="width:' + (radius*2) + 'px;height:' + (radius*2) + 'px;background:' + color + ';line-height:' + (radius*2) + 'px;">' + count + '</div>',
      iconSize: [radius*2, radius*2],
      iconAnchor: [radius, radius],
      popupAnchor: [0, -radius]
    });

    var marker = L.marker(coord, { icon: icon }).addTo(_worldMap);
    
    var popupHTML = '<div class="map-country-popup">' +
      '<div class="popup-name">' + country + '</div>' +
      '<div class="popup-count">' + count + ' 款机型</div>' +
      '<div class="popup-action" onclick="filterByMapCountry(\'' + country.replace(/'/g, "\'") + '\')">查看机型</div>' +
      '</div>';
    
    marker.bindPopup(popupHTML);

    _countryMarkers[country] = marker;
  });

  // Invalidate size after a short delay (for initial load when map container might be hidden)
  setTimeout(function() { if (_worldMap) _worldMap.invalidateSize(); }, 300);
}

function filterByMapCountry(country) {
  // Switch to civil filter and set manufacturing country
  currentFilter = 'civil';
  currentCountry = 'all'; // 清空航司所在国筛选
  currentMapCountry = country; // 按飞机制造国筛选
  currentAirline = null;
  
  // Update filter bar UI
  document.querySelectorAll('.filter-bar .filter-chip').forEach(function(c) { c.classList.remove('active'); });
  var civilChip = document.querySelector('.filter-bar .filter-chip[data-filter="civil"]');
  if (civilChip) civilChip.classList.add('active');
  
  // Update country bar UI
  updateCountryBarUI();
  
  // Hide airline filter bar
  document.getElementById('airlineFilterBar').style.display = 'none';
  
  // Show country bar
  var countryBar = document.getElementById('countryBar');
  if (countryBar) countryBar.classList.add('visible');
  
  renderCards();
  if (document.getElementById('timeline').style.display !== 'none') initTimeline();
  
  // Scroll to grid
  document.getElementById('grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function updateCountryBarUI() {
  var bar = document.getElementById('countryBar');
  if (!bar) return;
  bar.querySelectorAll('.country-chip').forEach(function(chip) {
    chip.classList.remove('active');
  });
  // 地图筛选时高亮「全部航司」
  if (currentMapCountry) {
    var allChip = bar.querySelector('.country-chip[data-country="all"]');
    if (allChip) allChip.classList.add('active');
    return;
  }
  bar.querySelectorAll('.country-chip').forEach(function(chip) {
    if (chip.getAttribute('data-country') === currentCountry) {
      chip.classList.add('active');
    }
  });
}

// Initialize map when DOM is ready (deferred to first toggle)
var _mapFirstShow = true;

function toggleWorldMap() {
  var mapSection = document.getElementById('mapSection');
  if (!mapSection) return;
  var isHidden = mapSection.style.display === 'none';
  if (isHidden) {
    mapSection.style.display = '';
    if (_mapFirstShow) {
      _mapFirstShow = false;
      initWorldMap();
    } else if (_worldMap) {
      setTimeout(function() { _worldMap.invalidateSize(); }, 100);
    }
    document.getElementById('mapToggleBtn').classList.add('active');
    mapSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    mapSection.style.display = 'none';
    document.getElementById('mapToggleBtn').classList.remove('active');
  }
}

(function() {
  // Map is initialized on first toggle click, not on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      // Map init deferred to toggleWorldMap
    });
  }
})();

function exportAirlineImage() {
  if (!currentAirline) return;
  var al = airlines[currentAirline];
  if (!al) return;

  var filtered = aircrafts.filter(function(a) {
    return (a.airlineIds || []).includes(currentAirline);
  });

  if (filtered.length === 0) { alert('该航司暂无收录机型'); return; }

  var dpr = Math.min(window.devicePixelRatio || 1, 3);
  var W = 700;
  var padding = 24;
  var headerH = 64;
  var rowH = 52;
  var footerH = 20;
  var canvasH = headerH + filtered.length * rowH + footerH;

  var canvas = document.createElement('canvas');
  canvas.width = W * dpr;
  canvas.height = canvasH * dpr;
  var ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // White bg
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, canvasH);

  // Header
  ctx.fillStyle = '#0d2137';
  ctx.fillRect(0, 0, W, headerH);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px -apple-system, "PingFang SC", sans-serif';
  ctx.fillText(al.name + ' · ' + al.code, padding, 28);
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.font = '11px -apple-system, "PingFang SC", sans-serif';
  ctx.fillText(al.country + ' | 收录 ' + filtered.length + ' 款机型', padding, 50);

  // Rows
  var specLabels = { cruise_speed: '巡航速度', max_speed: '最大速度', max_range: '最大航程', range: '航程', combat_radius: '作战半径', capacity: '载客量', load: '载重', wingspan: '翼展', ceiling: '升限', rotor_diameter: '旋翼直径' };

  filtered.forEach(function(a, i) {
    var y = headerH + i * rowH;
    if (i % 2 === 0) {
      ctx.fillStyle = '#f8f9fa';
      ctx.fillRect(0, y, W, rowH);
    }

    // Name + code on same line
    ctx.textAlign = 'left';
    ctx.fillStyle = '#1a1a2e';
    ctx.font = 'bold 13px -apple-system, "PingFang SC", sans-serif';
    ctx.fillText(t(a.name) || a.code, padding, y + 18);

    // Specs on the right
    ctx.textAlign = 'right';
    ctx.fillStyle = '#78909c';
    ctx.font = '9px -apple-system, "PingFang SC", sans-serif';
    var _spCard = p3NormSpecs(a.specs);
    var specKeys = Object.keys(_spCard);
    var specsStr = specKeys.slice(0, 3).map(function(k) { return _spCard[k]; }).join(' · ');
    ctx.fillText(specsStr, W - padding, y + 18);

    // Code + brief desc on second line
    ctx.textAlign = 'left';
    ctx.fillStyle = '#90a4ae';
    ctx.font = '9px -apple-system, "PingFang SC", sans-serif';
    var descText = t(a.desc).replace(/<[^>]+>/g, '').substring(0, 40);
    ctx.fillText(a.code + ' — ' + descText + '…', padding, y + 38);

    // Bottom separator
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(padding, y + rowH - 0.5);
    ctx.lineTo(W - padding, y + rowH - 0.5);
    ctx.stroke();
    ctx.textAlign = 'left';
  });

  // Border
  ctx.strokeStyle = '#0d2137';
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, W, canvasH);

  // Footer
  ctx.fillStyle = '#90a4ae';
  ctx.font = '9px -apple-system, "PingFang SC", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('Generated: ' + new Date().toISOString().slice(0,10), W - padding, canvasH - 6);
  ctx.textAlign = 'left';

  try {
    canvas.toBlob(function(blob) {
      var url = URL.createObjectURL(blob);
      var el = document.createElement('a');
      el.href = url;
      el.download = (al.name || al.code).replace(/[\/\\:]/g, '-') + '-机型合集.png';
      el.click();
      URL.revokeObjectURL(url);
    }, 'image/png');
  } catch(e) {
    alert('导出图片失败');
  }
}

function filterByAirline(aid) {
  currentAirline = aid;
  currentFilter = 'all';
  currentCountry = 'all';
  // Update filter bar chip
  document.querySelectorAll('.filter-bar .filter-chip').forEach(function(c) { c.classList.remove('active'); });
  var allChip = document.querySelector('.filter-bar .filter-chip[data-filter="all"]');
  if (allChip) allChip.classList.add('active');
  var al = airlines[aid];
  document.getElementById('airlineFilterName').textContent = al ? al.name : aid;
  document.getElementById('airlineFilterBar').style.display = 'flex';
  updateAirlineLogosBar();
  renderCards();
  if (document.getElementById('timeline').style.display !== 'none') {
    initTimeline();
  } else {
    document.getElementById('grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function extractNumeric(specStr) {
  if (!specStr) return 0;
  // Handle "525–853 人" → 853, "15,200 km" → 15200, "0.85 马赫" → 0.85, "293 km/h" → 293
  const nums = specStr.match(/[\d.]+/g);
  if (!nums || nums.length === 0) return 0;
  const arr = nums.map(n => parseFloat(n.replace(/,/g, '')));
  return Math.max(...arr);
}

function getSortValue(a) {
  if (!a.specs) return 0;
  const _sp = p3NormSpecs(a.specs);
  if (sortBy === 'speed') {
    const speedKey = _sp['cruise_speed'] || _sp['max_speed'] || '0';
    return extractNumeric(speedKey);
  } else if (sortBy === 'range') {
    const rangeKey = _sp['max_range'] || _sp['range'] || _sp['combat_radius'] || '0';
    return extractNumeric(rangeKey);
  } else if (sortBy === 'capacity') {
    const capKey = _sp['capacity'] || _sp['payload'] || '0';
    return extractNumeric(capKey);
  }
  return 0;
}

// ===== 全局关键词高亮函数 =====
function highlightText(text, query) {
  if (!query) return text;
  var esc = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  var re = new RegExp('(' + esc + ')', 'gi');
  return text.replace(re, '<mark class="search-highlight">$1</mark>');
}

// ===== 模糊搜索开关状态 =====
var fuzzySearchEnabled = true;
function toggleFuzzySearch() {
  fuzzySearchEnabled = !fuzzySearchEnabled;
  var btn = document.getElementById('fuzzySearchBtn');
  if (fuzzySearchEnabled) {
    btn.classList.add('active');
    btn.title = '模糊搜索：开（点击关闭）';
  } else {
    btn.classList.remove('active');
    btn.title = '模糊搜索：关（点击开启）';
  }
  renderCards();
  if (document.getElementById('timeline').style.display !== 'none') initTimeline();
}

function renderCards() {
  const grid = document.getElementById('grid');
  const countryBar = document.getElementById('countryBar');
  const searchHint = document.getElementById('searchHint');
  const searchClear = document.getElementById('searchClear');
  var token = ++_renderCardsToken;

  if (currentFilter === 'civil') {
    countryBar.classList.add('visible');
  } else {
    countryBar.classList.remove('visible');
  }

  let filtered = aircrafts.filter(a => currentFilter === 'all' ? true : a.category === currentFilter);

  if (currentFilter === 'civil' && currentCountry !== 'all') {
    filtered = filtered.filter(a => matchesCountry(a));
  }

  // Map country filter: filter by aircraft manufacturing country
  if (currentMapCountry) {
    filtered = filtered.filter(a => a.country === currentMapCountry);
  }

  // ===== AI 找飞机：结构化条件过滤 =====
  if (typeof aiFindState !== 'undefined' && aiFindState && aiFindState.active && aiFindState.conds) {
    filtered = filtered.filter(function (a) { return aiFindMatch(a, aiFindState.conds); });
  }

  // Airline filter (clicked from detail modal)
  if (currentAirline) {
    filtered = filtered.filter(a => (a.airlineIds || []).includes(currentAirline));
  }


  // ===== 搜索过滤 =====
  if (searchQuery.trim()) {
    var q = searchQuery.trim().toLowerCase();
    if (fuzzySearchEnabled) {
      // 模糊搜索：多字段匹配
      filtered = filtered.filter(function(a) {
        // 1) 飞机名称：中文 + 英文
        if (t(a.name).toLowerCase().indexOf(q) !== -1) return true;
        var enName = (i18n.en && i18n.en[a.name]) || '';
        if (enName.toLowerCase().indexOf(q) !== -1) return true;
        // 2) 型号代码
        if ((a.code || '').toLowerCase().indexOf(q) !== -1) return true;
        // 3) 描述：中文 + 英文
        if (t(a.desc).toLowerCase().indexOf(q) !== -1) return true;
        var enDesc = (i18n.en && i18n.en[a.desc]) || '';
        if (enDesc.toLowerCase().indexOf(q) !== -1) return true;
        // 4) 制造国家：中文 + 翻译
        if (a.country.toLowerCase().indexOf(q) !== -1) return true;
        try {
          var trC = translateCountry(a.country);
          if (trC && trC.toLowerCase().indexOf(q) !== -1) return true;
        } catch(e) {}
        // 5) 航司：英文名 / 中文名 / 代码
        var ids = a.airlineIds;
        if (ids && ids.length) {
          for (var ai = 0; ai < ids.length; ai++) {
            var al = airlines[ids[ai]];
            if (!al) continue;
            if (al.nameEn && al.nameEn.toLowerCase().indexOf(q) !== -1) return true;
            if (al.name && t(al.name).toLowerCase().indexOf(q) !== -1) return true;
            if (al.code && al.code.toLowerCase().indexOf(q) !== -1) return true;
          }
        }
        // 6) 标签：中文 + 英文
        var tags = a.tags;
        if (tags && tags.length) {
          for (var ti = 0; ti < tags.length; ti++) {
            var tk = 'tag_' + tags[ti];
            if (t(tk).toLowerCase().indexOf(q) !== -1) return true;
            var enTag = (i18n.en && i18n.en[tk]) || '';
            if (enTag.toLowerCase().indexOf(q) !== -1) return true;
          }
        }
        return false;
      });
    } else {
      // 精确搜索：仅按飞机名称匹配
      filtered = filtered.filter(function(a) {
        if (t(a.name).toLowerCase().indexOf(q) !== -1) return true;
        var enName = (i18n.en && i18n.en[a.name]) || '';
        if (enName.toLowerCase().indexOf(q) !== -1) return true;
        return false;
      });
    }
  }

  // Show/hide search clear button
  if (searchQuery.trim()) {
    searchClear.classList.add('visible');
  } else {
    searchClear.classList.remove('visible');
  }

  // Search results hint
  if (searchQuery.trim() && filtered.length === 0) {
    searchHint.style.display = 'block';
    searchHint.textContent = t('searchNoMatchFriendly');
  } else if (searchQuery.trim()) {
    searchHint.style.display = 'block';
    searchHint.textContent = t('searchFound').replace('N', filtered.length);
  } else {
    searchHint.style.display = 'none';
  }

  // Sort
  if (currentFilter === 'civil' && !searchQuery.trim() && !userSetSort) {
    filtered.sort((a, b) => (b.airlineIds || []).length - (a.airlineIds || []).length);
  } else {
    filtered.sort((a, b) => {
      const va = getSortValue(a);
      const vb = getSortValue(b);
      return sortDir === 'asc' ? vb - va : va - vb;
    });
  }

  // Build card HTML items array (no DOM write yet)
  var sq = searchQuery.trim();
  const items = filtered.map((a, i) => {
    const isCompared = compareSet.has(a.id);
    // 标签标签（最多 3 个）
    var tagsHtml = '';
    if (a.tags && a.tags.length) {
      var tagSpans = [];
      for (var tIdx = 0; tIdx < a.tags.length && tIdx < 3; tIdx++) {
        var tk = a.tags[tIdx];
        tagSpans.push('<span class="card-tag">' + highlightText(t('tag_' + tk), sq) + '</span>');
      }
      tagsHtml = '<div class="card-tags">' + tagSpans.join('') + '</div>';
    }
    return `
    <div class="card card-animate tilt-active${a._custom ? ' custom-card' : ''}" data-id="${a.id}" style="--i:${i}" onclick="openDetail(${a.id})" oncontextmenu="if(${!!a._custom}){event.preventDefault();toggleCustomDeleteMode(${a.id});}">
      <div class="card-image-wrap">
        <div class="skeleton-img"></div>
        <img src="${proxyUrl(a.image)}" alt="${t(a.name)}" loading="lazy"
             onload="this.classList.add('loaded'); this.previousElementSibling.classList.add('hidden')"
             onerror="placeholdImage(this,'${t(a.name)}','${a.code}','${a.category}'); this.previousElementSibling.classList.add('hidden')">
        <div class="card-badge">${highlightText(a.country, sq)}</div>
        <div class="card-compare-check ${isCompared ? 'checked' : ''}"
             onclick="event.stopPropagation(); toggleCompare(${a.id})"
             title="${isCompared ? t('cancelCompare') : t('addCompare')}">
          <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <div class="card-bookmark ${collection.has(a.id) ? 'collected' : ''}"
             onclick="event.stopPropagation(); toggleCollect(${a.id})">
          <svg viewBox="0 0 24 24"><path d="M5 21V5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21z"/></svg>
        </div>
        ${a._custom ? '<div class="custom-delete-btn" onclick="event.stopPropagation();deleteCustomAircraft('+a.id+')">'+t('deleteCustom')+'</div>' : ''}
      </div>
      <div class="card-body">
        <h3>${highlightText(t(a.name), sq)}</h3>
        <div class="model-code">${highlightText(a.code, sq)}</div>
        ${a._userAdded ? '<div class="user-added-tag">该机型为用户添加</div>' : ''}
        <div class="desc">${highlightText(t(a.desc), sq)}</div>
        ${tagsHtml}
        <div class="card-stats">
          <div class="stat"><div class="stat-value">${p3SpecGet(a, ['cruise_speed', 'max_speed'])}</div><div class="stat-label">${t('sortSpeed')}</div></div>
          <div class="stat"><div class="stat-value">${p3SpecGet(a, ['wingspan', 'rotor_diameter'])}</div><div class="stat-label">${t('specWingspan')}</div></div>
        </div>
      </div>
    </div>`;
  });

  // P3: Show skeleton cards before rendering real content
  const SKELETON_COUNT = 6;
  const skeletonHTML = Array.from({ length: SKELETON_COUNT }, function(_, i) {
    return '<div class="skeleton-card" style="--i:' + i + '">' +
      '<div class="skel-img"></div>' +
      '<div class="skel-body">' +
        '<div class="skel-line medium"></div>' +
        '<div class="skel-line short"></div>' +
        '<div class="skel-line" style="width:90%"></div>' +
        '<div class="skel-stats">' +
          '<div class="skel-stat"><div class="skel-line short" style="margin-bottom:0;height:12px"></div></div>' +
          '<div class="skel-stat"><div class="skel-line short" style="margin-bottom:0;height:12px"></div></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');

  // Batch progressive rendering: 6 cards per frame to avoid main-thread jank
  const BATCH_SIZE = 6;

  if (items.length === 0) {
    grid.innerHTML = '';
    updateCollectionCount();
    updateCollectRecordDot();
    updateCompareBar();
    return;
  }

  // Direct batch render without skeleton to avoid flash
  let batchIndex = 0;
  function renderBatch() {
    if (token !== _renderCardsToken) return; // 旧批次作废，避免竞态清空/重复
    try {
      if (batchIndex === 0) {
        grid.innerHTML = items.slice(0, BATCH_SIZE).join('');
        updateCollectionCount();
        updateCompareBar();
      } else {
        const start = batchIndex * BATCH_SIZE;
        const end = Math.min(start + BATCH_SIZE, items.length);
        if (start >= items.length) return;
        grid.insertAdjacentHTML('beforeend', items.slice(start, end).join(''));
      }
      batchIndex++;
      if (batchIndex * BATCH_SIZE < items.length) {
        requestAnimationFrame(renderBatch);
      } else {
        requestAnimationFrame(function() { initCardAnimation(); });
      }
    } catch (e) {
      console.error('renderBatch error:', e);
      grid.innerHTML = items.join('');
      requestAnimationFrame(function() { initCardAnimation(); });
    }
  }
  requestAnimationFrame(renderBatch);
}

function toggleCollect(id) {
  if (collection.has(id)) { collection.delete(id); window._track('uncollect', { aircraftId: id }); }
  else { collection.add(id); window._track('collect', { aircraftId: id }); }
  localStorage.setItem('aviation_collection', JSON.stringify([...collection]));
  if (collection.size >= 5) unlockBadge('collector');
  if (typeof badgeCheckAll === 'function') badgeCheckAll();
  renderCards();
  updateCollectRecordDot();
  if (document.getElementById('collectRecordOverlay') && document.getElementById('collectRecordOverlay').classList.contains('visible')) renderCollectRecord();
}

function updateCollectionCount() {
  document.getElementById('collectionCount').textContent = '已收藏 ' + collection.size + ' 架';
  var btn = document.getElementById('exportCollectionBtn');
  if (btn) btn.disabled = collection.size === 0;
}
// ===== 搜索功能 =====
function clearSearch() {
  searchQuery = '';
  document.getElementById('searchInput').value = '';
  renderCards();
  if (document.getElementById('timeline').style.display !== 'none') initTimeline();
}

// ===== 排序功能 =====
function updateSortUI() {
  document.querySelectorAll('.sort-chip').forEach(chip => {
    chip.classList.remove('active', 'asc', 'desc');
    if (chip.dataset.sort === sortBy) {
      chip.classList.add('active', sortDir);
    }
  });
}

// ===== 对比功能 =====
function toggleCompare(id) {
  if (compareSet.has(id)) {
    compareSet.delete(id);
  } else {
    if (compareSet.size >= 2) {
      // Remove the first one
      const first = compareSet.values().next().value;
      compareSet.delete(first);
    }
    compareSet.add(id);
  }
  updateCompareBar();
  renderCards();
  if (document.getElementById('timeline').style.display !== 'none') initTimeline();
}

function updateCompareBar() {
  const bar = document.getElementById('compareBar');
  const slot1 = document.getElementById('compareSlot1');
  const slot2 = document.getElementById('compareSlot2');
  const btn = document.getElementById('compareBtn');

  const ids = [...compareSet];
  if (ids.length >= 1) {
    const a1 = aircrafts.find(x => x.id === ids[0]);
    slot1.textContent = a1 ? t(a1.name) : t('selectSlot1');
    slot1.classList.add('filled');
  } else {
    slot1.textContent = t('selectSlot1');
    slot1.classList.remove('filled');
  }
  if (ids.length >= 2) {
    const a2 = aircrafts.find(x => x.id === ids[1]);
    slot2.textContent = a2 ? t(a2.name) : t('selectSlot2');
    slot2.classList.add('filled');
    btn.disabled = false;
  } else {
    slot2.textContent = t('selectSlot2');
    slot2.classList.remove('filled');
    btn.disabled = true;
  }

  if (compareSet.size > 0) {
    bar.classList.add('visible');
  } else {
    bar.classList.remove('visible');
  }
}

function clearCompare() {
  compareSet.clear();
  updateCompareBar();
  renderCards();
  if (document.getElementById('timeline').style.display !== 'none') initTimeline();
}

function showCompare() {
  const ids = [...compareSet];
  if (ids.length < 2) return;
  const a1 = aircrafts.find(x => x.id === ids[0]);
  const a2 = aircrafts.find(x => x.id === ids[1]);
  if (!a1 || !a2) return;
  window._track('compare', { id1: a1.id, id2: a2.id, name1: t(a1.name), name2: t(a2.name) });

  // 固定参数顺序：硬指标优先，原有规格在后
  const COMPARE_KEYS = ['engine','mtow','seats','length','height',
    'cruise_speed','max_speed','max_range','range','combat_radius',
    'capacity','payload','wingspan','ceiling','rotor_diameter'];
  const _s1 = p3NormSpecs(a1.specs), _s2 = p3NormSpecs(a2.specs);
  const keys = COMPARE_KEYS.filter(k => _s1[k] !== undefined || _s2[k] !== undefined);
  const extraKeys = [];
  Object.keys(_s1).forEach(k => { if (keys.indexOf(k) === -1 && extraKeys.indexOf(k) === -1) extraKeys.push(k); });
  Object.keys(_s2).forEach(k => { if (keys.indexOf(k) === -1 && extraKeys.indexOf(k) === -1) extraKeys.push(k); });
  const allKeys = keys.concat(extraKeys);

  // 数值型参数参与高亮，文本参数（如发动机型号）不比较
  const NUMERIC_KEYS = ['mtow','seats','length','height','cruise_speed','max_speed',
    'max_range','range','combat_radius','capacity','payload','wingspan','ceiling','rotor_diameter'];

  const rowsHTML = allKeys.map(key => {
    const v1 = _s1[key] !== undefined ? _s1[key] : '--';
    const v2 = _s2[key] !== undefined ? _s2[key] : '--';
    let better1 = '', better2 = '';
    if (NUMERIC_KEYS.indexOf(key) !== -1) {
      const n1 = extractNumeric(v1);
      const n2 = extractNumeric(v2);
      if (n1 > n2) better1 = 'better';
      else if (n2 > n1) better2 = 'better';
    }
    return `
    <div class="compare-table-row">
      <div class="compare-table-param">${specLabel(key)}</div>
      <div class="compare-table-val ${better1}">${v1}</div>
      <div class="compare-table-val ${better2}">${v2}</div>
    </div>`;
  }).join('');

  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  overlay.innerHTML = `
    <div class="compare-modal">
      <div class="compare-header">
        <h2>${t('compareTitle')}</h2>
        <div class="modal-close" onclick="closeDetail()" style="position:static">&times;</div>
      </div>
      <div class="compare-grid">
        <div class="compare-col">
          <img class="compare-img" src="${proxyUrl(a1.image)}" alt="${t(a1.name)}"
               onerror="placeholdImage(this,'${t(a1.name)}','${a1.code}','${a1.category}')">
          <h3>${t(a1.name)}</h3>
          <div class="compare-code">${a1.code} · ${a1.country}</div>
          <div class="compare-desc">${t(a1.desc)}</div>
        </div>
        <div class="compare-col">
          <img class="compare-img" src="${proxyUrl(a2.image)}" alt="${t(a2.name)}"
               onerror="placeholdImage(this,'${t(a2.name)}','${a2.code}','${a2.category}')">
          <h3>${t(a2.name)}</h3>
          <div class="compare-code">${a2.code} · ${a2.country}</div>
          <div class="compare-desc">${t(a2.desc)}</div>
        </div>
      </div>
      <div class="compare-table">
        <div class="compare-table-head">
          <div class="compare-table-param">${t('specParam')}</div>
          <div class="compare-table-name">${t(a1.name)}</div>
          <div class="compare-table-name">${t(a2.name)}</div>
        </div>
        ${rowsHTML}
      </div>
    </div>
  `;

  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeDetail(); });
  document.getElementById('overlayContainer').appendChild(overlay);
  document.body.style.overflow = 'hidden';
}

// ===== 3D 倾斜效果 =====
function initTiltEffect() {
  let tiltRAF = null;
  let lastEvent = null;

  document.addEventListener('mousemove', (e) => {
    lastEvent = e;
    if (!tiltRAF) {
      tiltRAF = requestAnimationFrame(() => {
        tiltRAF = null;
        if (!lastEvent) return;
        const e = lastEvent;
        const cards = document.querySelectorAll('.card.tilt-active:hover');
        for (let i = 0; i < cards.length; i++) {
          const card = cards[i];
          // Cache rect per card during this frame to avoid multiple forced layouts
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = ((y - centerY) / centerY) * -8;
          const rotateY = ((x - centerX) / centerX) * 8;
          card.style.transform = 'perspective(800px) rotateX(' + rotateX.toFixed(1) + 'deg) rotateY(' + rotateY.toFixed(1) + 'deg) translateY(-7px) scale(1.015)';
        }
      });
    }
  });

  document.addEventListener('mouseleave', (e) => {
    // Reset cards when mouse leaves document (optional, card mouseleave handles most)
  }, true);
}

// Reset individual card on mouseleave via event delegation
document.getElementById('grid').addEventListener('mouseleave', (e) => {
  const card = e.target.closest('.card.tilt-active');
  if (card) {
    card.style.transform = '';
  }
}, true);

// ===== 卡片入场动画 (IntersectionObserver + CSS transition) =====
var _cardObserver = null;
function initCardAnimation() {
  if (_cardObserver) _cardObserver.disconnect();
  var cards = document.querySelectorAll('.card.card-animate:not(.skeleton-card)');
  if (!cards.length) return;

  _cardObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('card-visible');
        _cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  cards.forEach(function(card, index) {
    card.style.transitionDelay = (index % 12) * 45 + 'ms';
    _cardObserver.observe(card);
  });

  // Safety fallback: ensure cards become visible within 800ms
  setTimeout(function() {
    cards.forEach(function(card) {
      if (!card.classList.contains('card-visible')) {
        card.classList.add('card-visible');
      }
    });
  }, 800);
}

// ===== 返回顶部 =====
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > window.innerHeight) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });
}

// ===== 搜索建议 =====
var suggestionsDropdown = document.getElementById('suggestionsDropdown');

function showSuggestions(query) {
  if (!query) { suggestionsDropdown.classList.remove('visible'); return; }
  var q = query.toLowerCase();
  var matches = [];
  for (var i = 0; i < aircrafts.length; i++) {
    var a = aircrafts[i];
    var nameText = t(a.name).toLowerCase();
    var codeText = a.code.toLowerCase();
    if (nameText.includes(q) || codeText.includes(q)) {
      matches.push(a);
      if (matches.length >= 5) break;
    }
  }
  if (matches.length === 0) { suggestionsDropdown.classList.remove('visible'); return; }
  var html = '';
  for (var j = 0; j < matches.length; j++) {
    var a = matches[j];
    html += '<div class="suggestion-item" data-id="' + a.id + '">' +
      '<img class="suggestion-thumb" src="' + proxyUrl(a.image) + '" alt="" onerror="this.style.display=\'none\'">' +
      '<div class="suggestion-info">' +
      '<span class="suggestion-name">' + t(a.name) + '</span>' +
      '<span class="suggestion-code">' + a.code + '</span>' +
      '</div></div>';
  }
  suggestionsDropdown.innerHTML = html;
  suggestionsDropdown.classList.add('visible');
}

suggestionsDropdown.addEventListener('click', function(e) {
  var item = e.target.closest('.suggestion-item');
  if (!item) return;
  var id = parseInt(item.dataset.id);
  suggestionsDropdown.classList.remove('visible');
  openDetail(id);
});

// Close suggestions on Escape or click outside
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') suggestionsDropdown.classList.remove('visible');
});
document.addEventListener('click', function(e) {
  if (!e.target.closest('.search-wrap')) suggestionsDropdown.classList.remove('visible');
});

var _suggestTimer = null;
document.getElementById('searchInput').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  clearTimeout(window._searchDebounce);
  window._searchDebounce = setTimeout(function() {
    if (searchQuery.trim()) window._track('search', { query: searchQuery.trim() });
  }, 800);
  clearTimeout(_suggestTimer);
  var q = searchQuery.trim();
  if (q) {
    _suggestTimer = setTimeout(function() { showSuggestions(q); }, 200);
  } else {
    suggestionsDropdown.classList.remove('visible');
  }
  renderCards();
  if (document.getElementById('timeline').style.display !== 'none') initTimeline();
});

document.getElementById('sortGroup').addEventListener('click', (e) => {
  const chip = e.target.closest('.sort-chip');
  if (!chip) return;
  const newSort = chip.dataset.sort;
  if (sortBy === newSort) {
    sortDir = sortDir === 'asc' ? 'desc' : 'asc';
  } else {
    sortBy = newSort;
    sortDir = 'asc';
  }
  window._track('sort', { by: sortBy, dir: sortDir });
  userSetSort = true;
  updateSortUI();
  renderCards();
  if (document.getElementById('timeline').style.display !== 'none') initTimeline();
});

updateSortUI();
initTiltEffect();
initCardAnimation();
initBackToTop();
initHeroBanner();
initCustomCardContextMenu();


// ===== 自定义机型: 右键/长按上下文菜单 =====
var _customDeleteModeId = null;

function initCustomCardContextMenu() {
  // Close delete mode on clicking anywhere else
  document.addEventListener('click', function(e) {
    if (_customDeleteModeId !== null && !e.target.closest('.custom-card')) {
      exitCustomDeleteMode();
    }
  });
  // Long-press detection on touch devices
  var longPressTimer = null;
  document.addEventListener('touchstart', function(e) {
    var card = e.target.closest('.custom-card');
    if (!card) return;
    longPressTimer = setTimeout(function() {
      var id = parseInt(card.getAttribute('data-id'));
      if (!isNaN(id)) toggleCustomDeleteMode(id);
    }, 600);
  }, { passive: true });
  document.addEventListener('touchend', function() { clearTimeout(longPressTimer); });
  document.addEventListener('touchmove', function() { clearTimeout(longPressTimer); });
}

function toggleCustomDeleteMode(id) {
  if (_customDeleteModeId === id) { exitCustomDeleteMode(); return; }
  exitCustomDeleteMode();
  var card = document.querySelector('.card[data-id="' + id + '"]');
  if (card) { card.classList.add('custom-mode'); _customDeleteModeId = id; }
}

function exitCustomDeleteMode() {
  if (_customDeleteModeId !== null) {
    var prev = document.querySelector('.card[data-id="' + _customDeleteModeId + '"]');
    if (prev) prev.classList.remove('custom-mode');
    _customDeleteModeId = null;
  }
}

// ===== 自定义机型: 删除 =====
function deleteCustomAircraft(id) {
  if (!confirm(t('deleteConfirm'))) return;
  exitCustomDeleteMode();
  // 记录 name/desc keys 以备清理
  var removed = null;
  for (var i = aircrafts.length - 1; i >= 0; i--) {
    if (aircrafts[i].id === id) { removed = aircrafts.splice(i, 1)[0]; break; }
  }
  if (!removed) return;
  // 更新 localStorage
  try {
    var custom = JSON.parse(localStorage.getItem('custom_aircrafts') || '[]');
    custom = custom.filter(function(a) { return a.id !== id; });
    localStorage.setItem('custom_aircrafts', JSON.stringify(custom));
    // 清理 i18n
    var savedI18n = JSON.parse(localStorage.getItem('custom_i18n') || '{}');
    delete savedI18n[removed.name];
    delete savedI18n[removed.desc];
    delete i18n.zh[removed.name];
    delete i18n.zh[removed.desc];
    localStorage.setItem('custom_i18n', JSON.stringify(savedI18n));
  } catch(e) {}
  renderCards();
  if (document.getElementById('timeline').style.display !== 'none') initTimeline();
}

// ===== 快捷添加: 模态窗口 =====
function openAddForm() {
  var overlay = document.getElementById('addModalOverlay');
  var modal = document.getElementById('addModal');
  buildAddForm(modal);
  overlay.classList.add('show');
}

function closeAddForm() {
  document.getElementById('addModalOverlay').classList.remove('show');
}

function buildAddForm(modal) {
  var catOptions = [
    { val: 'civil', label: t('catCivil') },
    { val: 'fighter', label: t('catFighter') },
    { val: 'bomber', label: t('catBomber') },
    { val: 'transport', label: t('catTransport') },
    { val: 'helicopter', label: t('catHelicopter') }
  ];
  var catSelect = '<select id="af_category">' + catOptions.map(function(o) {
    return '<option value="' + o.val + '">' + o.label + '</option>';
  }).join('') + '</select>';

  var airlineChips = Object.keys(airlines).map(function(k) {
    return '<span class="airline-chip" data-id="' + k + '" onclick="this.classList.toggle(\'selected\')">' + t('airline_' + k) + '</span>';
  }).join('');

  modal.innerHTML = '<h2>' + t('addAircraft') + '</h2>' +
    '<div class="modal-subtitle">' + t('addAircraftSubtitle') + '</div>' +
    '<div class="form-row single">' +
      '<div class="form-group"><label>自定义机型名称（AI 自动填写）</label>' +
        '<div class="af-name-row">' +
          '<input id="af_customName" placeholder="例: 波音 777-300ER / A350-900 / C919">' +
        '</div>' +
        '<div class="af-hint" id="af_nameAiHint">输入机型名称后，点击下方图片区的「AI 自动填写」，AI 会补全中英文名、制造商、类别、国家、首飞年份、座位数、航程与简介，并自动查重</div>' +
      '</div>' +
    '</div>' +
    '<div class="form-row">' +
      '<div class="form-group"><label>' + t('fieldNameZh') + '</label><input id="af_nameZh" placeholder="例: 空中客车 A380"></div>' +
    '</div>' +
    '<div class="form-row">' +
      '<div class="form-group"><label>' + t('fieldCode') + '</label><input id="af_code" placeholder="例: Airbus A380-800"></div>' +
      '<div class="form-group"><label>' + t('fieldCategory') + '</label>' + catSelect + '</div>' +
    '</div>' +
    '<div class="form-row">' +
      '<div class="form-group"><label>' + t('fieldCountry') + '</label><input id="af_country" placeholder="例: 法国"></div>' +
    '</div>' +
    '<div class="form-row">' +
      '<div class="form-group"><label>制造商</label><input id="af_maker" placeholder="例: 波音 / 空客 / 中国商飞"></div>' +
      '<div class="form-group"><label>类别明细</label><input id="af_catText" placeholder="例: 宽体 / 窄体 / 支线 / 货机 / 公务机"></div>' +
    '</div>' +
    '<div class="form-row single">' +
      '<div class="form-group"><label>' + t('fieldImage') + '</label>' + afBuildImageBlock() + '</div>' +
    '</div>' +
    '<div class="form-row">' +
      '<div class="form-group"><label>' + t('fieldSpeed') + '</label><input id="af_speed" placeholder="例: 0.85 马赫"></div>' +
      '<div class="form-group"><label>' + t('fieldRange') + '</label><input id="af_range" placeholder="例: 15,200 km"></div>' +
    '</div>' +
    '<div class="form-row">' +
      '<div class="form-group"><label>' + t('fieldCapacity') + '</label><input id="af_capacity" placeholder="例: 400-550 人"></div>' +
      '<div class="form-group"><label>' + t('fieldWingspan') + '</label><input id="af_wingspan" placeholder="例: 79.8 m"></div>' +
    '</div>' +
    '<div class="form-row">' +
      '<div class="form-group"><label>' + t('fieldProdDate') + '</label><input id="af_prodDate" placeholder="例: 2020"></div>' +
    '</div>' +
    '<div class="form-row">' +
      '<div class="form-group"><label>' + t('fieldDescZh') + '</label><textarea id="af_descZh" placeholder="中文简介..."></textarea></div>' +
    '</div>' +
    '<div class="form-row single">' +
      '<div class="form-group"><label>' + t('fieldAirlines') + '</label><div class="airline-chips" id="af_airlineChips">' + airlineChips + '</div></div>' +
    '</div>' +
    '<div class="btn-row af-btn-row">' +
      '<button class="btn-cancel" onclick="closeAddForm()">' + t('btnCancel') + '</button>' +
      '<button class="btn-submit" onclick="submitCustomAircraft()">' + t('btnSubmit') + '</button>' +
    '</div>';
  afResetImageState();
  afAskReset();
  afBindImageDrop();
}

function submitCustomAircraft() {
  var zh = document.getElementById('af_nameZh').value.trim();
  var code = document.getElementById('af_code').value.trim();
  var category = document.getElementById('af_category').value;
  var country = document.getElementById('af_country').value.trim();
  var image = afGetImageValue();
  var speed = document.getElementById('af_speed').value.trim();
  var range = document.getElementById('af_range').value.trim();
  var capacity = document.getElementById('af_capacity').value.trim();
  var wingspan = document.getElementById('af_wingspan').value.trim();
  var prodDate = document.getElementById('af_prodDate').value.trim();
  var descZh = document.getElementById('af_descZh').value.trim();
  var maker = document.getElementById('af_maker') ? document.getElementById('af_maker').value.trim() : '';
  var catText = document.getElementById('af_catText') ? document.getElementById('af_catText').value.trim() : '';

  if (!zh || !code) { alert('中文名称和型号为必填项'); return; }

  // 三期：推荐前与站内机型库查重
  var dupAircraft = recFindDuplicate(code, zh);
  if (dupAircraft && !confirm('站内已有该机型：' + t(dupAircraft.name) + '（' + dupAircraft.code + '）。仍要添加吗？')) { return; }

  var nameKey = 'name_custom_' + _customIdCounter;
  var descKey = 'desc_custom_' + _customIdCounter;

  // 收集选中航司
  var selectedAirlines = [];
  var chips = document.querySelectorAll('#af_airlineChips .airline-chip.selected');
  chips.forEach(function(c) { selectedAirlines.push(c.getAttribute('data-id')); });

  // 构建新机型
  var newAircraft = {
    id: _customIdCounter,
    name: nameKey,
    code: code,
    category: category,
    country: country || '--',
    image: image || '',
    desc: descKey,
    airlineIds: selectedAirlines.length ? selectedAirlines : undefined,
    specs: {
      'cruise_speed': speed || '--',
      'range': range || '--',
      'capacity': capacity || '--',
      'wingspan': wingspan || '--'
    },
    slug: '',
    _custom: true,
    prodDate: prodDate || '',
    maker: maker || '',
    subCategory: catText || ''
  };

  // 写入 i18n
  i18n.zh[nameKey] = zh;
  if (descZh) i18n.zh[descKey] = descZh;
  else i18n.zh[descKey] = '';

  // 三期：单张图片压缩后超过 300 KB 提示
  if (afImageState.dataUrl && afImageState.size > P3_IMAGE_MAX_BYTES) {
    if (!confirm('照片压缩后约 ' + Math.round(afImageState.size / 1024) + ' KB，已超过 300 KB 上限，可能无法保存到本机。是否继续？')) { return; }
  }

  // 保存到 localStorage
  var saveOk = true;
  var saveErr = '';
  try {
    var custom = JSON.parse(localStorage.getItem('custom_aircrafts') || '[]');
    custom.push({
      id: _customIdCounter, name: nameKey, code: code, category: category,
      country: country || '--', image: image || '', desc: descKey,
      specs: newAircraft.specs, airlineIds: newAircraft.airlineIds,
      prodDate: prodDate || '', maker: maker || '', subCategory: catText || ''
    });
    localStorage.setItem('custom_aircrafts', JSON.stringify(custom));
    // 持久化 i18n
    var savedI18n = JSON.parse(localStorage.getItem('custom_i18n') || '{}');
    savedI18n[nameKey] = { zh: zh };
    savedI18n[descKey] = { zh: descZh || '' };
    localStorage.setItem('custom_i18n', JSON.stringify(savedI18n));
  } catch(e) {
    saveOk = false;
    saveErr = (e && (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED'))
      ? '本机浏览器存储空间不足，该机型未能保存到本机。建议换一张更小的照片（压缩后 300 KB 以内），或清理浏览器站点数据后重试。'
      : '本机保存失败（' + (e && e.name ? e.name : '未知错误') + '），该机型未能写入本机缓存。';
  }

  // 加入当前 aircrafts
  aircrafts.push(newAircraft);
  if (prodDate) prodYearLookup['' + _customIdCounter] = prodDate;
  _customIdCounter++;
  closeAddForm();
  renderCards();
  if (document.getElementById('timeline').style.display !== 'none') initTimeline();

  // 三期：本机保存失败必须明确提示
  if (!saveOk) alert(saveErr);

  // 二期：提交后询问是否推荐到公开网页（是 / 否两路均有反馈）
  recOpenAsk(newAircraft, { localSaveFailed: !saveOk });
}


// ===== P2: 大图预览 Lightbox =====
function openImageLightbox(imageSrc) {
  // Remove existing lightbox
  var existing = document.querySelector('.image-lightbox');
  if (existing) existing.remove();

  var lb = document.createElement('div');
  lb.className = 'image-lightbox';

  // Spinner
  var spinner = document.createElement('div');
  spinner.className = 'lightbox-spinner';
  lb.appendChild(spinner);

  // Close button
  var closeBtn = document.createElement('div');
  closeBtn.className = 'lightbox-close';
  closeBtn.textContent = '\u00d7';
  closeBtn.addEventListener('click', function(e) { e.stopPropagation(); closeImageLightbox(); });
  lb.appendChild(closeBtn);

  // Zoom hint
  var hint = document.createElement('div');
  hint.className = 'lightbox-zoom-hint';
  hint.textContent = '\u{1F50D} \u6EDA\u8F6E\u7F29\u653E';
  lb.appendChild(hint);

  // Image
  var img = document.createElement('img');
  img.alt = 'preview';
  img.style.display = 'none';
  img.onload = function() {
    spinner.remove();
    img.style.display = '';
    // Fade hint after 3s
    setTimeout(function() { hint.style.opacity = '0'; }, 3000);
  };
  img.onerror = function() {
    spinner.remove();
    closeImageLightbox();
  };
  lb.appendChild(img);

  // Click background to close
  lb.addEventListener('click', function(e) {
    if (e.target === lb) closeImageLightbox();
  });

  // Mouse wheel zoom
  var scale = 1;
  img.addEventListener('wheel', function(e) {
    e.preventDefault();
    e.stopPropagation();
    var delta = e.deltaY > 0 ? -0.08 : 0.08;
    scale = Math.min(4, Math.max(0.5, scale + delta));
    img.style.transform = 'scale(' + scale + ')';
  }, { passive: false });

  document.body.appendChild(lb);
  document.body.style.overflow = 'hidden';

  // Load image after DOM insertion
  img.src = imageSrc;
}

function closeImageLightbox() {
  var lb = document.querySelector('.image-lightbox');
  if (lb) lb.remove();
  // 统一滚动守护：若下层仍有全屏层则保持锁定
  syncBodyScrollLock();
}

// ===== P4: 相关推荐逻辑 =====
function getRelatedAircraft(currentId, limit) {
  limit = limit || 4;
  var current = aircrafts.find(function(x) { return x.id === currentId; });
  if (!current) return [];

  var isCivil = current.category === 'civil';

  // Phase 1: same category
  var sameCat = aircrafts.filter(function(a) {
    return a.id !== currentId && a.category === current.category;
  });

  // Phase 2: same manufacturer (as fallback, if phase 1 < limit)
  // For civil aircraft, use country as manufacturer proxy; for military, category is the binding factor
  var manufacturer = current.code.split(' ')[0]; // e.g. "Airbus", "Boeing", "COMAC"
  if (isCivil && sameCat.length < limit) {
    // Add same-manufacturer civil aircraft from different sub-types but still civil
    var sameMfr = aircrafts.filter(function(a) {
      return a.id !== currentId && a.category === 'civil' && (a.code || '').split(' ')[0] === manufacturer && !sameCat.some(function(s) { return s.id === a.id; });
    });
    sameCat = sameCat.concat(sameMfr);
  }

  // Deduplicate and limit
  var seen = {};
  var result = [];
  for (var i = 0; i < sameCat.length; i++) {
    if (seen[sameCat[i].id]) continue;
    seen[sameCat[i].id] = true;
    result.push(sameCat[i]);
    if (result.length >= limit) break;
  }

  return result;
}

function renderRelatedSection(currentId) {
  var related = getRelatedAircraft(currentId, 4);
  if (!related.length) return '';

  var cards = related.map(function(r) {
    return '<div class="related-card" onclick="event.stopPropagation();switchToAircraft(' + r.id + ')" title="' + t(r.name) + '">' +
      '<img class="related-card-img" src="' + proxyUrl(r.image) + '" alt="' + t(r.name) + '" loading="lazy"' +
      ' onerror="placeholdImage(this,\'' + t(r.name) + '\',\'' + r.code + '\',\'' + r.category + '\')">' +
      '<div class="related-card-name">' + t(r.name) + '</div>' +
    '</div>';
  }).join('');

  return '<div class="related-section"><h3>' + t('relatedTitle') + '</h3>' +
    '<div class="related-grid">' + cards + '</div></div>';
}

function switchToAircraft(id) {
  _kgReturn = null; // 详情内切换机型：不返回图谱，直接在同层切换
  closeDetail();
  setTimeout(function() { openDetail(id); }, 50);
}

function randomLucky() {
  var btn = document.getElementById('luckyButton');
  if (!btn || btn.dataset.rolling === '1') return;
  btn.dataset.rolling = '1';
  btn.style.pointerEvents = 'none';

  // Show dice overlay
  var overlay = document.createElement('div');
  overlay.className = 'dice-overlay';
  overlay.id = 'diceOverlay';
  overlay.innerHTML = '<div class="dice-box"><div class="dice-rolling" id="diceText">...</div><div class="dice-hint">探索中...</div></div>';
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  var count = 0, max = 12, delay = 80;
  var interval = setInterval(function() {
    var r = aircrafts[Math.floor(Math.random() * aircrafts.length)];
    document.getElementById('diceText').textContent = r.name;
    count++;
    if (count >= max) {
      clearInterval(interval);
      setTimeout(function() {
        var idx = Math.floor(Math.random() * aircrafts.length);
        var chosen = aircrafts[idx];
        document.getElementById('diceText').textContent = chosen.name;
        document.getElementById('diceText').classList.add('dice-done');
        document.querySelector('.dice-hint').textContent = chosen.categoryLabel || '';
        setTimeout(function() {
          document.body.style.overflow = '';
          if (overlay.parentNode) overlay.remove();
          btn.dataset.rolling = '0';
          btn.style.pointerEvents = '';
          openDetail(chosen.id);
        }, 600);
      }, 100);
    }
  }, delay);
}

function openDetail(id) {
  const a = aircrafts.find(x => x.id === id);
  if (!a) return;
  saveScrollState();

  var sq = searchQuery.trim();

  // P2: Set URL hash via pushState (no hashchange event)
  if (a.slug && !_skipHashHandler) {
    _skipHashHandler = true;
    history.pushState(null, '', '#' + a.slug);
    setTimeout(function() { _skipHashHandler = false; }, 50);
  }

  window._track('card_click', { aircraftId: a.id, name: t(a.name), code: a.code, category: a.category });

  const airlineCards = (a.airlineIds || []).map(aid => {
    const al = airlines[aid];
    if (!al) return '';
    return `
    <div class="airline-card">
      <img class="airline-logo" src="${proxyUrl(al.logo)}" alt="${al.name}"
           onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2252%22 height=%2252%22><rect fill=%22%23222%22 width=%2252%22 height=%2252%22 rx=%2214%22/><text fill=%22%23888%22 x=%2226%22 y=%2230%22 text-anchor=%22middle%22 font-size=%2210%22>${al.code}</text></svg>'">
      <div class="airline-info">
        <div class="airline-name" style="cursor:pointer" onclick="event.stopPropagation();_kgReturn=null;closeDetail();filterByAirline('${aid}')" title="查看该航司所有机型">${highlightText(al.name, sq)} <span class="airline-country-tag">${highlightText(al.country, sq)}</span></div>
        <div class="airline-desc">${highlightText(t(al.desc), sq)}</div>
        <a class="airline-website" href="${al.website}" target="_blank" rel="noopener" onclick="event.stopPropagation()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          ${t('visitWebsite')}
        </a>
      </div>
    </div>
    <div class="airline-route-section">
      <div class="airline-route-toggle" onclick="event.stopPropagation();toggleAirlineRoute('${aid}',this)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
        <span>经典航线</span>
      </div>
      <div class="airline-route-map"></div>
    </div>`;
  }).join('');

  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  overlay.innerHTML = `
    <div class="detail-modal" style="position:relative">
      <div class="modal-header-img">
        <img src="${proxyUrl(a.image)}" alt="${t(a.name)}"
             onerror="placeholdImage(this,'${t(a.name)}','${a.code}','${a.category}')"
             style="cursor:zoom-in" onclick="event.stopPropagation();openImageLightbox('${proxyUrl(a.image)}')">
        <div class="modal-close" onclick="closeDetail()">&times;</div>
      </div>
      <div class="modal-body">
        <h2 style="margin:0 0 2px 0">${highlightText(t(a.name), sq)}</h2>
        <div class="modal-code">${highlightText(a.code || '', sq)} · ${highlightText(a.country, sq)}</div>
        ${a._userAdded ? '<p class="modal-user-added">该机型为用户添加</p>' : ''}
        ${(a.tags && a.tags.length) ? '<div class="modal-tags"><span class="modal-tags-title">标签</span>' + a.tags.map(function(tag) { var m = tagMeta.find(function(m) { return m.key === tag; }); return m ? '<span class="modal-tag-chip">' + highlightText(t(m.i18n), sq) + '</span>' : ''; }).join('') + '</div>' : ''}
        <div class="modal-desc">${highlightText(t(a.desc), sq)}</div>
        ${renderBaikeSection(a)}
        ${renderStorySection(a)}
        <div class="modal-specs">
          ${p3SpecEntries(a).map(([k, v]) =>
            `<div class="spec-item"><div class="spec-label">${specLabel(k)}</div><div class="spec-value">${highlightText(v, sq)}</div></div>`
          ).join('')}
        </div>
        <div style="display:flex;gap:10px;margin-bottom:18px;flex-wrap:wrap">
          <button class="modal-action-btn" style="background:${collection.has(a.id)?'#1565c0':'rgba(255,255,255,0.08)'};color:${collection.has(a.id)?'#fff':'#ccc'}"
                  onclick="event.stopPropagation();toggleCollect(${a.id});var b=this;b.style.background=collection.has(${a.id})?'#1565c0':'rgba(255,255,255,0.08)';b.style.color=collection.has(${a.id})?'#fff':'#ccc';b.textContent=collection.has(${a.id})?'已收藏':'收藏'">${collection.has(a.id) ? '已收藏' : '收藏'}</button>
          <button class="modal-action-btn"
                  onclick="event.stopPropagation();exportSingleAircraft(${a.id})">导出为图片</button>
          <button class="modal-action-btn ai-review-entry-btn"
                  onclick="event.stopPropagation();openAiReview(${a.id})">AI 评</button>
          ${(LIVERIES[a.id] || []).some(function(lv) { return !!lv.img; }) ? '<button class="modal-action-btn livery-entry-btn" onclick="event.stopPropagation();openLivery(' + a.id + ')">涂装画廊</button>' : ''}
          ${CABIN_SHOTS[a.id] ? '<button class="modal-action-btn cabin-entry-btn" onclick="event.stopPropagation();openCabin(' + a.id + ')">客舱实拍</button>' : ''}
        </div>
        ${airlineCards ? `<div class="airlines-section"><h3>${t('operatingAirlines')}</h3>${airlineCards}</div>` : ''}
        ${renderRelatedSection(a.id)}
      </div>
    </div>
  `;

  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeDetail(); });
  document.getElementById('overlayContainer').appendChild(overlay);
  document.body.style.overflow = 'hidden';


}

function renderBaikeSection(a) {
  if (typeof AIRCRAFT_BAIKE === 'undefined') return '';
  var bk = AIRCRAFT_BAIKE[a.id];
  if (!bk) return '';
  var lang = (typeof currentLang !== 'undefined') ? currentLang : 'zh';
  function pick(o) { return (o && o[lang]) ? o[lang] : (o && o.zh) ? o.zh : ''; }
  var blocks = [
    { key: 'history', title: '研发历史', en: 'Development History' },
    { key: 'tech', title: '技术特点', en: 'Technical Highlights' },
    { key: 'trivia', title: '趣闻', en: 'Trivia' }
  ];
  var html = '<div class="baike-section"><div class="baike-head">' + (lang === 'en' ? 'Aircraft Encyclopedia' : '机型小百科') + '</div>';
  blocks.forEach(function(b, i) {
    var text = pick(bk[b.key]);
    if (!text) return;
    html += '<details class="baike-item"' + (i === 0 ? ' open' : '') + '><summary>' + (lang === 'en' ? b.en : b.title) + '</summary><p>' + text + '</p></details>';
  });
  html += '</div>';
  return html;
}

// ===== AI 机型故事 =====
function renderStorySection(a) {
  var lang = (typeof currentLang !== 'undefined') ? currentLang : 'zh';
  var btnText = lang === 'en' ? 'Aircraft Story' : 'AI 机型故事';
  return '<div class="story-section">' +
    '<button class="story-btn" onclick="event.stopPropagation();generateAircraftStory(' + a.id + ', this)">' +
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:4px"><path d="M12 3l1.9 5.7L20 10l-5 3.4L16.8 20 12 16.3 7.2 20 9 13.4 4 10l6.1-1.3z"/></svg>' +
    '<span>' + btnText + '</span></button>' +
    '<div class="story-card" id="storyCard_' + a.id + '" style="display:none"></div>' +
    '</div>';
}
function storyShow(id, which) {
  var card = document.getElementById('storyCard_' + id);
  if (!card) return;
  var lang = (typeof currentLang !== 'undefined') ? currentLang : 'zh';
  if (which === 'loading') {
    card.style.display = 'block';
    card.innerHTML = '<div class="story-loading"><div class="ca-radar"><div class="ca-sweep"></div><div class="ca-ping p1"></div><div class="ca-ping p2"></div><div class="ca-ping p3"></div></div><div class="story-loading-text">' + (lang === 'en' ? 'AI is writing a story…' : 'AI 正在讲述这架飞机的故事…') + '</div></div>';
  } else if (which === 'err') {
    card.style.display = 'block';
    card.innerHTML = '<div class="story-err">' + (lang === 'en' ? 'Story service unreachable, please retry later.' : '故事生成服务连接失败，请稍后重试。') + '</div>';
  }
}
function generateAircraftStory(id, btn) {
  var a = aircrafts.find(function(x) { return x.id === id; });
  if (!a) return;
  if (btn) btn.disabled = true;
  var lang = (typeof currentLang !== 'undefined') ? currentLang : 'zh';
  storyShow(id, 'loading');
  var bk = (typeof AIRCRAFT_BAIKE !== 'undefined') ? AIRCRAFT_BAIKE[id] : null;
  var catMap = lang === 'en' ? { civil: 'civil airliner', fighter: 'fighter', bomber: 'bomber', transport: 'transport', helicopter: 'helicopter' } : { civil: '民航客机', fighter: '战斗机', bomber: '轰炸机', transport: '运输机', helicopter: '直升机' };
  var info = '机型：' + a.name + '（' + a.code + '，' + (catMap[a.category] || a.category) + '，' + a.country + '）';
  if (bk) {
    function pick(o) { return (o && o[lang]) ? o[lang] : (o && o.zh) ? o.zh : ''; }
    if (pick(bk.history)) info += '\n研发历史：' + pick(bk.history);
    if (pick(bk.tech)) info += '\n技术特点：' + pick(bk.tech);
    if (pick(bk.trivia)) info += '\n趣闻：' + pick(bk.trivia);
  }
  var prompt = '请以这架飞机的第一人称视角，为它写一段拟人化的「人生故事」，用' + (lang === 'en' ? 'English' : '中文') + '。\n\n' + info + '\n\n要求：1）语气温暖有故事感，像老朋友在讲述自己的一生；2）包含「出生」（首飞年份与背景）、「成长」（服役/使用中的高光经历）、「性格」（技术特点拟人化）、「人生感悟」四个部分；3）全文严格控制在 150~200 字，超出部分必须压缩；4）不要编造超出上述资料范围的虚构事实，可以基于机型常识合理演绎；5）直接输出正文，不要标题。';
  var controller = new AbortController();
  var timeoutId = setTimeout(function() { controller.abort(); }, AI_CONFIG.timeout);
  AIBridge.chat({
    tier: 'light',
    feature: 'story',
    messages: [
      { role: 'system', content: lang === 'en' ? 'You are a warm storyteller for aircraft. Always reply with an emotional, first-person life story in plain text.' : '你是会讲故事的航空文化人，擅长用拟人化第一人称讲述飞机的「人生故事」，文字温暖有画面感。' },
      { role: 'user', content: prompt }
    ],
    max_tokens: 500,
    temperature: 0.9,
    signal: controller.signal
  }).then(function(data) {
    clearTimeout(timeoutId);
    var text = (data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
    if (!text) throw new Error('empty');
    var card = document.getElementById('storyCard_' + id);
    if (card) {
      card.style.display = 'block';
      card.innerHTML = '<div class="story-body">' + renderMarkdown(text) + '</div><div class="story-actions"><button class="story-btn" onclick="event.stopPropagation();generateAircraftStory(' + id + ', this)">' + (lang === 'en' ? 'Another story' : '换一个故事') + '</button></div>';
    }
    if (btn) btn.disabled = false;
  }).catch(function(err) {
    clearTimeout(timeoutId);
    storyShow(id, 'err');
    var card = document.getElementById('storyCard_' + id);
    if (card) {
      card.innerHTML += '<div class="story-actions"><button class="story-retry" onclick="event.stopPropagation();generateAircraftStory(' + id + ', this)">' + (lang === 'en' ? 'Retry' : '重试') + '</button></div>';
    }
    if (btn) btn.disabled = false;
  });
}

function closeDetail() {
  document.getElementById('overlayContainer').innerHTML = '';
  document.body.style.overflow = '';
  // 清除 hash，避免刷新时自动打开
  history.replaceState(null, '', window.location.pathname + window.location.search);
  // 从知识图谱下钻机型详情：关闭详情后回到图谱原位（保留图谱浏览位置），不跳回首页
  if (_kgReturn) {
    var _ctx = _kgReturn;
    _kgReturn = null;
    var _kgOv = document.getElementById('kgOverlay');
    if (_kgOv) {
      var _kgGrid = document.getElementById('kgCardGrid');
      if (_kgGrid && !_kgGrid.children.length && typeof buildKgCardGrid === 'function') buildKgCardGrid();
      _kgOv.classList.add('active');
      requestAnimationFrame(function() {
        var _w = document.querySelector('#kgOverlay .kg-scroll-wrap');
        if (_w) _w.scrollTop = _ctx.scrollTop;
      });
    }
    return;
  }
  restoreScrollState();
  // 若从照片识机进入详情，关闭详情后恢复照片识机面板
  var paOv = document.getElementById('photoAiOverlay');
  if (paOv && paOv.classList.contains('pa-under')) {
    paOv.classList.remove('pa-under');
  }
}

document.querySelector('.filter-bar').addEventListener('click', (e) => {
  if (!e.target.classList.contains('filter-chip')) return;
  if (!e.target.dataset.filter) return; // 排除问AI/快讯/图谱/Quiz/成就等功能按钮
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  e.target.classList.add('active');
  currentFilter = e.target.dataset.filter;
  if (currentFilter !== 'civil') currentCountry = 'all';
  currentMapCountry = null;
  currentAirline = null;
  document.getElementById('airlineFilterBar').style.display = 'none';
  updateAirlineLogosBar();
  window._track('filter', { filter: currentFilter });
  renderCards();
  // 如果当前是时间线视图，同步刷新
  if (document.getElementById('timeline').style.display !== 'none') initTimeline();
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  // 优先关闭最顶层弹窗
  if (document.querySelector('.image-lightbox')) { closeImageLightbox(); return; }
  if (document.getElementById('quizOverlay') && document.getElementById('quizOverlay').classList.contains('visible')) { closeQuiz(); return; }
  if (document.getElementById('badgeOverlay') && document.getElementById('badgeOverlay').classList.contains('visible')) { closeBadges(); return; }
  if (document.getElementById('flyBoardOverlay') && document.getElementById('flyBoardOverlay').classList.contains('visible')) { closeFlyBoard(); return; }
  if (document.getElementById('aiExpoOverlay') && document.getElementById('aiExpoOverlay').classList.contains('visible')) { closeAiExpo(); return; }
  if (document.getElementById('aiReviewOverlay').classList.contains('visible')) { closeAiReview(); return; }
  if (document.getElementById('newsPanelOverlay') && document.getElementById('newsPanelOverlay').classList.contains('visible')) { closeNewsPanel(); return; }
  if (document.getElementById('cfDetailOverlay') && document.getElementById('cfDetailOverlay').classList.contains('visible')) { v57CloseFactDetail(); return; }
  if (document.getElementById('coldfactOverlay') && document.getElementById('coldfactOverlay').classList.contains('visible')) { closeColdFacts(); return; }
  closeDetail();
});

function createStars() {
  const layer = document.getElementById('starsLayer');
  if (!layer) return;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 50; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.width = star.style.height = (Math.random() * 2.2 + 0.8) + 'px';
    star.style.setProperty('--dur', (Math.random() * 3 + 2) + 's');
    star.style.setProperty('--delay', Math.random() * 5 + 's');
    frag.appendChild(star);
  }
  layer.appendChild(frag);
}

function showToast() {
  const toast = document.getElementById('announceToast');
  if (!toast) return;
  setTimeout(() => toast.classList.add('show'), 400);
  setTimeout(() => dismissToast(), 6000);
}
function dismissToast() {
  const toast = document.getElementById('announceToast');
  if (toast) toast.classList.remove('show');
}

/* ============================================================
   三期 v59：公告触达（对外公告）
   数据源：GET /api/announcements?scope=public（走统一后端基址 P3_API_BASE）
   行为：进入页面拉取一次 + 定时轮询；有公告→常驻板块出现并自动弹窗；
        公告被撤回 / 接口不可用→板块与弹窗静默隐藏，不报错、不阻塞页面。
   ============================================================ */
var ANN_POLL_MS = 60000;
var annState = { items: [], timer: null, seenKey: '', closedKey: '', inited: false };

function annEsc(s) {
  return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function(c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
  });
}

function annTimeText(iso) {
  var s = String(iso || '').trim();
  if (!s) return '';
  var d = new Date(s);
  if (isNaN(d.getTime())) return '';
  function p(n) { return (n < 10 ? '0' : '') + n; }
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}

/* 只保留对外公告（scope=public），并做空值清洗 */
function annNormalize(list) {
  if (!Array.isArray(list)) return [];
  var out = [];
  for (var i = 0; i < list.length; i++) {
    var it = list[i] || {};
    var scope = String(it.scope || 'public');
    if (scope && scope !== 'public') continue;
    var title = String(it.title || '').trim();
    var content = String(it.content || it.body || it.text || '').trim();
    if (!title && !content) continue;
    out.push({
      id: String(it.id || it.key || ''),
      title: title,
      content: content,
      createdAt: String(it.createdAt || it.created_at || it.ts || '')
    });
  }
  return out;
}

function annFetch() {
  return p3Get('/api/announcements?scope=public').then(function(res) {
    var list = Array.isArray(res) ? res : ((res && (res.items || res.data || res.list || res.announcements)) || []);
    return annNormalize(list);
  });
}

function annItemHtml(it) {
  var t2 = annTimeText(it.createdAt);
  return '<div class="ann-item">' +
    (it.title ? '<div class="ann-item-title">' + annEsc(it.title) + '</div>' : '') +
    (it.content ? '<div class="ann-item-body">' + annEsc(it.content) + '</div>' : '') +
    (t2 ? '<div class="ann-item-time">' + annEsc(t2) + '</div>' : '') +
    '</div>';
}

function annRender() {
  var panel = document.getElementById('annPanel');
  var listEl = document.getElementById('annPanelList');
  var titleEl = document.getElementById('annPanelTitle');
  if (!panel || !listEl) return;
  var items = annState.items;
  if (!items.length) {
    panel.classList.remove('visible');
    listEl.innerHTML = '';
    if (titleEl) titleEl.textContent = '';
    closeAnnModal();
    return;
  }
  if (titleEl) titleEl.textContent = items[0].title || '最新公告';
  var html = '';
  for (var i = 0; i < items.length && i < 3; i++) html += annItemHtml(items[i]);
  listEl.innerHTML = html;
  panel.classList.add('visible');
}

function annKeyOf(items) {
  return (items || []).map(function(x) { return x.id + '|' + x.title + '|' + x.content; }).join('##');
}

function openAnnModal() {
  if (!annState.items.length) return;
  var body = document.getElementById('annModalBody');
  var titleEl = document.getElementById('annModalTitle');
  if (titleEl) titleEl.textContent = annState.items[0].title || '公告';
  if (body) {
    var html = '';
    for (var i = 0; i < annState.items.length; i++) html += annItemHtml(annState.items[i]);
    body.innerHTML = html;
  }
  var el = document.getElementById('annOverlay');
  if (el) { el.classList.add('visible'); document.body.style.overflow = 'hidden'; }
  annState.closedKey = annKeyOf(annState.items);
}

function closeAnnModal() {
  var el = document.getElementById('annOverlay');
  if (!el) return;
  el.classList.remove('visible');
  try { syncBodyScrollLock(); } catch (e) { document.body.style.overflow = ''; }
}

function annBackdrop(e) {
  if (e && e.target === e.currentTarget) closeAnnModal();
}

function annApply(items) {
  annState.items = items || [];
  annRender();
  if (!annState.items.length) return;
  var key = annKeyOf(annState.items);
  if (key && key !== annState.seenKey && key !== annState.closedKey) {
    annState.seenKey = key;
    openAnnModal();
  }
}

function annLoadOnce() {
  return annFetch().then(function(items) {
    annApply(items);
    return items;
  }).catch(function() {
    // 接口不可用：静默隐藏板块与弹窗，页面不报错、不阻塞
    annState.items = [];
    annRender();
    return [];
  });
}

function initAnnouncements() {
  annState.inited = true;
  if (!document.getElementById('annPanel')) return;
  annLoadOnce();
  if (annState.timer) clearInterval(annState.timer);
  annState.timer = setInterval(annLoadOnce, ANN_POLL_MS);
}

// ===== AI 收藏分析 =====
function openCollectAnalysis() {
  document.getElementById('collectAnalysisOverlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
  runCollectAnalysis();
}
function closeCollectAnalysis() {
  document.getElementById('collectAnalysisOverlay').classList.remove('visible');
  document.body.style.overflow = '';
}
function caShow(which) {
  document.getElementById('caEmpty').style.display = which === 'empty' ? 'block' : 'none';
  document.getElementById('caLoading').style.display = which === 'loading' ? 'flex' : 'none';
  document.getElementById('caResultWrap').style.display = which === 'result' ? 'block' : 'none';
  document.getElementById('caErr').style.display = which === 'err' ? 'block' : 'none';
}
function runCollectAnalysis(retryLeft) {
  if (typeof retryLeft !== 'number') retryLeft = 1;
  var ids = collection ? Array.from(collection) : [];
  if (!ids.length) { caShow('empty'); return; }
  caShow('loading');
  var lang = (typeof currentLang !== 'undefined') ? currentLang : 'zh';
  var catZh = { civil: '民航客机', fighter: '战斗机', bomber: '轰炸机', transport: '运输机', helicopter: '直升机' };
  var catEn = { civil: 'Civil', fighter: 'Fighter', bomber: 'Bomber', transport: 'Transport', helicopter: 'Helicopter' };
  var catMap = lang === 'en' ? catEn : catZh;
  function fmt(a) { return a.code + '（' + (catMap[a.category] || a.category) + '，' + a.country + '）'; }
  var list = ids.map(function(id) {
    var a = aircrafts.find(function(x) { return x.id === id; });
    return a ? fmt(a) : null;
  }).filter(Boolean);
  var ownedSet = {};
  ids.forEach(function(id) { ownedSet[id] = true; });
  var unownedList = aircrafts.filter(function(a) { return !ownedSet[a.id]; });
  var allList = (unownedList.length ? unownedList : aircrafts).map(fmt).join('\n');
  var prompt = '你是航空收藏品鉴专家。用户收藏了以下机型：\n' + list.join('\n') +
    '\n\n可选机型全集（用于最后推荐尚未收藏的机型）：\n' + allList +
    '\n\n请为用户生成一份生动有趣的「机库收藏洞察报告」，用' + (lang === 'en' ? 'English' : '中文') +
    '输出，必须包含：1）一句话整体评价（如"你的机库偏爱宽体机""你是波音铁粉"）；2）分类偏好：宽体/窄体/支线/军用等倾向；3）制造商偏好：波音/空客/商飞/巴西等；4）时代偏好：经典复古还是现代前沿；5）趣味标签 2-3 个（如"宽体收藏家""波音铁粉""复古情怀党"）；6）收藏建议：从可选机型全集中推荐 1-2 款用户尚未收藏且符合其偏好的机型并说明理由。风格活泼有趣，适度使用 emoji，用 Markdown 格式（标题、列表、加粗）输出。整篇报告控制在 450 字以内，务必精炼，不要冗长铺陈。';
  var controller = new AbortController();
  var timeoutId = setTimeout(function() { controller.abort(); }, 90000);
  AIBridge.chat({
    timeout: 90000,
    tier: 'flagship',
    feature: 'collect_analysis',
    messages: [
      { role: 'system', content: lang === 'en' ? 'You are a witty aviation collection analyst. Always reply in Markdown, lively and fun.' : '你是一位风趣的航空收藏品鉴专家，始终用活泼有趣的 Markdown 输出。' },
      { role: 'user', content: prompt }
    ],
    max_tokens: 700,
    temperature: 0.8,
    signal: controller.signal
  }).then(function(d) {
    clearTimeout(timeoutId);
    var text = (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || '';
    if (!text) throw new Error('empty');
    document.getElementById('caReport').innerHTML = renderMarkdown(text);
    caShow('result');
  }).catch(function() {
    clearTimeout(timeoutId);
    if (retryLeft > 0) { setTimeout(function() { runCollectAnalysis(retryLeft - 1); }, 1500); return; }
    document.getElementById('caErrText').textContent = t('collectAnalysisErr');
    caShow('err');
  });
}

// ===== 反馈与建议（v69：仅提交至站内自营后台，不再使用任何第三方代码托管平台） =====
function openFeedback() {
  var o = document.getElementById('feedbackOverlay');
  if (o) o.classList.add('show');
}
function closeFeedback() {
  var o = document.getElementById('feedbackOverlay');
  if (o) o.classList.remove('show');
}
function feedbackBackdrop(e) {
  if (e && e.target && e.target.id === 'feedbackOverlay') closeFeedback();
}
function fbPickType(btn) {
  var chips = document.querySelectorAll('#feedbackOverlay .fb-chip');
  for (var i = 0; i < chips.length; i++) chips[i].classList.remove('on');
  btn.classList.add('on');
}
function fbFieldValue(id) {
  var el = document.getElementById(id);
  return el ? String(el.value || '').trim() : '';
}
function fbBuildText() {
  var type = '功能建议';
  var sel = document.querySelector('#feedbackOverlay .fb-chip.on');
  if (sel) type = sel.getAttribute('data-fb');
  var content = (document.getElementById('fbContent').value || '').trim();
  if (!content) return null;
  var name = fbFieldValue('fbName');
  var phone = fbFieldValue('fbPhone');
  var email = fbFieldValue('fbEmail');
  var lines = ['【反馈类型】' + type, '', content];
  if (name) lines.push('', '【姓名】' + name);
  if (phone) lines.push('', '【手机号】' + phone);
  if (email) lines.push('', '【通知邮箱】' + email);
  return { type: type, content: content, name: name, phone: phone, email: email, text: lines.join('\n') };
}
function fbLog(rec) {
  var arr = [];
  try { arr = JSON.parse(localStorage.getItem('aviation-feedback-log') || '[]'); } catch (e) { arr = []; }
  arr.push(rec);
  try { localStorage.setItem('aviation-feedback-log', JSON.stringify(arr)); } catch (e) {}
}
/* v67：同步后台落库后，回写本地记录的同步状态（ok:受理通知状态 / failed / unsupported）
   v69：一并回写后台反馈 id，供「我的反馈记录」按 id 对齐线上处理进度 */
function fbMarkSync(time, status, id) {
  var arr = [];
  try { arr = JSON.parse(localStorage.getItem('aviation-feedback-log') || '[]'); } catch (e) { return; }
  for (var i = arr.length - 1; i >= 0; i--) {
    if (arr[i] && arr[i].time === time) { arr[i].sync = status; if (id) arr[i].id = id; break; }
  }
  try { localStorage.setItem('aviation-feedback-log', JSON.stringify(arr)); } catch (e) {}
}
/* v67：同步提交到自有后台（POST /api/feedback）；失败不阻塞本地记录与站内提交流程 */
function fbSyncToBackend(fb, recTime) {
  if (typeof p3Post !== 'function') { fbMarkSync(recTime, 'unsupported'); return; }
  var payload = {
    type: fb.type,
    content: fb.content,
    uid: (typeof p3GetAnonUid === 'function') ? p3GetAnonUid() : '',
    submittedAt: recTime
  };
  if (fb.name) payload.name = fb.name;
  if (fb.phone) payload.phone = fb.phone;
  if (fb.email) payload.email = fb.email;
  p3Post('/api/feedback', payload).then(function (res) {
    var st = (res && res.notify && res.notify.status) ? ('ok:' + res.notify.status) : 'ok';
    fbMarkSync(recTime, st, (res && res.id) ? res.id : '');
  }).catch(function (err) {
    fbMarkSync(recTime, 'failed');
    console.warn('[feedback] 后台同步失败（本地记录已保留）：', (err && err.message) ? err.message : err);
  });
}
function submitFeedback() {
  var fb = fbBuildText();
  if (!fb) { fbNote('err'); return; }
  var recTime = new Date().toISOString();
  var rec = { type: fb.type, content: fb.content, time: recTime, sync: 'pending' };
  if (fb.name) rec.name = fb.name;
  if (fb.phone) rec.phone = fb.phone;
  if (fb.email) rec.email = fb.email;
  fbLog(rec);
  // v69：已取消第三方 Issues 跳转，反馈统一提交至站内自营后台（提交后可在「我的反馈记录」查看进度）
  fbSyncToBackend(fb, recTime);
  fbNote('ok');
}
function copyFeedback() {
  var fb = fbBuildText();
  if (!fb) { fbNote('err'); return; }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(fb.text).then(function() { fbNote('copy'); }).catch(function() { legacyCopy(fb.text); });
  } else {
    legacyCopy(fb.text);
  }
}
function legacyCopy(text) {
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); fbNote('copy'); } catch (e) { fbNote('err'); }
  ta.remove();
}
function exportFeedbackLog() {
  var arr = [];
  try { arr = JSON.parse(localStorage.getItem('aviation-feedback-log') || '[]'); } catch (e) { arr = []; }
  var blob = new Blob([JSON.stringify(arr, null, 2)], { type: 'application/json' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'aviation-feedback-log.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(a.href);
  fbNote('export');
}
function fbNote(kind) {
  var el = document.getElementById('fbNote');
  if (!el) return;
  var key = kind === 'ok' ? 'fbNoteOk' : kind === 'copy' ? 'fbNoteCopy' : kind === 'export' ? 'fbNoteExport' : 'fbNoteErr';
  el.textContent = t(key);
  el.className = 'fb-note' + (kind === 'err' ? ' err' : '');
}

/* ============================================================
   v69：我的反馈记录
   - 离线：读取本机留底（localStorage: aviation-feedback-log）
   - 联网：按本机随机匿名标识请求站内自营后台 GET /api/my-feedback?uid=…
     拉取本人反馈的最新处理进度（new / doing / done）与站长回复
   ============================================================ */
function myFbEsc(s) {
  return String(s === undefined || s === null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function myFbLoadLocal() {
  var arr = [];
  try { arr = JSON.parse(localStorage.getItem('aviation-feedback-log') || '[]'); } catch (e) { arr = []; }
  return Array.isArray(arr) ? arr : [];
}
function myFbTime(v) {
  if (!v) return '';
  var d = new Date(v);
  if (isNaN(d.getTime())) return String(v);
  function p(n) { return (n < 10 ? '0' : '') + n; }
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}
function myFbStatusKey(v) {
  var s = String(v || '').toLowerCase();
  if (s === 'doing' || s === 'processing' || s === 'in_progress' || s === 'accepted') return 'doing';
  if (s === 'done' || s === 'resolved' || s === 'closed' || s === 'replied') return 'done';
  return 'new';
}
function myFbStatusText(v) {
  var k = myFbStatusKey(v);
  return k === 'doing' ? t('myFbStDoing') : (k === 'done' ? t('myFbStDone') : t('myFbStNew'));
}
function myFbBadge(v) {
  var k = myFbStatusKey(v);
  var color = k === 'done' ? 'rgba(56,220,180,.55)' : (k === 'doing' ? 'rgba(64,145,255,.6)' : 'rgba(255,255,255,.22)');
  var bg = k === 'done' ? 'rgba(56,220,180,.16)' : (k === 'doing' ? 'rgba(64,145,255,.18)' : 'rgba(255,255,255,.08)');
  var fg = k === 'done' ? '#9ff2dc' : (k === 'doing' ? '#bcd9ff' : 'rgba(215,232,255,.75)');
  return '<span class="rec-status" style="border-color:' + color + ';background:' + bg + ';color:' + fg + '">' + myFbStatusText(v) + '</span>';
}
function myFbSteps(v) {
  var order = ['new', 'doing', 'done'];
  var labels = [t('myFbStNew'), t('myFbStDoing'), t('myFbStDone')];
  var idx = order.indexOf(myFbStatusKey(v));
  var html = '<span style="color:rgba(215,232,255,.55)">' + myFbEsc(t('myFbProgress')) + '：</span>';
  for (var i = 0; i < 3; i++) {
    var on = i <= idx;
    html += '<span style="display:inline-block;padding:1px 8px;border-radius:8px;margin:0 6px 0 0;font-size:11.5px;'
      + 'border:1px solid ' + (on ? 'rgba(120,200,255,.55)' : 'rgba(255,255,255,.14)') + ';'
      + 'background:' + (on ? 'rgba(64,145,255,.20)' : 'transparent') + ';'
      + 'color:' + (on ? '#cfe6ff' : 'rgba(200,220,245,.45)') + '">' + myFbEsc(labels[i]) + '</span>';
  }
  return html;
}
function myFbItemHtml(it) {
  var type = it.type || '反馈';
  var content = it.content || '';
  var reply = it.reply || '';
  var meta = [];
  if (it.timeText) meta.push(myFbEsc(it.timeText));
  meta.push(myFbEsc(it.from === 'remote' ? t('myFbRemoteTag') : t('myFbLocalTag')));
  var img = '';
  return '<div class="rec-item">'
    + '<div class="rec-item-title">【' + myFbEsc(type) + '】' + myFbEsc(content.slice(0, 22)) + (content.length > 22 ? '…' : '') + myFbBadge(it.status) + '</div>'
    + '<div class="rec-item-meta">' + meta.join(' · ') + '</div>'
    + '<div style="margin-top:8px;font-size:12.5px;line-height:1.7;color:rgba(215,232,255,.9);white-space:pre-wrap;word-break:break-word">' + myFbEsc(content) + '</div>'
    + '<div class="rec-item-meta" style="margin-top:10px">' + myFbSteps(it.status) + '</div>'
    + (reply ? '<div class="rec-item-reply">' + myFbEsc(t('myFbReply')) + myFbEsc(reply) + '</div>' : '')
    + img
    + '</div>';
}
function myFbRender(remote, local) {
  var box = document.getElementById('myFbList');
  if (!box) return;
  var map = {};
  var order = [];
  var push = function(key, obj) { if (!map[key]) { map[key] = obj; order.push(key); } };
  // 先放线上（含最新进度与站长回复）
  (remote || []).forEach(function(r) {
    var id = String(r.id || r.fbId || '').toLowerCase();
    var key = id ? ('id:' + id) : ('t:' + String(r.createdAt || r.submittedAt || r.time || ''));
    if (!key || key === 't:') return;
    push(key, { type: r.type, content: r.content, status: r.status, reply: r.reply || r.adminReply || '', timeText: myFbTime(r.createdAt || r.submittedAt || r.time), from: 'remote', sortKey: String(r.createdAt || r.submittedAt || r.time || '') });
  });
  // 再合并本机留底：同 id 或同时间视为同一条，缺失字段用本机数据补全
  (local || []).forEach(function(l) {
    var id = String(l.id || '').toLowerCase();
    var key = id ? ('id:' + id) : ('t:' + String(l.time || ''));
    if (!key || key === 't:') return;
    if (map[key]) {
      if (!map[key].type) map[key].type = l.type;
      if (!map[key].content) map[key].content = l.content;
      if (!map[key].timeText) map[key].timeText = myFbTime(l.time);
      if (!map[key].reply && l.reply) map[key].reply = l.reply;
      return;
    }
    push(key, { type: l.type, content: l.content, status: l.status, reply: l.reply || '', timeText: myFbTime(l.time), from: 'local', sortKey: String(l.time || '') });
  });
  var items = order.map(function(k) { return map[k]; }).sort(function(a, b) { return String(b.sortKey).localeCompare(String(a.sortKey)); });
  if (!items.length) {
    box.innerHTML = '<div class="rec-empty">' + myFbEsc(t('myFbEmpty')) + '</div>';
    return;
  }
  var html = '';
  for (var i = 0; i < items.length; i++) html += myFbItemHtml(items[i]);
  box.innerHTML = html;
}
function openMyFeedback() {
  var el = document.getElementById('myFbOverlay');
  if (!el) return;
  var box = document.getElementById('myFbList');
  var local = myFbLoadLocal();
  if (box) box.innerHTML = '<div class="rec-loading">' + myFbEsc(t('myFbLoading')) + '</div>';
  el.classList.add('visible');
  document.body.style.overflow = 'hidden';
  // 先渲染本机留底（离线可用），再联网刷新线上进度
  myFbRender([], local);
  p3Get('/api/my-feedback?uid=' + encodeURIComponent(p3GetAnonUid())).then(function(res) {
    myFbRender(p3PickList(res), local);
  }).catch(function() {
    myFbRender([], local);
  });
}
function closeMyFeedback() {
  var el = document.getElementById('myFbOverlay');
  if (el) el.classList.remove('visible');
  syncBodyScrollLock();
}
function myFbBackdrop(e) {
  if (e && e.target === e.currentTarget) closeMyFeedback();
}

// ===== 更新通知横幅 =====
function dismissUpdateBanner() {
  const banner = document.getElementById('updateBanner');
  if (banner) banner.classList.remove('visible');
  localStorage.setItem('aviation-update-20260827-v53', '1');
}

/* ============================================================
 * 站内横幅统一数据源（/api/banners）
 * 后台维护：ads.html / 后台横幅配置；前端只读渲染。
 * 接口不可用或未配置时回落到 GC_BUILTIN_BANNERS，保证线上永不空窗。
 * 字段：id / title / sub / href / position / form / enabled / order / source
 * ============================================================ */
var GC_BUILTIN_BANNERS = [
  {
    id: 'builtin-launch-a320',
    title: '新上架 · 空客 A320 系列综合研究报告',
    sub: '约 3.5 万字，¥5 一次购买长期可读，含唯一追踪码',
    href: '/pay/a320.html',
    position: 'launch',
    form: 'strip',
    enabled: true,
    order: 10,
    source: 'builtin'
  }
];
var gcBannersPromise = null;
function gcBannerItems() {
  if (gcBannersPromise) return gcBannersPromise;
  gcBannersPromise = fetch('/api/banners', { headers: { Accept: 'application/json' }, cache: 'default' })
    .then(function (r) { return r.json(); })
    .then(function (d) { return (d && d.ok && Array.isArray(d.items)) ? d.items : null; })
    .catch(function () { return null; });
  return gcBannersPromise;
}

// 新上架横幅（position=launch）：优先接口，其次内置兜底
function initLaunchBanner() {
  var box = document.getElementById('gcLaunchBanner');
  if (!box) return;
  gcBannerItems().then(function (items) {
    var pool = (items && items.length ? items : GC_BUILTIN_BANNERS) || [];
    var hit = pool.filter(function (b) { return b.position === 'launch' && b.enabled !== false; })[0];
    if (!hit) return;
    var dkey = 'gc-banner-dismiss-' + (hit.id || 'launch');
    try { if (localStorage.getItem(dkey) === '1') return; } catch (e) {}

    box.innerHTML = '';
    var flag = document.createElement('span');
    flag.className = 'gl-flag';
    flag.textContent = 'NEW';
    box.appendChild(flag);

    var txt = document.createElement('div');
    txt.className = 'gl-txt';
    var b = document.createElement('b');
    b.textContent = hit.title || '';
    txt.appendChild(b);
    if (hit.sub) {
      var sp = document.createElement('span');
      sp.textContent = hit.sub;
      txt.appendChild(sp);
    }
    box.appendChild(txt);

    if (hit.href) {
      var go = document.createElement('a');
      go.className = 'gl-go';
      go.href = hit.href;
      go.textContent = '去解锁 →';
      box.appendChild(go);
    }

    var cl = document.createElement('button');
    cl.type = 'button';
    cl.className = 'gl-close';
    cl.setAttribute('aria-label', '关闭');
    cl.innerHTML = '&times;';
    cl.addEventListener('click', function () {
      box.classList.remove('show');
      try { localStorage.setItem(dkey, '1'); } catch (e) {}
    });
    box.appendChild(cl);

    box.classList.add('show');
  });
}

function initUpdateBanner() {
  if (localStorage.getItem('aviation-update-20260827-v53')) return;
  const banner = document.getElementById('updateBanner');
  const bannerText = document.getElementById('updateBannerText');
  if (!banner || !bannerText) return;

  const showFallback = function () {
    bannerText.innerHTML = t('updateBanner');
    banner.classList.add('visible');
  };

  gcBannerItems().then(function (items) {
    const hit = (items || []).filter(function (b) { return b.position === 'top' && b.enabled !== false; })[0];
    if (!hit || !hit.title) { showFallback(); return; }
    const hi = document.createElement('span');
    hi.className = 'banner-highlight';
    hi.textContent = hit.title;
    bannerText.innerHTML = '';
    bannerText.appendChild(hi);
    if (hit.sub) {
      const sep = document.createElement('span');
      sep.className = 'banner-sep';
      sep.textContent = ' · ';
      bannerText.appendChild(sep);
      bannerText.appendChild(document.createTextNode(hit.sub));
    }
    if (hit.href) {
      bannerText.style.cursor = 'pointer';
      bannerText.addEventListener('click', function () { location.href = hit.href; });
    }
    banner.classList.add('visible');
  });
}

// ===== AI 航空问答 =====
/* ============================================================
 * AIBridge —— 主站 AI 统一调用层（前端零密钥）
 * 依赖：同源部署的 AI 服务端中台（/api/token、/api/chat）
 * 全部凭据仅存放在服务端环境变量；前端不持有任何密钥常量
 * ============================================================ */
window.AIBridge = (function () {
  'use strict';

  var TOKEN_SCOPE = 'chat';
  var TOKEN_TTL = 900;          /* 令牌有效期（秒），服务端上限 3600 */
  var tokenCache = { value: '', expireAt: 0 };
  var bootPromise = null;

  /* 1) 首次访问：拿访客 Cookie（ai_vid），只需一次 */
  function bootstrap() {
    if (bootPromise) return bootPromise;
    bootPromise = fetch('/api/token?bootstrap=1', {
      method: 'GET',
      credentials: 'include'
    }).catch(function () { bootPromise = null; });
    return bootPromise;
  }

  /* 2) 取短期令牌（带内存缓存，提前 60 秒续签；网络抖动自动重试，最多 3 次） */
  async function getToken(force) {
    var now = Math.floor(Date.now() / 1000);
    if (!force && tokenCache.value && tokenCache.expireAt - 60 > now) {
      return tokenCache.value;
    }
    await bootstrap();
    var lastErr = null;
    for (var attempt = 0; attempt < 3; attempt++) {
      try {
        var res = await fetch('/api/token', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ scope: TOKEN_SCOPE, ttl: TOKEN_TTL })
        });
        var json = await res.json().catch(function () { return {}; });
        if (json && json.ok && json.token) {
          tokenCache.value = json.token;
          tokenCache.expireAt = now + (json.expiresIn || TOKEN_TTL);
          return json.token;
        }
        lastErr = 'TOKEN_FAILED: ' + ((json && json.error) || res.status);
      } catch (e) {
        lastErr = String((e && e.message) || e);
      }
      if (attempt < 2) await new Promise(function (r) { setTimeout(r, 600 * (attempt + 1)); });
    }
    throw new Error(lastErr || 'TOKEN_FAILED');
  }

  /* 2.5) AI 失败上报管理员：自动记入 /api/qa-logs（后台「答不上来的问题 Top 榜」与记录数） */
  function reportAiFailure(o, err) {
    try {
      var q = '';
      var msgs = (o && o.messages) || [];
      for (var i = msgs.length - 1; i >= 0; i--) {
        var mm = msgs[i];
        if (mm && mm.role === 'user') {
          q = mm.content || '';
          if (Array.isArray(q)) {
            q = q.map(function (p) { return (p && (p.text || p.content)) || ''; }).join(' ');
          }
          break;
        }
      }
      q = String(q || '').slice(0, 200);
      if (!q) return;
      var _uid = '';
      try { if (typeof p3GetAnonUid === 'function') _uid = p3GetAnonUid(); } catch (e) {}
      fetch('/api/qa-logs', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ q: q, reason: 'llm-failed', hits: 0, answered: false, uid: _uid })
      }).catch(function () {});
    } catch (e) {}
  }

  /* 3) 统一请求：入参沿用 OpenAI 风格（messages / temperature / max_tokens），
   *    返回值也伪装成 OpenAI 风格，旧代码的 data.choices[0].message.content 无需改动。 */
  async function chat(opts) {
    var o = opts || {};
    var token = await getToken(false);

    var body = {
      messages: o.messages || [],
      stream: false
    };
    if (o.tier) body.tier = o.tier;
    /* >>> av-stage1 route >>> */
    /* 双模型路由：仅主问答（未指定 tier）走左上角模型选择器；tier 调用（测评/新闻等）行为不变 */
    var _avRoute = null;
    if (!o.tier) {
      if (o.provider || o.model || o.mode) {
        _avRoute = { provider: o.provider, model: o.model, mode: o.mode };
      } else if (typeof window.__avAiRoute === 'function') {
        _avRoute = window.__avAiRoute();
      }
    }
    if (_avRoute) {
      _avRoute.mode = _avRoute.mode || 'deep';
      _avRoute.provider = _avRoute.provider || 'kimi';
      body.provider = _avRoute.provider;
      body.mode = _avRoute.mode;
      body.model = _avRoute.model || 'kimi-k2.6';
    } else if (o.model && !o.tier) {
      body.model = o.model;
    }
    /* <<< av-stage1 route <<< */
    if (o.feature) body.feature = o.feature;
    if (typeof o.temperature === 'number') body.temperature = o.temperature;
    if (typeof o.max_tokens === 'number') body.maxTokens = o.max_tokens;

    var controller = new AbortController();
    var timeoutId = setTimeout(function () { controller.abort(); }, o.timeout || (AI_CONFIG && AI_CONFIG.timeout) || 90000);

    /* 网络抖动/5xx 自动重试一次（令牌刷新重试除外），超时不重试避免服务端双倍负载 */
    function isRetryableErr(err, status) {
      if (status >= 500 && status <= 599) return true;
      if (!err) return false;
      var msg = String(err.message || err.name || '');
      if (/abort|timeout|timed out/i.test(msg)) return false;
      return true; // 网络层错误（TypeError: fetch failed / IncompleteRead / SSL 等）
    }
    async function doChat(body2, token2) {
      /* 登录令牌：服务端据此把旗舰额度按「登录用户」计量（未登录走访客维度） */
      var acctTk = '';
      try { acctTk = localStorage.getItem('gc_acct_token') || ''; } catch (e2) {}
      /* BYOK：用户自带 Kimi API Key，仅随本次请求透传，服务端不存储 */
      var byok = '';
      try { byok = localStorage.getItem('gc_byok_key') || ''; } catch (e3) {}
      if (byok && body2 && typeof body2 === 'object') body2.byokKey = byok;
      var hdrs = { 'Content-Type': 'application/json', 'X-AI-Token': token2 };
      if (acctTk) hdrs['X-Acct-Token'] = acctTk;
      var rr = await fetch('/api/chat', {
        method: 'POST',
        credentials: 'include',
        headers: hdrs,
        body: JSON.stringify(body2),
        signal: o.signal || controller.signal
      });
      return rr;
    }

    /* 未登录：全站 AI 功能一律不可用（登录即默认解锁全部 AI 功能） */
    var gcTk = '';
    try { gcTk = localStorage.getItem('gc_acct_token') || ''; } catch (e0) {}
    if (!gcTk) {
      if (window.gcAccount && typeof window.gcAccount.open === 'function') {
        try { window.gcAccount.open({ reason: 'ai' }); } catch (e1) {}
      }
      var eNoLogin = new Error('请先登录后使用 AI 功能');
      eNoLogin.code = 'login_required';
      throw eNoLogin;
    }

    var res, json;
    try {
      res = await doChat(body, token);
      clearTimeout(timeoutId);

      /* 令牌过期 → 强制刷新后重试一次（不多次重试） */
      if (res.status === 401) {
        token = await getToken(true);
        res = await doChat(body, token);
      } else if (res.status >= 500) {
        /* 服务端 5xx：等 800ms 重试一次 */
        await new Promise(function (r) { setTimeout(r, 800); });
        res = await doChat(body, token);
      }
      json = await res.json().catch(function () { return null; });
      /* 黑名单：所有 AI 模式（文字问答 / 图片识别 / 机型评价 / 执飞推荐）统一弹站内通知 */
      if (json && (json.blocked === true || json.error === 'banned' || json.error === 'blocked' || json.error === 'account_banned')) {
        if (typeof window.__siteBlockCard === 'function') window.__siteBlockCard(json.blocked || json.block || {});
        var eBlocked = new Error('blocked');
        eBlocked.code = 'blocked';
        throw eBlocked;
      }
    } catch (err) {
      /* 黑名单 / 未登录属于业务态，不重试直接抛出（避免重复弹卡） */
      if (err && (err.code === 'blocked' || err.code === 'login_required')) throw err;
      /* 网络层错误（跨境网络抖动常见）：重试一次；超时/中断不重试 */
      var retried = false;
      if (isRetryableErr(err)) {
        try {
          res = await doChat(body, token);
          clearTimeout(timeoutId);
          json = await res.json().catch(function () { return null; });
          retried = true;
        } catch (e2) {
          err = e2;
        }
      }
      if (!retried || !json || (res && res.status >= 500)) {
        if (!retried && !isRetryableErr(err) && (res && res.status === 401)) {
          /* 令牌失效重试分支已在上层处理 */
        }
        /* AI 无法回答（网络失败 / 超时 / 服务端错误）→ 自动上报管理员，后台可查记录数 */
        reportAiFailure(o, err);
        throw err;
      }
    } finally {
      clearTimeout(timeoutId);
    }

    /* 服务端降级体可能以 OpenAI 形态返回（无 ok 字段），兼容解析避免被误判为失败 */
    if (json && json.ok !== true) {
      var _c0 = (json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content);
      if (_c0) {
        json = { ok: true, answer: _c0, model: json.model, degraded: true, finishReason: (json.choices[0].finish_reason || 'stop') };
      }
    }
    /* 访客协助：受限（403 委婉文案）→ 在线提示并可提交「协助申请」 */
    if (res && res.status === 403 && json && json.error && String(json.message || '').indexOf('协助申请') >= 0) {
      try { if (window.AiFeedback) window.AiFeedback.showRestricted(String(json.message || '')); } catch (e) {}
      var rerr = new Error('AI_RESTRICTED: ' + (json.message || ''));
      rerr.code = json.error;
      rerr.status = 403;
      throw rerr;
    }
    if (!json || json.ok !== true) {
      var err = new Error('AI_FAILED: ' + ((json && json.error) || res.status));
      err.code = (json && json.error) || 'http_' + res.status;
      err.status = res.status;
      throw err;
    }

    /* 归一化为 OpenAI 风格响应，旧解析代码无需改动 */
    var _norm = {
      choices: [{ index: 0, message: { role: 'assistant', content: json.answer || '' }, finish_reason: json.finishReason || 'stop' }],
      model: json.model,
      _tier: json.tier,
      _cached: !!json.cached,
      _degraded: !!json.degraded,
      _degradeKind: json.degradeKind || '',
      _usage: json.usage,
      _requestId: json.requestId
    };
    /* 主动 AI：回答不准确 / 缺信息时在线通知用户，可反馈站长或补充信息 */
    try { if (window.AiFeedback) window.AiFeedback.maybe(o, _norm); } catch (e) {}
    return _norm;
  }

  /* 4) 便捷取文本 */
  async function text(opts) {
    var r = await chat(opts);
    return (r.choices[0].message.content || '').trim();
  }

  return { bootstrap: bootstrap, getToken: getToken, chat: chat, text: text };
})();

/* ===== 主动 AI 反馈助手：回答不准确时在线通知 + 可反馈站长 + 引导补全信息 ===== */
(function () {
  'use strict';
  var STYLE_ID = 'ai-feedback-style';
  if (!document.getElementById(STYLE_ID)) {
    var css = document.createElement('style');
    css.id = STYLE_ID;
    css.textContent = [
      '#aiFeedbackWrap{position:fixed;right:18px;bottom:88px;z-index:99999;max-width:330px;transform:translateY(30px);opacity:0;pointer-events:none;transition:transform .5s cubic-bezier(.2,.9,.3,1.2),opacity .4s ease;font-family:inherit}',
      '#aiFeedbackWrap.show{transform:translateY(0);opacity:1;pointer-events:auto}',
      '#aiFeedbackCard{position:relative;overflow:hidden;border-radius:16px;padding:14px 16px 12px;background:linear-gradient(145deg,rgba(24,28,44,.96),rgba(16,19,32,.98));border:1px solid rgba(120,150,255,.28);box-shadow:0 12px 34px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.04),inset 0 1px 0 rgba(255,255,255,.08);color:#eef1ff;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}',
      '#aiFeedbackCard::before{content:"";position:absolute;top:-40%;left:-20%;width:140%;height:120%;background:radial-gradient(ellipse at 30% 20%,rgba(90,120,255,.16),transparent 60%);pointer-events:none;animation:aiFbGlow 4.5s ease-in-out infinite}',
      '@keyframes aiFbGlow{0%,100%{opacity:.5;transform:translateX(0)}50%{opacity:1;transform:translateX(8%)}}',
      '#aiFeedbackCard .fb-title{font-size:14px;font-weight:700;letter-spacing:.3px;margin-bottom:5px;display:flex;align-items:center;gap:7px}',
      '#aiFeedbackCard .fb-title .dot{width:8px;height:8px;border-radius:50%;background:#ffd166;box-shadow:0 0 10px rgba(255,209,102,.9);animation:aiFbPing 1.8s ease-out infinite}',
      '@keyframes aiFbPing{0%{box-shadow:0 0 0 0 rgba(255,209,102,.55)}70%{box-shadow:0 0 0 8px rgba(255,209,102,0)}100%{box-shadow:0 0 0 0 rgba(255,209,102,0)}}',
      '#aiFeedbackCard .fb-desc{font-size:12.5px;line-height:1.55;color:#b9c3e6;margin-bottom:10px}',
      '#aiFeedbackCard .fb-actions{display:flex;gap:8px;flex-wrap:wrap}',
      '#aiFeedbackCard .fb-btn{flex:1;min-width:120px;padding:7px 10px;border:0;border-radius:9px;font-size:12.5px;font-weight:600;cursor:pointer;transition:transform .18s ease,box-shadow .18s ease,filter .18s ease;background:linear-gradient(135deg,#4a63ff,#6a3dff);color:#fff;box-shadow:0 3px 12px rgba(74,99,255,.35)}',
      '#aiFeedbackCard .fb-btn:hover{transform:translateY(-1px);filter:brightness(1.12);box-shadow:0 5px 16px rgba(74,99,255,.5)}',
      '#aiFeedbackCard .fb-btn:active{transform:scale(.97)}',
      '#aiFeedbackCard .fb-btn.ghost{background:rgba(120,150,255,.12);color:#c6d2ff;box-shadow:none;border:1px solid rgba(120,150,255,.3)}',
      '#aiFeedbackCard .fb-btn.ghost:hover{background:rgba(120,150,255,.2)}',
      '#aiFeedbackCard .fb-input{display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:8px 10px;border-radius:8px;border:1px solid rgba(120,150,255,.25);background:rgba(8,12,26,.5);color:#eef1ff;font-size:12.5px;outline:none;transition:border .2s,box-shadow .2s}',
      '#aiFeedbackCard .fb-input:focus{border-color:#4a63ff;box-shadow:0 0 0 3px rgba(74,99,255,.18)}',
      '#aiFeedbackCard .fb-input::placeholder{color:#6b76a8}',
      '#aiFeedbackCard .fb-close{position:absolute;top:8px;right:10px;width:22px;height:22px;border:0;background:transparent;color:#7f8ac0;font-size:16px;line-height:1;cursor:pointer;border-radius:50%;transition:background .2s,color .2s}',
      '#aiFeedbackCard .fb-close:hover{background:rgba(255,255,255,.08);color:#fff}',
      '#aiFeedbackCard .fb-sent{font-size:12.5px;color:#7ee0a3;font-weight:600;display:none;padding:2px 0}',
      '@media (max-width:640px){#aiFeedbackWrap{right:12px;left:12px;max-width:none;bottom:80px}}'
    ].join('\n');
    document.head.appendChild(css);
  }

  var wrap = null;
  function ensureWrap() {
    if (wrap && document.body.contains(wrap)) return wrap;
    wrap = document.createElement('div');
    wrap.id = 'aiFeedbackWrap';
    wrap.innerHTML = '' +
      '<div id="aiFeedbackCard">' +
      '<button class="fb-close" id="aiFbClose" aria-label="关闭">✕</button>' +
      '<div id="aiFbNormal">' +
      '<div class="fb-title"><span class="dot"></span><span id="aiFbTitle">这次回答可能不够准确</span></div>' +
      '<div class="fb-desc" id="aiFbDesc">你的问题我已经记下来啦，站长看到后会持续优化 AI。你也可以直接反馈，或补充信息让我答得更准～</div>' +
      '<div class="fb-actions">' +
      '<button class="fb-btn" id="aiFbReport">反馈给站长</button>' +
      '<button class="fb-btn ghost" id="aiFbMore">补充信息再问</button>' +
      '</div>' +
      '<div class="fb-sent" id="aiFbSent">已送达，谢谢反馈！</div>' +
      '</div>' +
      '<div id="aiFbRestricted" style="display:none">' +
      '<div class="fb-title"><span class="dot"></span><span>AI 服务暂不可用</span></div>' +
      '<div class="fb-desc" id="aiFbRDesc">当前区域/账号暂不可使用 AI 服务。你可以提交协助申请，站长收到后会尽快处理～</div>' +
      '<input class="fb-input" id="aiFbRNote" placeholder="补充说明（选填）" maxlength="300">' +
      '<input class="fb-input" id="aiFbRContact" placeholder="联系方式（选填）" maxlength="120">' +
      '<div class="fb-actions">' +
      '<button class="fb-btn" id="aiFbRSend">提交协助申请</button>' +
      '<button class="fb-btn ghost" id="aiFbRClose">知道了</button>' +
      '</div>' +
      '<div class="fb-sent" id="aiFbRSent">已提交，站长收到后会尽快处理！</div>' +
      '</div>' +
      '</div>';
    document.body.appendChild(wrap);
    document.getElementById('aiFbClose').addEventListener('click', hide);
    document.getElementById('aiFbReport').addEventListener('click', reportToOwner);
    document.getElementById('aiFbMore').addEventListener('click', askMore);
    document.getElementById('aiFbRSend').addEventListener('click', submitAppeal);
    document.getElementById('aiFbRClose').addEventListener('click', hide);
    return wrap;
  }

  var hideTimer = null;
  function show() {
    ensureWrap();
    wrap.classList.add('show');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hide, 15000);
  }
  function hide() {
    clearTimeout(hideTimer);
    if (wrap) wrap.classList.remove('show');
  }

  var lastQuestion = '';
  function reportToOwner() {
    try {
      var q = String(lastQuestion || '').slice(0, 200);
      var uid = '';
      try { if (typeof p3GetAnonUid === 'function') uid = p3GetAnonUid(); } catch (e) {}
      fetch('/api/qa-logs', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ q: q, reason: 'user-report', hits: 0, answered: false, uid: uid })
      }).catch(function () {});
    } catch (e) {}
    document.getElementById('aiFbReport').style.display = 'none';
    document.getElementById('aiFbMore').style.display = 'none';
    document.getElementById('aiFbSent').style.display = 'block';
    setTimeout(hide, 2200);
  }
  function askMore() {
    hide();
    var inp = document.getElementById('aiChatInput');
    if (inp) {
      inp.focus();
      inp.placeholder = '补充机型 / 航班号 / 城市或日期，我能答得更准～';
    }
    /* 顺带给出可点示例（会话级只提示一次） */
    try {
      if (!sessionStorage.getItem('ai_fb_guided')) {
        sessionStorage.setItem('ai_fb_guided', '1');
        var q = String(lastQuestion || '');
        var tip = '试试补充：「' + q.slice(0, 24) + '」具体是指哪款机型 / 哪条航线呢？';
        try { if (typeof window.showAiToast === 'function') window.showAiToast(tip); } catch (e) {}
      }
    } catch (e) {}
  }

  var NEED_CONTEXT = /多少钱|票价|价格|怎么买|怎么去|几点|时刻|航班|航线|在哪|哪里|如何|路线|怎么飞|能不能|可以吗|是什么型号|是哪款/i;
  var HAS_ENTITY = /[0-9Ａ-Ｚa-zA-Z]{2,}|航班|CZ|MU|CA|HU|ZH|3U|9C|HU|MF|GS|机型|航空|机场|北京|上海|广州|深圳|成都|昆明|西安|重庆|杭州|南京|武汉|长沙|乌鲁木齐|拉萨/i;
  var SEEN_KEY = 'ai_feedback_seen';

  /* 受限提示：展示协助申请表单（10 分钟内不重复弹出） */
  function showRestricted(desc) {
    try {
      var now = Date.now();
      var seen = JSON.parse(sessionStorage.getItem(SEEN_KEY) || '{}');
      var k = 'restricted';
      if (seen[k] && now - seen[k] < 600000) return;
      seen[k] = now;
      sessionStorage.setItem(SEEN_KEY, JSON.stringify(seen));
    } catch (e) {}
    ensureWrap();
    document.getElementById('aiFbNormal').style.display = 'none';
    document.getElementById('aiFbRestricted').style.display = 'block';
    if (desc) document.getElementById('aiFbRDesc').textContent = desc + ' 你可以提交协助申请，站长收到后会尽快处理～';
    document.getElementById('aiFbRNote').value = '';
    document.getElementById('aiFbRContact').value = '';
    document.getElementById('aiFbRSend').style.display = '';
    document.getElementById('aiFbRClose').style.display = '';
    document.getElementById('aiFbRSent').style.display = 'none';
    show();
  }

  /* 提交协助申请（公开接口，访客标识由服务端从 Cookie 解析） */
  function submitAppeal() {
    var note = (document.getElementById('aiFbRNote').value || '').trim();
    var contact = (document.getElementById('aiFbRContact').value || '').trim();
    var btn = document.getElementById('aiFbRSend');
    btn.disabled = true;
    fetch('/api/admin/control?action=appeal', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ q: String(lastQuestion || '').slice(0, 200), note: note, contact: contact })
    }).then(function (r) { return r.json(); }).then(function (d) {
      btn.disabled = false;
      if (d && d.ok) {
        btn.style.display = 'none';
        document.getElementById('aiFbRClose').style.display = 'none';
        document.getElementById('aiFbRSent').style.display = 'block';
        setTimeout(hide, 2600);
      } else {
        btn.textContent = '提交失败，请重试';
        setTimeout(function () { btn.textContent = '提交协助申请'; }, 2200);
      }
    }).catch(function () {
      btn.disabled = false;
      btn.textContent = '网络异常，请重试';
      setTimeout(function () { btn.textContent = '提交协助申请'; }, 2200);
    });
  }

  function maybe(o, ret) {
    try {
      var msgs = (o && o.messages) || [];
      var q = '';
      for (var i = msgs.length - 1; i >= 0; i--) {
        var mm = msgs[i];
        if (mm && mm.role === 'user') { q = (mm.content || ''); break; }
      }
      if (Array.isArray(q)) q = q.map(function (p) { return (p && (p.text || p.content)) || ''; }).join(' ');
      q = String(q || '').trim();
      if (!q) return;
      var ans = (ret && ret.choices && ret.choices[0] && ret.choices[0].message && ret.choices[0].message.content) || '';
      ans = String(ans || '').trim();
      lastQuestion = q;

      var needNotice = false;
      var needGuide = false;
      if (ret && ret._degraded) needNotice = true;                      // 服务端降级兜底
      else if (ans.length < 10) needNotice = true;                       // 空答 / 过短
      if (NEED_CONTEXT.test(q) && !HAS_ENTITY.test(q)) needGuide = true; // 缺关键信息 → 引导补全

      if (!needNotice && !needGuide) return;
      /* 同类型提示 10 分钟内不重复骚扰 */
      var key = (needGuide ? 'g:' : 'n:') + q.slice(0, 40);
      try {
        var seen = JSON.parse(sessionStorage.getItem(SEEN_KEY) || '{}');
        var now = Date.now();
        if (seen[key] && now - seen[key] < 600000) return;
        seen[key] = now;
        sessionStorage.setItem(SEEN_KEY, JSON.stringify(seen));
      } catch (e) {}
      if (needGuide && !needNotice) {
        document.getElementById('aiFbTitle').textContent = '补充一下信息，答得更准';
        document.getElementById('aiFbDesc').textContent = '你的问题里还没提到机型 / 航班 / 城市等关键信息，补充后我会给出更准确的答案～';
      } else {
        document.getElementById('aiFbTitle').textContent = '这次回答可能不够准确';
        document.getElementById('aiFbDesc').textContent = '你的问题我已经记下来啦，站长看到后会持续优化 AI。你也可以直接反馈，或补充信息让我答得更准～';
      }
      show();
    } catch (e) {}
  }

  window.AiFeedback = { maybe: maybe, show: show, hide: hide, showRestricted: showRestricted, submitAppeal: submitAppeal };
})();


/* ===== AI 全局配置（已无密钥：调用统一走同源 /api/chat） ===== */
const AI_CONFIG = { timeout: 90000 };

// ===== 照片识机 =====
const PA_ENGINES = {1:4,2:2,3:2,4:2,5:2,6:2,7:2,8:2,9:2,10:2,20:2,21:2,22:4,23:4,24:4,25:0,26:4,27:4,28:4,29:3,30:3,31:2,32:2,33:4,34:4,35:4,36:4,37:2,38:2};
const PA_CAT_ZH = { civil: '民航客机', fighter: '战斗机', bomber: '轰炸机', transport: '运输机', helicopter: '直升机' };
const PA_ENG_ZH = { twin: '双发喷气', tri: '三发喷气', quad: '四发喷气', rotor: '旋翼 / 单发' };
// 外观系列词典：同系列子型号外观几乎无法区分，识别到"系列"级别，子型号由用户手动切换
const PA_SERIES = [
  { code: 'A380', name: 'A380', members: [1], feats: '全球最大双层客机，机身圆胖，机翼下四台发动机' },
  { code: '787', name: '787', members: [2], feats: '宽体双发，机头圆滑带黑色风挡，机翼有弧形小翼' },
  { code: 'A350', name: 'A350', members: [3], feats: '宽体双发，风挡呈泪滴形，机翼末端独特上翘' },
  { code: '777', name: '777', members: [4], feats: '宽体双发，发动机特别巨大，机翼平直' },
  { code: 'C919', name: 'C919', members: [5], feats: '窄体双发，下单翼带小翼' },
  { code: 'A320', name: 'A320', members: [6], feats: '窄体双发，下单翼带鲨鳍小翼' },
  { code: '737', name: '737', members: [7, 31, 32], feats: '窄体双发，机头较尖，发动机紧贴机翼下方' },
  { code: 'A330', name: 'A330', members: [8], feats: '宽体双发，机身粗壮' },
  { code: 'E195', name: 'E195', members: [9], feats: '窄体双发，T字尾翼，机头圆润' },
  { code: 'A220', name: 'A220', members: [10], feats: '窄体双发，T字尾翼，机头较尖' },
  { code: '747', name: '747', members: [26, 33, 34, 35, 36], feats: '机头前部上层有驼峰凸起，四台发动机' },
  { code: '707', name: '707', members: [27, 28], feats: '早期四发窄体客机，机身细长，翼下四台发动机' },
  { code: '727', name: '727', members: [29, 30], feats: '三台发动机，T字尾翼，尾根处嵌发动机' },
  { code: 'A300', name: 'A300', members: [37, 38], feats: '宽体双发，机身细长' },
  { code: 'F-22', name: 'F-22', members: [20], feats: '隐身战斗机，菱形机翼，双垂尾向外倾斜' },
  { code: 'J-20', name: 'J-20', members: [21], feats: '鸭式布局，机头前方有小鸭翼' },
  { code: 'B-2', name: 'B-2', members: [22], feats: '飞翼无尾布局，整体扁平如三角' },
  { code: 'C-17', name: 'C-17', members: [23], feats: '上单翼运输机，T字尾翼，四台发动机' },
  { code: 'Y-20', name: 'Y-20', members: [24], feats: '上单翼运输机，T字尾翼，机翼带翼梢小翼' },
  { code: 'AH-64', name: 'AH-64', members: [25], feats: '武装直升机，旋翼，机头下方球形光电塔' }
];
let paState = { q1: null, q2: null, stream: null, candidates: [] };

function openPhotoAi() {
  document.getElementById('photoAiOverlay').classList.add('visible');
  paBindOpts();
  paReset();
}
function paBindOpts() {
  document.querySelectorAll('#paQ1Opts .pa-opt').forEach(function(b) {
    b.onclick = function() { paSelectOpt(b, 1); };
  });
  document.querySelectorAll('#paQ2Opts .pa-opt').forEach(function(b) {
    b.onclick = function() { paSelectOpt(b, 2); };
  });
}
function closePhotoAi() {
  document.getElementById('photoAiOverlay').classList.remove('visible');
  document.getElementById('photoAiOverlay').classList.remove('pa-under');
  paStopCamera();
  document.body.style.overflow = '';
}
function paReset() {
  paState = { q1: null, q2: null, stream: null, candidates: [] };
  document.querySelectorAll('#photoAiOverlay .pa-opt').forEach(function(b) { b.classList.remove('selected'); });
  document.getElementById('paStartBtn').classList.remove('enabled');
  document.getElementById('paStartHint').textContent = t('photoAiHint');
  var media = document.getElementById('paMedia'); media.classList.remove('visible');
  var preview = document.getElementById('paPreview'); preview.style.display = 'none'; preview.innerHTML = '';
  document.getElementById('paVideoWrap').style.display = 'none';
  document.getElementById('paRadar').classList.remove('visible');
  document.getElementById('paAnalyzing').style.display = 'none';
  var res = document.getElementById('paResult'); res.classList.remove('visible'); res.innerHTML = '';
  document.getElementById('paErr').style.display = 'none';
  paStopCamera();
}
function paSelectOpt(btn, q) {
  var wrap = document.getElementById(q === 1 ? 'paQ1Opts' : 'paQ2Opts');
  wrap.querySelectorAll('.pa-opt').forEach(function(b) { b.classList.remove('selected'); });
  btn.classList.add('selected');
  paState['q' + q] = btn.getAttribute('data-v');
  paUpdateStart();
}
function paUpdateStart() {
  var ok = !!(paState.q1 && paState.q2);
  document.getElementById('paStartBtn').classList.toggle('enabled', ok);
  document.getElementById('paStartHint').textContent = ok ? t('photoAiStart') : t('photoAiHint');
}
function paBuildCandidates() {
  var eng = paState.q2;
  var need = { twin: 2, tri: 3, quad: 4, rotor: 0 }[eng];
  return PA_SERIES.filter(function(s) {
    var first = aircrafts.find(function(a) { return a.id === s.members[0]; });
    if (!first || first.category !== paState.q1) return false;
    var e = PA_ENGINES[first.id];
    if (eng === 'rotor') return e === 0;
    return e === need;
  });
}
function paShowMedia() {
  if (!paState.q1 || !paState.q2) return;
  paState.candidates = paBuildCandidates();
  document.getElementById('paMedia').classList.add('visible');
}
function paHandleFile(input) {
  var file = input.files && input.files[0];
  if (!file) return;
  paStopCamera();
  document.getElementById('paVideoWrap').style.display = 'none';
  paCompressImage(file, function(dataUrl) {
    var pv = document.getElementById('paPreview');
    pv.innerHTML = '<img src="' + dataUrl + '" alt="待识别照片">';
    pv.style.display = 'block';
    paAnalyze(dataUrl);
  });
}
function paOpenCamera() {
  document.getElementById('paPreview').style.display = 'none';
  var vw = document.getElementById('paVideoWrap');
  vw.style.display = 'block';
  var video = document.getElementById('paVideo');
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function(stream) {
      paState.stream = stream;
      video.srcObject = stream;
      video.play().catch(function() {});
    }).catch(function() { paShowErr(t('photoAiErrNetwork')); });
  } else {
    paShowErr('当前环境不支持摄像头，请改用上传照片');
  }
}
function paStopCamera() {
  if (paState.stream) {
    paState.stream.getTracks().forEach(function(t) { t.stop(); });
    paState.stream = null;
  }
  var v = document.getElementById('paVideo'); if (v) v.srcObject = null;
}
function paSnap() {
  var video = document.getElementById('paVideo');
  if (!video || !video.videoWidth) return;
  var canvas = document.createElement('canvas');
  canvas.width = video.videoWidth; canvas.height = video.videoHeight;
  canvas.getContext('2d').drawImage(video, 0, 0);
  var dataUrl = canvas.toDataURL('image/jpeg', 0.85);
  paStopCamera();
  document.getElementById('paVideoWrap').style.display = 'none';
  var pv = document.getElementById('paPreview');
  pv.innerHTML = '<img src="' + dataUrl + '" alt="待识别照片">';
  pv.style.display = 'block';
  paAnalyze(dataUrl);
}
function paCompressImage(file, cb) {
  var img = new Image();
  var url = URL.createObjectURL(file);
  img.onload = function() {
    var MAX = 1024;
    var w = img.width, h = img.height;
    if (w > MAX || h > MAX) {
      if (w > h) { h = Math.round(h * MAX / w); w = MAX; } else { w = Math.round(w * MAX / h); h = MAX; }
    }
    var canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    canvas.getContext('2d').drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(url);
    cb(canvas.toDataURL('image/jpeg', 0.85));
  };
  img.onerror = function() { URL.revokeObjectURL(url); paShowErr('图片读取失败，请换一张'); };
  img.src = url;
}
function paAnalyze(dataUrl) {
  document.getElementById('paRadar').classList.add('visible');
  document.getElementById('paAnalyzing').style.display = 'block';
  document.getElementById('paErr').style.display = 'none';
  var res = document.getElementById('paResult'); res.classList.remove('visible');
  var cands = paState.candidates && paState.candidates.length ? paState.candidates : PA_SERIES.slice();
  paCallAI(dataUrl, cands).then(function(json) {
    document.getElementById('paRadar').classList.remove('visible');
    document.getElementById('paAnalyzing').style.display = 'none';
    paRenderResult(json, cands);
  }).catch(function() {
    document.getElementById('paRadar').classList.remove('visible');
    document.getElementById('paAnalyzing').style.display = 'none';
    paShowErr(t('photoAiErrNetwork'));
  });
}
function paCallAI(dataUrl, cands, hintMaker, hintCat) {
  var listStr = cands.map(function(s, i) {
    var names = s.members.map(function(id) {
      var a = aircrafts.find(function(x) { return x.id === id; });
      return a ? a.code : '';
    }).join(' / ');
    return '[' + (i + 1) + '] ' + s.name + '（包含: ' + names + '）外观特征: ' + s.feats;
  }).join('\n');
  var hintLine = '';
  if (hintMaker || hintCat) {
    hintLine = '用户先回答的限定条件（请优先采信，并据此排除明显不符的候选）：制造商 = ' + (hintMaker || '未确认') + '；类别 = ' + (hintCat || '未确认') + '。\n';
  }
  var prompt = '你是飞机型号识别专家。用户上传了一张飞机照片，请从下面候选系列中选出最匹配的系列，并尽可能判断具体子型号。候选系列列表（只允许从这些里面选）:\n' + listStr + '\n' + hintLine + '请严格只输出 JSON（不要输出任何其他内容）: {"series": 系列编号, "sub": 子型号编号, "reason": "一句话识别依据", "confidence": 0-100的置信度整数}。要求：1) series 必须是候选系列中方括号里的编号；2) sub 是该系列内具体子型号的编号（即"包含:"括号里的编号，不确定就填 0）；3) reason 用中文一句话，必须引用图片中真实可见的外观特征（发动机数量与位置、机翼形状、尾翼布局、机头形状等）；4) 若照片完全无法判断，输出 {"series": 0, "sub": 0, "reason": "无法确定", "confidence": 0}。';
  return AIBridge.chat({
    tier: 'vision',
    feature: 'photo_id',
    messages: [
      { role: 'system', content: '你是专业飞机识别助手，擅长依据外观特征（发动机数量/位置、机翼、尾翼、机头）判断机型。' },
      { role: 'user', content: [ { type: 'text', text: prompt }, { type: 'image_url', image_url: { url: dataUrl } } ] }
    ],
    temperature: 0.2,
    max_tokens: 300,
    timeout: (AI_CONFIG.timeout || 15000) + 10000
  }).then(function(d) {
    var text = (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || '';
    var m = text.match(/\{[\s\S]*\}/);
    if (!m) throw new Error('bad response');
    var json = JSON.parse(m[0]);
    if (typeof json.series === 'string') json.series = parseInt(json.series, 10) || 0;
    if (typeof json.sub === 'string' && json.sub.trim()) {
      var subCode = json.sub.trim();
      var foundId = 0;
      cands.forEach(function(s) {
        s.members.forEach(function(id) {
          var a = aircrafts.find(function(x) { return x.id === id; });
          if (a && (a.code === subCode || t(a.name) === subCode || subCode.indexOf(a.code) >= 0 || a.code.indexOf(subCode) >= 0)) foundId = id;
        });
      });
      json.sub = foundId;
    } else {
      json.sub = parseInt(json.sub, 10) || 0;
    }
    json.confidence = parseInt(json.confidence, 10) || 0;
    return json;
  });
}
function paRenderResult(json, cands) {
  var res = document.getElementById('paResult');
  var series = null;
  if (json && json.series) {
    var idx = parseInt(json.series, 10);
    series = (cands && cands[idx - 1]) || null;
  }
  if (!series) {
    var chips = cands.slice(0, 8).map(function(s) {
      return '<button class="pa-cand-chip" onclick="paPickSeries(\'' + s.code + '\')">' + s.name + '</button>';
    }).join('');
    res.innerHTML = '<div class="pa-result-card"><div class="pa-result-name" style="margin-bottom:8px">🤔 AI 无法确定机型</div>' +
      '<div class="pa-result-desc">' + t('photoAiCand') + '</div><div class="pa-cand-list">' + chips + '</div></div>';
  } else {
    var targetId = series.members[0];
    if (json && json.sub) {
      var subId = parseInt(json.sub, 10);
      if (series.members.indexOf(subId) >= 0) targetId = subId;
    }
    paRenderSeriesCard(series, targetId, 'AI 识别匹配', json && json.reason, json && json.confidence);
    setTimeout(function() { paOpenDetail(targetId); }, 600);
  }
  res.classList.add('visible');
}
function paRenderSeriesCard(series, targetId, tag, reason, confidence) {
  var a = aircrafts.find(function(x) { return x.id === targetId; });
  if (!a) return;
  var res = document.getElementById('paResult');
  var imgSrc = a.image ? proxyUrl(a.image) : '';
  var chips = '';
  if (series && series.members && series.members.length > 1) {
    chips = '<div class="pa-sub-title">该系列共 ' + series.members.length + ' 款，可切换：</div><div class="pa-cand-list">' +
      series.members.map(function(id) {
        var m = aircrafts.find(function(x) { return x.id === id; });
        if (!m) return '';
        var cls = id === targetId ? 'pa-cand-chip active' : 'pa-cand-chip';
        return '<button class="' + cls + '" onclick="paPickManual(' + id + ')">' + m.code + '</button>';
      }).join('') + '</div>';
  }
  res.innerHTML = '<div class="pa-result-card">' +
    '<div class="pa-result-top">' +
      (imgSrc ? '<img class="pa-result-img" src="' + imgSrc + '" alt="" onerror="this.style.display=\'none\'">' : '') +
      '<div><div class="pa-result-name">' + t(a.name) + '</div>' +
      '<div class="pa-result-code">' + a.code + ' · ' + a.country + '</div>' +
      '<span class="pa-conf">' + tag + (confidence ? ' · ' + confidence + '%' : '') + '</span></div>' +
    '</div>' +
    '<div class="pa-result-desc">' + paShortDesc(t(a.desc), 50) + '</div>' +
    (reason ? '<div class="pa-result-reason">识别依据：' + reason + '</div>' : '') +
    chips +
    '<div class="pa-result-actions">' +
      '<button class="pa-detail-btn" onclick="paOpenDetail(' + a.id + ')">' + t('photoAiOpenDetail') + '</button>' +
      '<button class="pa-retry-btn" onclick="paRetry()">' + t('photoAiRetry') + '</button>' +
    '</div></div>';
}
function paShortDesc(text, n) {
  if (!text) return '';
  var clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= n) return clean;
  return clean.slice(0, n) + '…';
}
function paOpenDetail(id) {
  document.getElementById('photoAiOverlay').classList.add('pa-under');
  openDetail(id);
}
function paPickManual(id) {
  var a = aircrafts.find(function(x) { return x.id === id; });
  if (!a) return;
  var series = PA_SERIES.find(function(s) { return s.members.indexOf(id) >= 0; }) || { members: [id] };
  paRenderSeriesCard(series, id, '手动确认');
  setTimeout(function() { paOpenDetail(id); }, 600);
}
function paPickSeries(code) {
  var s = PA_SERIES.find(function(x) { return x.code === code; });
  if (!s || !s.members.length) return;
  var id = s.members[0];
  paRenderSeriesCard(s, id, '手动确认');
  setTimeout(function() { paOpenDetail(id); }, 600);
}
function paRetry() {
  var res = document.getElementById('paResult'); res.classList.remove('visible'); res.innerHTML = '';
  document.getElementById('photoAiOverlay').classList.remove('pa-under');
  document.getElementById('paMedia').classList.add('visible');
}
function paShowErr(msg) {
  var err = document.getElementById('paErr');
  err.textContent = msg; err.style.display = 'block';
}
// 航空快讯：统一走后端聚合代理 /api/news（边缘节点直抓 RSS，KV 缓存 5 分钟）
// 原先浏览器直连 rss2json.com 已被上游限流拒服，导致快讯长期抓不到内容
const NEWS_FEEDS = [
  '/api/news'
];


// 内置中文航空新闻兜底（≥15条），确保离线/file://协议下100%可显示
const NEWS_STATIC = [
  { title: '中国民航局副局长会见塞舌尔交通、港口和民航部部长', snippet: '9月24日，中国民用航空局副局长梁楠在京会见塞舌尔交通、港口和民航部部长韦罗妮克·拉波特，双方就加强中塞航空互联互通、便利两国人员往来等议题交换意见，推动双边民航合作进一步深化。', pubDate: '2026-09-24', link: 'https://www.thepaper.cn/newsDetail_forward_34155469' },
  { title: 'C919首飞广州—青岛航线 南航在青岛首次执行定期商业航班', snippet: '9月28日16时57分，南航CZ3573航班搭载120名旅客从广州白云国际机场起飞前往青岛胶东国际机场，国产大飞机C919正式执飞广州往返青岛航线，并首次在青岛机场执行定期商业航班。该航班是南航C919自广州始发的第19条航线、飞往山东的第一条航线。南航计划自10月1日起每日使用C919执行一个往返航班。目前南航C919机队已达13架，累计执行航班近1.6万班次，运送旅客近220万人次。', pubDate: '2026-09-28', link: 'https://news.qq.com/rain/a/20260928A0B5FA00' },
  { title: 'C919首次执飞长沙—天津定期客运航班', snippet: '9月28日，天津滨海机场圆满保障南方航空使用C919国产大型客机执行的CZ3693/4航班“长沙—天津—长沙”定期客运航班，这是南航首次使用C919执飞往返天津的客运定期航线，国产大飞机航线网络进一步向华北延伸。', pubDate: '2026-09-28', link: 'https://finance.sina.com.cn/jjxw/2026-09-29/doc-initnwnf2848438.shtml' },
  { title: '南航C919商业运营两周年 安全运送旅客超213万人次', snippet: '9月19日，南航迎来C919商业运营两周年。两年来，南航C919机队从接收首架增至12架，运营模式从广州单点拓展至广州、长沙双基地，运行航点由4个增至17个，累计执飞航班超1.5万班次，安全运送旅客超213万人次。', pubDate: '2026-09-19', link: 'http://ysp.net.sasac.gov.cn/n2588025/n2588124/c35977052/content.html' },
  { title: '双节客流升温 南航在沪加密航班助旅客返乡出游', snippet: '中秋、国庆双节临近，不少旅客拼假形成较长假期，民航市场迎来新一轮客流小高峰。南航上海地区加密多条热门航线航班，匹配旅客返乡、出游的集中出行需求，保障双节期间旅客顺畅出行。', pubDate: '2026-09-24', link: 'http://www.caacnews.com.cn/1/6/202609/t20260924_1397497.html' },
  { title: '飞狮航空开通重庆—阿拉木图航线 重庆首条直飞中亚客运航线', snippet: '9月24日凌晨，飞狮航空由阿拉木图飞往重庆的首个班机平稳降落在重庆江北国际机场，机场以水门礼迎接首航飞机抵渝，标志着重庆首条直飞中亚的客运航线正式开通。该航线每周运营2班，采用空客A320机型执飞，进出港航班上座率均超过85%。', pubDate: '2026-09-24', link: 'http://caacnews.com.cn/1/88/202609/t20260924_1397508.html' },
  { title: '首都航空冬春航季新开加密多条云南地区航线', snippet: '自2026年10月25日起，全国民航将正式进入2026-2027冬春航季。首都航空围绕云南市场新开杭州—文山、杭州—韶关—昆明、大理—广州、大理—福州以及沈阳中转西双版纳等航线，并加密杭州—西双版纳、大理—武汉等热门旅游航线。', pubDate: '2026-09-28', link: 'https://www.ccaonline.cn/newsflashes/1240434.html' },
  { title: '国庆黄金周将至 首都航空计划保障旅客约33万人次', snippet: '2026年国庆假期期间，首都航空计划执行国内及国际航班共计约2200班次，预计保障旅客近33万人次，相比2025年国庆航班日均增幅7.72%。节前该公司还与北京大兴国际机场以及南航、厦航等升级北京大兴往返广州白云航线的跨航司旅客自愿签转服务。', pubDate: '2026-09-30', link: 'https://www.cnr.cn/hn/hksbs/20260930/t20260930_527830115.shtml' },
  { title: '首都航空10月11日起新开北京大兴往返天水直飞航线', snippet: '首都航空将于10月11日起新开北京大兴往返天水直飞航线，架起京陇空中新通道。围绕2026-2027冬春航季，该公司还将持续优化航线布局，计划新开、加密多条国内优质航线。', pubDate: '2026-09-28', link: 'https://city.cri.cn/20260928/c82f5693-02c2-4ad8-97db-05cdd14e2ec1.html' },
  { title: '祥鹏航空计划复航加密14条航线 便利旅客国庆出行', snippet: '为满足国庆假期集中出行需求，祥鹏航空计划自9月30日起陆续复航2条航线、加密12条航线，覆盖昆明、丽江、芒市、腾冲、成都、泸州、绵阳等西南城市，以及上海、青岛、天津、郑州、重庆、乌鲁木齐、喀什等目的地。', pubDate: '2026-09-29', link: 'https://ccwb.yunnan.cn/html/2026/20260929/20260929_008/20260929_008_03.html' },
  { title: '天津航空双节前夕在西安新开3条航线', snippet: '中秋、国庆双节前后，天津航空围绕西北区域核心枢纽西安提前部署运力，新开3条联通华南滨海与华北城市的航线，进一步畅通西北地区与全国主要经济圈的空中通道，满足关中旅客多元化出行需求。', pubDate: '2026-09-28', link: 'https://www.ccaonline.cn/newsflashes/1240772.html' },
  { title: '国庆出行热度攀升 春秋航空加密扬泰机场航线', snippet: '国庆黄金周临近，国内长线游、周边游与出境休闲游预订热度持续上升。春秋航空提前优化航线布局、加大运力投放，重点加密扬州泰州机场多条热门旅游航线，满足苏中地区旅客探亲返乡与休闲度假需求。', pubDate: '2026-09-28', link: 'https://www.js.chinanews.com.cn/news/2026/0928/235461.html' },
  { title: '国庆假期临近 四川多条航线加密复航新开', snippet: '国庆假期临近，四川多条航线实施加密、复航与新开。出行平台数据显示，夹在中秋与国庆假期之间的9月28日是双节期间机票价格相对低点，旅客出行呈现节前分流特征。', pubDate: '2026-09-29', link: 'https://www.toutiao.com/article/7690750512769139243' },
  { title: '南昌至澳门航线开通一周年 赣澳空中走廊运送旅客1.8万人次', snippet: '9月10日，南昌至澳门航线迎来通航一周年。这条航线架起江西与澳门之间的空中通道，一年来累计运送旅客1.8万人次，为赣澳两地经贸文旅往来提供了便利。', pubDate: '2026-09-10', link: 'http://fuwu.caacnews.com.cn/1/6/202609/t20260910_1397174.html' },
  { title: '东航国庆假期持续增投航班运力', snippet: '2026年国庆假期将至，东航持续增投航班运力，围绕热门旅游与返乡探亲方向加大运力投放，保障假期旅客顺畅出行。', pubDate: '2026-09-30', link: 'https://www.163.com/dy/article/L82B7MFO0553RYPC.html' },
  { title: '大湾区航空开通香港—昆明往返航线 首航落地', snippet: '9月3日11时13分，大湾区航空HB836航班降落在昆明长水国际机场，香港—昆明往返航线正式通航，执飞机型为B737-800。139名入境旅客仅用20分钟即完成通关。目前昆明长水机场执飞香港的国际航线每天最高往返已达4班；今年以来昆明—香港出入境旅客超16.1万人次，同比增长43%。', pubDate: '2026-09-03', link: '#' },
  { title: '祥鹏航空乌鲁木齐=和田=阿里航线顺利首航 填补和田进藏空白', snippet: '9月3日，祥鹏航空乌鲁木齐—和田—阿里航线完成首航（8L9993/8L9994），机场以“过水门”最高礼仪迎接。该航线每周二、四、六执飞，打通南疆连接西藏阿里的便捷空中廊道，是和田首条进藏航线，填补了和田直连西藏阿里的航空运输空白。', pubDate: '2026-09-03', link: '#' },
  { title: '西藏民航双喜：阿里新开乌鲁木齐方向航线 定日将通航拉萨', snippet: '9月3日，阿里昆莎机场新开阿里昆莎—和田—乌鲁木齐往返航线，每周二、四、六各一班，由祥鹏航空执飞，是阿里继喀什、乌鲁木齐后在飞的第三条新疆方向航线。9月5日起，日喀则定日机场还将开通定日—拉萨贡嘎往返航线，进一步织密西藏立体交通网。', pubDate: '2026-09-04', link: '#' },
  { title: '大湾区航空开通乌鲁木齐—香港直飞航线', snippet: '9月2日，大湾区航空乌鲁木齐—香港直飞航线正式首航，为季节性航班，9月2日至10月7日每天一班。至此乌鲁木齐机场直飞香港单日航班最多达4班，成为继国泰、南航、香港航空后又一家开通该航线的香港基地航司。', pubDate: '2026-09-02', link: '#' },
  { title: '国航回应CA982纽约地面加油车事件：部件损伤 已启动专项预案', snippet: '8月31日，国航CA982航班在纽约肯尼迪机场地面加油时，加油车在未取下加油管的情况下驶离，扯下机翼加油管、燃油外溢，飞机部件损伤，航班取消。国航回应称已启动国际航班专项预案，全力做好旅客服务保障；事件引发对境外地面保障安全的高度关注。', pubDate: '2026-09-02', link: '#' },
  { title: '东航亚洲最大宽体机维修机库正式投运', snippet: '9月2日，东航旗下东航飞机维修工程（上海）有限公司揭牌，亚洲最大宽体机维修机库正式投运，将显著提升宽体机深度维修与大修能力，为东航及第三方航司机队提供保障支撑。', pubDate: '2026-09-02', link: '#' },
  { title: '川航两度免费运送红十字救灾物资至尼泊尔', snippet: '8月31日和9月2日，四川航空3U3901航班（成都天府—加德满都）先后两次免费运送中国红十字会救灾物资前往尼泊尔，助力尼泊尔灾区救援工作，所有运输均免费执行。', pubDate: '2026-09-02', link: '#' },
  { title: '春秋航空开通上海浦东—莎车航线', snippet: '8月31日，春秋航空开通上海浦东至新疆莎车航线，两地由此告别航空出行必须中转的历史，进一步完善上海对口支援新疆的空中通道与南疆航线网络。', pubDate: '2026-09-02', link: '#' },
  { title: '海口美兰加密海口—莫斯科航线至每周5班', snippet: '自9月3日起，海南航空海口—莫斯科航线由每周一、三、六加密至每周一、三、四、六、日共5班，采用空客A330机型执飞，进一步便利海南与俄罗斯之间的经贸文旅往来。', pubDate: '2026-09-03', link: '#' },
  { title: '南京—河内航线提前开通 护航APEC人力资源开发部长会', snippet: 'APEC人力资源开发部长会将于9月21日在南京举行，约600位代表参会。东部机场集团协调厦门航空将原定9月24日开通的南京—河内航线提前至9月16、20、23日执行3班，为越南参会代表提供直航服务。', pubDate: '2026-09-04', link: '#' },
  { title: '海南航空《只此青绿》主题航班启航 北京—波士顿万米高空“展卷”', snippet: '9月2日，海南航空HU729北京—波士顿航班拉开“飞悦万里，展卷云端”主题航班帷幕。客舱以《千里江山图》青绿山水为设计主线，座椅头片、行李架贴纸、登机牌、机上广播全面融入宋代美学，让千年东方山水从云端走向纽约。', pubDate: '2026-09-02', link: '#' },
  { title: '台风“沙德尔”来袭 厦金、泉金等两岸航线9月3日停航', snippet: '受今年第18号台风“沙德尔”影响，厦门、泉州两地9月3日全天停航厦金、泉金客运航线；福建沿海共24条客渡运航线停运、65艘客渡船停航，两岸“小三通”客运航线全部停航，复航时间另行通知。', pubDate: '2026-09-03', link: '#' },
  { title: '民航局召开秋季候鸟迁徙鸟击防范专题调度会', snippet: '9月2日，民航局组织秋季候鸟迁徙鸟击防范专题调度会，分析当前鸟防形势与挑战，检视问题不足，对秋季迁徙季鸟击防范工作进行部署，确保航班运行安全。', pubDate: '2026-09-02', link: '#' },
  { title: '首都机场集团暑运保障旅客4500万人次', snippet: '今年暑运期间，首都机场集团所辖成员机场共保障旅客4500万人次、航班29万架次，暑运高峰保障平稳有序，多项服务指标保持高位。', pubDate: '2026-09-02', link: '#' },
  { title: '南航暑运执行客运航班超20万班次 运送旅客超3398万人次', snippet: '今年暑运期间，南航集团共计执行客运航班超20万班次，运送旅客超3398万人次，客座率与运输总量保持高位，旺季运力投放与旅客服务保障平稳收官。', pubDate: '2026-09-02', link: '#' },
];

const AI_SYSTEM_PROMPTS = {
  zh: '你是航空知识专家，精通民航客机、航空公司、机场、飞行原理、航空历史等知识。回答简洁专业，不超过300字。',
  en: 'You are an aviation expert, proficient in civil aircraft, airlines, airports, flight principles, and aviation history. Keep answers concise and professional, under 200 words.'
};
let aiConversationHistory = [];

function openAiChat() {
  saveScrollState();
  document.getElementById('aiChatOverlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
  document.getElementById('aiChatInput').focus();
  var msgContainer = document.getElementById('aiChatMessages');
  if (msgContainer) msgContainer.scrollTop = 0;
}

function closeAiChat() {
  document.getElementById('aiChatOverlay').classList.remove('visible');
  document.body.style.overflow = '';
  if (typeof renderCards === 'function') renderCards();
  restoreScrollState();
}

function updateAiCharCount() {
  const input = document.getElementById('aiChatInput');
  const count = input.value.length;
  document.getElementById('aiCharCount').textContent = count + '/150';
}

function formatTime() {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return hh + ':' + mm;
}

function addMessage(content, role, cardsHtml) {
  const container = document.getElementById('aiChatMessages');
  const div = document.createElement('div');
  div.className = 'ai-msg ai-msg-' + role;
  div.innerHTML = '<div class="ai-msg-text">' + (role === 'ai' ? renderMarkdown(content) : escapeHtml(content)) + '</div>'
    + (role === 'ai' && cardsHtml ? cardsHtml : '')
    + '<div class="ai-msg-time">' + formatTime() + '</div>';
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function addLoadingIndicator() {
  const container = document.getElementById('aiChatMessages');
  const div = document.createElement('div');
  div.className = 'ai-loading';
  div.id = 'aiLoadingIndicator';
  div.innerHTML = '<span></span><span></span><span></span>';
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function removeLoadingIndicator() {
  const el = document.getElementById('aiLoadingIndicator');
  if (el) el.remove();
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderMarkdown(text) {
  // 简易 Markdown 渲染
  let html = escapeHtml(text);
  // 代码块 ```
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');
  // 行内代码 `
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  // 粗体 **
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // 斜体 *
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  // 标题 ###-
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
  // 无序列表 -
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1</ul>');
  // 有序列表 1.
  html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');
  // 链接 [text](url)
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  // 段落间双换行
  html = html.replace(/\n\n/g, '</p><p>');
  // 单换行 → <br>
  html = html.replace(/\n/g, '<br>');
  return '<p>' + html + '</p>';
}

/* ==================================================================
   AI 找飞机：自然语言 → 结构化条件（category / range / engines / airlineIds）
   ================================================================== */
var aiFindState = { active: false, conds: null, raw: '', hits: 0 };

function aiParseKm(v) {
  if (v === null || v === undefined) return 0;
  var raw = String(v);
  var s = raw.replace(/,/g, '').trim();
  if (!s) return 0;
  var wan = s.indexOf('万') !== -1;
  var m = s.match(/([0-9]+(?:\.[0-9]+)?)/);
  if (!m) return 0;
  var n = parseFloat(m[1]);
  if (wan) n = n * 10000;
  // 仅出现「米」而无公里/千米/万 时按米换算
  if (!wan && /米/.test(s) && !/公里|千米|km|KM/i.test(s)) n = n / 1000;
  return Math.round(n);
}

function aiSpecRange(a) {
  var sp = {};
  try { sp = p3NormSpecs(a && a.specs); } catch (e) { sp = (a && a.specs) || {}; }
  var keys = ['max_range', 'range', 'combat_radius', '最大航程', '航程', '作战半径'];
  for (var i = 0; i < keys.length; i++) {
    if (sp[keys[i]]) {
      var km = aiParseKm(sp[keys[i]]);
      if (km > 0) return km;
    }
  }
  return 0;
}

function aiEnginesOf(a) {
  var sp = {};
  try { sp = p3NormSpecs(a && a.specs); } catch (e) { sp = (a && a.specs) || {}; }
  var eng = String(sp['engine'] || sp['engines'] || '');
  var m = eng.match(/([0-9])\s*[×xX]/);
  if (m) return parseInt(m[1], 10);
  if (typeof PA_ENGINES !== 'undefined' && PA_ENGINES[a.id] !== undefined) return PA_ENGINES[a.id];
  return 0;
}

function aiIsWideBody(a) {
  var tt = (a && a.tags ? a.tags.join(' ') : '').toLowerCase();
  return tt.indexOf('wide_body') !== -1;
}

/* 单机是否符合 AI 条件 */
function aiFindMatch(a, c) {
  if (!c) return true;
  if (c.category && a.category !== c.category) return false;
  if (c.engines) { var e = aiEnginesOf(a); if (!e || e !== c.engines) return false; }
  var r = aiSpecRange(a);
  if (c.minRange) { if (!r || r < c.minRange) return false; }
  if (c.maxRange) { if (!r || r > c.maxRange) return false; }
  if (c.wideBody === true) { if (!aiIsWideBody(a)) return false; }
  if (c.country) { if (String(a.country || '') !== c.country) return false; }
  if (c.airlineIds && c.airlineIds.length) {
    var ok = false;
    for (var i = 0; i < c.airlineIds.length; i++) {
      if ((a.airlineIds || []).indexOf(c.airlineIds[i]) !== -1) { ok = true; break; }
    }
    if (!ok) return false;
  }
  if (c.keywords) {
    var kw = String(c.keywords).toLowerCase();
    var hay = (String(t(a.name)) + ' ' + (a.code || '') + ' ' + String(t(a.desc)) + ' ' + (a.country || '')).toLowerCase();
    if (hay.indexOf(kw) === -1) return false;
  }
  return true;
}

/* 航司名称 → 航司 id */
function aiResolveAirlines(names) {
  var out = [];
  if (!names || !names.length) return out;
  var list = [];
  try {
    Object.keys(airlines).forEach(function (k) {
      var v = airlines[k];
      if (v && typeof v === 'object') list.push({ id: v.id || k, name: String(v.name || ''), nameEn: String(v.nameEn || '') });
      else list.push({ id: k, name: String(v || ''), nameEn: '' });
    });
  } catch (e) { return out; }
  names.forEach(function (raw) {
    var q = String(raw || '').toLowerCase().replace(/\s/g, '');
    if (!q) return;
    var hitId = '';
    list.forEach(function (x) {
      if (hitId) return;
      var cands = [String(x.id).toLowerCase(), x.name.toLowerCase().replace(/\s/g, ''), x.nameEn.toLowerCase().replace(/\s/g, '')];
      for (var i = 0; i < cands.length; i++) {
        if (cands[i] && (cands[i].indexOf(q) !== -1 || q.indexOf(cands[i]) !== -1)) { hitId = x.id; return; }
      }
    });
    if (hitId && out.indexOf(hitId) === -1) out.push(hitId);
  });
  return out;
}

/* 本地兜底解析（AI 不可用时） */
function aiLocalParse(text) {
  var s = String(text || '');
  var c = { category: '', minRange: 0, maxRange: 0, engines: 0, wideBody: null, airlines: [], keywords: '', __local: true };
  if (/宽体/.test(s)) c.wideBody = true;
  else if (/窄体/.test(s)) c.wideBody = false;
  if (/客机|民航/.test(s)) c.category = 'civil';
  else if (/战斗机|战机/.test(s)) c.category = 'fighter';
  else if (/轰炸机/.test(s)) c.category = 'bomber';
  else if (/运输机/.test(s)) c.category = 'transport';
  else if (/直升机/.test(s)) c.category = 'helicopter';
  if (/双发|两台发动机|两个发动机|2\s*发/.test(s)) c.engines = 2;
  else if (/三发|三台发动机|3\s*发/.test(s)) c.engines = 3;
  else if (/四发|四台发动机|4\s*发/.test(s)) c.engines = 4;
  var rm = s.match(/([0-9][0-9,\.]*)\s*(万)?\s*(公里|千米|km)/i);
  if (rm) {
    var n = parseFloat(rm[1].replace(/,/g, ''));
    if (rm[2]) n = n * 10000;
    if (/超过|以上|至少|大于|不低于|能飞|不低于/.test(s)) c.minRange = Math.round(n);
    else if (/以下|以内|小于|不超过|最多/.test(s)) c.maxRange = Math.round(n);
    else { c.minRange = Math.round(n * 0.95); c.maxRange = Math.round(n * 1.05); }
  }
  return c;
}

function aiNormalizeConds(j) {
  var c = { category: '', minRange: 0, maxRange: 0, engines: 0, wideBody: null, airlineIds: [], keywords: '' };
  if (!j || typeof j !== 'object') return c;
  var CATS = ['civil', 'fighter', 'bomber', 'transport', 'helicopter'];
  var cat = String(j.category || '').trim().toLowerCase();
  if (CATS.indexOf(cat) !== -1) c.category = cat;
  c.minRange = parseInt(j.minRange, 10) || 0;
  c.maxRange = parseInt(j.maxRange, 10) || 0;
  c.engines = parseInt(j.engines, 10) || 0;
  if (j.wideBody === true) c.wideBody = true;
  else if (j.wideBody === false) c.wideBody = false;
  c.airlineIds = aiResolveAirlines(j.airlines || j.airlineIds || []);
  c.keywords = String(j.keywords || '').trim().slice(0, 40);
  if (j.__local) c.__local = true;
  return c;
}

function aiFindPrompt(text) {
  return '你是航空数据检索助手。请把用户的口语化找飞机需求转换成 JSON 检索条件，只输出 JSON，不要输出任何解释或代码块标记。\n'
    + '输出格式：{"category":"","minRange":0,"maxRange":0,"engines":0,"wideBody":null,"airlines":[],"keywords":""}\n'
    + '规则：\n'
    + '1) category 只能取 civil（民航客机）/ fighter（战斗机）/ bomber（轰炸机）/ transport（运输机）/ helicopter（直升机），未提及则填空字符串；\n'
    + '2) minRange / maxRange 单位为公里：表达航程下限（如「能飞 12000 公里」「不低于」「超过」「以上」）填 minRange；表达上限（如「以内」「不超过」「以下」）填 maxRange；「1.2 万公里」换算为 12000；无法判断时都填 0；\n'
    + '3) engines 为发动机数量（2、3、4），未提及填 0；\n'
    + '4) wideBody 为 true / false，未提及填 null；\n'
    + '5) airlines 为用户提到的航空公司名称数组（中文名或英文原名），未提及填空数组；\n'
    + '6) keywords 为其余机型关键词（如具体型号名、国家），没有填空字符串。\n'
    + '用户需求：' + text;
}

function aiFindChat(text) {
  return AIBridge.chat({
    tier: 'light',
    feature: 'find',
    messages: [
      { role: 'system', content: '你是航空数据检索助手，只输出 JSON。' },
      { role: 'user', content: aiFindPrompt(text) }
    ],
    temperature: 0.2,
    max_tokens: 400,
    timeout: AI_CONFIG.timeout
  }).then(function (d) {
    var txt = (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || '';
    var m = txt.match(/\{[\s\S]*\}/);
    if (!m) throw new Error('bad json');
    return JSON.parse(m[0]);
  });
}

function aiFindCount(conds) {
  return aircrafts.filter(function (a) { return aiFindMatch(a, conds); }).length;
}

function aiFindRenderConds(conds, raw, hits) {
  var el = document.getElementById('aiFindConds');
  if (!el) return;
  if (conds && conds.loading) {
    el.innerHTML = '<span class="ai-find-loading">AI 正在解析「' + escapeHtml(raw) + '」…</span>';
    return;
  }
  if (!conds) { el.innerHTML = ''; return; }
  var chips = [];
  if (conds.category) chips.push('类别：' + ((typeof PA_CAT_ZH !== 'undefined' && PA_CAT_ZH[conds.category]) || conds.category));
  if (conds.engines) chips.push(conds.engines + ' 发');
  if (conds.wideBody === true) chips.push('宽体');
  if (conds.wideBody === false) chips.push('窄体');
  if (conds.minRange && conds.maxRange && conds.minRange === conds.maxRange) chips.push('航程 ≈ ' + conds.minRange + ' km');
  else {
    if (conds.minRange) chips.push('航程 ≥ ' + conds.minRange + ' km');
    if (conds.maxRange) chips.push('航程 ≤ ' + conds.maxRange + ' km');
  }
  if (conds.airlineIds && conds.airlineIds.length) {
    chips.push('航司：' + conds.airlineIds.map(function (id) {
      var x = (typeof airlines !== 'undefined') ? airlines[id] : null;
      return (x && x.name) ? t(x.name) : id;
    }).join('、'));
  }
  if (conds.keywords) chips.push('关键词：' + conds.keywords);
  var html = chips.map(function (c) { return '<span class="ai-find-chip">' + escapeHtml(c) + '</span>'; }).join('');
  html += '<span class="ai-find-count">' + (hits > 0 ? ('命中 ' + hits + ' 款') : '无命中') + '</span>';
  html += '<button class="ai-find-clear-btn" onclick="aiFindClear()">清除条件</button>';
  el.innerHTML = html;
}

async function aiFindAircraft() {
  var input = document.getElementById('aiFindInput');
  var btn = document.getElementById('aiFindBtn');
  if (!input) return;
  var text = (input.value || '').trim();
  if (!text) { aiFindClear(); return; }
  if (btn) { btn.disabled = true; btn.textContent = '解析中…'; }
  aiFindRenderConds({ loading: true }, text);
  var conds = null;
  try {
    conds = aiNormalizeConds(await aiFindChat(text));
  } catch (e) {
    conds = aiNormalizeConds(aiLocalParse(text));
  }
  aiFindState.active = true;
  aiFindState.conds = conds;
  aiFindState.raw = text;
  renderCards();
  var hits = aiFindCount(conds);
  aiFindState.hits = hits;
  aiFindRenderConds(conds, text, hits);
  reportSearchLog(text, conds, hits);
  var hint = document.getElementById('searchHint');
  if (hint) hint.textContent = hits > 0 ? ('AI 找到 ' + hits + ' 款符合条件的机型') : '没有找到符合条件的机型，需求已记录给运营团队';
  if (btn) { btn.disabled = false; btn.textContent = 'AI 找飞机'; }
  var grid = document.getElementById('grid');
  if (grid && grid.scrollIntoView) { try { grid.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }
}

function aiFindClear() {
  aiFindState.active = false;
  aiFindState.conds = null;
  aiFindState.raw = '';
  aiFindState.hits = 0;
  var el = document.getElementById('aiFindConds');
  if (el) el.innerHTML = '';
  var inp = document.getElementById('aiFindInput');
  if (inp) inp.value = '';
  var hint = document.getElementById('searchHint');
  if (hint) hint.textContent = '';
  renderCards();
}

/* ---------- 运营日志上报（后台「用户想找但库里没有的机型」选题榜） ---------- */
function reportSearchLog(q, parsed, matched) {
  try {
    p3Post('/api/search-logs', {
      q: String(q || '').slice(0, 200),
      parsed: parsed ? {
        category: parsed.category || '',
        minRange: parsed.minRange || 0,
        maxRange: parsed.maxRange || 0,
        engines: parsed.engines || 0,
        wideBody: parsed.wideBody === true ? true : (parsed.wideBody === false ? false : null),
        airlineIds: parsed.airlineIds || [],
        keywords: parsed.keywords || ''
      } : {},
      matched: matched || 0,
      uid: p3GetAnonUid()
    }).catch(function () {});
  } catch (e) {}
}

/* ---------- 运营日志上报（后台「AI 答不上来的问题 Top 榜」） ---------- */
function reportQaLog(q, hits, answer) {
  try {
    p3Post('/api/qa-logs', {
      q: String(q || '').slice(0, 200),
      reason: (hits && hits.length) ? 'insufficient-context' : 'retrieval-empty',
      hits: (hits || []).length,
      answered: !!answer,
      uid: p3GetAnonUid()
    }).catch(function () {});
  } catch (e) {}
}

/* ==================================================================
   问 AI 升级为 RAG：先检索站内机型库（内置 + 后台已采纳）+ 附机型卡
   ================================================================== */
var RAG_RULES = '\n【站内资料优先】若下面提供了「站内机型资料」，请优先依据这些资料作答；回答中每提到一款资料里的机型，必须在该句后用 [机型:编号] 标注它的编号（例如 [机型:12]），界面会据此渲染机型卡片。'
  + '若资料与问题无关、或资料中没有能回答该问题的机型，请以 [NO_MATCH] 开头作答，简要说明站内暂未收录相关信息，再依据你的通用航空知识谨慎回答，不要编造站内不存在的机型数据。';

function ragTerms(q) {
  var out = [];
  var latin = String(q).toLowerCase().match(/[a-z0-9\-]{2,}/g) || [];
  for (var i = 0; i < latin.length; i++) out.push(latin[i]);
  var cjk = String(q).replace(/[^\u4e00-\u9fa5]/g, ' ').split(/\s+/);
  for (var r = 0; r < cjk.length; r++) {
    var seg = cjk[r];
    if (!seg) continue;
    if (seg.length <= 3) { out.push(seg); continue; }
    for (var j = 0; j + 1 < seg.length; j++) out.push(seg.substr(j, 2));
  }
  var uniq = [];
  for (var m = 0; m < out.length; m++) { if (out[m] && uniq.indexOf(out[m]) === -1) uniq.push(out[m]); }
  return uniq.slice(0, 24);
}

function ragRetrieveAircraft(query, topN) {
  var q = String(query || '').trim().toLowerCase();
  if (!q || typeof aircrafts === 'undefined') return [];
  var terms = ragTerms(q);
  var scored = [];
  for (var i = 0; i < aircrafts.length; i++) {
    var a = aircrafts[i];
    var name = String(t(a.name) || '').toLowerCase();
    var code = String(a.code || '').toLowerCase();
    var desc = String(t(a.desc) || '').toLowerCase();
    var country = String(a.country || '').toLowerCase();
    var specText = '';
    try { specText = JSON.stringify(a.specs || {}).toLowerCase(); } catch (e) {}
    if (!name && !code) continue;
    var score = 0;
    if (name.length >= 3 && q.indexOf(name) !== -1) score += 14;
    if (code.length >= 3 && q.indexOf(code) !== -1) score += 12;
    for (var k = 0; k < terms.length; k++) {
      var term = terms[k];
      if (!term) continue;
      if (name.indexOf(term) !== -1) score += 5;
      if (code.indexOf(term) !== -1) score += 3;
      if (desc.indexOf(term) !== -1) score += 1;
      if (country.indexOf(term) !== -1) score += 1;
      if (specText.indexOf(term) !== -1) score += 1;
    }
    if (score > 0) scored.push({ a: a, score: score });
  }
  scored.sort(function (x, y) { return y.score - x.score; });
  return scored.slice(0, topN || 5).map(function (item) { return item.a; });
}

function p3SpecsBrief(a) {
  var labels = { max_range: '最大航程', range: '航程', combat_radius: '作战半径', cruise_speed: '巡航速度', max_speed: '最大速度', seats: '座位数', capacity: '载客量', wingspan: '翼展', length: '机长', mtow: '最大起飞重量', engine: '发动机' };
  var sp = {};
  try { sp = p3NormSpecs(a && a.specs); } catch (e) { sp = (a && a.specs) || {}; }
  var parts = [];
  Object.keys(labels).forEach(function (k) {
    if (sp[k] && parts.length < 4) parts.push(labels[k] + ' ' + String(sp[k]));
  });
  return parts.join(' · ');
}

function buildRagContext(hits) {
  if (!hits || !hits.length) return '';
  var lines = ['以下是本站机型库检索到的资料（含站内已收录机型与后台审核通过的投稿机型），可作为回答依据：'];
  for (var i = 0; i < hits.length; i++) {
    var a = hits[i];
    lines.push('[' + (i + 1) + '] 编号 ' + a.id + ' ｜ 机型：' + t(a.name) + '（' + (a.code || '--') + '，' + ((typeof PA_CAT_ZH !== 'undefined' && PA_CAT_ZH[a.category]) || a.category || '--') + '，' + (a.country || '--') + '）');
    var brief = p3SpecsBrief(a);
    if (brief) lines.push('    规格：' + brief);
    var d = String(t(a.desc) || '').slice(0, 200);
    if (d) lines.push('    简介：' + d);
    lines.push('    引用标记：[机型:' + a.id + ']');
  }
  return lines.join('\n');
}

function aiAircraftCardHtml(a) {
  var spec = p3SpecsBrief(a);
  return '<div class="ai-aircraft-card" onclick="openDetail(' + a.id + ')">'
    + '<img class="ai-aircraft-img" src="' + proxyUrl(a.image) + '" alt="' + escapeHtml(t(a.name)) + '" loading="lazy" onerror="this.style.display=\'none\'">'
    + '<div class="ai-aircraft-info"><div class="ai-aircraft-name">' + escapeHtml(t(a.name)) + '</div>'
    + '<div class="ai-aircraft-code">' + escapeHtml(a.code || '--') + '</div>'
    + (spec ? '<div class="ai-aircraft-spec">' + escapeHtml(spec) + '</div>' : '')
    + '</div></div>';
}

function renderAiReplyWithCards(reply, hits) {
  var text = String(reply || '');
  var noMatch = text.indexOf('[NO_MATCH]') !== -1;
  text = text.replace(/\[NO_MATCH\]/g, '').trim();
  var used = [];
  text = text.replace(/\[机型[:：]\s*([0-9]+)\s*\]/g, function (m, idStr) {
    var id = parseInt(idStr, 10);
    if (used.indexOf(id) === -1) used.push(id);
    return '';
  });
  text = text.replace(/\n{3,}/g, '\n\n').trim();
  if (!used.length && hits && hits.length) {
    used = hits.slice(0, 3).map(function (a) { return a.id; });
  }
  var cards = '';
  var shown = 0;
  used.forEach(function (id) {
    if (shown >= 4) return;
    var a = null;
    for (var i = 0; i < aircrafts.length; i++) { if (aircrafts[i].id === id) { a = aircrafts[i]; break; } }
    if (a) { cards += aiAircraftCardHtml(a); shown++; }
  });
  if (cards) cards = '<div class="ai-aircraft-cards">' + cards + '</div>';
  return { text: text, cards: cards, noMatch: noMatch };
}

async function sendAiMessage() {
  const input = document.getElementById('aiChatInput');
  const sendBtn = document.getElementById('aiChatSendBtn');
  const text = input.value.trim();
  if (!text) return;

  // 显示用户消息
  addMessage(text, 'user');
  input.value = '';
  updateAiCharCount();
  sendBtn.disabled = true;

  // 显示 loading
  addLoadingIndicator();

  // ===== RAG：先检索站内机型库（内置机型 + 后台已采纳投稿机型） =====
  var ragHits = [];
  try { ragHits = ragRetrieveAircraft(text, 5); } catch (e) { ragHits = []; }
  var ragBlock = buildRagContext(ragHits);

  const controller = new AbortController();
  const timeoutId = setTimeout(function() { controller.abort(); }, AI_CONFIG.timeout);

  try {
    const lang = (typeof currentLang !== 'undefined') ? currentLang : 'zh';
    const data = await AIBridge.chat({
      feature: 'chat',
      messages: [
        { role: 'system', content: (AI_SYSTEM_PROMPTS[lang] || AI_SYSTEM_PROMPTS.zh) + RAG_RULES },
        ...(ragBlock ? [{ role: 'system', content: ragBlock }] : []),
        ...aiConversationHistory.slice(-20),
        { role: 'user', content: text }
      ],
      max_tokens: 900,
      temperature: 0.7,
      signal: controller.signal
    });

    clearTimeout(timeoutId);
    removeLoadingIndicator();

    const reply = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (reply) {
      aiConversationHistory.push({ role: 'user', content: text });
      aiConversationHistory.push({ role: 'assistant', content: reply });
      var rres = renderAiReplyWithCards(reply, ragHits);
      addMessage(rres.text, 'ai', rres.cards);
      // 未命中（无检索结果或模型判定站内资料不足）→ 记入后台「答不上来的问题 Top 榜」
      if (rres.noMatch || !ragHits.length) reportQaLog(text, ragHits, '');
      if (typeof window.__avAiDifficultyGuide === 'function') { window.__avAiDifficultyGuide(text, !!rres.noMatch); }
    } else {
      addMessage(t('aiError'), 'ai');
      reportQaLog(text, ragHits, '');
    }
  } catch (err) {
    clearTimeout(timeoutId);
    removeLoadingIndicator();
    if (err.name === 'AbortError') {
      addMessage(t('aiTimeout') + '（已通知站长处理）', 'ai');
    } else {
      addMessage(t('aiError') + '（已通知站长处理）', 'ai');
    }
  } finally {
    sendBtn.disabled = false;
  }
}

// ===== AI 机型评价 =====
let aiReviewContext = null;

function openAiReview(id) {
  const a = aircrafts.find(x => x.id === id);
  if (!a) return;
  aiReviewContext = {
    id: a.id,
    name: t(a.name),
    code: a.code || '',
    country: a.country || '',
    desc: t(a.desc),
    specs: p3NormSpecs(a.specs)
  };

  document.getElementById('aiReviewModelName').textContent = t(a.name);
  document.getElementById('aiReviewContent').innerHTML = '';
  document.getElementById('aiReviewOverlay').classList.add('visible');
  document.body.style.overflow = 'hidden';

  // 重置评价角度：取消所有选中，默认选「综合」
  var chips = document.querySelectorAll('#aiReviewAspects .ai-review-aspect-chip');
  chips.forEach(function(c) { c.classList.remove('selected'); });
  var firstChip = document.querySelector('#aiReviewAspects .ai-review-aspect-chip');
  if (firstChip) firstChip.classList.add('selected');
  generateAiReview();
}

function closeAiReview() {
  document.getElementById('aiReviewOverlay').classList.remove('visible');
  syncBodyScrollLock();
  document.getElementById('aiReviewContent').innerHTML = '';
  aiReviewContext = null;
}

function toggleAiAspect(chip) {
  var total = document.querySelectorAll('#aiReviewAspects .ai-review-aspect-chip');
  var selected = document.querySelectorAll('#aiReviewAspects .ai-review-aspect-chip.selected');
  if (selected.length === 1 && selected[0] === chip) return; // 至少保留一个选中
  chip.classList.toggle('selected');
}

async function generateAiReview() {
  if (!aiReviewContext) return;

  var selectedChips = document.querySelectorAll('#aiReviewAspects .ai-review-aspect-chip.selected');
  var aspects = [];
  selectedChips.forEach(function(c) { aspects.push(c.dataset.aspect); });
  if (aspects.length === 0) aspects = ['综合'];

  var contentEl = document.getElementById('aiReviewContent');
  var genBtn = document.getElementById('aiReviewGenBtn');
  contentEl.innerHTML = '<div class="ai-loading"><span></span><span></span><span></span></div>';
  genBtn.disabled = true;
  genBtn.textContent = '生成中...';

  var a = aiReviewContext;
  var specsText = '';
  if (a.specs) {
    specsText = p3SpecEntries(a).map(function(e) { return e[0] + ': ' + e[1]; }).join(', ');
  }

  var prompt = '请对以下机型进行专业评价，聚焦于【' + aspects.join('、') + '】方面，约150字。机型信息：名称=' + a.name + '，型号=' + a.code + '，国家=' + a.country + '，简介=' + a.desc + '，规格=' + specsText + '。请直接输出评价内容，不要前缀说明，保持专业客观的语言风格。';

  var controller = new AbortController();
  var timeoutId = setTimeout(function() { controller.abort(); }, AI_CONFIG.timeout);

  try {
    var lang = (typeof currentLang !== 'undefined') ? currentLang : 'zh';
    var data = await AIBridge.chat({
      tier: 'light',
      feature: 'review',
      messages: [
        { role: 'system', content: '你是航空领域资深评论员，擅长从多维度对民航客机进行专业、客观、简练的评价。字数严格控制在150字左右。' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 400,
      temperature: 0.8,
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    var reply = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (reply) {
      contentEl.textContent = reply;
    } else {
      contentEl.textContent = '评价生成失败，请重试';
    }
  } catch (err) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      contentEl.textContent = '请求超时，请重试';
    } else {
      contentEl.textContent = '评价生成失败，请重试';
    }
  } finally {
    genBtn.disabled = false;
    genBtn.textContent = '生成评价';
  }
}

function shuffleAiReview() {
  var allChips = document.querySelectorAll('#aiReviewAspects .ai-review-aspect-chip');
  var arr = Array.from(allChips);
  var count = arr.length;

  // 清除全部
  arr.forEach(function(c) { c.classList.remove('selected'); });

  // 随机选1~3个维度
  var n = Math.floor(Math.random() * 3) + 1;
  // Fisher-Yates shuffle
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  for (var k = 0; k < n; k++) {
    arr[k].classList.add('selected');
  }

  // 自动生成
  generateAiReview();
}

// Escape 键关闭
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && document.getElementById('aiChatOverlay').classList.contains('visible')) {
    closeAiChat();
  }
});

// 语言切换时更新 AI 面板文本
var _origSetLang = window.setLang;
window.setLang = function(lang) {
  if (_origSetLang) _origSetLang(lang);
  // 更新 AI 面板
  var titleEl = document.querySelector('.ai-chat-title');
  if (titleEl) titleEl.textContent = t('aiChat');
  var inputEl = document.getElementById('aiChatInput');
  if (inputEl) inputEl.placeholder = t('aiPlaceholder');
  var disEl = document.getElementById('aiDisclaimer');
  if (disEl) disEl.textContent = t('aiDisclaimer');
  var btnEl = document.getElementById('aiChatBtnText');
  if (btnEl) btnEl.textContent = t('aiChat');
  var reviewTitleEl = document.querySelector('.ai-review-title');
  if (reviewTitleEl) {
    var node = reviewTitleEl.firstChild;
    if (node && node.nodeType === 3) node.textContent = (lang === 'en' ? 'AI Review' : 'AI 机型评价');
  }
  var newsBtnEl = document.getElementById('newsBtnText');
  if (newsBtnEl) newsBtnEl.textContent = (lang === 'en' ? 'Aviation News' : '航空快讯');
  var kgBtnEl = document.getElementById('kgBtnText'); if (kgBtnEl) kgBtnEl.textContent = (lang === 'en' ? 'AI Knowledge Graph' : 'AI 知识图谱');
  var liveryMyBtnEl = document.getElementById('liveryMyBtn'); if (liveryMyBtnEl) liveryMyBtnEl.title = (lang === 'en' ? 'My Liveries' : '我的涂装收藏');
  var npTitle = document.querySelector('#newsPanelOverlay .ai-review-title');
  if (npTitle) { var n = npTitle.firstChild; while (n && n.nodeType !== 3) n = n.nextSibling; if (n) n.textContent = (lang === 'en' ? 'Aviation News' : '航空快讯'); }
  var paBtnEl = document.getElementById('photoAiBtnText'); if (paBtnEl) paBtnEl.textContent = t('photoAiBtn');
  var paTitleEl = document.getElementById('photoAiTitleText'); if (paTitleEl) paTitleEl.textContent = t('photoAiTitle');
  var paQ1El = document.getElementById('paQ1Title'); if (paQ1El) paQ1El.textContent = t('photoAiQ1');
  var paQ2El = document.getElementById('paQ2Title'); if (paQ2El) paQ2El.textContent = t('photoAiQ2');
  var paStartEl = document.getElementById('paStartBtnText'); if (paStartEl) paStartEl.textContent = t('photoAiStart');
  var paHintEl = document.getElementById('paStartHint'); if (paHintEl) paHintEl.textContent = t('photoAiHint');
  var caBtnEl = document.getElementById('collectAnalysisBtnText'); if (caBtnEl) caBtnEl.textContent = t('collectAnalysisBtn');
  var caTitleEl = document.getElementById('collectAnalysisTitleText'); if (caTitleEl) caTitleEl.textContent = t('collectAnalysisTitle');
  var caEmptyTitleEl = document.getElementById('caEmptyTitle'); if (caEmptyTitleEl) caEmptyTitleEl.textContent = t('collectAnalysisEmptyTitle');
  var caEmptyDescEl = document.getElementById('caEmptyDesc'); if (caEmptyDescEl) caEmptyDescEl.textContent = t('collectAnalysisEmptyDesc');
  var caEmptyBtnEl = document.getElementById('caEmptyBtn'); if (caEmptyBtnEl) caEmptyBtnEl.textContent = t('collectAnalysisEmptyBtn');
  var caLoadingEl = document.getElementById('caLoadingText'); if (caLoadingEl) caLoadingEl.textContent = t('collectAnalysisLoading');
  var caReBtnEl = document.getElementById('collectAnalysisReBtnText'); if (caReBtnEl) caReBtnEl.textContent = t('collectAnalysisReBtn');
  var caErrRetryEl = document.getElementById('caErrRetryBtn'); if (caErrRetryEl) caErrRetryEl.textContent = t('collectAnalysisErr');
  var cfBtnEl = document.getElementById('coldfactBtnText'); if (cfBtnEl) cfBtnEl.textContent = (lang === 'en' ? 'AI Cold Facts' : 'AI 冷知识');
  var cfTitleEl = document.getElementById('coldfactTitleText'); if (cfTitleEl) cfTitleEl.textContent = (lang === 'en' ? 'AI Cold Facts' : 'AI 冷知识');
  var cfSubEl = document.getElementById('coldfactSubText'); if (cfSubEl) cfSubEl.textContent = (lang === 'en' ? 'Real civil-aviation trivia worth sharing' : '真实民航小知识 · 有据可查');
  var cfNoteEl = document.getElementById('coldfactNoteText'); if (cfNoteEl) cfNoteEl.textContent = (lang === 'en' ? 'Facts compiled from public civil-aviation engineering & operations sources.' : '内容来自公开可查的民航工程与运营资料，供爱好者学习交流。');
  var cfBtnT = document.getElementById('coldfactCloseTitle'); if (cfBtnT) { cfBtnT.setAttribute('title', (lang === 'en' ? 'Close' : '关闭')); cfBtnT.setAttribute('aria-label', (lang === 'en' ? 'Close' : '关闭')); }
  var cfShufEl = document.getElementById('coldfactShuffleText'); if (cfShufEl) cfShufEl.textContent = (lang === 'en' ? 'Show another batch' : '换一批');
  var cfShufBtnEl = document.getElementById('coldfactShuffleBtn');
  if (cfShufBtnEl) { var cfShufTitle = (lang === 'en' ? 'Show another batch' : '换一批'); cfShufBtnEl.title = cfShufTitle; cfShufBtnEl.setAttribute('aria-label', cfShufTitle); }
  var badgeBtnTxt = document.getElementById('badgeBtnText'); if (badgeBtnTxt) badgeBtnTxt.textContent = (lang === 'en' ? 'Achievements' : '成就');
  var badgeOvEl = document.getElementById('badgeOverlay');
  if (badgeOvEl && badgeOvEl.classList.contains('visible') && typeof renderBadges === 'function') renderBadges();
  if (typeof v56RefreshSkyLabel === 'function') v56RefreshSkyLabel();
  if (typeof v56RefreshPanel === 'function') v56RefreshPanel();
  var fbBtnEl = document.getElementById('feedbackBtnText'); if (fbBtnEl) fbBtnEl.textContent = t('feedbackBtn');
  var myFbBtnEl = document.getElementById('myFbBtnText'); if (myFbBtnEl) myFbBtnEl.textContent = t('myFbBtn');
  var myFbTitleEl = document.getElementById('myFbTitleText'); if (myFbTitleEl) myFbTitleEl.textContent = t('myFbTitle');
  var myFbSubEl = document.getElementById('myFbSubText'); if (myFbSubEl) myFbSubEl.textContent = t('myFbSub');
  var myFbTipEl = document.getElementById('myFbTipText'); if (myFbTipEl) myFbTipEl.textContent = t('myFbTip');
  var fbTitleEl = document.getElementById('feedbackTitleText'); if (fbTitleEl) fbTitleEl.textContent = t('feedbackTitle');
  var fbDescEl = document.getElementById('feedbackDescText'); if (fbDescEl) fbDescEl.textContent = t('feedbackDesc');
  var fbTypeLblEl = document.getElementById('fbTypeLabel'); if (fbTypeLblEl) fbTypeLblEl.textContent = t('fbTypeLabel');
  var fbContentLblEl = document.getElementById('fbContentLabel'); if (fbContentLblEl) fbContentLblEl.textContent = t('fbContentLabel');
  var fbNameLblEl = document.getElementById('fbNameLabel'); if (fbNameLblEl) fbNameLblEl.textContent = t('fbNameLabel');
  var fbPhoneLblEl = document.getElementById('fbPhoneLabel'); if (fbPhoneLblEl) fbPhoneLblEl.textContent = t('fbPhoneLabel');
  var fbEmailLblEl = document.getElementById('fbEmailLabel'); if (fbEmailLblEl) fbEmailLblEl.textContent = t('fbEmailLabel');
  var fbContactHintEl = document.getElementById('fbContactHint'); if (fbContactHintEl) fbContactHintEl.textContent = t('fbContactHint');
  var fbContentEl = document.getElementById('fbContent'); if (fbContentEl) fbContentEl.placeholder = t('fbContentPh');
  var fbNameEl = document.getElementById('fbName'); if (fbNameEl) fbNameEl.placeholder = t('fbNamePh');
  var fbPhoneEl = document.getElementById('fbPhone'); if (fbPhoneEl) fbPhoneEl.placeholder = t('fbPhonePh');
  var fbEmailEl = document.getElementById('fbEmail'); if (fbEmailEl) fbEmailEl.placeholder = t('fbEmailPh');
  var fbSubmitEl = document.getElementById('fbSubmitBtn'); if (fbSubmitEl) fbSubmitEl.textContent = t('fbSubmit');
  var fbCopyEl = document.getElementById('fbCopyBtn'); if (fbCopyEl) fbCopyEl.textContent = t('fbCopy');
  var fbExportEl = document.getElementById('fbExportBtn'); if (fbExportEl) fbExportEl.textContent = t('fbExport');
  var fbChipsEl = document.getElementById('fbChips');
  if (fbChipsEl) {
    var map = { '功能建议': t('fbFeature'), 'Bug 反馈': t('fbBug'), '内容纠错': t('fbContentType'), '体验优化': t('fbUx'), '其他': t('fbOther') };
    var chips = fbChipsEl.querySelectorAll('.fb-chip');
    chips.forEach(function(c) { var k = c.getAttribute('data-fb'); if (map[k]) c.textContent = map[k]; });
  }
};

// ===== Hero Banner 轮播 =====
function initHeroBanner() {
  // 机型池：默认四架（747-8 / 787-9 / A350-900 / A330-300）；
  // 后台节日总控可覆盖（最多 10 架），并提供「换一批」随机切换（见 window.gcHeroApplyIds）。
  const DEFAULT_HERO_IDS = [26, 2, 3, 8];
  const bootIds = (Array.isArray(window.__gcHeroIds) && window.__gcHeroIds.length)
    ? window.__gcHeroIds.slice(0, 10)
    : DEFAULT_HERO_IDS;

  function resolveHeroAircraft(ids) {
    return (ids || []).map(function(id) {
      return aircrafts.find(function(a) { return a.id === id; });
    }).filter(Boolean);
  }

  let heroAircraft = resolveHeroAircraft(bootIds);
  if (heroAircraft.length === 0) heroAircraft = resolveHeroAircraft(DEFAULT_HERO_IDS);
  if (heroAircraft.length === 0) return;

  const banner = document.getElementById('heroBanner');
  const dotsContainer = document.getElementById('heroDots');
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');
  if (!banner || !dotsContainer || !heroPrev || !heroNext) return;
  let currentIndex = 0;
  let autoTimer = null;
  const INTERVAL = 4000;

  let slides = [];
  let dots = [];

  /* 首屏配图守护：
   * 1) 站内飞机剪影兜底（不含任何站点字样，替换掉原先蓝色渐变「收藏馆」占位图）
   * 2) src 被外部逻辑改写成 data: 占位图时，立刻恢复真实飞机照片
   * 3) 真实照片加载失败才降级到剪影，且只降一次 */
  const HERO_SKELETON = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#0b1d33"/><stop offset="1" stop-color="#123a52"/></linearGradient></defs>' +
    '<rect width="800" height="600" fill="url(#g)"/>' +
    '<circle cx="400" cy="300" r="228" fill="none" stroke="#7dd3fc" stroke-opacity="0.16" stroke-width="2"/>' +
    '<circle cx="400" cy="300" r="170" fill="none" stroke="#7dd3fc" stroke-opacity="0.1" stroke-width="1.5"/>' +
    '<g fill="#e8f5ff" opacity="0.93" transform="translate(400 300) rotate(-18)">' +
    '<path d="M0,-150 L16,-150 L26,-30 L150,40 L150,66 L26,26 L20,120 L58,150 L58,172 L0,156 ' +
    'L-58,172 L-58,150 L-20,120 L-26,26 L-150,66 L-150,40 L-26,-30 Z"/></g></svg>'
  );

  function heroCoverOf(a) {
    const covers = window.__gcHeroCovers || {};
    const custom = covers && (covers[a.id] || covers[String(a.id)]);
    const url = custom || proxyUrl(a.image) || '';
    return String(url);
  }

  // 首屏背景层 404 兜底：封面挂了也换站内飞机剪影，避免空背景/站点名占位图
  function guardHeroBg(bg, cover) {
    if (!bg) return;
    bg.style.backgroundImage = 'url(' + JSON.stringify(HERO_SKELETON) + ')';
    if (!cover) return;
    var probe = new Image();
    probe.onerror = function () {
      bg.style.backgroundImage = 'url(' + JSON.stringify(HERO_SKELETON) + ')';
      bg.setAttribute('data-fallback', '1');
    };
    probe.onload = function () {
      if (!probe.naturalWidth) { probe.onerror(); return; }
      bg.style.backgroundImage = 'url(' + JSON.stringify(cover) + ')';
      bg.removeAttribute('data-fallback');
    };
    probe.src = cover;
    setTimeout(function () { if (probe.complete && !probe.naturalWidth) probe.onerror(); }, 2500);
  }

  function guardHeroImg(img) {
    if (!img) return;
    var real = img.getAttribute('data-real') || img.getAttribute('src') || '';
    img.setAttribute('data-real', real);
    function toSkeleton() {
      if (img.getAttribute('src') !== HERO_SKELETON) {
        img.setAttribute('src', HERO_SKELETON);
      }
      img.setAttribute('data-fallback', '1');
      img.style.display = '';
      img.style.opacity = '1';
      img.style.visibility = 'visible';
    }
    function check() {
      if (img.complete && !img.naturalWidth) toSkeleton();
    }
    img.onerror = function () { toSkeleton(); };
    img.onload = function () {
      if (!img.naturalWidth) { toSkeleton(); return; }
      img.setAttribute('data-fallback', '0');
      var d = img.getAttribute('data-real');
      if (!d) img.setAttribute('data-real', img.getAttribute('src') || '');
    };
    // 图片已在缓存中失败（不会触发 error）时立即兜底
    check();
    setTimeout(check, 1200);
    setTimeout(check, 3500);
    // 阻止外部把 src 改写成站点占位图（蓝渐变「民航科技收藏馆」）
    if (!img.__gcHeroObs && typeof MutationObserver !== 'undefined') {
      try {
        img.__gcHeroObs = new MutationObserver(function () {
          var cur = img.getAttribute('src') || '';
          if (!cur) return;
          if (cur === HERO_SKELETON) return;
          var d = img.getAttribute('data-real') || '';
          if (d && cur !== d) {
            img.setAttribute('src', d);
            return;
          }
          if (/^svg\+xml/i.test(cur) && cur.indexOf('HERO_SKELETON') === -1) {
            var isPlaceholder = cur.indexOf('%E6%B0%91%E8%88%AA') >= 0 || cur.indexOf('民航') >= 0;
            if (isPlaceholder) img.setAttribute('src', HERO_SKELETON);
          }
        });
        img.__gcHeroObs.observe(img, { attributes: true, attributeFilter: ['src'] });
      } catch (e) {}
    }
  }

  // 按机型列表重建 slides / dots（首次渲染与「换一批」复用同一套逻辑）
  function buildSlides(list) {
    Array.prototype.forEach.call(banner.querySelectorAll('.hero-slide'), function(s) {
      if (s.parentNode) s.parentNode.removeChild(s);
    });
    dotsContainer.innerHTML = '';
    currentIndex = 0;

    list.forEach(function(a, i) {
      const slide = document.createElement('div');
      slide.className = 'hero-slide' + (i === 0 ? ' active' : '');
      const cover = heroCoverOf(a);
      slide.innerHTML =
        '<div class="hero-bg" style="background-image:url(&quot;' + HERO_SKELETON + '&quot;)"></div>' +
        '<div class="hero-content">' +
          '<div class="hero-text">' +
            '<h2>' + t(a.name) + '</h2>' +
            '<div class="hero-manufacturer">' + (a.code.split(' ')[0] || '') + ' · ' + a.country + '</div>' +
            '<div class="hero-desc">' + t(a.desc) + '</div>' +
          '</div>' +
          '<div class="hero-image">' +
            '<img src="' + cover + '" data-real="' + cover + '" alt="' + t(a.name) + '" loading="eager" decoding="async">' +
          '</div>' +
        '</div>';
      const heroImg = slide.querySelector('.hero-image img');
      if (heroImg) guardHeroImg(heroImg);
      var heroBg = slide.querySelector('.hero-bg');
      if (heroBg) guardHeroBg(heroBg, cover);
      slide.addEventListener('click', function() { openDetail(a.id); });
      banner.insertBefore(slide, dotsContainer);

      // Dot
      const dot = document.createElement('button');
      dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', t(a.name));
      dot.addEventListener('click', function(e) {
        e.stopPropagation();
        goToSlide(i);
      });
      dotsContainer.appendChild(dot);
    });

    slides = Array.prototype.slice.call(banner.querySelectorAll('.hero-slide'));
    dots = Array.prototype.slice.call(dotsContainer.querySelectorAll('.hero-dot'));
    resetTimer();
  }

  function goToSlide(index) {
    slides.forEach(function(s) { s.classList.remove('active'); });
    dots.forEach(function(d) { d.classList.remove('active'); });
    currentIndex = index;
    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
    resetTimer();
  }

  function nextSlide() {
    goToSlide((currentIndex + 1) % slides.length);
  }

  function prevSlide() {
    goToSlide((currentIndex - 1 + slides.length) % slides.length);
  }

  function startTimer() {
    stopTimer();
    autoTimer = setInterval(nextSlide, INTERVAL);
  }

  function stopTimer() {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
  }

  function resetTimer() {
    stopTimer();
    startTimer();
  }

  heroPrev.addEventListener('click', prevSlide);
  heroNext.addEventListener('click', nextSlide);

  // Pause on hover
  banner.addEventListener('mouseenter', stopTimer);
  banner.addEventListener('mouseleave', startTimer);

  // Touch swipe support
  let touchStartX = 0;
  banner.addEventListener('touchstart', function(e) { touchStartX = e.touches[0].clientX; });
  banner.addEventListener('touchend', function(e) {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  });

  // 供后台节日总控调用：用新的机型池重建首屏轮播（「换一批」）
  window.gcHeroApplyIds = function(ids) {
    const next = resolveHeroAircraft((ids || []).slice(0, 10));
    if (next.length === 0) return false;
    const sig = function(list) {
      return list.map(function(a) { return a.id; }).join(',');
    };
    if (sig(next) === sig(heroAircraft)) return false;
    heroAircraft = next;
    buildSlides(next);
    return true;
  };

  buildSlides(heroAircraft);
  startTimer();
}

// ===== 统计面板动画与更新 =====
var _statsAnimated = false;
function animateStats() {
  if (_statsAnimated) { updateStatsNumbers(); return; }
  _statsAnimated = true;
  var cards = [
    { el: document.getElementById('statTotalAircraft'), target: aircrafts.length },
    { el: document.getElementById('statAirlines'), target: Object.keys(airlines).length },
    { el: document.getElementById('statCollection'), target: collection.size },
    { el: document.getElementById('statCountries'), target: getUniqueCountryCount() }
  ];
  // Types stat is text, handle separately
  updateTypesStat();

  var duration = 600;
  cards.forEach(function(card) {
    card.el.setAttribute('data-target', card.target);
    animateNumber(card.el, card.target, duration);
  });
}

function updateStatsNumbers() {
  document.getElementById('statTotalAircraft').textContent = aircrafts.length;
  document.getElementById('statTotalAircraft').setAttribute('data-target', aircrafts.length);
  document.getElementById('statAirlines').textContent = Object.keys(airlines).length;
  document.getElementById('statAirlines').setAttribute('data-target', Object.keys(airlines).length);
  document.getElementById('statCollection').textContent = collection.size;
  document.getElementById('statCollection').setAttribute('data-target', collection.size);
  document.getElementById('statCountries').textContent = getUniqueCountryCount();
  document.getElementById('statCountries').setAttribute('data-target', getUniqueCountryCount());
  updateTypesStat();
  var btn = document.getElementById('exportCollectionBtn');
  if (btn) btn.disabled = collection.size === 0;
}

function getUniqueCountryCount() {
  var countries = new Set();
  aircrafts.forEach(function(a) { if (a.country) countries.add(a.country); });
  return countries.size;
}

function updateTypesStat() {
  var types = { civil: 0, fighter: 0, bomber: 0, transport: 0, helicopter: 0 };
  aircrafts.forEach(function(a) { if (types[a.category] !== undefined) types[a.category]++; });
  document.getElementById('statTypes').textContent =
    '民航 ' + types.civil + ' / 战斗 ' + types.fighter;
}

function animateNumber(el, target, duration) {
  var start = 0;
  var startTime = null;
  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    var progress = Math.min((timestamp - startTime) / duration, 1);
    // easeOutCubic
    var eased = 1 - Math.pow(1 - progress, 3);
    var current = Math.round(eased * target);
    el.textContent = current;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target;
    }
  }
  requestAnimationFrame(step);
}

// Use IntersectionObserver to trigger stats animation when visible
(function initStatsObserver() {
  var panel = document.getElementById('statsPanel');
  if (!panel) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        animateStats();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  observer.observe(panel);
  // Also trigger immediately if already visible
  setTimeout(function() {
    var rect = panel.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      animateStats();
    }
  }, 300);
})();

// Hook into renderCards to update stats after render
var _origRenderCards = renderCards;
renderCards = function() {
  _origRenderCards();
  updateStatsNumbers();
};

// Hook into toggleCollect to update collection stat
var _origToggleCollect = toggleCollect;
toggleCollect = function(id) {
  _origToggleCollect(id);
  updateStatsNumbers();
};


// ===== 首飞年份 lookup（提取自 JSON-LD） =====
var prodYearLookup = {
  '1':'2007','2':'2013','3':'2015','4':'2004','5':'2023',
  '6':'2016','7':'2017','8':'1994','9':'2019','10':'2016',
  '20':'2005','21':'2017','22':'1997','23':'1995','24':'2016','25':'1986','26':'2012',
  '27':'1958','28':'1960','29':'1964','30':'1967','31':'1968','32':'1967','33':'1970','34':'1971','35':'1976','36':'1983','37':'1974','38':'1975'
};
// Family relationships for knowledge graph
const kgRelations = [
  { from: 31, to: 32, type: 'derivative' },
  { from: 32, to: 7, type: 'derivative' },
  { from: 33, to: 34, type: 'derivative' },
  { from: 34, to: 35, type: 'derivative' },
  { from: 34, to: 36, type: 'derivative' },
  { from: 36, to: 26, type: 'derivative' },
  { from: 27, to: 28, type: 'derivative' },
  { from: 29, to: 30, type: 'derivative' },
  { from: 37, to: 38, type: 'derivative' },
  { from: 38, to: 8, type: 'derivative' },
  { from: 8, to: 1, type: 'derivative' },
  { from: 4, to: 2, type: 'derivative' },
  { from: 37, to: 34, type: 'competitor' },
  { from: 28, to: 37, type: 'competitor' },
  { from: 30, to: 32, type: 'competitor' }
];


// ===== 时间线视图 =====
function initTimeline() {
  var tl = document.getElementById('timeline');
  if (!tl) return;
  var entriesEl = tl.querySelector('.tl-entries');
  if (!entriesEl) return;

  // 按 productionDate 升序排列，无日期的排最后
  var sorted = aircrafts.slice().sort(function(a, b) {
    var ya = prodYearLookup[a.id] || '9999';
    var yb = prodYearLookup[b.id] || '9999';
    return parseInt(ya) - parseInt(yb);
  });

  // 按当前全部筛选条件过滤（与 renderCards 对齐）
  if (typeof currentFilter !== 'undefined' && currentFilter !== 'all') {
    sorted = sorted.filter(function(a) { return a.category === currentFilter; });
  }
  if (currentFilter === 'civil' && currentCountry !== 'all') {
    sorted = sorted.filter(function(a) { return matchesCountry(a); });
  }
  if (currentAirline) {
    sorted = sorted.filter(function(a) { return (a.airlineIds || []).includes(currentAirline); });
  }
  if (searchQuery.trim()) {
    var q = searchQuery.trim().toLowerCase();
    sorted = sorted.filter(function(a) {
      return t(a.name).toLowerCase().includes(q) ||
        a.code.toLowerCase().includes(q) ||
        t(a.desc).toLowerCase().includes(q);
    });
  }
  var html = '';
  var idx = 0;
  sorted.forEach(function(a) {
    var year = prodYearLookup[a.id] || '--';
    var side = (idx % 2 === 0) ? 'tl-left' : 'tl-right';
    var mfr = (a.code || '').split(' ')[0];
    html += '<div class="tl-item ' + side + '" data-id="' + a.id + '">' +
      '<div class="tl-card" onclick="openDetail(' + a.id + ')">' +
        '<img class="tl-card-img" src="' + proxyUrl(a.image) + '" alt="' + t(a.name) + '" loading="lazy"' +
        ' onerror="placeholdImage(this,\'' + t(a.name).replace(/'/g, "\'") + '\',\'' + (a.code || '').replace(/'/g, "\'") + '\',\'' + a.category + '\')">' +
        '<div class="tl-card-info">' +
          '<div class="tl-card-name">' + t(a.name) + '</div>' +
          '<div class="tl-card-meta">' +
            '<span class="tl-card-mfr">' + mfr + '</span>' +
            '<span>' + year + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tl-dot"><span class="tl-year">' + year + '</span></div>' +
    '</div>';
    idx++;
  });
  entriesEl.innerHTML = html || '<div class="tl-empty">没有匹配的飞行器</div>';
}

// ===== 视图切换逻辑 =====
(function initViewSwitch() {
  var gridEl = document.getElementById('grid');
  var tlEl = document.getElementById('timeline');
  var toggleBtn = document.getElementById('viewToggleBtn');
  if (!gridEl || !tlEl || !toggleBtn) return;

  var STORAGE_KEY = 'aviation-view';
  var currentView = 'grid';

  function switchView(view) {
    currentView = view;
    if (view === 'timeline') {
      gridEl.style.display = 'none';
      tlEl.style.display = '';
      toggleBtn.textContent = '网格';
      toggleBtn.classList.add('active');
    } else {
      gridEl.style.display = '';
      tlEl.style.display = 'none';
      toggleBtn.textContent = '时间线';
      toggleBtn.classList.remove('active');
    }
    try { localStorage.setItem(STORAGE_KEY, view); } catch(e) {}
  }

  toggleBtn.addEventListener('click', function() {
    switchView(currentView === 'timeline' ? 'grid' : 'timeline');
  });

  // 恢复上次选择的视图
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch(e) {}
  if (saved === 'timeline') {
    switchView('timeline');
  }
})();

showToast();
// 公告触达：p3Get 定义在后续脚本块，须等脚本全部就绪后再启动，避免解析期 ReferenceError
(function annBoot() {
  var booted = false;
  function boot() {
    if (booted) return;
    if (typeof initAnnouncements !== 'function' || typeof p3Get !== 'function') return;
    booted = true;
    try { initAnnouncements(); } catch (e) {}
  }
  if (document.readyState === 'complete') { boot(); }
  else { window.addEventListener('load', boot); }
  setTimeout(boot, 600);
  setTimeout(boot, 2000);
})();
initUpdateBanner();
initLaunchBanner();
createStars();
renderCountryBar();
renderAirlineLogosBar();
renderCards();
initTimeline();

// airline filter bar close button
document.getElementById('airlineFilterClose').addEventListener('click', function() {
  currentAirline = null;
  document.getElementById('airlineFilterBar').style.display = 'none';
  updateAirlineLogosBar();
  renderCards();
  if (document.getElementById('timeline').style.display !== 'none') initTimeline();
});

// ===== 深色/浅色模式切换 =====
(function initTheme() {
  initRanking();
  var STORAGE_KEY = 'aviation-theme';
  var toggleBtn = document.getElementById('themeToggleBtn');
  var dropdown = document.getElementById('themeDropdown');
  if (!toggleBtn || !dropdown) return;

  var themes = ['ink', 'aviation', 'silver', 'midnight', 'minimal'];
  // 无本地存储时默认墨白（深色中性底 + 纯黑/白强调），其余主题保持原行为
  var DEFAULT_THEME = 'ink';

  function setTheme(theme) {
    themes.forEach(function(t) {
      if (t === 'aviation') return;
      document.body.classList.remove('theme-' + t);
    });
    if (theme !== 'aviation') {
      document.body.classList.add('theme-' + theme);
    }
    dropdown.querySelectorAll('.theme-dropdown-item').forEach(function(item) {
      item.classList.toggle('active', item.getAttribute('data-theme') === theme);
    });
    try { localStorage.setItem(STORAGE_KEY, theme); } catch(e) {}
  }

  toggleBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    dropdown.classList.toggle('visible');
  });

  dropdown.querySelectorAll('.theme-dropdown-item').forEach(function(item) {
    item.addEventListener('click', function(e) {
      e.stopPropagation();
      setTheme(this.getAttribute('data-theme'));
      dropdown.classList.remove('visible');
    });
  });

  document.addEventListener('click', function(e) {
    if (!toggleBtn.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove('visible');
    }
  });

  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch(e) {}
  if (saved && themes.indexOf(saved) >= 0) {
    setTheme(saved);
  } else {
    setTheme(DEFAULT_THEME);   /* 无本地存储：默认墨白，并同步下拉 active 状态 */
  }
})();

/* ===== 排行榜 ===== */
function parseRange(rangeStr) {
  if (!rangeStr) return 0;
  var s = String(rangeStr).replace(/,/g, '');
  var m = s.match(/[\d.]+/);
  return m ? parseFloat(m[0]) : 0;
}

function parseCapacity(capStr) {
  if (!capStr) return 0;
  var parts = String(capStr).split(/[-–]/);
  var last = parts[parts.length - 1];
  var m = last.match(/\d+/);
  return m ? parseInt(m[0]) : 0;
}

function parseFirstFlightYear(descStr) {
  if (!descStr) return 9999;
  var m = String(descStr).match(/(\d{4})\s*年\s*(首飞|投入运营|商业运营)/);
  return m ? parseInt(m[1]) : 9999;
}

function renderRanking(type) {
  var data = aircrafts.map(function(a) {
    var val = 0;
    if (type === 'range') {
      val = parseRange(p3NormSpecs(a.specs)['max_range']);
    } else if (type === 'capacity') {
      val = parseCapacity(p3NormSpecs(a.specs)['capacity']);
    } else if (type === 'firstFlight') {
      var descKey = a.desc;
      var desc = '';
      try { desc = window.t ? window.t(descKey) : (i18n && i18n.zh && i18n.zh[descKey]) || ''; } catch(e) {}
      val = parseFirstFlightYear(desc);
    }
    return { id: a.id, value: val, name: a.name, code: a.code };
  });

  data.sort(function(a, b) {
    if (type === 'firstFlight') return a.value - b.value;
    return b.value - a.value;
  });

  data = data.slice(0, 5);

  var html = '';
  data.forEach(function(item, i) {
    var rankClass = 'rank-' + (i + 1);
    var rankNum = i + 1;
    var displayName = '';
    try { displayName = window.t ? window.t(item.name) : item.name; } catch(e) { displayName = item.name; }
    var displayVal = type === 'firstFlight' ? item.value + '\u5e74' : item.value;
    html += '<div class=\"ranking-card\" onclick=\"openDetail(' + item.id + ')\">';
    html += '<div class=\"ranking-rank ' + rankClass + '\">' + rankNum + '</div>';
    html += '<div class=\"ranking-info\">';
    html += '<div class=\"ranking-name\">' + displayName + '</div>';
    html += '<div class=\"ranking-meta\">' + item.code + '</div>';
    html += '</div>';
    html += '<div class=\"ranking-val\">' + displayVal + '</div>';
    html += '</div>';
  });

  document.getElementById('rankingList').innerHTML = html;
}

function initRanking() {
  var tabs = document.querySelectorAll('.ranking-tab');
  tabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      tabs.forEach(function(t) { t.classList.remove('active'); });
      this.classList.add('active');
      renderRanking(this.getAttribute('data-rank'));
    });
  });

  var closeBtn = document.getElementById('rankingClose');
  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      var list = document.getElementById('rankingList');
      var tabsEl = document.querySelector('.ranking-tabs');
      var panel = document.getElementById('rankingPanel');
      var isCollapsed = panel.getAttribute('data-collapsed') === 'true';
      if (isCollapsed) {
        panel.setAttribute('data-collapsed', 'false');
        list.style.display = '';
        tabsEl.style.display = '';
        this.innerHTML = '&#9650; \u6536\u8d77';
      } else {
        panel.setAttribute('data-collapsed', 'true');
        list.style.display = 'none';
        tabsEl.style.display = 'none';
        this.innerHTML = '&#9660; \u5c55\u5f00';
      }
    });
  }

  renderRanking('range');

  // 初始折叠状态
  var panel = document.getElementById('rankingPanel');
  if (panel && panel.getAttribute('data-collapsed') === 'true') {
    document.getElementById('rankingList').style.display = 'none';
    document.querySelector('.ranking-tabs').style.display = 'none';
  }
}


// ===== 航线动画地图 =====
var routeAnimations = {};

function sanitizeId(id) {
  return id.replace(/[^a-zA-Z0-9]/g, '');
}

// 简化世界地图轮廓 (Canvas绘制)
function drawWorldMapBg(ctx, W, H, minLng, maxLng, minLat, maxLat, pad) {
  var projx = function(lng) { return pad + (lng - minLng) / (maxLng - minLng) * (W - pad * 2); };
  var projy = function(lat) { return pad + (maxLat - lat) / (maxLat - minLat) * (H - pad * 2); };

  // 淡色陆地填充
  ctx.fillStyle = 'rgba(255,255,255,0.025)';
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;

  // 简化的大陆轮廓 (equirectangular投影坐标)
  var continents = [
    // 北美洲 (简化)
    [[-168,66],[-140,60],[-125,50],[-125,30],[-117,33],[-105,20],[-97,18],[-97,29],[-82,26],[-82,41],[-90,47],[-83,65],[-55,47],[-55,46],[-65,44],[-53,47],[-43,47],[-43,46],[-65,45],[-67,45],[-67,43],[-70,44],[-75,41],[-79,43],[-80,43],[-82,45],[-170,53],[-168,66]],
    // 南美洲 (简化)
    [[-80,10],[-75,12],[-70,12],[-60,5],[-53,4],[-50,0],[-44,-2],[-35,-6],[-35,-15],[-38,-18],[-42,-23],[-48,-27],[-52,-33],[-57,-35],[-58,-40],[-65,-40],[-70,-40],[-73,-40],[-73,-45],[-75,-48],[-72,-50],[-70,-55],[-70,-54],[-75,-47],[-71,-40],[-72,-35],[-75,-30],[-78,-27],[-80,-5],[-80,10]],
    // 欧洲 (简化)
    [[-10,36],[0,43],[3,43],[5,47],[8,47],[12,42],[13,41],[16,42],[19,46],[23,46],[27,48],[32,47],[36,50],[40,42],[42,42],[42,40],[51,38],[50,35],[30,32],[26,34],[22,36],[20,39],[16,42],[14,40],[14,38],[12,36],[10,37],[0,36],[-10,36]],
    // 非洲 (简化)
    [[-17,15],[-16,15],[-16,18],[-5,5],[8,6],[10,6],[12,4],[15,2],[18,-4],[20,-5],[28,-6],[32,-4],[34,-4],[36,-7],[38,-12],[41,-15],[43,-15],[44,-13],[44,-16],[40,-19],[35,-23],[33,-25],[33,-28],[32,-31],[28,-33],[25,-35],[26,-35],[18,-35],[15,-35],[13,-35],[10,-34],[8,-32],[8,-33],[5,-33],[-5,-34],[-10,-35],[-12,-35],[-17,-23],[-17,-15],[-20,-15],[-20,15],[-17,15]],
    // 亚洲 (简化)
    [[40,42],[48,42],[52,36],[55,36],[60,36],[65,40],[70,42],[72,42],[75,37],[70,34],[75,30],[72,24],[73,18],[77,14],[78,10],[80,12],[85,24],[90,10],[92,5],[95,10],[97,15],[100,22],[102,17],[104,12],[105,20],[108,32],[110,30],[110,25],[107,20],[105,18],[106,12],[104,10],[105,6],[107,1],[103,2],[100,8],[98,16],[95,22],[92,22],[90,22],[82,8],[78,8],[75,8],[72,6],[70,6],[68,25],[69,30],[68,36],[60,39],[55,42],[50,42],[43,42],[40,42]],
    // 澳大利亚 (简化)
    [[115,-15],[120,-13],[125,-12],[130,-12],[137,-12],[140,-11],[145,-15],[150,-22],[153,-25],[153,-30],[150,-36],[148,-39],[145,-39],[140,-38],[136,-38],[130,-38],[125,-36],[120,-35],[118,-36],[116,-35],[115,-34],[115,-34],[114,-33],[114,-22],[115,-16],[115,-15]],
    // 日本
    [[130,31],[130,34],[130,35],[130,37],[131,38],[135,35],[139,35],[140,36],[141,42],[141,45],[140,44],[138,40],[136,38],[135,35],[132,34],[131,31]],
  ];

  continents.forEach(function(poly) {
    ctx.beginPath();
    for (var i = 0; i < poly.length; i++) {
      var x = projx(poly[i][0]), y = projy(poly[i][1]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });
}

function initRouteMap(airlineId, el) {
  var key = sanitizeId(airlineId);
  var ar = airlineRoutes[airlineId];
  if (!ar) return;

  var mapEl = el.parentElement.querySelector('.airline-route-map');
  if (!mapEl) return;
  mapEl.classList.add('visible');

  // Clean up previous instance
  if (routeAnimations[key]) {
    if (routeAnimations[key].animId) cancelAnimationFrame(routeAnimations[key].animId);
    if (routeAnimations[key].map) { routeAnimations[key].map.remove(); }
    delete routeAnimations[key];
  }

  // Collect all points for bounding box
  var points = [];
  var hubAp = airports[ar.hub];
  if (hubAp) points.push(hubAp);
  ar.routes.forEach(function(r) {
    var a = airports[r[0]], b = airports[r[1]];
    if (a) { points.push(a); }
    if (b) { points.push(b); }
  });

  var minLat = 90, maxLat = -90, minLng = 180, maxLng = -180;
  points.forEach(function(p) {
    if (p.lat < minLat) minLat = p.lat;
    if (p.lat > maxLat) maxLat = p.lat;
    if (p.lng < minLng) minLng = p.lng;
    if (p.lng > maxLng) maxLng = p.lng;
  });

  var latRange = maxLat - minLat || 40;
  var lngRange = maxLng - minLng || 80;
  minLat -= latRange * 0.15; maxLat += latRange * 0.15;
  minLng -= lngRange * 0.15; maxLng += lngRange * 0.15;

  // Create Leaflet map
  var map = L.map(mapEl, {
    center: [(minLat + maxLat) / 2, (minLng + maxLng) / 2],
    zoomControl: false, attributionControl: false,
    scrollWheelZoom: true,
    crs: L.CRS.EPSG4326
  });

  // 世界地图剪影底图
  var imgUrl = 'data:image/webp;base64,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';
  L.imageOverlay(imgUrl, [[-85, -180], [85, 180]], {
    opacity: 1,
    className: 'world-map-silhouette'
  }).addTo(map);

  // Fit bounds with padding
  map.fitBounds([[minLat, minLng], [maxLat, maxLng]], { padding: [20, 20] });

  // Great circle interpolation helper
  function greatCirclePoints(lat1, lng1, lat2, lng2, n) {
    var d2r = Math.PI / 180, r2d = 180 / Math.PI;
    var phi1 = lat1 * d2r, lambda1 = lng1 * d2r;
    var phi2 = lat2 * d2r, lambda2 = lng2 * d2r;
    var delta = Math.acos(Math.sin(phi1) * Math.sin(phi2) + Math.cos(phi1) * Math.cos(phi2) * Math.cos(lambda2 - lambda1));
    if (Math.abs(delta) < 1e-10) { var p = []; for (var i = 0; i <= n; i++) p.push([lat1, lng1]); return p; }
    var pts = [];
    for (var i = 0; i <= n; i++) {
      var f = i / n;
      var A = Math.sin((1 - f) * delta) / Math.sin(delta);
      var B = Math.sin(f * delta) / Math.sin(delta);
      var x = A * Math.cos(phi1) * Math.cos(lambda1) + B * Math.cos(phi2) * Math.cos(lambda2);
      var y = A * Math.cos(phi1) * Math.sin(lambda1) + B * Math.cos(phi2) * Math.sin(lambda2);
      var z = A * Math.sin(phi1) + B * Math.sin(phi2);
      pts.push([Math.atan2(z, Math.sqrt(x * x + y * y)) * r2d, Math.atan2(y, x) * r2d]);
    }
    return pts;
  }

  // Draw polylines
  var routeData = [];
  ar.routes.forEach(function(r, ri) {
    var a = airports[r[0]], b = airports[r[1]];
    if (!a || !b) return;
    var gcPoints = greatCirclePoints(a.lat, a.lng, b.lat, b.lng, 7);
    var polyline = L.polyline(gcPoints, {
      color: '#4fc3f7', weight: 1.5, opacity: 0.6, dashArray: '6,4'
    }).addTo(map);
    routeData.push({ polyline: polyline, a: a, b: b, ri: ri });
  });

  // Draw airports
  var drawn = {};
  points.forEach(function(p) {
    var k = p.lng + ',' + p.lat;
    if (drawn[k]) return;
    drawn[k] = true;
    var isHub = (p.lat === hubAp.lat && p.lng === hubAp.lng);

    if (isHub) {
      L.circleMarker([p.lat, p.lng], {
        radius: 6, color: '#4fc3f7', fillColor: '#4fc3f7', fillOpacity: 0.9, weight: 1.5
      }).addTo(map);
    } else {
      L.circleMarker([p.lat, p.lng], {
        radius: 3.5, color: 'rgba(255,255,255,0.5)', fillColor: 'rgba(255,255,255,0.3)', fillOpacity: 0.5, weight: 1
      }).addTo(map);
    }

    L.tooltip({ permanent: true, direction: 'right', className: 'airline-route-tooltip', content: p.name })
      .setLatLng([p.lat, p.lng]).addTo(map);
  });

  // Invalidate size after layout
  setTimeout(function() { map.invalidateSize(); }, 100);

  routeAnimations[key] = {
    map: map, routes: routeData, animId: null, t: 0,
    points: points, hubAp: hubAp, ar: ar
  };
  startRouteAnimation(key);
}

function startRouteAnimation(key) {
  var st = routeAnimations[key];
  if (!st || !st.map) return;
  st.t = 0;

  // Create animated dots and trail for each route
  st.animDots = [];
  st.routes.forEach(function(rd, ri) {
    var latlngs = rd.polyline.getLatLngs();
    if (!latlngs || latlngs.length < 2) return;

    // Main dot (white core)
    var dot = L.circleMarker(latlngs[0], {
      radius: 3, color: '#ffffff', fillColor: '#4fc3f7', fillOpacity: 0.9, weight: 1
    }).addTo(st.map);

    // Glow ring around dot
    var glow = L.circleMarker(latlngs[0], {
      radius: 9, color: '#4fc3f7', fillColor: '#4fc3f7', fillOpacity: 0.2, weight: 0
    }).addTo(st.map);

    // Trail dots
    var trail = [];
    for (var i = 0; i < 3; i++) {
      trail.push(L.circleMarker(latlngs[0], {
        radius: 2.5 - i * 0.5,
        color: '#4fc3f7', fillColor: '#4fc3f7',
        fillOpacity: 0.25 - i * 0.07, weight: 1
      }).addTo(st.map));
    }

    st.animDots.push({
      dot: dot, glow: glow, trail: trail,
      latlngs: latlngs, offset: ri * 0.08
    });
  });

  function interpLatLng(latlngs, t) {
    if (!latlngs || latlngs.length < 2) return latlngs[0];
    var totalSegs = latlngs.length - 1;
    var segFloat = t * totalSegs;
    var segIdx = Math.min(Math.floor(segFloat), totalSegs - 1);
    var segFrac = segFloat - segIdx;
    var p1 = latlngs[segIdx], p2 = latlngs[segIdx + 1];
    return L.latLng(
      p1.lat + segFrac * (p2.lat - p1.lat),
      p1.lng + segFrac * (p2.lng - p1.lng)
    );
  }

  function frame() {
    st.animDots.forEach(function(ad) {
      var tRoute = Math.min(1, Math.max(0, st.t - ad.offset) / 0.88);
      if (tRoute <= 0 || tRoute >= 1) {
        ad.dot.setStyle({ fillOpacity: 0, opacity: 0 });
        ad.glow.setStyle({ fillOpacity: 0, opacity: 0 });
        ad.trail.forEach(function(t) { t.setStyle({ fillOpacity: 0, opacity: 0 }); });
        return;
      }
      var pos = interpLatLng(ad.latlngs, tRoute);
      ad.dot.setLatLng(pos);
      ad.dot.setStyle({ fillOpacity: 0.9, opacity: 1 });
      ad.glow.setLatLng(pos);
      ad.glow.setStyle({ fillOpacity: 0.2, opacity: 1 });

      // Trail
      for (var tr = 0; tr < 3; tr++) {
        var tBack = Math.max(0, tRoute - 0.025 * (tr + 1));
        var trailPos = interpLatLng(ad.latlngs, tBack);
        ad.trail[tr].setLatLng(trailPos);
        ad.trail[tr].setStyle({ fillOpacity: 0.25 - tr * 0.07, opacity: 1 });
      }
    });

    st.t += 0.005;
    if (st.t < 1.15) {
      st.animId = requestAnimationFrame(frame);
    } else {
      // Animation complete - place dots at destinations
      st.animDots.forEach(function(ad) {
        var last = ad.latlngs[ad.latlngs.length - 1];
        ad.dot.setLatLng(last);
        ad.dot.setStyle({ radius: 2, fillOpacity: 0.7 });
        ad.glow.setLatLng(last);
        ad.trail.forEach(function(t) { t.remove(); });
      });
    }
  }

  st.animId = requestAnimationFrame(frame);
  // Safety stop
  setTimeout(function() {
    if (routeAnimations[key]) routeAnimations[key].t = 1.2;
  }, 5000);
}

function toggleAirlineRoute(airlineId, el) {
  var key = sanitizeId(airlineId);
  var mapEl = el.parentElement.querySelector('.airline-route-map');
  var toggleEl = el;
  if (!mapEl || !toggleEl) return;

  if (mapEl.classList.contains('visible')) {
    mapEl.classList.remove('visible');
    toggleEl.classList.remove('expanded');
    toggleEl.querySelector('span').textContent = '经典航线';
    if (routeAnimations[key]) {
      if (routeAnimations[key].animId) cancelAnimationFrame(routeAnimations[key].animId);
      if (routeAnimations[key].map) routeAnimations[key].map.remove();
      delete routeAnimations[key];
    }
  } else {
    toggleEl.classList.add('expanded');
    toggleEl.querySelector('span').textContent = '收起航线';
    initRouteMap(airlineId, el);
  }
}


// ===== 埋点系统 =====
(function() {
  const STORAGE_KEY = 'aviation_analytics';
  const VISITOR_KEY = 'aviation_visitor_id';

  function getVisitorId() {
    let vid = localStorage.getItem(VISITOR_KEY);
    if (!vid) {
      vid = 'v_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
      localStorage.setItem(VISITOR_KEY, vid);
    }
    return vid;
  }
  const visitorId = getVisitorId();

  function getData() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"events":[]}');
    } catch (e) {
      return { events: [] };
    }
  }

  function saveData(data) {
    try {
      if (data.events.length > 5000) {
        data.events = data.events.slice(-4000);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  window._track = function(eventType, payload) {
    var data = getData();
    var ua = navigator.userAgent;
    var isMobile = /Mobile|Android|iPhone|iPad/i.test(ua);
    var browser = 'Other';
    if (ua.indexOf('Chrome') > -1 && ua.indexOf('Edg') === -1) browser = 'Chrome';
    else if (ua.indexOf('Safari') > -1 && ua.indexOf('Chrome') === -1) browser = 'Safari';
    else if (ua.indexOf('Firefox') > -1) browser = 'Firefox';
    else if (ua.indexOf('Edg') > -1) browser = 'Edge';

    var event = {
      type: eventType,
      timestamp: Date.now(),
      visitorId: visitorId,
      screen: screen.width + 'x' + screen.height,
      browser: browser,
      isMobile: isMobile
    };
    for (var k in payload) { event[k] = payload[k]; }
    data.events.push(event);
    saveData(data);
  };

  // PV
  window._track('pv', { page: 'aviation-collection', title: document.title });
})();


// ===== P2: Hash-based URL routing =====
function handleHashOpen() {
  if (_skipHashHandler) return;
  var hash = window.location.hash.slice(1);
  if (!hash) {
    // Hash cleared (back button from hash to root) — close detail if open
    if (document.getElementById('overlayContainer').children.length > 0) {
      closeDetail();
    }
    return;
  }
  var a = aircrafts.find(function(x) { return x.slug === hash; });
  if (a) {
    _skipHashHandler = true;
    openDetail(a.id);
    setTimeout(function() { _skipHashHandler = false; }, 50);
  }
}
window.addEventListener('hashchange', handleHashOpen);

// Page-load: check hash and auto-open detail
(function initHashRoute() {
  var hash = window.location.hash.slice(1);
  if (hash) {
    var a = aircrafts.find(function(x) { return x.slug === hash; });
    if (a) {
      // Delay to ensure DOM is ready
      setTimeout(function() { openDetail(a.id); }, 100);
    }
  }
})();

// ===== P4: PWA Service Worker =====
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(function() {});
}
