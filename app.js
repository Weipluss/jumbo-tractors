(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const I18N = {
    en: {
      pageTitle: "Factory Direct 8-300 HP Tractor Export | Weifang, Shandong, China",
      utilityLocation: "Factory: Weifang, Shandong, China | Shipping FOB Qingdao",
      navMenu: "Menu",
      navHome: "Home",
      navModels: "Tractors",
      navImplements: "Implements & parts",
      navFactory: "Factory & loading",
      navQuote: "Get FOB quote",
      navSearch: "Search",
      searchPlaceholder: "Search by model code, HP, or spec (e.g. HQ904, 260, paddy, SKD)...",
      searchHint: "Popular queries: TB 50-90 HP · TS 220-260 HP · TK 260-300 HP · Rice paddy · SKD",
      searchNoMatch: "No matching tractor chassis found. Try HP (e.g. 90, 220), code (HQ504), or application.",
      megaColCore: "Core 40-120 HP 4WD",
      megaColHeavy: "Heavy 160-300 HP 4WD",
      megaColCompact: "Compact & Walking 8-35 HP",
      megaToolsHeading: "Engineering & Tools",
      megaCompare: "Side-by-side spec comparison",
      megaLoading: "40HQ SKD loading planner",
      megaImplements: "Matched implement kits",
      megaBrowseAll: "Browse all 12 series",
      heroTab1: "01 Heavy Fleet 160-300 HP",
      heroTab2: "02 Weifang 6-Line Plant",
      heroTab3: "03 Free 40HQ SKD Loading",
      heroTab4: "04 Implements & Parts",
      heroTitle: "Direct factory tractors from Weifang",
      heroCopy: "8 to 300 HP tractors built in Weifang, Shandong, China, inspected seven ways before shipping FOB Qingdao.",
      heroExplore: "Explore models",
      hero2Title: "Six assembly lines built for export",
      hero2Copy: "40,000 m² plant in Weifang, Shandong with seven-point factory inspection and live video acceptance.",
      hero2Cta: "Tour factory & process",
      hero3Title: "Double 40HQ load with steel-frame SKD",
      hero3Copy: "Bolted steel frames and temporary craft wheels loaded free on fixed docks, complete with battery MSDS.",
      hero3Cta: "Open loading planner",
      hero4Title: "Dryland & paddy implements + lifetime parts",
      hero4Copy: "Ship disc ploughs, heavy harrows, tillers, and trailers together, backed by factory-cost parts for life.",
      hero4Cta: "Explore implements",
      purposeHeading: "Find the right chassis across 12 factory series",
      purposeSub: "From 8 HP walk-behind units to 300 HP heavy-duty 4WD tractors built and tested in Weifang, Shandong.",
      purpose1Title: "40-60 HP Utility 4WD",
      purpose1Sub: "TY / TE general tillage & shuttle gearbox",
      purpose2Title: "40-60 HP Orchard & Greenhouse",
      purpose2Sub: "Low-clearance 2085 mm narrow orchard frame",
      purpose3Title: "50-80 HP Rice Paddy",
      purpose3Sub: "Waterproof Ningbo & quiet helical Deere 3B",
      purpose4Title: "50-120 HP Dryland Workhorse",
      purpose4Sub: "TB & TD planetary-axle tractors with A/C cab",
      purpose5Title: "160-300 HP Large Commercial",
      purpose5Sub: "6-cylinder TF/TC, TS & 10-ton TK flagships",
      purpose6Title: "8-35 HP Single-Cylinder & Walking",
      purpose6Sub: "Classic single-cylinder, mini orchard & 101-151",
      appHeading: "Engineered by farming condition",
      appSub: "Match transmission, axle sealing, and tire clearance to your soil and crop before requesting FOB pricing.",
      appTabDryland: "African Dryland",
      appTabPaddy: "Southeast Asia Paddy",
      appTabOrchard: "Orchard & Greenhouse",
      appTabEstate: "Large Commercial Farm",
      appDescDryland: "Built for baked, hard-pan soils and heavy disc ploughing. Planetary-gear rear axles, heavy front/rear ballast, and optional high-clearance TD frames keep wheel slip low.",
      appDescPaddy: "Waterproof front and rear axle seals prevent mud intrusion in flooded fields, paired with helical-gear 12F+12R shuttles and high-lug paddy tires.",
      appDescOrchard: "Narrow tracks from 1,000 mm and low 2,085 mm overall height clear low orchard canopies and vegetable tunnels without snapping branches.",
      appDescEstate: "High-torque 6-cylinder diesel platforms from 160 to 300 HP with wide radial tires, three-group hydraulic valves, and pressurized A/C cabins for continuous tillage.",
      appCompareCta: "Compare recommended models side by side",
      standardHeading: "The Weifang Factory Standard",
      standardLead: "Every tractor runs through seven bench and yard checks—appearance, power, handling, electrical, hydraulic, performance, and reliability—before balance payment.",
      standardQuote: "Live WhatsApp video or yard inspection of your exact serial-numbered chassis before loading at Qingdao.",
      compareHeading: "Side-by-side specification comparison",
      compareSub: "Select any three factory series to compare engines, transmissions, dimensions, tires, hydraulics, and 40HQ container loading.",
      compareColSpec: "Technical Specification",
      compareSlot1: "Model A",
      compareSlot2: "Model B",
      compareSlot3: "Model C",
      printSpecBtn: "Print / PDF spec sheet",
      footerColSeries: "Tractor Series",
      footerColSolutions: "Export & Solutions",
      footerColContact: "Factory Direct",
      footerCompareLink: "Compare Specifications",
      footerLoadingLink: "40HQ SKD Planner",
      footerInspectionLink: "7-Point Inspection & Order",
      heroCta: "Request FOB quote",
      statAreaVal: "40,000 m²",
      statAreaLabel: "Weifang, Shandong plant (60 mu)",
      statLinesVal: "6 Lines",
      statLinesLabel: "Factory direct tractor assembly",
      statRangeVal: "8-300 HP",
      statRangeLabel: "12 wheel & walking chassis series",
      statQcVal: "7-Point QC",
      statQcLabel: "Pre-shipment bench & field inspection",
      featuredHeading: "Core tractor lineup across every field size",
      featuredSub: "Select a featured series below to view full dimensions and 40HQ loading specs, or browse all 12 catalog tractors.",
      viewAllModels: "View all 12 series",
      viewDetails: "View details",
      story1Title: "Built & tested on six lines in Weifang",
      story1Desc: "Every tractor goes through appearance, power, handling, electrical, hydraulic, performance, and reliability tests with live photo or video acceptance before shipment.",
      story1Cta: "Tour factory & order process",
      story2Title: "Free steel-frame SKD & craft-wheel loading",
      story2Desc: "Maximize 40HQ container capacity by 1 to 2x with bolted steel shipping frames or temporary craft wheels, plus complete battery MSDS and maritime compliance files.",
      story2Cta: "Open 40HQ loading planner",
      story3Title: "Matched dryland & paddy implements + lifetime parts",
      story3Desc: "Pair ploughs, heavy harrows, rotary tillers, tipping trailers, and loaders in the same container, backed by 1-year warranty and lifetime factory-cost spare parts.",
      story3Cta: "Explore implement kits & warranty",
      ctaBandTitle: "Ready for an FOB Qingdao quotation?",
      ctaBandDesc: "Choose your tractor series, cabin setup, container packing method, and implements to generate an instant WhatsApp inquiry.",
      crumbHome: "Home",
      crumbTractors: "Tractors",
      crumbImplements: "Implements & parts",
      crumbFactory: "Factory & loading",
      crumbQuote: "Get FOB quote",
      tractorsBannerSub: "12 catalog chassis from 8 HP walk-behind units to 300 HP heavy-duty 4WD tractors built in Weifang, Shandong, China.",
      implementsBannerSub: "Dryland and rice paddy implements matched to your tractor horsepower, backed by 7-point inspection and lifetime factory-cost parts.",
      factoryBannerSub: "40,000 m² (60 mu) plant in Weifang, Shandong with fixed container loading docks, overhead cranes, and SKD/craft-wheel export engineering.",
      quoteBannerSub: "Confirm chassis, container loading, and matched implements for direct factory FOB Qingdao pricing via WhatsApp or email.",
      modelsHeading: "Twelve factory tractor series from 8 to 300 HP",
      catCore: "Core 40-120 HP",
      catHeavy: "Heavy 160-300 HP",
      catCompact: "Compact 8-35 HP",
      catAll: "All 12 series",
      setupCanopy: "Sun canopy",
      setupCabin: "A/C cabin",
      specWeight: "Weight & size",
      specEngine: "Engine",
      specGearbox: "Gearbox",
      specLoad40hq: "40HQ loading",
      specShipping: "Shipping",
      specCabin: "Cabin setup",
      fullSpecs: "View details",
      selectQuote: "Select for quote",
      detailSpecsHeading: "Complete factory specifications",
      detailCopyLink: "Copy share link",
      detailLinkCopied: "Link copied",
      detailRelatedHeading: "Related series in this horsepower class",
      detailSupport1Title: "7-point factory inspection",
      detailSupport1Desc: "Live photo or WhatsApp video acceptance before balance payment.",
      detailSupport1Cta: "See inspection steps",
      detailSupport2Title: "40HQ SKD loading planner",
      detailSupport2Desc: "Calculate container quantity and battery MSDS readiness.",
      detailSupport2Cta: "Plan container load",
      detailSupport3Title: "Matched farm implements",
      detailSupport3Desc: "Ship disc ploughs, harrows, tillers, and trailers together.",
      detailSupport3Cta: "View implement kits",
      detailConfigCanopy: "Open / Canopy setup",
      detailConfigCabin: "A/C cabin / Option",
      modalWeight: "Weight & dimensions",
      modalWheelbase: "Wheelbase & tread",
      modalClearance: "Ground clearance",
      modalBallast: "Ballast",
      modalEngine: "Engine & emission",
      modalGearbox: "Gearbox",
      modalClutch: "Clutch",
      modalTires: "Tires",
      modalHitch: "Hitch & hydraulics",
      modalPto: "PTO speed",
      modalShipping: "40HQ / shipping",
      modalOptional: "Optional upgrades",
      implementsHeading: "Matched implements, inspection, and lifetime parts",
      kitAfrica: "Africa dryland kit",
      kitSea: "Southeast Asia & estate kit",
      partsHeading: "Factory warranty and parts support",
      partsIntro: "Every machine passes a seven-point factory test before crating and ships with full parts backing so your workshop keeps running through planting season.",
      factoryHeading: "Six assembly lines built for export",
      fact1Title: "Weifang, Shandong plant & 6 lines",
      fact1Desc: "40,000 m² (60 mu) manufacturing base in Weifang, Shandong, China producing 12 tractor series from 8 HP walk-behind units up to 300 HP heavy-duty 4WD.",
      fact2Title: "7-point pre-delivery test",
      fact2Desc: "Every tractor completes appearance, power, handling, electrical, hydraulic, performance, and reliability checks before crating.",
      fact3Title: "Battery MSDS & ocean hazard report",
      fact3Desc: "Export battery appraisal certificates are prepared ahead of vessel cutoff so customs clearance runs without delays.",
      fact4Title: "OEM branding & dealer protection",
      fact4Desc: "Custom hood styles and OEM badges available for volume buyers, backed by strict non-bypass protection for dealers.",
      step1Title: "Confirm chassis & FOB quote",
      step1Desc: "Lock tractor configuration, matched implements, and SKD or CBU container plan.",
      step2Title: "30% deposit & production",
      step2Desc: "Assembly and 7-point factory inspection completed before balance notification.",
      step3Title: "Live video factory acceptance",
      step3Desc: "Verify engine plates, hydraulic lift, and cold start on live WhatsApp video before balance.",
      step4Title: "Free loading & MSDS shipment",
      step4Desc: "After balance payment, free factory container loading with battery MSDS & ocean hazard report.",
      loadingHeading: "Cut ocean freight with steel-frame SKD loading",
      plannerModelLabel: "Chassis series",
      packingLabel: "Packing method",
      packSkd: "Steel-frame SKD",
      packCbu: "Assembled CBU",
      plannerImplLabel: "Include matched implements in the same shipment",
      applyPlanBtn: "Use this plan in quote",
      metricUnitsLabel: "40HQ loading reference",
      metricSavingsLabel: "Container loading note",
      metricAssemblyLabel: "Factory support",
      metricPartsLabel: "Factory loading & battery compliance",
      plannerBulkNote: "Oversized 10-ton chassis ships assembled via bulk carrier",
      plannerCbuBaseline: "Standard strapped CBU container loading",
      plannerCbuReady: "Shipped assembled, strapped inside container",
      plannerFreeLoading: "Free factory loading + Battery MSDS report included",
      plannerFreeLoadingWithImpl: "Free factory loading + Battery MSDS report + matched implements",
      plannerBulkLoading: "Port loading coordination + Battery MSDS report included",
      plannerBulkLoadingWithImpl: "Port loading coordination + Battery MSDS report + matched implements",
      groupCore: "40-120 HP Core 4WD",
      groupHeavy: "160-300 HP Heavy-Duty 4WD",
      groupCompact: "8-35 HP Compact & Walking",
      quoteHeading: "Get a factory FOB Qingdao quote",
      termsLead: "Direct production across six assembly lines with full export documentation and live WhatsApp workshop walkthroughs before balance payment.",
      term1Title: "Factory address & scale",
      term1Desc: "Weifang, Shandong, China. 40,000 m² (60 mu) plant with 6 production lines across 12 series (8 to 300 HP).",
      term2Title: "Port & free loading",
      termPortSuffix: "with free factory container loading (strapped CBU, steel-frame SKD, or temporary craft wheels)",
      term3Title: "Shipping compliance",
      term3Desc: "Battery MSDS report and ocean transport hazard appraisal ready for smooth customs clearance",
      term4Title: "Warranty & parts",
      term4Desc: "1-year free replacement parts for non-human-error damage (buyer pays freight), plus lifetime parts at factory cost",
      term5Title: "OEM & dealer protection",
      term5Desc: "Custom OEM branding and hood options available, with strict non-bypass protection for dealers",
      term6Title: "Pre-shipment acceptance",
      term6Desc: "Video or photo factory acceptance inspection before balance payment and loading",
      labelName: "Your name",
      labelWhatsapp: "WhatsApp number",
      labelPort: "Destination port",
      labelSeries: "Chassis series",
      labelQty: "Order quantity",
      labelCabin: "Cabin setup",
      labelImpl: "Matched implements needed",
      labelNotes: "Extra notes (optional)",
      phName: "e.g. Samuel Mwangi",
      phWhatsapp: "e.g. +254 712 345 678",
      phPort: "e.g. Mombasa, Dar es Salaam, Durban, Manila",
      phNotes: "Tell us your soil conditions, preferred engine brand, OEM branding, or target delivery month.",
      optSkd: "1x 40HQ container (Steel-frame SKD)",
      optCbu: "1x 40HQ container (Assembled CBU)",
      optBulk: "Bulk carrier shipment",
      optSample: "1-2 sample units (LCL / Farm use)",
      optMulti: "2+ 40HQ containers (Dealership / OEM order)",
      optCanopy: "ROPS sun canopy with ballast",
      optCabin: "Air-conditioned glass cabin",
      implPlough: "3/4-Disc Plough",
      implHarrow: "Heavy Disc Harrow",
      implTiller: "Rotary Tiller",
      implTrailer: "3-5 Ton Tipping Trailer",
      implLoader: "Front-End Loader",
      implPaddy: "Paddy Field Tires",
      submitBtn: "Prepare WhatsApp inquiry",
      formErrorRequired: "Please enter your name, WhatsApp number, and destination port.",
      previewHeading: "Ready to send on WhatsApp",
      copyBtn: "Copy message",
      copiedBtn: "Copied",
      openWaBtn: "Open in WhatsApp",
      closeBtn: "Close",
      modalQuoteBtn: "Request quote for this series",
      modalWaLink: "Chat on WhatsApp",
      footerNote: "Factory in Weifang, Shandong, China. 8-300 HP tractors across 12 chassis series, matched implements, and SKD export FOB Qingdao.",
      footerLocation: "Factory: Weifang, Shandong, China",
      footerRights: "Weifang, Shandong, China | Export Catalog FOB Qingdao",
      waFloatText: "WhatsApp"
    },
    zh: {
      pageTitle: "8-300 马力源头工厂拖拉机出口 | 中国山东潍坊",
      utilityLocation: "工厂地址：中国山东潍坊 | 青岛港 FOB 发运",
      navMenu: "菜单",
      navHome: "首页",
      navModels: "产品中心",
      navImplements: "农具与质保",
      navFactory: "工厂与装柜",
      navQuote: "获取 FOB 报价",
      navSearch: "搜索",
      searchPlaceholder: "按型号、马力或工况搜索（如 HQ904、260马力、水田、SKD）...",
      searchHint: "热门搜索：TB 50-90 马力 · TS 220-260 马力 · TK 260-300 马力 · 水田款 · SKD 装柜",
      searchNoMatch: "未找到匹配的拖拉机底盘，可尝试搜索马力（如 90、220）、代号（HQ504）或农艺工况。",
      megaColCore: "主力 40-120 马力四驱",
      megaColHeavy: "重型 160-300 马力四驱",
      megaColCompact: "小型单缸与手扶 8-35 马力",
      megaToolsHeading: "选型工具与出口支持",
      megaCompare: "多型号参数并排对比",
      megaLoading: "40HQ 铁架 SKD 装柜测算",
      megaImplements: "配套农具与终身成本价配件",
      megaBrowseAll: "查看全部 12 个系列",
      heroTab1: "01 重型旗舰 160-300 马力",
      heroTab2: "02 山东潍坊 6 条产线",
      heroTab3: "03 免费铁架 SKD 装柜",
      heroTab4: "04 全套农具与终身配件",
      heroTitle: "山东潍坊工厂 直发重载拖拉机",
      heroCopy: "工厂位于中国山东潍坊，覆盖 8 至 300 马力 12 大底盘，出厂七道严检，青岛港 FOB 直发。",
      heroExplore: "进入产品中心",
      hero2Title: "6 条现代产线 专为海外出口打造",
      hero2Copy: "山东潍坊 60 亩现代化厂区，每台车出厂完成七道严格测试，付尾款前提供实拍或视频验收。",
      hero2Cta: "查看工厂产线与验收",
      hero3Title: "铁架 SKD 包装 单柜装载量倍增",
      hero3Copy: "固定装车台与航吊免费提供铁架或工艺轮减高装柜，配齐蓄电池海运鉴定书与 MSDS。",
      hero3Cta: "测算 40HQ 装柜台数",
      hero4Title: "旱田水田配套农具 过保终身成本价备件",
      hero4Copy: "圆盘犁、重耙、旋耕机、自卸拖斗与装载铲同柜发运，支持非洲与东南亚主流工况。",
      hero4Cta: "浏览农具套装与质保",
      purposeHeading: "按作业需求选定底盘系列",
      purposeSub: "覆盖 8 马力单轴手扶至 300 马力重型四驱，全系 12 大底盘山东潍坊工厂直发。",
      purpose1Title: "40-60 马力通用四驱",
      purpose1Sub: "TY / TE 紧凑通用与 8+8 梭式挡",
      purpose2Title: "40-60 马力果园大棚低矮款",
      purpose2Sub: "2085 mm 低矮高度，穿梭大棚果园",
      purpose3Title: "50-80 马力水田作业款",
      purpose3Sub: "大宁波防水前桥与迪尔 3B 斜齿轮",
      purpose4Title: "50-120 马力旱田主力",
      purpose4Sub: "TB 行星桥与 TD 冷暖空调重载底盘",
      purpose5Title: "160-300 马力规模农场重型",
      purpose5Sub: "6 缸 TF/TC、9.2 吨 TS 与 10 吨 TK 旗舰",
      purpose6Title: "8-35 马力单缸与手扶系列",
      purpose6Sub: "经典单缸、田园迷你及 101-151 手扶",
      appHeading: "按真实农艺工况匹配出口底盘",
      appSub: "结合耕作土壤、水田深泥、果园行距与大农场连片作业强度，选出最省油耐造的底盘配置。",
      appTabDryland: "非洲硬土旱田",
      appTabPaddy: "东南亚水田打浆",
      appTabOrchard: "果园与蔬菜大棚",
      appTabEstate: "规模商业农场",
      appDescDryland: "针对非洲旱季板结土与重负荷圆盘犁翻耕工况。行星齿轮后桥配合前后配重及 TD 高离地间隙车架，牵引扎实不打滑。",
      appDescPaddy: "前后桥采用加强防水防泥密封结构，适配水田长时间泡水作业；可选高花水田胎与斜齿轮 12F+12R 梭式挡降低换挡顿挫。",
      appDescOrchard: "最窄轮距 1,000 mm、低矮款高度压低至 2,085 mm，配合紧凑转弯半径与自带差速锁，果树行间与蔬菜拱棚通过顺畅。",
      appDescEstate: "搭载 6 缸大扭矩柴油机、宽幅子午线轮胎、3 组 6 阀液压输出及封闭冷暖空调驾驶室，专为高强度连续深松、联合整地打造。",
      appCompareCta: "将本工况推荐车型拉入参数对比",
      standardHeading: "潍坊源头工厂出厂标准",
      standardLead: "每台车从总装下线到青岛港装柜，均须通过外观、动力、操控、电气、液压、性能与可靠性七道完整检测，付尾款前可预约实拍或视频验收。",
      standardQuote: "所有技术参数严格对照厂区目录核定，支持定制机罩与 OEM 贴牌及经销商防跳单保护。",
      compareHeading: "多底盘技术参数并排对比",
      compareSub: "任意选择三款工厂底盘，直接横向核对发动机、变速箱、车重尺寸、轮胎规格与 40HQ 装柜台数。",
      compareColSpec: "对比项目",
      compareSlot1: "对比车型 A",
      compareSlot2: "对比车型 B",
      compareSlot3: "对比车型 C",
      printSpecBtn: "打印 / 导出配置单",
      footerColSeries: "拖拉机系列",
      footerColSolutions: "出口与售后",
      footerColContact: "工厂直联",
      footerCompareLink: "多车型参数对比",
      footerLoadingLink: "40HQ 装柜测算器",
      footerInspectionLink: "7 项验货与订购流程",
      heroCta: "获取 FOB 报价",
      statAreaVal: "40,000 m²",
      statAreaLabel: "山东潍坊 60 亩现代化厂区",
      statLinesVal: "6 条产线",
      statLinesLabel: "拖拉机源头工厂规模化排产",
      statRangeVal: "8-300 马力",
      statRangeLabel: "覆盖轮式及手扶共 12 大系列",
      statQcVal: "七项严检",
      statQcLabel: "出厂全面试机合格后装柜发货",
      featuredHeading: "主力出口机型与全系列概览",
      featuredSub: "点击任意款进入独立车型详情页查看目录全参数与 40HQ 装柜方案，也可查看全部 12 大底盘。",
      viewAllModels: "查看全部 12 个系列",
      viewDetails: "查看详情",
      story1Title: "山东潍坊 6 条产线直产与七道严检",
      story1Desc: "每台车出厂均完成外观、动力、操控、电气、液压、性能与可靠性测试，付尾款前提供实拍或视频验收。",
      story1Cta: "查看工厂产线与订购流程",
      story2Title: "免费铁架 SKD 与工艺轮减高装柜",
      story2Desc: "铁架 SKD 包装可把 40 尺高柜装载量提升 1 至 2 倍，大马力款可配临时工艺轮进柜，配齐蓄电池 MSDS 与海运鉴定报告。",
      story2Cta: "测算 40HQ 装柜台数",
      story3Title: "旱田水田全套农具与终身成本价配件",
      story3Desc: "圆盘犁、重耙、旋耕机、自卸拖斗与装载铲同柜发运，提供 1 年非人为质保换件及终身成本价备件支持。",
      story3Cta: "查看配套农具与质保条款",
      ctaBandTitle: "准备核定青岛港 FOB 出厂价格？",
      ctaBandDesc: "勾选意向底盘型号、驾驶室配置、装柜方式与配套农具，一键生成标准英文 WhatsApp 询盘。",
      crumbHome: "首页",
      crumbTractors: "产品中心",
      crumbImplements: "农具与质保",
      crumbFactory: "工厂与装柜",
      crumbQuote: "获取 FOB 报价",
      tractorsBannerSub: "山东潍坊工厂直发 8 马力手扶至 300 马力重型四驱共 12 大系列，点击任意机型可打开独立详情与完整配置表。",
      implementsBannerSub: "针对非洲旱田与东南亚水田/果园匹配的农机具套装，出厂七项严格检测，过保后终身成本价供应零配件。",
      factoryBannerSub: "工厂位于中国山东潍坊，占地 60 亩配备固定装车台与航吊，提供整机拉紧带、铁架 SKD 及工艺轮免费装柜。",
      quoteBannerSub: "确认意向车型、40HQ 装柜方式与配套农机具，生成英文询盘直达 WhatsApp 或邮箱报价。",
      modelsHeading: "8 至 300 马力全系列 12 大工厂底盘",
      catCore: "主力 40-120 马力",
      catHeavy: "重型 160-300 马力",
      catCompact: "小型与手扶 8-35 马力",
      catAll: "全部 12 个系列",
      setupCanopy: "安全架遮阳棚",
      setupCabin: "空调驾驶室",
      specWeight: "整车车重与尺寸",
      specEngine: "发动机配置",
      specGearbox: "变速箱挡位",
      specLoad40hq: "40尺高柜装柜",
      specShipping: "发运方式",
      specCabin: "驾驶室/遮阳棚",
      fullSpecs: "查看详情",
      selectQuote: "选此机型询价",
      detailSpecsHeading: "原厂目录完整技术参数",
      detailCopyLink: "复制单车链接",
      detailLinkCopied: "已复制链接",
      detailRelatedHeading: "同马力段其他推荐底盘",
      detailSupport1Title: "出厂七项严检与验货",
      detailSupport1Desc: "付尾款前提供实拍照片或 WhatsApp 视频核对全车状态。",
      detailSupport1Cta: "了解产线与验收流程",
      detailSupport2Title: "40HQ 装柜与合规文件",
      detailSupport2Desc: "免费铁架 SKD 或工艺轮装柜，配齐蓄电池 MSDS 报告。",
      detailSupport2Cta: "打开装柜测算器",
      detailSupport3Title: "同柜配套农机具",
      detailSupport3Desc: "支持圆盘犁、重耙、旋耕机及 3-5 吨拖斗与配件随柜发运。",
      detailSupport3Cta: "查看农具与质保",
      detailConfigCanopy: "敞开/遮阳棚标准配置",
      detailConfigCabin: "驾驶室/选配方案",
      modalWeight: "整车车重与外廓尺寸",
      modalWheelbase: "轴距与轮距",
      modalClearance: "最小离地间隙",
      modalBallast: "前后配重",
      modalEngine: "发动机与排放",
      modalGearbox: "档位与变速箱",
      modalClutch: "离合器",
      modalTires: "前后轮胎规格",
      modalHitch: "悬挂与液压输出",
      modalPto: "PTO 动力输出",
      modalShipping: "40HQ 装柜 / 运输参考",
      modalOptional: "支持选配项",
      implementsHeading: "全套配套农具、出厂检测与终身成本价配件",
      kitAfrica: "非洲旱田重载套装",
      kitSea: "东南亚水田与庄园套装",
      partsHeading: "出厂质检与售后配件保障",
      partsIntro: "每台车出厂均过七道检测，随车配零部件编号手册与使用说明书，质保期后终身成本价供应配件。",
      factoryHeading: "6 条现代产线 专为海外出口打造",
      fact1Title: "中国山东潍坊 60 亩厂区与 6 条总装线",
      fact1Desc: "工厂位于中国山东潍坊，占地 60 亩（约 4 万平方米），6 条总装线覆盖 8 至 300 马力全系列拖拉机。",
      fact2Title: "出厂七项严格检测",
      fact2Desc: "包含外观、动力、操控、电气、液压、性能与可靠性测试，全面测试合格才发货。",
      fact3Title: "电池 MSDS 与海运鉴定齐全",
      fact3Desc: "配齐蓄电池海陆运安全鉴定书与 MSDS 报告，确保出口装船与目的港顺利清关。",
      fact4Title: "OEM 贴牌与经销商防跳单保护",
      fact4Desc: "支持定制机罩颜色与 OEM 品牌贴牌，严守商业保密守则，绝不越过合作代理商直联客户。",
      step1Title: "确认底盘与 FOB 报价",
      step1Desc: "锁死机型配置、配套农具以及铁架 SKD 或整机装柜方案。",
      step2Title: "30% 定金排产",
      step2Desc: "收定启动生产并完成总装及出厂七项严格检测，合格后通知验收。",
      step3Title: "视频看厂验收",
      step3Desc: "付尾款前通过实拍照片或 WhatsApp 视频核对机器外观与运行状态。",
      step4Title: "免费装柜发运",
      step4Desc: "付清尾款后工厂免费提供集装箱装柜，配齐电池 MSDS 及海运鉴定证书。",
      loadingHeading: "铁架 SKD 装柜 大幅提升单柜装载量",
      plannerModelLabel: "选择底盘系列",
      packingLabel: "装箱方式",
      packSkd: "铁架 SKD 包装",
      packCbu: "整机拉紧带装柜",
      plannerImplLabel: "同柜加装配套农机具",
      applyPlanBtn: "按此装柜方案询价",
      metricUnitsLabel: "40 尺高柜装载参考",
      metricSavingsLabel: "装柜包装说明",
      metricAssemblyLabel: "厂方装配支持",
      metricPartsLabel: "免费装柜与合规文件",
      plannerBulkNote: "10 吨级超重宽幅整机走散货船海运",
      plannerCbuBaseline: "集装箱多点固定拉紧带整机固定",
      plannerCbuReady: "整机发运，到港直接接车开走",
      plannerFreeLoading: "工厂装车台与航吊免费装柜 + 蓄电池 MSDS 鉴定报告",
      plannerFreeLoadingWithImpl: "工厂免费装柜 + 蓄电池 MSDS 报告 + 配套农具同柜发运",
      plannerBulkLoading: "配合港口散货船发运 + 蓄电池 MSDS 鉴定报告",
      plannerBulkLoadingWithImpl: "配合港口散货船发运 + 蓄电池 MSDS 报告 + 配套农具",
      groupCore: "40-120 马力 主力四驱系列",
      groupHeavy: "160-300 马力 重型四驱系列",
      groupCompact: "8-35 马力 经典单缸与小型手扶",
      quoteHeading: "获取青岛港 FOB 出厂报价",
      termsLead: "山东潍坊 6 条产线直发，配齐出口单证，支持付尾款前实拍照片或视频验收。",
      term1Title: "工厂地址与规模",
      term1Desc: "中国山东潍坊，60 亩现代化厂区，6 条产线覆盖 8 至 300 马力 12 大系列。",
      term2Title: "装运港与免费装柜",
      termPortSuffix: "出口，工厂配备固定式装车台与航吊，免费提供整机拉紧带、铁架包装及工艺轮装柜",
      term3Title: "海运合规文件",
      term3Desc: "配齐蓄电池海陆运危险性鉴定书与 MSDS 报告，清关无忧",
      term4Title: "质保与终身配件",
      term4Desc: "1 年内非人为操作不当损坏免费提供配件更换（买家承担运费），过保后终身成本价供应配件",
      term5Title: "OEM 定制与客户保护",
      term5Desc: "支持定制机身机罩与 OEM 贴牌，零容忍泄露客户隐私，绝不越过代理商直联",
      term6Title: "出货前验货",
      term6Desc: "生产完成后提供实拍照片或视频验收，也支持买家直接到山东潍坊厂区验货",
      labelName: "您的称呼",
      labelWhatsapp: "WhatsApp 号码",
      labelPort: "目的港",
      labelSeries: "意向底盘系列",
      labelQty: "采购数量",
      labelCabin: "驾驶室配置",
      labelImpl: "需要配套的农机具",
      labelNotes: "补充说明（选填）",
      phName: "例如：Samuel Mwangi / 张先生",
      phWhatsapp: "例如：+254 712 345 678",
      phPort: "例如：蒙巴萨 Mombasa / 达累斯萨拉姆 / 马尼拉",
      phNotes: "可填写当地土壤工况、指定柴油机品牌、OEM 贴牌或预计交期。",
      optSkd: "1个 40HQ 高柜（铁架 SKD 包装）",
      optCbu: "1个 40HQ 高柜（整机装柜）",
      optBulk: "散货船整机运输（超大马力机型）",
      optSample: "1-2 台样机或拼箱试单",
      optMulti: "2个及以上 40HQ 高柜（代理商 / OEM 批量）",
      optCanopy: "安全架遮阳棚 + 前后配重",
      optCabin: "冷暖空调封闭驾驶室",
      implPlough: "3/4 片圆盘犁",
      implHarrow: "重型圆盘耙",
      implTiller: "旋耕机",
      implTrailer: "3-5 吨自卸拖斗",
      implLoader: "前置装载铲",
      implPaddy: "水田高花轮胎",
      submitBtn: "生成英文 WhatsApp 询盘",
      formErrorRequired: "请填写您的称呼、WhatsApp 号码与目的港。",
      previewHeading: "已生成英文询盘内容",
      copyBtn: "复制内容",
      copiedBtn: "已复制",
      openWaBtn: "打开 WhatsApp 发送",
      closeBtn: "关闭",
      modalQuoteBtn: "按此型号发起询价",
      modalWaLink: "直接 WhatsApp 沟通",
      footerNote: "工厂地址：中国山东潍坊。8-300 马力 12 大系列拖拉机、配套农机具与 SKD 集装箱出口（青岛港出运）。",
      footerLocation: "工厂地址：中国山东潍坊",
      footerRights: "中国山东潍坊制造 | 青岛港 FOB 出口目录",
      waFloatText: "WhatsApp"
    },
    fr: {
      pageTitle: "Exportation Tracteurs 8-300 ch | Usine a Weifang, Shandong, Chine",
      utilityLocation: "Usine : Weifang, Shandong, Chine | Expedition FOB Qingdao",
      navMenu: "Menu",
      navHome: "Accueil",
      navModels: "Tracteurs",
      navImplements: "Outils & pieces",
      navFactory: "Usine & chargement",
      navQuote: "Devis FOB",
      navSearch: "Rechercher",
      searchPlaceholder: "Rechercher par modele, puissance ch ou usage (ex: HQ904, 260, riziere)...",
      searchHint: "Recherches frequentes : TB 50-90 ch · TS 220-260 ch · TK 260-300 ch · Riziere · SKD",
      searchNoMatch: "Aucun tracteur trouve. Essayez une puissance (90, 220) ou un code modele (HQ504).",
      megaColCore: "Gamme principale 40-120 ch",
      megaColHeavy: "Lourds 160-300 ch 4x4",
      megaColCompact: "Compacts & Motoculteurs 8-35 ch",
      megaToolsHeading: "Outils & Export",
      megaCompare: "Comparateur de fiches techniques",
      megaLoading: "Calculateur chargement 40HQ SKD",
      megaImplements: "Outils agricoles & pieces",
      megaBrowseAll: "Voir les 12 series",
      heroTab1: "01 Gamme Lourde 160-300 ch",
      heroTab2: "02 Usine Weifang 6 Lignes",
      heroTab3: "03 Chargement SKD 40HQ",
      heroTab4: "04 Outils & Pieces a Vie",
      heroTitle: "Tracteurs d'usine pour terrains difficiles",
      heroCopy: "Tracteurs 8 a 300 ch fabriques a Weifang, Shandong, Chine, controles sur sept points avant expedition FOB Qingdao.",
      heroExplore: "Voir les modeles",
      hero2Title: "Six lignes d'assemblage dediees a l'export",
      hero2Copy: "Site de 40 000 m² a Weifang avec controle qualite en 7 points et inspection video en direct.",
      hero2Cta: "Visiter l'usine",
      hero3Title: "Doublez la capacite 40HQ en cadre SKD",
      hero3Copy: "Chargement gratuit en usine sur cadres acier SKD ou roues d'atelier avec certificat batterie MSDS.",
      hero3Cta: "Planifier le chargement",
      hero4Title: "Outils agricoles & pieces a prix coutant a vie",
      hero4Copy: "Expediez charrues, herses, rotovators et remorques avec garantie 1 an et pieces a prix usine.",
      hero4Cta: "Voir les equipements",
      purposeHeading: "Choisir votre chassis parmi 12 series",
      purposeSub: "De 8 ch a conducteur marchant jusqu'a 300 ch 4x4 lourd fabriques a Weifang, Chine.",
      purpose1Title: "40-60 ch Polyvalent 4x4",
      purpose1Sub: "Chassis TY / TE compact et inverseur 8+8",
      purpose2Title: "40-60 ch Verger & Serre",
      purpose2Sub: "Gabarit bas 2085 mm pour passages etroits",
      purpose3Title: "50-80 ch Riziere inondee",
      purpose3Sub: "Ponts etanches Ningbo et engrenages helicoidaux 3B",
      purpose4Title: "50-120 ch Terre seche",
      purpose4Sub: "Pont planetaire TB et chassis haut TD cabine clim.",
      purpose5Title: "160-300 ch Grande Culture",
      purpose5Sub: "6 cylindres TF/TC, TS et fleuron TK 10 tonnes",
      purpose6Title: "8-35 ch Monocylindre & Motoculteur",
      purpose6Sub: "Classique monocylindre, mini verger et 101-151",
      appHeading: "Configure selon vos conditions de travail",
      appSub: "Adaptez la transmission, l'etancheite des ponts et le gabarit a vos cultures avant devis FOB.",
      appTabDryland: "Terre seche Afrique",
      appTabPaddy: "Riziere Asie",
      appTabOrchard: "Verger & Serre",
      appTabEstate: "Grande Exploitation",
      appDescDryland: "Concu pour sols secs et charrues lourdes. Essieux arriere planetaires, lestage avant/arriere complet et garde au sol elevee sur chassis TD.",
      appDescPaddy: "Joints d'essieux etanches contre l'eau et la boue, boites helicoidales 12F+12R et pneus riziere a crampons hauts.",
      appDescOrchard: "Voie etroite des 1 000 mm et hauteur basse de 2 085 mm pour circuler sous les arbres fruitiers et serres.",
      appDescEstate: "Moteurs 6 cylindres de 160 a 300 ch, pneus radiaux larges, 3 groupes hydrauliques et cabine climatisee pressurisee.",
      appCompareCta: "Comparer ces modeles cote a cote",
      standardHeading: "Le Standard Industriel de Weifang",
      standardLead: "Chaque tracteur valide sept essais rigoureux avant mise en conteneur, avec inspection photo ou video WhatsApp avant reglement du solde.",
      standardQuote: "Specifications verifiees sur catalogue usine, marquage OEM disponible et protection stricte des distributeurs.",
      compareHeading: "Comparateur technique cote a cote",
      compareSub: "Selectionnez jusqu'a trois series pour comparer moteur, transmission, poids, pneus, hydraulique et chargement 40HQ.",
      compareColSpec: "Caracteristique",
      compareSlot1: "Modele A",
      compareSlot2: "Modele B",
      compareSlot3: "Modele C",
      printSpecBtn: "Imprimer / Fiche PDF",
      footerColSeries: "Gamme Tracteurs",
      footerColSolutions: "Export & Support",
      footerColContact: "Contact Usine",
      footerCompareLink: "Comparateur technique",
      footerLoadingLink: "Calculateur 40HQ SKD",
      footerInspectionLink: "Controle 7 points & commande",
      heroCta: "Demander un devis FOB",
      statAreaVal: "40 000 m²",
      statAreaLabel: "Site industriel de Weifang (60 mu)",
      statLinesVal: "6 Lignes",
      statLinesLabel: "Assemblage direct en usine",
      statRangeVal: "8-300 ch",
      statRangeLabel: "12 series de chassis 4x4 et compacts",
      statQcVal: "7 Points QC",
      statQcLabel: "Controle complet avant mise en conteneur",
      featuredHeading: "Gamme principale pour chaque exploitation",
      featuredSub: "Ouvrez chaque serie pour consulter la fiche complete et les plans de chargement 40HQ.",
      viewAllModels: "Voir les 12 series",
      viewDetails: "Voir la fiche",
      story1Title: "Fabriques et controles sur 6 lignes a Weifang",
      story1Desc: "Chaque tracteur valide sept controles qualite avec inspection photo ou video WhatsApp avant solde.",
      story1Cta: "Decouvrir l'usine et les etapes",
      story2Title: "Chargement SKD offert et conformite MSDS",
      story2Desc: "Optimisez le chargement en conteneur 40HQ avec cadres acier SKD ou roues d'atelier et certificats batterie MSDS.",
      story2Cta: "Calculer le chargement 40HQ",
      story3Title: "Outils adaptes et pieces a prix coutant a vie",
      story3Desc: "Charrues, herses, rotovators, remorques et chargeurs dans le meme conteneur, avec garantie 1 an et pieces a vie.",
      story3Cta: "Voir les equipements & garantie",
      ctaBandTitle: "Besoin d'un devis usine FOB Qingdao ?",
      ctaBandDesc: "Selectionnez votre modele, cabine, emballage et outils pour generer un message WhatsApp detaille.",
      crumbHome: "Accueil",
      crumbTractors: "Tracteurs",
      crumbImplements: "Outils & pieces",
      crumbFactory: "Usine & chargement",
      crumbQuote: "Devis FOB",
      tractorsBannerSub: "12 chassis de 8 ch a 300 ch produits a Weifang, Shandong, Chine.",
      implementsBannerSub: "Outils agricoles adaptes aux terres seches et rizieres avec pieces de rechange a prix coutant a vie.",
      factoryBannerSub: "Site de 40 000 m² a Weifang equipe de quais de chargement et ponts roulants pour exportation SKD et CBU.",
      quoteBannerSub: "Configurez votre chassis, chargement conteneur et outils pour recevoir un prix FOB Qingdao.",
      modelsHeading: "Douze series de tracteurs de 8 a 300 ch",
      catCore: "Gamme 40-120 ch",
      catHeavy: "Lourds 160-300 ch",
      catCompact: "Compacts 8-35 ch",
      catAll: "Les 12 series",
      setupCanopy: "Auvent ROPS",
      setupCabin: "Cabine clim.",
      specWeight: "Poids & dimensions",
      specEngine: "Moteur",
      specGearbox: "Boite de vitesses",
      specLoad40hq: "Chargement 40HQ",
      specShipping: "Expedition",
      specCabin: "Cabine",
      fullSpecs: "Voir la fiche",
      selectQuote: "Choisir pour devis",
      detailSpecsHeading: "Caracteristiques techniques completes",
      detailCopyLink: "Copier le lien",
      detailLinkCopied: "Lien copie",
      detailRelatedHeading: "Autres series dans cette puissance",
      detailSupport1Title: "Controle en 7 points",
      detailSupport1Desc: "Inspection photo ou video WhatsApp avant paiement du solde.",
      detailSupport1Cta: "Voir l'usine",
      detailSupport2Title: "Chargement conteneur 40HQ",
      detailSupport2Desc: "Cadre acier SKD offert et rapport MSDS batterie inclus.",
      detailSupport2Cta: "Planifier le chargement",
      detailSupport3Title: "Equipements agricoles",
      detailSupport3Desc: "Charrues, pulverisateurs et remorques dans le meme envoi.",
      detailSupport3Cta: "Voir les kits",
      detailConfigCanopy: "Configuration auvent ROPS",
      detailConfigCabin: "Option cabine / equipement",
      modalWeight: "Poids & dimensions",
      modalWheelbase: "Empattement & voie",
      modalClearance: "Garde au sol",
      modalBallast: "Lestage",
      modalEngine: "Moteur & emission",
      modalGearbox: "Boite de vitesses",
      modalClutch: "Embrayage",
      modalTires: "Pneus",
      modalHitch: "Relevage & hydraulique",
      modalPto: "Prise de force (PTO)",
      modalShipping: "Chargement 40HQ / navire",
      modalOptional: "Options disponibles",
      implementsHeading: "Outils adaptes, controle usine et pieces a vie",
      kitAfrica: "Kit Afrique terre seche",
      kitSea: "Kit Asie & vergers",
      partsHeading: "Garantie usine et support pieces",
      partsIntro: "Chaque machine passe sept tests en usine avant mise en conteneur, avec un an de garantie pieces et fourniture a prix coutant a vie.",
      factoryHeading: "Six lignes d'assemblage dediees a l'export",
      fact1Title: "Usine a Weifang, Shandong (6 lignes)",
      fact1Desc: "Site industriel de 40 000 m² a Weifang, Shandong, Chine, couvrant 12 series de 8 ch jusqu'aux tracteurs 4x4 lourds de 300 ch.",
      fact2Title: "Controle en 7 points",
      fact2Desc: "Verification moteur, hydraulique, electricite, transmission et fiabilite avant chargement.",
      fact3Title: "MSDS batterie & conformite mer",
      fact3Desc: "Certificats de transport maritime de batterie prets pour un dedouanement fluide.",
      fact4Title: "OEM & protection des distributeurs",
      fact4Desc: "Capots et marque OEM sur mesure avec stricte non-concurrence envers nos revendeurs.",
      step1Title: "Valider chassis & devis FOB",
      step1Desc: "Confirmer la configuration, les outils et le plan conteneur SKD ou CBU.",
      step2Title: "Acompte 30% & production",
      step2Desc: "Assemblage et controle complet en 7 points avant avis de solde.",
      step3Title: "Inspection video en direct",
      step3Desc: "Verification sur WhatsApp video ou photos d'usine avant reglement du solde.",
      step4Title: "Chargement gratuit & MSDS",
      step4Desc: "Mise en conteneur offerte apres solde avec certificats MSDS batterie et transport maritime.",
      loadingHeading: "Reduisez le fret maritime en cadre acier SKD",
      plannerModelLabel: "Serie de chassis",
      packingLabel: "Mode d'emballage",
      packSkd: "Cadre acier SKD",
      packCbu: "Monte CBU",
      plannerImplLabel: "Inclure les outils adaptes dans le conteneur",
      applyPlanBtn: "Utiliser ce plan",
      metricUnitsLabel: "Reference conteneur 40HQ",
      metricSavingsLabel: "Note d'emballage",
      metricAssemblyLabel: "Support usine",
      metricPartsLabel: "Chargement usine & MSDS",
      plannerBulkNote: "Chassis 10 tonnes expedie monte par vraquier",
      plannerCbuBaseline: "Arrimage multi-points par sangles en conteneur",
      plannerCbuReady: "Livre monte en conteneur",
      plannerFreeLoading: "Chargement usine offert + rapport MSDS batterie inclus",
      plannerFreeLoadingWithImpl: "Chargement usine offert + rapport MSDS + outils adaptes",
      plannerBulkLoading: "Coordination portuaire + rapport MSDS batterie inclus",
      plannerBulkLoadingWithImpl: "Coordination portuaire + rapport MSDS + outils adaptes",
      groupCore: "Gamme principale 40-120 ch",
      groupHeavy: "Gamme lourde 160-300 ch",
      groupCompact: "Compacts & motoculteurs 8-35 ch",
      quoteHeading: "Obtenir un devis usine FOB Qingdao",
      termsLead: "Production directe sur six lignes a Weifang avec documents export complets et inspection video WhatsApp avant solde.",
      term1Title: "Adresse et capacite usine",
      term1Desc: "Weifang, Shandong, Chine. Usine de 40 000 m² avec 6 lignes sur 12 series (8 a 300 ch).",
      term2Title: "Port & chargement offert",
      termPortSuffix: "avec chargement en conteneur offert en usine (sangles CBU, cadre acier SKD ou roues d'atelier)",
      term3Title: "Conformite maritime",
      term3Desc: "Rapport MSDS batterie et certificat maritime prets pour la douane",
      term4Title: "Garantie & pieces",
      term4Desc: "Pieces gratuites 1 an hors mauvaise utilisation (fret acheteur), puis prix coutant a vie",
      term5Title: "OEM & confidentialite",
      term5Desc: "Personnalisation OEM disponible avec protection stricte des distributeurs",
      term6Title: "Reception avant depart",
      term6Desc: "Inspection video ou photo avant paiement final et chargement",
      labelName: "Votre nom",
      labelWhatsapp: "Numero WhatsApp",
      labelPort: "Port de destination",
      labelSeries: "Serie de chassis",
      labelQty: "Quantite",
      labelCabin: "Configuration cabine",
      labelImpl: "Outils souhaites",
      labelNotes: "Remarques (optionnel)",
      phName: "ex. Moussa Diallo",
      phWhatsapp: "ex. +225 07 12 34 56",
      phPort: "ex. Abidjan, Dakar, Douala, Cotonou",
      phNotes: "Indiquez type de sol, marque moteur, marquage OEM ou mois souhaite.",
      optSkd: "1x conteneur 40HQ (Cadre acier SKD)",
      optCbu: "1x conteneur 40HQ (Monte CBU)",
      optBulk: "Expedition en vraquier (gros tracteurs)",
      optSample: "1-2 unites d'essai (LCL)",
      optMulti: "2+ conteneurs 40HQ (Distributeur / OEM)",
      optCanopy: "Auvent ROPS avec lestage",
      optCabin: "Cabine vitree climatisee",
      implPlough: "Charrue a 3/4 disques",
      implHarrow: "Pulverisateur lourd a disques",
      implTiller: "Rotovator",
      implTrailer: "Remorque bennante 3-5 tonnes",
      implLoader: "Chargeur frontal",
      implPaddy: "Pneus riziere crampons hauts",
      submitBtn: "Preparer demande WhatsApp",
      formErrorRequired: "Veuillez saisir votre nom, WhatsApp et port de destination.",
      previewHeading: "Pret a envoyer sur WhatsApp",
      copyBtn: "Copier",
      copiedBtn: "Copie",
      openWaBtn: "Ouvrir WhatsApp",
      closeBtn: "Fermer",
      modalQuoteBtn: "Demander un devis",
      modalWaLink: "Discuter sur WhatsApp",
      footerNote: "Usine a Weifang, Shandong, Chine. Tracteurs 8-300 ch, outils agricoles et exportation SKD FOB Qingdao.",
      footerLocation: "Usine : Weifang, Shandong, Chine",
      footerRights: "Weifang, Shandong, Chine | Catalogue Export FOB Qingdao",
      waFloatText: "WhatsApp"
    },
    es: {
      pageTitle: "Exportacion Tractores 8-300 HP | Fabrica en Weifang, Shandong, China",
      utilityLocation: "Planta: Weifang, Shandong, China | Embarque FOB Qingdao",
      navMenu: "Menu",
      navHome: "Inicio",
      navModels: "Tractores",
      navImplements: "Implementos y repuestos",
      navFactory: "Fabrica y carga",
      navQuote: "Cotizar FOB",
      navSearch: "Buscar",
      searchPlaceholder: "Buscar por modelo, potencia HP o uso (ej: HQ904, 260, arroz, SKD)...",
      searchHint: "Consultas frecuentes: TB 50-90 HP · TS 220-260 HP · TK 260-300 HP · Arrozal · SKD",
      searchNoMatch: "No se encontraron tractores. Pruebe con HP (90, 220) o codigo (HQ504).",
      megaColCore: "Linea Principal 40-120 HP",
      megaColHeavy: "Pesados 160-300 HP 4x4",
      megaColCompact: "Compactos y Motocultores 8-35 HP",
      megaToolsHeading: "Ingenieria y Exportacion",
      megaCompare: "Comparador tecnico lado a lado",
      megaLoading: "Planificador de carga 40HQ SKD",
      megaImplements: "Implementos y repuestos",
      megaBrowseAll: "Ver las 12 series",
      heroTab1: "01 Flota Pesada 160-300 HP",
      heroTab2: "02 Planta Weifang 6 Lineas",
      heroTab3: "03 Carga Gratis 40HQ SKD",
      heroTab4: "04 Implementos y Repuestos",
      heroTitle: "Tractores de fabrica para suelo duro",
      heroCopy: "Tractores de 8 a 300 HP fabricados en Weifang, Shandong, China, con siete pruebas antes de embarcar FOB Qingdao.",
      heroExplore: "Ver modelos",
      hero2Title: "Seis lineas de ensamblaje para exportacion",
      hero2Copy: "Planta de 40.000 m² en Weifang con inspeccion en 7 puntos y video en vivo antes del pago final.",
      hero2Cta: "Ver planta y proceso",
      hero3Title: "Duplique su carga 40HQ con marco SKD",
      hero3Copy: "Carga sin costo en fabrica en marco de acero SKD o ruedas de taller con reporte MSDS de bateria.",
      hero3Cta: "Planificar carga 40HQ",
      hero4Title: "Implementos acoplados y repuestos de por vida",
      hero4Copy: "Embarque arados, rastras y remolques en el mismo contenedor con respaldo de repuestos al costo de planta.",
      hero4Cta: "Ver implementos y garantia",
      purposeHeading: "Encuentre el chasis ideal entre 12 series",
      purposeSub: "Desde motocultores de 8 HP hasta tractores pesados 4x4 de 300 HP fabricados en Weifang, China.",
      purpose1Title: "40-60 HP Utilitario 4x4",
      purpose1Sub: "Chasis compacto TY / TE e inversor 8+8",
      purpose2Title: "40-60 HP Huerto e Invernadero",
      purpose2Sub: "Perfil bajo de 2085 mm para hileras estrechas",
      purpose3Title: "50-80 HP Arrozal inundado",
      purpose3Sub: "Ejes sellados Ningbo y engranaje helicoidal 3B",
      purpose4Title: "50-120 HP Trabajo Secano",
      purpose4Sub: "Eje planetario TB y chasis alto TD con cabina A/C",
      purpose5Title: "160-300 HP Gran Agricola",
      purpose5Sub: "6 cilindros TF/TC, TS y serie TK de 10 toneladas",
      purpose6Title: "8-35 HP Monocilindro y Motocultor",
      purpose6Sub: "Clasico monocilindro, mini huerto y 101-151",
      appHeading: "Configurados para cada terreno",
      appSub: "Combine transmision, sellado de ejes y despeje al suelo segun su cultivo antes de cotizar FOB.",
      appTabDryland: "Suelo seco Africa",
      appTabPaddy: "Arrozal Asia",
      appTabOrchard: "Huerto e Invernadero",
      appTabEstate: "Gran Finca Comercial",
      appDescDryland: "Disenado para tierras duras y arado pesado de discos. Ejes planetarios, contrapesos completos y gran despeje en chasis TD.",
      appDescPaddy: "Sellado impermeable en ejes delantero y trasero, transmision helicoidal 12F+12R y neumaticos altos para barro.",
      appDescOrchard: "Trocha estrecha desde 1.000 mm y altura reducida de 2.085 mm para trabajar bajo arboles frutales e invernaderos.",
      appDescEstate: "Motores de 6 cilindros entre 160 y 300 HP, radiales anchos, 3 salidas hidraulicas y cabina presurizada con A/C.",
      appCompareCta: "Comparar modelos recomendados",
      standardHeading: "El Estandar de Planta Weifang",
      standardLead: "Cada tractor supera siete controles tecnicos antes de cargar, con inspeccion por foto o video en vivo por WhatsApp previo al pago final.",
      standardQuote: "Especificaciones de catalogo oficial de fabrica, personalizacion OEM y estricta proteccion comercial.",
      compareHeading: "Comparador tecnico lado a lado",
      compareSub: "Seleccione hasta tres chasis para comparar motor, transmision, peso, neumaticos, hidraulica y carga 40HQ.",
      compareColSpec: "Especificacion tecnica",
      compareSlot1: "Modelo A",
      compareSlot2: "Modelo B",
      compareSlot3: "Modelo C",
      printSpecBtn: "Imprimir / Ficha PDF",
      footerColSeries: "Series de Tractores",
      footerColSolutions: "Exportacion y Soporte",
      footerColContact: "Contacto Planta",
      footerCompareLink: "Comparar especificaciones",
      footerLoadingLink: "Calculador 40HQ SKD",
      footerInspectionLink: "Inspeccion 7 puntos y orden",
      heroCta: "Solicitar cotizacion FOB",
      statAreaVal: "40.000 m²",
      statAreaLabel: "Planta en Weifang, Shandong (60 mu)",
      statLinesVal: "6 Lineas",
      statLinesLabel: "Ensamblaje directo de fabrica",
      statRangeVal: "8-300 HP",
      statRangeLabel: "12 series de chasis y motocultores",
      statQcVal: "7 Pruebas",
      statQcLabel: "Inspeccion previa al embarque",
      featuredHeading: "Linea principal para todo tipo de cultivo",
      featuredSub: "Abra cualquier serie para revisar medidas completas y plan de carga 40HQ.",
      viewAllModels: "Ver las 12 series",
      viewDetails: "Ver ficha",
      story1Title: "Fabricados en 6 lineas en Weifang con 7 pruebas",
      story1Desc: "Cada tractor pasa siete controles tecnicos con inspeccion por foto o video WhatsApp antes del pago final.",
      story1Cta: "Ver fabrica y proceso",
      story2Title: "Carga gratis en marco SKD y certificado MSDS",
      story2Desc: "Aproveche al maximo el contenedor 40HQ con marco de acero SKD o ruedas de taller y reporte MSDS de bateria.",
      story2Cta: "Calcular carga 40HQ",
      story3Title: "Implementos acoplados y repuestos de por vida",
      story3Desc: "Embarque arados, rastras, rotocultores y remolques en el mismo contenedor con garantia de 1 ano y costo de fabrica de por vida.",
      story3Cta: "Ver kits y garantia",
      ctaBandTitle: "Solicite su cotizacion FOB Qingdao",
      ctaBandDesc: "Seleccione chasis, cabina, embalaje e implementos para preparar su consulta inmediata por WhatsApp.",
      crumbHome: "Inicio",
      crumbTractors: "Tractores",
      crumbImplements: "Implementos y repuestos",
      crumbFactory: "Fabrica y carga",
      crumbQuote: "Cotizar FOB",
      tractorsBannerSub: "12 chasis de catalogo de 8 a 300 HP fabricados en Weifang, Shandong, China.",
      implementsBannerSub: "Implementos para suelo seco y arrozales con respaldo de repuestos al costo de por vida.",
      factoryBannerSub: "Planta de 40.000 m² en Weifang con muelles fijos, gruas puente y carga gratis en contenedor.",
      quoteBannerSub: "Defina modelo, embalaje e implementos para cotizacion directa FOB Qingdao por WhatsApp o correo.",
      modelsHeading: "Doce series de tractores de 8 a 300 HP",
      catCore: "Linea 40-120 HP",
      catHeavy: "Pesados 160-300 HP",
      catCompact: "Compactos 8-35 HP",
      catAll: "Las 12 series",
      setupCanopy: "Techo ROPS",
      setupCabin: "Cabina A/C",
      specWeight: "Peso y medidas",
      specEngine: "Motor",
      specGearbox: "Transmision",
      specLoad40hq: "Carga 40HQ",
      specShipping: "Embarque",
      specCabin: "Cabina",
      fullSpecs: "Ver ficha",
      selectQuote: "Cotizar modelo",
      detailSpecsHeading: "Especificaciones tecnicas completas",
      detailCopyLink: "Copiar enlace",
      detailLinkCopied: "Enlace copiado",
      detailRelatedHeading: "Otras series en esta potencia",
      detailSupport1Title: "Inspeccion de 7 puntos",
      detailSupport1Desc: "Fotos o video en vivo por WhatsApp antes del pago final.",
      detailSupport1Cta: "Ver fabrica",
      detailSupport2Title: "Carga 40HQ y MSDS",
      detailSupport2Desc: "Carga gratis en marco SKD con certificado de bateria.",
      detailSupport2Cta: "Planificar carga",
      detailSupport3Title: "Implementos agricolas",
      detailSupport3Desc: "Combine arados, rastras y remolques en el mismo contenedor.",
      detailSupport3Cta: "Ver kits",
      detailConfigCanopy: "Configuracion techo ROPS",
      detailConfigCabin: "Cabina A/C / Opcion",
      modalWeight: "Peso y dimensiones",
      modalWheelbase: "Distancia entre ejes y trocha",
      modalClearance: "Despeje al suelo",
      modalBallast: "Contrapesos",
      modalEngine: "Motor y emision",
      modalGearbox: "Transmision",
      modalClutch: "Embrague",
      modalTires: "Neumaticos",
      modalHitch: "Enganche e hidraulica",
      modalPto: "Toma de fuerza (PTO)",
      modalShipping: "Carga 40HQ / embarque",
      modalOptional: "Opciones disponibles",
      implementsHeading: "Implementos, inspeccion y repuestos de por vida",
      kitAfrica: "Kit campo seco Africa",
      kitSea: "Kit arroz y huertos",
      partsHeading: "Garantia de fabrica y repuestos",
      partsIntro: "Cada tractor supera siete controles antes de embalar, con 1 ano de repuestos gratis por falla de fabrica y costo de planta de por vida.",
      factoryHeading: "Seis lineas de ensamblaje para exportacion",
      fact1Title: "Planta en Weifang, Shandong (6 lineas)",
      fact1Desc: "Planta industrial de 40.000 m² en Weifang, Shandong, China, fabricando 12 series de 8 HP a 300 HP 4x4.",
      fact2Title: "Prueba de 7 puntos",
      fact2Desc: "Revision de motor, transmision, sistema hidraulico, electrico y fiabilidad antes de cargar.",
      fact3Title: "Certificado MSDS de bateria",
      fact3Desc: "Reportes maritimos de bateria listos antes del embarque para un despacho sin trabas.",
      fact4Title: "Marca OEM y proteccion comercial",
      fact4Desc: "Opciones de capot y marca OEM con estricto respeto al distribuidor.",
      step1Title: "Definir chasis y precio FOB",
      step1Desc: "Confirmar configuracion, implementos y carga SKD o CBU.",
      step2Title: "Anticipo 30% y produccion",
      step2Desc: "Ensamblaje e inspeccion de 7 puntos listos antes del saldo.",
      step3Title: "Inspeccion por video en vivo",
      step3Desc: "Revise placas, levante hidraulico y arranque por video o fotos de planta antes del saldo.",
      step4Title: "Carga gratis y embarque MSDS",
      step4Desc: "Tras el saldo, carga en contenedor sin costo en fabrica con certificado MSDS maritimo.",
      loadingHeading: "Ahorre flete maritimo con carga SKD en marco de acero",
      plannerModelLabel: "Serie de chasis",
      packingLabel: "Tipo de embalaje",
      packSkd: "Marco acero SKD",
      packCbu: "Armado CBU",
      plannerImplLabel: "Incluir implementos en el mismo contenedor",
      applyPlanBtn: "Usar este plan en cotizacion",
      metricUnitsLabel: "Referencia contenedor 40HQ",
      metricSavingsLabel: "Nota de embalaje",
      metricAssemblyLabel: "Soporte de planta",
      metricPartsLabel: "Carga gratis y certificado MSDS",
      plannerBulkNote: "Chasis de 10 toneladas embarcado armado por buque granelero",
      plannerCbuBaseline: "Sujecion multipunto con tensores en contenedor",
      plannerCbuReady: "Enviado armado dentro del contenedor",
      plannerFreeLoading: "Carga gratis en fabrica + certificado MSDS de bateria",
      plannerFreeLoadingWithImpl: "Carga gratis en fabrica + certificado MSDS + implementos",
      plannerBulkLoading: "Coordinacion portuaria + certificado MSDS de bateria",
      plannerBulkLoadingWithImpl: "Coordinacion portuaria + certificado MSDS + implementos",
      groupCore: "Linea principal 40-120 HP",
      groupHeavy: "Linea pesada 160-300 HP",
      groupCompact: "Compactos y motocultores 8-35 HP",
      quoteHeading: "Solicitar cotizacion FOB Qingdao",
      termsLead: "Produccion directa en Weifang con documentacion de exportacion completa y video en vivo desde planta antes del pago final.",
      term1Title: "Direccion y capacidad de planta",
      term1Desc: "Weifang, Shandong, China. Planta de 40.000 m² con 6 lineas y 12 series de 8 a 300 HP.",
      term2Title: "Puerto y carga gratis",
      termPortSuffix: "con carga sin costo en fabrica (tensores CBU, marco SKD o ruedas de taller)",
      term3Title: "Cumplimiento maritimo",
      term3Desc: "Reporte MSDS de bateria y evaluacion maritima listos para aduana",
      term4Title: "Garantia y repuestos",
      term4Desc: "1 ano de repuestos gratis por falla de fabrica (flete comprador) y costo de planta de por vida",
      term5Title: "OEM y distribuidores",
      term5Desc: "Personalizacion OEM disponible con estricta proteccion de cartera",
      term6Title: "Aceptacion previa",
      term6Desc: "Fotos y video en vivo antes del pago final y carga",
      labelName: "Su nombre",
      labelWhatsapp: "Numero de WhatsApp",
      labelPort: "Puerto de destino",
      labelSeries: "Serie de chasis",
      labelQty: "Cantidad de pedido",
      labelCabin: "Cabina",
      labelImpl: "Implementos requeridos",
      labelNotes: "Notas adicionales (opcional)",
      phName: "ej. Carlos Mendoza",
      phWhatsapp: "ej. +51 987 654 321",
      phPort: "ej. Callao, Guayaquil, Cartagena, Veracruz",
      phNotes: "Indique tipo de suelo, marca de motor, marca OEM o fecha deseada.",
      optSkd: "1x contenedor 40HQ (Marco acero SKD)",
      optCbu: "1x contenedor 40HQ (Armado CBU)",
      optBulk: "Buque granelero (alta potencia)",
      optSample: "1-2 unidades de muestra (LCL)",
      optMulti: "2+ contenedores 40HQ (Distribuidor / OEM)",
      optCanopy: "Techo ROPS con contrapesos",
      optCabin: "Cabina cerrada con A/C",
      implPlough: "Arado de 3/4 discos",
      implHarrow: "Rastra pesada de discos",
      implTiller: "Rotocultor",
      implTrailer: "Remolque basculante 3-5 t",
      implLoader: "Pala cargadora frontal",
      implPaddy: "Neumaticos para arrozal",
      submitBtn: "Preparar consulta WhatsApp",
      formErrorRequired: "Por favor ingrese su nombre, WhatsApp y puerto de destino.",
      previewHeading: "Listo para enviar por WhatsApp",
      copyBtn: "Copiar texto",
      copiedBtn: "Copiado",
      openWaBtn: "Abrir WhatsApp",
      closeBtn: "Cerrar",
      modalQuoteBtn: "Cotizar esta serie",
      modalWaLink: "Escribir por WhatsApp",
      footerNote: "Planta en Weifang, Shandong, China. Tractores de 8-300 HP, implementos y exportacion SKD FOB Qingdao.",
      footerLocation: "Planta: Weifang, Shandong, China",
      footerRights: "Weifang, Shandong, China | Catalogo Exportacion FOB Qingdao",
      waFloatText: "WhatsApp"
    }
  };

  function getSavedLang() {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang");
    if (qLang && I18N[qLang]) return qLang;
    try {
      const saved = localStorage.getItem("jumbo_lang");
      if (saved && I18N[saved]) return saved;
    } catch (e) {}
    return "en";
  }

  const state = {
    lang: getSavedLang(),
    category: "core",
    setup: "canopy",
    kit: "africa",
    plannerModelId: "tb",
    packing: "skd",
    includeImplements: true,
    detailModelId: null,
    appScene: "dryland",
    heroSlide: 0,
    compareIds: ["tb", "td", "ts"]
  };

  const els = {
    header: document.getElementById("siteHeader"),
    navToggle: document.getElementById("navToggle"),
    primaryNav: document.getElementById("primaryNav"),
    langSelect: document.getElementById("langSelect"),
    brandWordmark: document.getElementById("brandWordmark"),
    footerWordmark: document.getElementById("footerWordmark"),
    footerWhatsapp: document.getElementById("footerWhatsapp"),
    footerEmail: document.getElementById("footerEmail"),
    waFloat: document.getElementById("waFloat"),
    productsTrigger: document.getElementById("productsTrigger"),
    megaMenu: document.getElementById("productsMegaMenu"),
    megaMenuGrid: document.getElementById("megaMenuGrid"),
    siteSearchBtn: document.getElementById("siteSearchBtn"),
    searchDrawer: document.getElementById("searchDrawer"),
    searchCloseBtn: document.getElementById("searchCloseBtn"),
    siteSearchInput: document.getElementById("siteSearchInput"),
    searchResults: document.getElementById("searchResults"),
    heroCarousel: document.getElementById("heroCarousel"),
    heroPrev: document.getElementById("heroPrev"),
    heroNext: document.getElementById("heroNext"),
    appTabs: document.getElementById("appTabs"),
    appSolutionsRoot: document.getElementById("appSolutionsRoot"),
    cmpSelect1: document.getElementById("cmpSelect1"),
    cmpSelect2: document.getElementById("cmpSelect2"),
    cmpSelect3: document.getElementById("cmpSelect3"),
    compareTable: document.getElementById("compareTable"),
    printSpecBtn: document.getElementById("printSpecBtn"),
    featuredGrid: document.getElementById("featuredGrid"),
    categoryFilter: document.getElementById("categoryFilter"),
    setupToggle: document.getElementById("setupToggle"),
    modelsGrid: document.getElementById("modelsGrid"),
    modelDetailRoot: document.getElementById("modelDetailRoot"),
    kitToggle: document.getElementById("kitToggle"),
    implementsList: document.getElementById("implementsList"),
    partsList: document.getElementById("partsList"),
    plannerModel: document.getElementById("plannerModel"),
    packingToggle: document.getElementById("packingToggle"),
    plannerImplements: document.getElementById("plannerImplements"),
    applyPlanBtn: document.getElementById("applyPlanBtn"),
    metricUnits: document.getElementById("metricUnits"),
    metricSavings: document.getElementById("metricSavings"),
    metricAssembly: document.getElementById("metricAssembly"),
    metricParts: document.getElementById("metricParts"),
    termPort: document.getElementById("termPort"),
    quoteWhatsappDirect: document.getElementById("quoteWhatsappDirect"),
    quoteEmailDirect: document.getElementById("quoteEmailDirect"),
    quoteForm: document.getElementById("quoteForm"),
    quoteModel: document.getElementById("quoteModel"),
    quoteOrderType: document.getElementById("quoteOrderType"),
    quoteCabin: document.getElementById("quoteCabin"),
    formError: document.getElementById("formError"),
    inquiryPreview: document.getElementById("inquiryPreview"),
    previewText: document.getElementById("previewText"),
    copyMsgBtn: document.getElementById("copyMsgBtn"),
    whatsappLaunchLink: document.getElementById("whatsappLaunchLink")
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function localizedModel(m) {
    if (state.lang === "zh" && m.zh) {
      return Object.assign({}, m, m.zh);
    }
    return m;
  }

  function buildCardHTML(rawModel, idx, setupMode) {
    const m = localizedModel(rawModel);
    const isCabin = setupMode === "cabin";
    const setupText = isCabin ? m.setupCabin : m.setupCanopy;
    const loadLabel = m.shippingMode === "bulk" ? t("specShipping") : t("specLoad40hq");
    const loadingAttr = idx < 3 ? "eager" : "lazy";
    const detailHref = "model.html?id=" + encodeURIComponent(m.id);
    const quoteHref = "quote.html?model=" + encodeURIComponent(m.id) + "&cabin=" + encodeURIComponent(setupMode || "canopy");

    return (
      '<div class="model-photo-wrap">' +
        '<a href="' + detailHref + '" class="model-photo-link">' +
          '<img src="' + m.image + '?v=14" alt="' + m.imageAlt + '" width="1192" height="800" loading="' + loadingAttr + '">' +
        "</a>" +
      "</div>" +
      '<div class="model-body">' +
        '<span class="model-hp">' + m.hpLabel + "</span>" +
        '<h3 class="model-title"><a href="' + detailHref + '" class="model-title-link">' + m.name + "</a></h3>" +
        '<p class="model-benefit">' + m.benefitLine + "</p>" +
        '<dl class="spec-list">' +
          '<div class="spec-row"><dt>' + t("specGearbox") + "</dt><dd>" + m.gearbox + "</dd></div>" +
          '<div class="spec-row"><dt>' + loadLabel + "</dt><dd>" + m.skdLabel + "</dd></div>" +
          '<div class="spec-row"><dt>' + t("specCabin") + "</dt><dd>" + setupText + "</dd></div>" +
        "</dl>" +
        '<div class="model-actions">' +
          '<a href="' + detailHref + '" class="model-select-link">' +
            "<span>" + t("viewDetails") + "</span>" +
            '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8h9m-3.5-3.5L12.5 8 9 11.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          "</a>" +
          '<a href="' + quoteHref + '" class="model-quote-link">' + t("selectQuote") + "</a>" +
        "</div>" +
      "</div>"
    );
  }

  function hydrateBrand() {
    if (cfg.brandName && cfg.brandName !== "Jumbo Tractors") {
      if (els.brandWordmark) els.brandWordmark.textContent = cfg.brandName;
      if (els.footerWordmark) els.footerWordmark.textContent = cfg.brandName;
    }
    if (els.footerWhatsapp) {
      els.footerWhatsapp.textContent = "WhatsApp: " + cfg.whatsappDisplay;
      els.footerWhatsapp.href = "https://wa.me/" + cfg.whatsappNumber;
    }
    if (els.footerEmail) {
      els.footerEmail.textContent = cfg.email;
      els.footerEmail.href = "mailto:" + cfg.email;
    }
    if (els.waFloat) {
      els.waFloat.href =
        "https://wa.me/" +
        cfg.whatsappNumber +
        "?text=" +
        encodeURIComponent("Hello " + cfg.brandName + ", I would like an FOB Qingdao tractor quotation.");
    }
    if (els.quoteWhatsappDirect) {
      els.quoteWhatsappDirect.textContent = "WhatsApp: " + cfg.whatsappDisplay;
      els.quoteWhatsappDirect.href = "https://wa.me/" + cfg.whatsappNumber;
    }
    if (els.quoteEmailDirect) {
      els.quoteEmailDirect.textContent = cfg.email;
      els.quoteEmailDirect.href = "mailto:" + cfg.email;
    }
  }

  function handleScrollHeader() {
    if (!els.header) return;
    if (window.scrollY > 24) {
      els.header.classList.add("is-scrolled");
    } else {
      els.header.classList.remove("is-scrolled");
    }
  }

  function setActiveButton(container, attr, value) {
    if (!container) return;
    container.querySelectorAll(".seg-btn").forEach(function (btn) {
      const active = btn.dataset[attr] === value;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function renderFeatured() {
    if (!els.featuredGrid) return;
    const featuredIds = ["ts", "tb", "ty-te"];
    const items = featuredIds
      .map(function (id) {
        return cfg.models.find(function (m) {
          return m.id === id;
        });
      })
      .filter(Boolean);

    els.featuredGrid.innerHTML = "";
    items.forEach(function (rawModel, idx) {
      const article = document.createElement("article");
      article.className = idx === 0 ? "model-item is-lead" : "model-item";
      article.innerHTML = buildCardHTML(rawModel, idx, "canopy");
      els.featuredGrid.appendChild(article);
    });
  }

  function renderModels() {
    if (!els.modelsGrid) return;
    const filtered = cfg.models.filter(function (m) {
      return state.category === "all" || m.category === state.category;
    });

    els.modelsGrid.innerHTML = "";
    filtered.forEach(function (rawModel, idx) {
      const article = document.createElement("article");
      article.className = "model-item";
      article.innerHTML = buildCardHTML(rawModel, idx, state.setup);
      els.modelsGrid.appendChild(article);
    });
  }

  function renderModelDetail() {
    if (!els.modelDetailRoot) return;
    const raw =
      cfg.models.find(function (item) {
        return item.id === state.detailModelId;
      }) || cfg.models[4];

    const m = localizedModel(raw);
    const crumbName = document.getElementById("crumbModelName");
    const detailImg = document.getElementById("detailImg");
    const detailHp = document.getElementById("detailHp");
    const detailTitle = document.getElementById("detailTitle");
    const detailBenefit = document.getElementById("detailBenefit");
    const detailQuickSpecs = document.getElementById("detailQuickSpecs");
    const detailQuoteBtn = document.getElementById("detailQuoteBtn");
    const detailWaLink = document.getElementById("detailWaLink");
    const modelSpecList = document.getElementById("modelSpecList");
    const relatedGrid = document.getElementById("relatedGrid");

    if (crumbName) crumbName.textContent = m.name;
    if (detailImg) {
      detailImg.src = m.image + "?v=14";
      detailImg.alt = m.imageAlt;
    }
    if (detailHp) detailHp.textContent = m.hpLabel;
    if (detailTitle) detailTitle.textContent = m.name;
    if (detailBenefit) detailBenefit.textContent = m.benefitLine;
    document.title = m.name + " | " + cfg.brandName;

    if (detailQuickSpecs) {
      const loadLabel = m.shippingMode === "bulk" ? t("specShipping") : t("specLoad40hq");
      const quickRows = [
        [t("specEngine"), m.engine],
        [t("specGearbox"), m.gearbox],
        [t("specWeight"), m.weightDims],
        [loadLabel, m.skdLabel],
        [t("detailConfigCanopy"), m.setupCanopy],
        [t("detailConfigCabin"), m.setupCabin]
      ];
      detailQuickSpecs.innerHTML = quickRows
        .map(function (r) {
          return '<div class="spec-row"><dt>' + r[0] + "</dt><dd>" + r[1] + "</dd></div>";
        })
        .join("");
    }

    if (detailQuoteBtn) {
      detailQuoteBtn.href = "quote.html?model=" + encodeURIComponent(m.id);
    }
    if (detailWaLink) {
      detailWaLink.href =
        "https://wa.me/" +
        cfg.whatsappNumber +
        "?text=" +
        encodeURIComponent(
          "Hello " +
            cfg.brandName +
            ", please send FOB Qingdao price and specs for " +
            raw.name +
            " (" +
            window.location.href +
            ")."
        );
    }

    if (modelSpecList) {
      const fullRows = [
        [t("modalWeight"), m.weightDims],
        [t("modalWheelbase"), m.wheelbase],
        [t("modalClearance"), m.groundClearance],
        [t("modalBallast"), m.ballast],
        [t("modalEngine"), m.engine],
        [t("modalGearbox"), m.gearbox],
        [t("modalClutch"), m.clutch],
        [t("modalTires"), m.tires],
        [t("modalHitch"), m.hitch],
        [t("modalPto"), m.pto],
        [t("modalShipping"), m.skdLabel + " / " + m.cbuLabel],
        [t("modalOptional"), m.optionalUpgrades]
      ];
      modelSpecList.innerHTML = fullRows
        .map(function (r) {
          return '<div class="spec-row"><dt>' + r[0] + "</dt><dd>" + r[1] + "</dd></div>";
        })
        .join("");
    }

    if (relatedGrid) {
      let siblings = cfg.models.filter(function (item) {
        return item.id !== raw.id && item.category === raw.category;
      });
      if (siblings.length < 3) {
        const extras = cfg.models.filter(function (item) {
          return item.id !== raw.id && item.category !== raw.category;
        });
        siblings = siblings.concat(extras);
      }
      relatedGrid.innerHTML = "";
      siblings.slice(0, 3).forEach(function (rel, idx) {
        const article = document.createElement("article");
        article.className = "model-item";
        article.innerHTML = buildCardHTML(rel, idx, "canopy");
        relatedGrid.appendChild(article);
      });
    }
  }

  function renderImplements() {
    if (!els.implementsList) return;
    const items = cfg.implementKits[state.kit] || [];
    els.implementsList.innerHTML = "";
    items.forEach(function (rawItem) {
      const item = state.lang === "zh" && rawItem.zh ? rawItem.zh : rawItem;
      const li = document.createElement("li");
      li.className = "implement-row";
      li.innerHTML =
        '<div class="implement-top">' +
          "<h3>" + item.name + "</h3>" +
          '<span class="implement-hp">' + item.hpRange + "</span>" +
        "</div>" +
        '<p class="implement-purpose">' + item.purpose + "</p>";
      els.implementsList.appendChild(li);
    });
  }

  function renderParts() {
    if (!els.partsList) return;
    els.partsList.innerHTML = "";
    const list = state.lang === "zh" && cfg.warrantyAndPartsZh ? cfg.warrantyAndPartsZh : cfg.warrantyAndParts;
    (list || []).forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      els.partsList.appendChild(li);
    });
  }

  function populateModelSelect(selectEl, preserveVal) {
    if (!selectEl) return;
    const prev = preserveVal || selectEl.value || state.plannerModelId;
    selectEl.innerHTML = "";

    const groups = [
      { key: "core", label: t("groupCore") },
      { key: "heavy", label: t("groupHeavy") },
      { key: "compact", label: t("groupCompact") }
    ];

    groups.forEach(function (g) {
      const og = document.createElement("optgroup");
      og.label = g.label;

      cfg.models
        .filter(function (raw) {
          return raw.category === g.key;
        })
        .forEach(function (raw) {
          const m = localizedModel(raw);
          const opt = document.createElement("option");
          opt.value = m.id;
          opt.textContent = m.name + " (" + m.hpLabel + ")";
          og.appendChild(opt);
        });

      selectEl.appendChild(og);
    });

    if (prev && selectEl.querySelector('option[value="' + prev + '"]')) {
      selectEl.value = prev;
    }
  }

  function updatePlanner() {
    if (!els.plannerModel || !els.metricUnits) return;
    const raw =
      cfg.models.find(function (m) {
        return m.id === state.plannerModelId;
      }) || cfg.models[0];
    const model = localizedModel(raw);

    if (model.shippingMode === "bulk") {
      els.metricUnits.textContent = model.skdLabel;
      els.metricSavings.textContent = t("plannerBulkNote");
      els.metricAssembly.textContent = model.assemblyNote;
      els.metricParts.textContent = state.includeImplements
        ? t("plannerBulkLoadingWithImpl")
        : t("plannerBulkLoading");
      return;
    }

    const isSkd = state.packing === "skd";
    els.metricUnits.textContent = isSkd ? model.skdLabel : model.cbuLabel;
    els.metricSavings.textContent = isSkd ? model.freightNote : t("plannerCbuBaseline");
    els.metricAssembly.textContent = isSkd ? model.assemblyNote : t("plannerCbuReady");
    els.metricParts.textContent = state.includeImplements
      ? t("plannerFreeLoadingWithImpl")
      : t("plannerFreeLoading");
  }

  function renderMegaMenu() {
    if (!els.megaMenuGrid) return;
    const cols = [
      { key: "core", title: t("megaColCore") },
      { key: "heavy", title: t("megaColHeavy") },
      { key: "compact", title: t("megaColCompact") }
    ];

    let html = "";
    cols.forEach(function (col) {
      const items = cfg.models.filter(function (m) {
        return m.category === col.key;
      });
      html += '<div class="mega-col"><h3>' + col.title + '</h3><ul class="mega-list">';
      items.forEach(function (raw) {
        const m = localizedModel(raw);
        html +=
          '<li><a href="model.html?id=' + encodeURIComponent(m.id) + '">' +
            '<span class="mega-item-name">' + m.name + "</span>" +
            '<span class="mega-item-hp">' + m.hpLabel + "</span>" +
          "</a></li>";
      });
      html += "</ul></div>";
    });

    html +=
      '<div class="mega-col mega-tools-col">' +
        "<h3>" + t("megaToolsHeading") + "</h3>" +
        '<ul class="mega-tools-list">' +
          '<li><a href="tractors.html#compare">' + t("megaCompare") + "</a></li>" +
          '<li><a href="factory.html#loading">' + t("megaLoading") + "</a></li>" +
          '<li><a href="implements.html">' + t("megaImplements") + "</a></li>" +
          '<li><a href="tractors.html?category=all">' + t("megaBrowseAll") + "</a></li>" +
        "</ul>" +
      "</div>";

    els.megaMenuGrid.innerHTML = html;
  }

  function renderSearchResults(query) {
    if (!els.searchResults) return;
    const q = (query || "").trim().toLowerCase();
    if (!q) {
      els.searchResults.innerHTML = '<p class="search-hint">' + t("searchHint") + "</p>";
      return;
    }

    const matches = cfg.models.filter(function (raw) {
      const zh = raw.zh || {};
      const haystack = [
        raw.id,
        raw.name,
        raw.hpLabel,
        raw.engine,
        raw.gearbox,
        raw.benefitLine,
        raw.optionalUpgrades,
        raw.skdLabel,
        zh.name || "",
        zh.hpLabel || "",
        zh.engine || "",
        zh.gearbox || "",
        zh.benefitLine || "",
        zh.optionalUpgrades || "",
        zh.skdLabel || ""
      ]
        .join(" ")
        .toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (!matches.length) {
      els.searchResults.innerHTML = '<p class="search-empty">' + t("searchNoMatch") + "</p>";
      return;
    }

    els.searchResults.innerHTML = matches
      .slice(0, 6)
      .map(function (raw) {
        const m = localizedModel(raw);
        return (
          '<a href="model.html?id=' + encodeURIComponent(m.id) + '" class="search-result-item">' +
            '<img src="' + m.image + '?v=14" alt="' + m.imageAlt + '" width="120" height="80">' +
            '<div class="search-result-meta">' +
              '<span class="search-result-hp">' + m.hpLabel + "</span>" +
              "<strong>" + m.name + "</strong>" +
              "<span>" + m.gearbox + " · " + m.skdLabel + "</span>" +
            "</div>" +
          "</a>"
        );
      })
      .join("");
  }

  function renderAppSolutions() {
    if (!els.appSolutionsRoot) return;
    const scenarios = {
      dryland: { descKey: "appDescDryland", models: ["tb", "td"] },
      paddy: { descKey: "appDescPaddy", models: ["ningbo", "deere-3b"] },
      orchard: { descKey: "appDescOrchard", models: ["orchard", "mini"] },
      estate: { descKey: "appDescEstate", models: ["ts", "tk"] }
    };
    const scene = scenarios[state.appScene] || scenarios.dryland;
    const compareQuery = scene.models.join(",") + (scene.models.length < 3 ? ",ty-te" : "");

    const cardsHtml = scene.models
      .map(function (id, idx) {
        const raw = cfg.models.find(function (item) {
          return item.id === id;
        });
        if (!raw) return "";
        return '<article class="model-item">' + buildCardHTML(raw, idx, state.appScene === "estate" || id === "td" ? "cabin" : "canopy") + "</article>";
      })
      .join("");

    els.appSolutionsRoot.innerHTML =
      '<div class="solutions-brief-bar">' +
        '<p class="solutions-brief">' + t(scene.descKey) + "</p>" +
        '<a href="tractors.html?compare=' + encodeURIComponent(compareQuery) + '#compare" class="editorial-more-link">' + t("appCompareCta") + "</a>" +
      "</div>" +
      '<div class="solutions-grid">' + cardsHtml + "</div>";
  }

  function renderComparator() {
    if (!els.compareTable || !els.cmpSelect1 || !els.cmpSelect2 || !els.cmpSelect3) return;
    const selectedModels = state.compareIds.map(function (id, idx) {
      const raw =
        cfg.models.find(function (m) {
          return m.id === id;
        }) || cfg.models[idx % cfg.models.length];
      return localizedModel(raw);
    });

    const headRow =
      "<tr>" +
        '<th scope="col" class="compare-spec-col">' + t("compareColSpec") + "</th>" +
        selectedModels
          .map(function (m) {
            return (
              '<th scope="col">' +
                '<div class="compare-head-card">' +
                  '<a href="model.html?id=' + encodeURIComponent(m.id) + '" class="compare-thumb-link">' +
                    '<img src="' + m.image + '?v=14" alt="' + m.imageAlt + '" width="360" height="240">' +
                  "</a>" +
                  '<span class="compare-hp">' + m.hpLabel + "</span>" +
                  '<a href="model.html?id=' + encodeURIComponent(m.id) + '" class="compare-model-link">' + m.name + "</a>" +
                "</div>" +
              "</th>"
            );
          })
          .join("") +
      "</tr>";

    const rows = [
      [t("specEngine"), function (m) { return m.engine; }],
      [t("specGearbox"), function (m) { return m.gearbox; }],
      [t("modalClutch"), function (m) { return m.clutch; }],
      [t("modalPto"), function (m) { return m.pto; }],
      [t("modalWeight"), function (m) { return m.weightDims; }],
      [t("modalWheelbase"), function (m) { return m.wheelbase; }],
      [t("modalClearance"), function (m) { return m.groundClearance; }],
      [t("modalTires"), function (m) { return m.tires; }],
      [t("modalHitch"), function (m) { return m.hitch; }],
      [t("modalShipping"), function (m) { return m.skdLabel; }]
    ];

    const bodyRows = rows
      .map(function (row) {
        return (
          "<tr>" +
            '<th scope="row">' + row[0] + "</th>" +
            selectedModels
              .map(function (m) {
                return "<td>" + row[1](m) + "</td>";
              })
              .join("") +
          "</tr>"
        );
      })
      .join("");

    const actionRow =
      '<tr class="compare-action-row">' +
        '<th scope="row"></th>' +
        selectedModels
          .map(function (m) {
            return (
              "<td>" +
                '<a href="quote.html?model=' + encodeURIComponent(m.id) + '" class="model-quote-link">' + t("selectQuote") + "</a>" +
              "</td>"
            );
          })
          .join("") +
      "</tr>";

    const thead = els.compareTable.querySelector("thead");
    const tbody = els.compareTable.querySelector("tbody");
    if (thead) thead.innerHTML = headRow;
    if (tbody) tbody.innerHTML = bodyRows + actionRow;
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    if (els.langSelect) {
      els.langSelect.value = state.lang;
    }
    if (!els.modelDetailRoot) {
      document.title = cfg.brandName + " | " + t("pageTitle");
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (I18N[state.lang] && I18N[state.lang][key]) {
        el.textContent = I18N[state.lang][key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (I18N[state.lang] && I18N[state.lang][key]) {
        el.setAttribute("placeholder", I18N[state.lang][key]);
      }
    });

    if (els.termPort) {
      const portName = state.lang === "zh" && cfg.portOfLoadingZh ? cfg.portOfLoadingZh : cfg.portOfLoading;
      els.termPort.textContent = portName + " " + t("termPortSuffix");
    }

    if (els.plannerModel) populateModelSelect(els.plannerModel, state.plannerModelId);
    if (els.quoteModel) populateModelSelect(els.quoteModel);
    if (els.cmpSelect1) populateModelSelect(els.cmpSelect1, state.compareIds[0]);
    if (els.cmpSelect2) populateModelSelect(els.cmpSelect2, state.compareIds[1]);
    if (els.cmpSelect3) populateModelSelect(els.cmpSelect3, state.compareIds[2]);

    renderMegaMenu();
    renderSearchResults(els.siteSearchInput ? els.siteSearchInput.value : "");
    renderFeatured();
    renderAppSolutions();
    renderModels();
    renderComparator();
    renderModelDetail();
    renderImplements();
    renderParts();
    updatePlanner();
  }

  function applyInitialParams() {
    const params = new URLSearchParams(window.location.search);

    if (els.modelsGrid) {
      const cat = params.get("category");
      if (cat && ["core", "heavy", "compact", "all"].indexOf(cat) !== -1) {
        state.category = cat;
        setActiveButton(els.categoryFilter, "category", state.category);
      }
    }

    if (els.compareTable) {
      const cmp = params.get("compare");
      if (cmp) {
        const requested = cmp.split(",").filter(function (id) {
          return cfg.models.some(function (m) {
            return m.id === id;
          });
        });
        if (requested.length) {
          const fallback = ["tb", "td", "ts"];
          while (requested.length < 3) {
            const next = fallback.find(function (f) { return requested.indexOf(f) === -1; }) || "ty-te";
            requested.push(next);
          }
          state.compareIds = requested.slice(0, 3);
        }
      }
    }

    if (els.modelDetailRoot) {
      state.detailModelId = params.get("id") || "tb";
    }

    if (els.quoteForm) {
      populateModelSelect(els.quoteModel);
      const qModel = params.get("model");
      const qPacking = params.get("packing");
      const qCabin = params.get("cabin");
      const qImpl = params.get("impl");

      if (qModel) {
        const found = cfg.models.find(function (m) {
          return m.id === qModel;
        });
        if (found) {
          els.quoteModel.value = found.id;
          if (found.shippingMode === "bulk") {
            els.quoteOrderType.value = "Bulk carrier shipment";
          }
        }
      }
      if (qPacking === "skd") {
        els.quoteOrderType.value = "1x 40HQ container (Steel-frame SKD)";
      } else if (qPacking === "cbu") {
        els.quoteOrderType.value = "1x 40HQ container (Assembled CBU)";
      }
      if (qCabin === "cabin") {
        els.quoteCabin.value = "Air-conditioned glass cabin";
      } else if (qCabin === "canopy") {
        els.quoteCabin.value = "ROPS sun canopy with ballast";
      }
      if (qImpl === "0") {
        els.quoteForm.querySelectorAll('input[name="impl"]').forEach(function (cb) {
          cb.checked = false;
        });
      }
    }
  }

  function bindEvents() {
    window.addEventListener("scroll", handleScrollHeader, { passive: true });

    if (els.navToggle && els.primaryNav) {
      els.navToggle.addEventListener("click", function () {
        const isOpen = els.primaryNav.classList.toggle("is-open");
        if (els.header) els.header.classList.toggle("is-menu-open", isOpen);
        els.navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      els.primaryNav.addEventListener("click", function (e) {
        if (e.target.tagName === "A") {
          els.primaryNav.classList.remove("is-open");
          if (els.header) els.header.classList.remove("is-menu-open");
          els.navToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    if (els.langSelect) {
      els.langSelect.addEventListener("change", function () {
        state.lang = els.langSelect.value;
        try {
          localStorage.setItem("jumbo_lang", state.lang);
        } catch (e) {}
        applyLanguage();
      });
    }

    if (els.categoryFilter) {
      els.categoryFilter.addEventListener("click", function (e) {
        const btn = e.target.closest(".seg-btn");
        if (!btn) return;
        state.category = btn.dataset.category;
        setActiveButton(els.categoryFilter, "category", state.category);
        renderModels();
      });
    }

    if (els.setupToggle) {
      els.setupToggle.addEventListener("click", function (e) {
        const btn = e.target.closest(".seg-btn");
        if (!btn) return;
        state.setup = btn.dataset.setup;
        setActiveButton(els.setupToggle, "setup", state.setup);
        renderModels();
      });
    }

    const copyModelLinkBtn = document.getElementById("copyModelLinkBtn");
    if (copyModelLinkBtn) {
      copyModelLinkBtn.addEventListener("click", function () {
        const url = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () {
            copyModelLinkBtn.textContent = t("detailLinkCopied");
            setTimeout(function () {
              copyModelLinkBtn.textContent = t("detailCopyLink");
            }, 1800);
          });
        }
      });
    }

    if (els.kitToggle) {
      els.kitToggle.addEventListener("click", function (e) {
        const btn = e.target.closest(".seg-btn");
        if (!btn) return;
        state.kit = btn.dataset.kit;
        setActiveButton(els.kitToggle, "kit", state.kit);
        renderImplements();
      });
    }

    if (els.plannerModel) {
      els.plannerModel.addEventListener("change", function () {
        state.plannerModelId = els.plannerModel.value;
        updatePlanner();
      });
    }

    if (els.packingToggle) {
      els.packingToggle.addEventListener("click", function (e) {
        const btn = e.target.closest(".seg-btn");
        if (!btn) return;
        state.packing = btn.dataset.packing;
        setActiveButton(els.packingToggle, "packing", state.packing);
        updatePlanner();
      });
    }

    if (els.plannerImplements) {
      els.plannerImplements.addEventListener("change", function () {
        state.includeImplements = els.plannerImplements.checked;
        updatePlanner();
      });
    }

    if (els.applyPlanBtn) {
      els.applyPlanBtn.addEventListener("click", function () {
        const model = cfg.models.find(function (m) {
          return m.id === state.plannerModelId;
        });
        const packingParam = model && model.shippingMode === "bulk" ? "bulk" : state.packing;
        const implParam = state.includeImplements ? "1" : "0";
        window.location.href =
          "quote.html?model=" +
          encodeURIComponent(state.plannerModelId) +
          "&packing=" +
          encodeURIComponent(packingParam) +
          "&impl=" +
          implParam;
      });
    }

    if (els.quoteForm) {
      els.quoteForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const buyerName = document.getElementById("buyerName").value.trim();
        const buyerWhatsapp = document.getElementById("buyerWhatsapp").value.trim();
        const destinationPort = document.getElementById("destinationPort").value.trim();

        if (!buyerName || !buyerWhatsapp || !destinationPort) {
          els.formError.textContent = t("formErrorRequired");
          els.formError.hidden = false;
          return;
        }

        els.formError.hidden = true;
        const selectedModel =
          cfg.models.find(function (m) {
            return m.id === els.quoteModel.value;
          }) || cfg.models[0];

        const selectedImplements = Array.from(
          els.quoteForm.querySelectorAll('input[name="impl"]:checked')
        ).map(function (cb) {
          return cb.value;
        });

        const notes = document.getElementById("quoteNotes").value.trim();
        const lines = [
          "Hello " + cfg.brandName + ", I would like an FOB Qingdao quotation:",
          "Name: " + buyerName,
          "Buyer WhatsApp: " + buyerWhatsapp,
          "Destination port: " + destinationPort,
          "Chassis series: " + selectedModel.name + " (" + selectedModel.hpLabel + ")",
          "Order volume: " + els.quoteOrderType.value,
          "Cabin setup: " + els.quoteCabin.value,
          "Implements: " + (selectedImplements.length ? selectedImplements.join(", ") : "Tractors only")
        ];
        if (notes) {
          lines.push("Notes: " + notes);
        }

        const message = lines.join("\n");
        els.previewText.textContent = message;
        els.whatsappLaunchLink.href =
          "https://wa.me/" + cfg.whatsappNumber + "?text=" + encodeURIComponent(message);
        els.inquiryPreview.hidden = false;
        els.inquiryPreview.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }

    if (els.copyMsgBtn) {
      els.copyMsgBtn.addEventListener("click", function () {
        const text = els.previewText.textContent;
        if (!text) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            els.copyMsgBtn.textContent = t("copiedBtn");
            setTimeout(function () {
              els.copyMsgBtn.textContent = t("copyBtn");
            }, 1800);
          });
        }
      });
    }

    // Mega menu (desktop)
    if (els.productsTrigger && els.megaMenu && els.header) {
      let closeTimer = null;
      function openMega() {
        if (window.innerWidth <= 767) return;
        clearTimeout(closeTimer);
        els.megaMenu.hidden = false;
        els.header.classList.add("is-mega-open");
        els.productsTrigger.setAttribute("aria-expanded", "true");
        if (els.searchDrawer && !els.searchDrawer.hidden) {
          els.searchDrawer.hidden = true;
          els.header.classList.remove("is-search-open");
          if (els.siteSearchBtn) els.siteSearchBtn.setAttribute("aria-expanded", "false");
        }
      }
      function closeMega(immediate) {
        clearTimeout(closeTimer);
        const run = function () {
          els.megaMenu.hidden = true;
          els.header.classList.remove("is-mega-open");
          els.productsTrigger.setAttribute("aria-expanded", "false");
        };
        if (immediate) run();
        else closeTimer = setTimeout(run, 140);
      }

      const navParent = els.productsTrigger.closest(".nav-has-mega");
      if (navParent) {
        navParent.addEventListener("mouseenter", openMega);
        navParent.addEventListener("mouseleave", function () { closeMega(false); });
      }
      els.megaMenu.addEventListener("mouseenter", openMega);
      els.megaMenu.addEventListener("mouseleave", function () { closeMega(false); });
      els.productsTrigger.addEventListener("focus", openMega);
      document.addEventListener("click", function (e) {
        if (!els.header.contains(e.target)) closeMega(true);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeMega(true);
      });
    }

    // Site Search Drawer
    if (els.siteSearchBtn && els.searchDrawer && els.header) {
      function closeSearch() {
        els.searchDrawer.hidden = true;
        els.header.classList.remove("is-search-open");
        els.siteSearchBtn.setAttribute("aria-expanded", "false");
      }
      function openSearch() {
        els.searchDrawer.hidden = false;
        els.header.classList.add("is-search-open");
        els.siteSearchBtn.setAttribute("aria-expanded", "true");
        if (els.megaMenu) {
          els.megaMenu.hidden = true;
          els.header.classList.remove("is-mega-open");
        }
        renderSearchResults(els.siteSearchInput ? els.siteSearchInput.value : "");
        if (els.siteSearchInput) els.siteSearchInput.focus();
      }
      els.siteSearchBtn.addEventListener("click", function () {
        if (els.searchDrawer.hidden) openSearch();
        else closeSearch();
      });
      if (els.searchCloseBtn) {
        els.searchCloseBtn.addEventListener("click", closeSearch);
      }
      if (els.siteSearchInput) {
        els.siteSearchInput.addEventListener("input", function () {
          renderSearchResults(els.siteSearchInput.value);
        });
      }
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !els.searchDrawer.hidden) closeSearch();
      });
      document.addEventListener("click", function (e) {
        if (!els.searchDrawer.hidden && !els.header.contains(e.target)) closeSearch();
      });
    }

    // Hero 4-Slide Carousel
    if (els.heroCarousel) {
      const slides = els.heroCarousel.querySelectorAll(".hero-slide");
      const tabs = els.heroCarousel.querySelectorAll(".hero-tab");
      let timerId = null;
      const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      function goToSlide(idx) {
        const total = slides.length;
        if (!total) return;
        state.heroSlide = ((idx % total) + total) % total;
        slides.forEach(function (slide, i) {
          const active = i === state.heroSlide;
          slide.classList.toggle("is-active", active);
          slide.setAttribute("aria-hidden", active ? "false" : "true");
        });
        tabs.forEach(function (tab, i) {
          const active = i === state.heroSlide;
          tab.classList.remove("is-active");
          if (active) {
            void tab.offsetWidth;
            tab.classList.add("is-active");
          }
          tab.setAttribute("aria-selected", active ? "true" : "false");
        });
      }

      function startAuto() {
        clearInterval(timerId);
        if (reducedMotion || slides.length < 2) return;
        timerId = setInterval(function () {
          goToSlide(state.heroSlide + 1);
        }, 6500);
      }

      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          const idx = Number(tab.dataset.slide || 0);
          goToSlide(idx);
          startAuto();
        });
      });

      if (els.heroPrev) {
        els.heroPrev.addEventListener("click", function () {
          goToSlide(state.heroSlide - 1);
          startAuto();
        });
      }
      if (els.heroNext) {
        els.heroNext.addEventListener("click", function () {
          goToSlide(state.heroSlide + 1);
          startAuto();
        });
      }

      els.heroCarousel.addEventListener("mouseenter", function () { clearInterval(timerId); });
      els.heroCarousel.addEventListener("mouseleave", startAuto);
      startAuto();
    }

    // Application Solutions Tabs
    if (els.appTabs) {
      els.appTabs.addEventListener("click", function (e) {
        const btn = e.target.closest(".seg-btn");
        if (!btn) return;
        state.appScene = btn.dataset.scene;
        setActiveButton(els.appTabs, "scene", state.appScene);
        renderAppSolutions();
      });
    }

    // Side-by-Side Spec Comparator
    [els.cmpSelect1, els.cmpSelect2, els.cmpSelect3].forEach(function (sel, idx) {
      if (!sel) return;
      sel.addEventListener("change", function () {
        state.compareIds[idx] = sel.value;
        renderComparator();
      });
    });

    // Print / PDF Spec Sheet
    if (els.printSpecBtn) {
      els.printSpecBtn.addEventListener("click", function () {
        window.print();
      });
    }
  }

  hydrateBrand();
  handleScrollHeader();
  applyInitialParams();
  applyLanguage();
  bindEvents();
})();
