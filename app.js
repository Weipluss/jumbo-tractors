(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const I18N = {
    en: {
      pageTitle: "Factory Direct 8-300 HP Tractor Export | Weifang, Shandong, China",
      utilityLocation: "Factory: Weifang, Shandong, China | Shipping FOB Qingdao",
      navMenu: "Menu",
      navModels: "Models",
      navImplements: "Implements",
      navFactory: "Factory & process",
      navLoading: "SKD loading",
      navQuote: "Get FOB quote",
      heroTitle: "Direct factory tractors from Weifang",
      heroCopy: "8 to 300 HP tractors built in Weifang, Shandong, China, inspected seven ways before shipping FOB Qingdao.",
      heroExplore: "Explore models",
      heroCta: "Request FOB quote",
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
      fullSpecs: "Full specs",
      selectQuote: "Select for quote",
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
      navModels: "全系列车型",
      navImplements: "农具与质保",
      navFactory: "工厂与流程",
      navLoading: "SKD 装柜",
      navQuote: "获取 FOB 报价",
      heroTitle: "山东潍坊工厂 直发重载拖拉机",
      heroCopy: "工厂位于中国山东潍坊，覆盖 8 至 300 马力 12 大底盘，出厂七道严检，青岛港 FOB 直发。",
      heroExplore: "浏览全部车型",
      heroCta: "获取 FOB 报价",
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
      fullSpecs: "完整参数",
      selectQuote: "选此机型询价",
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
      navModels: "Modeles",
      navImplements: "Equipements",
      navFactory: "Usine & process",
      navLoading: "Chargement SKD",
      navQuote: "Devis FOB",
      heroTitle: "Tracteurs d'usine pour terrains difficiles",
      heroCopy: "Tracteurs 8 a 300 ch fabriques a Weifang, Shandong, Chine, controles sur sept points avant expedition FOB Qingdao.",
      heroExplore: "Voir les modeles",
      heroCta: "Demander un devis FOB",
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
      fullSpecs: "Fiche technique",
      selectQuote: "Choisir pour devis",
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
      navModels: "Modelos",
      navImplements: "Implementos",
      navFactory: "Fabrica y proceso",
      navLoading: "Carga SKD",
      navQuote: "Cotizar FOB",
      heroTitle: "Tractores de fabrica para suelo duro",
      heroCopy: "Tractores de 8 a 300 HP fabricados en Weifang, Shandong, China, con siete pruebas antes de embarcar FOB Qingdao.",
      heroExplore: "Ver modelos",
      heroCta: "Solicitar cotizacion FOB",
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
      fullSpecs: "Ficha completa",
      selectQuote: "Cotizar modelo",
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

  const state = {
    lang: "en",
    category: "core",
    setup: "canopy",
    kit: "africa",
    plannerModelId: "tb",
    packing: "skd",
    includeImplements: true,
    modalModelId: null
  };

  const els = {
    header: document.getElementById("siteHeader"),
    navToggle: document.getElementById("navToggle"),
    primaryNav: document.getElementById("primaryNav"),
    langSelect: document.getElementById("langSelect"),
    brandWordmark: document.getElementById("brandWordmark"),
    footerWordmark: document.getElementById("footerWordmark"),
    categoryFilter: document.getElementById("categoryFilter"),
    setupToggle: document.getElementById("setupToggle"),
    modelsGrid: document.getElementById("modelsGrid"),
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
    quoteForm: document.getElementById("quoteForm"),
    quoteModel: document.getElementById("quoteModel"),
    quoteOrderType: document.getElementById("quoteOrderType"),
    quoteCabin: document.getElementById("quoteCabin"),
    formError: document.getElementById("formError"),
    inquiryPreview: document.getElementById("inquiryPreview"),
    previewText: document.getElementById("previewText"),
    copyMsgBtn: document.getElementById("copyMsgBtn"),
    whatsappLaunchLink: document.getElementById("whatsappLaunchLink"),
    footerWhatsapp: document.getElementById("footerWhatsapp"),
    footerEmail: document.getElementById("footerEmail"),
    waFloat: document.getElementById("waFloat"),
    specModal: document.getElementById("specModal"),
    specModalBackdrop: document.getElementById("specModalBackdrop"),
    specModalClose: document.getElementById("specModalClose"),
    specModalTitle: document.getElementById("specModalTitle"),
    specModalSub: document.getElementById("specModalSub"),
    specModalImg: document.getElementById("specModalImg"),
    specModalList: document.getElementById("specModalList"),
    specModalQuoteBtn: document.getElementById("specModalQuoteBtn"),
    specModalWaLink: document.getElementById("specModalWaLink")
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

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.title = cfg.brandName + " | " + t("pageTitle");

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

    const portName = state.lang === "zh" && cfg.portOfLoadingZh ? cfg.portOfLoadingZh : cfg.portOfLoading;
    els.termPort.textContent = portName + " " + t("termPortSuffix");

    populateSelects();
    renderModels();
    renderImplements();
    renderParts();
    updatePlanner();
  }

  function hydrateBrand() {
    els.brandWordmark.textContent = cfg.brandName;
    els.footerWordmark.textContent = cfg.brandName;
    els.footerWhatsapp.textContent = "WhatsApp: " + cfg.whatsappDisplay;
    els.footerWhatsapp.href = "https://wa.me/" + cfg.whatsappNumber;
    els.waFloat.href =
      "https://wa.me/" +
      cfg.whatsappNumber +
      "?text=" +
      encodeURIComponent("Hello " + cfg.brandName + ", I would like an FOB Qingdao tractor quotation.");
    els.footerEmail.textContent = cfg.email;
    els.footerEmail.href = "mailto:" + cfg.email;
  }

  function handleScrollHeader() {
    if (window.scrollY > 36) {
      els.header.classList.add("is-scrolled");
    } else {
      els.header.classList.remove("is-scrolled");
    }
  }

  function setActiveButton(container, attr, value) {
    const buttons = container.querySelectorAll(".seg-btn");
    buttons.forEach(function (btn) {
      const active = btn.dataset[attr] === value;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function renderModels() {
    const filtered = cfg.models.filter(function (m) {
      return state.category === "all" || m.category === state.category;
    });

    const isCabin = state.setup === "cabin";
    els.modelsGrid.innerHTML = "";

    filtered.forEach(function (rawModel, idx) {
      const m = localizedModel(rawModel);
      const article = document.createElement("article");
      article.className = "model-item";
      const setupText = isCabin ? m.setupCabin : m.setupCanopy;
      const loadLabel = m.shippingMode === "bulk" ? t("specShipping") : t("specLoad40hq");
      const loadingAttr = idx < 3 ? "eager" : "lazy";

      article.innerHTML =
        '<div class="model-photo-wrap">' +
          '<img src="' + m.image + '?v=12" alt="' + m.imageAlt + '" width="1200" height="800" loading="' + loadingAttr + '">' +
        "</div>" +
        '<div class="model-body">' +
          '<span class="model-hp">' + m.hpLabel + "</span>" +
          '<h3 class="model-title">' + m.name + "</h3>" +
          '<p class="model-benefit">' + m.benefitLine + "</p>" +
          '<dl class="spec-list">' +
            '<div class="spec-row"><dt>' + t("specGearbox") + "</dt><dd>" + m.gearbox + "</dd></div>" +
            '<div class="spec-row"><dt>' + loadLabel + "</dt><dd>" + m.skdLabel + "</dd></div>" +
            '<div class="spec-row"><dt>' + t("specCabin") + "</dt><dd>" + setupText + "</dd></div>" +
          "</dl>" +
          '<div class="model-actions">' +
            '<button type="button" class="model-select-link" data-open-specs="' + m.id + '">' +
              "<span>" + t("fullSpecs") + "</span>" +
              '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8h9m-3.5-3.5L12.5 8 9 11.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            "</button>" +
            '<button type="button" class="model-quote-btn" data-select-model="' + m.id + '">' + t("selectQuote") + "</button>" +
          "</div>" +
        "</div>";

      els.modelsGrid.appendChild(article);
    });
  }

  function openSpecModal(modelId) {
    const raw = cfg.models.find(function (item) {
      return item.id === modelId;
    });
    if (!raw) return;

    const m = localizedModel(raw);
    state.modalModelId = m.id;
    els.specModalTitle.textContent = m.name;
    els.specModalSub.textContent = m.hpLabel + " | " + m.benefitLine;
    els.specModalImg.src = m.image + "?v=12";
    els.specModalImg.alt = m.imageAlt;
    els.specModalWaLink.href =
      "https://wa.me/" +
      cfg.whatsappNumber +
      "?text=" +
      encodeURIComponent("Hello " + cfg.brandName + ", please send FOB price and specs for " + raw.name + ".");

    const rows = [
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

    els.specModalList.innerHTML = rows
      .map(function (r) {
        return '<div class="spec-row"><dt>' + r[0] + "</dt><dd>" + r[1] + "</dd></div>";
      })
      .join("");

    els.specModal.hidden = false;
    document.body.classList.add("modal-open");
    els.specModalClose.focus();
  }

  function closeSpecModal() {
    els.specModal.hidden = true;
    document.body.classList.remove("modal-open");
    state.modalModelId = null;
  }

  function renderImplements() {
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
    els.partsList.innerHTML = "";
    const list = state.lang === "zh" && cfg.warrantyAndPartsZh ? cfg.warrantyAndPartsZh : cfg.warrantyAndParts;
    (list || []).forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      els.partsList.appendChild(li);
    });
  }

  function populateSelects() {
    const prevPlanner = els.plannerModel.value || state.plannerModelId;
    const prevQuote = els.quoteModel.value || state.plannerModelId;
    els.plannerModel.innerHTML = "";
    els.quoteModel.innerHTML = "";

    const groups = [
      { key: "core", label: t("groupCore") },
      { key: "heavy", label: t("groupHeavy") },
      { key: "compact", label: t("groupCompact") }
    ];

    groups.forEach(function (g) {
      const og1 = document.createElement("optgroup");
      og1.label = g.label;
      const og2 = document.createElement("optgroup");
      og2.label = g.label;

      cfg.models
        .filter(function (raw) {
          return raw.category === g.key;
        })
        .forEach(function (raw) {
          const m = localizedModel(raw);
          const opt1 = document.createElement("option");
          opt1.value = m.id;
          opt1.textContent = m.name + " (" + m.hpLabel + ")";
          og1.appendChild(opt1);

          const opt2 = document.createElement("option");
          opt2.value = m.id;
          opt2.textContent = m.name + " (" + m.hpLabel + ")";
          og2.appendChild(opt2);
        });

      els.plannerModel.appendChild(og1);
      els.quoteModel.appendChild(og2);
    });

    els.plannerModel.value = prevPlanner;
    els.quoteModel.value = prevQuote;
  }

  function updatePlanner() {
    const raw = cfg.models.find(function (m) {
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

  function selectModelForQuote(modelId) {
    const model = cfg.models.find(function (m) {
      return m.id === modelId;
    });
    els.quoteModel.value = modelId;
    if (model && model.shippingMode === "bulk") {
      els.quoteOrderType.value = "Bulk carrier shipment";
    }
    els.quoteCabin.value = state.setup === "cabin"
      ? "Air-conditioned glass cabin"
      : "ROPS sun canopy with ballast";

    const target = document.getElementById("quote");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  function bindEvents() {
    window.addEventListener("scroll", handleScrollHeader, { passive: true });

    els.navToggle.addEventListener("click", function () {
      const isOpen = els.primaryNav.classList.toggle("is-open");
      els.navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    els.primaryNav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        els.primaryNav.classList.remove("is-open");
        els.navToggle.setAttribute("aria-expanded", "false");
      }
    });

    els.langSelect.addEventListener("change", function () {
      state.lang = els.langSelect.value;
      applyLanguage();
    });

    els.categoryFilter.addEventListener("click", function (e) {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      state.category = btn.dataset.category;
      setActiveButton(els.categoryFilter, "category", state.category);
      renderModels();
    });

    els.setupToggle.addEventListener("click", function (e) {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      state.setup = btn.dataset.setup;
      setActiveButton(els.setupToggle, "setup", state.setup);
      renderModels();
    });

    els.modelsGrid.addEventListener("click", function (e) {
      const specBtn = e.target.closest("[data-open-specs]");
      if (specBtn) {
        openSpecModal(specBtn.dataset.openSpecs);
        return;
      }
      const quoteBtn = e.target.closest("[data-select-model]");
      if (quoteBtn) {
        selectModelForQuote(quoteBtn.dataset.selectModel);
      }
    });

    els.specModalClose.addEventListener("click", closeSpecModal);
    els.specModalBackdrop.addEventListener("click", closeSpecModal);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !els.specModal.hidden) {
        closeSpecModal();
      }
    });

    els.specModalQuoteBtn.addEventListener("click", function () {
      const modelId = state.modalModelId;
      closeSpecModal();
      if (modelId) {
        selectModelForQuote(modelId);
      }
    });

    els.kitToggle.addEventListener("click", function (e) {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      state.kit = btn.dataset.kit;
      setActiveButton(els.kitToggle, "kit", state.kit);
      renderImplements();
    });

    els.plannerModel.addEventListener("change", function () {
      state.plannerModelId = els.plannerModel.value;
      updatePlanner();
    });

    els.packingToggle.addEventListener("click", function (e) {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      state.packing = btn.dataset.packing;
      setActiveButton(els.packingToggle, "packing", state.packing);
      updatePlanner();
    });

    els.plannerImplements.addEventListener("change", function () {
      state.includeImplements = els.plannerImplements.checked;
      updatePlanner();
    });

    els.applyPlanBtn.addEventListener("click", function () {
      const model = cfg.models.find(function (m) {
        return m.id === state.plannerModelId;
      });
      if (model && model.shippingMode === "bulk") {
        els.quoteOrderType.value = "Bulk carrier shipment";
      } else {
        els.quoteOrderType.value = state.packing === "skd"
          ? "1x 40HQ container (Steel-frame SKD)"
          : "1x 40HQ container (Assembled CBU)";
      }
      selectModelForQuote(state.plannerModelId);
    });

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
      const selectedModel = cfg.models.find(function (m) {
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

  hydrateBrand();
  handleScrollHeader();
  applyLanguage();
  bindEvents();
})();
