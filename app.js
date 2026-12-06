(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const I18N = {
    en: {
      navModels: "Models",
      navImplements: "Implements",
      navFactory: "Factory & loading",
      navQuote: "Get FOB quote",
      heroTitle: "Direct factory tractors for hard ground",
      heroCopy: "8 to 300 HP factory tractors across twelve catalog chassis, inspected seven ways before shipping FOB Qingdao.",
      heroCta: "Request FOB quote",
      modelsHeading: "Twelve factory tractor series from 8 to 300 HP",
      catCore: "Core 40-120 HP",
      catHeavy: "Heavy 160-300 HP",
      catCompact: "Compact 8-35 HP",
      catAll: "All 12 series",
      setupCanopy: "Sun canopy",
      setupCabin: "A/C cabin",
      fullSpecs: "Full specs",
      selectQuote: "Select for quote",
      implementsHeading: "Matched implements, inspection, and lifetime parts",
      kitAfrica: "Africa dryland kit",
      kitSea: "Southeast Asia & estate kit",
      partsHeading: "Factory warranty and parts support",
      partsIntro: "Every machine passes a seven-point factory test before crating and ships with full parts backing so your workshop keeps running through planting season.",
      factoryHeading: "Six assembly lines built for export",
      fact1Title: "Weifang, Shandong plant & 6 lines",
      fact1Desc: "60-mu manufacturing base in Weifang, Shandong, China producing 12 tractor series from 8 HP walk-behind units up to 300 HP heavy-duty 4WD.",
      fact2Title: "7-point pre-delivery test",
      fact2Desc: "Every tractor completes appearance, power, handling, electrical, hydraulic, performance, and reliability checks before crating.",
      fact3Title: "Battery MSDS & ocean hazard report",
      fact3Desc: "Export battery appraisal certificates are prepared ahead of vessel cutoff so customs clearance runs without delays.",
      fact4Title: "OEM branding & dealer protection",
      fact4Desc: "Custom hood styles and OEM badges available for volume buyers, backed by strict non-bypass protection for dealers.",
      step1Title: "Confirm chassis & FOB quote",
      step1Desc: "Lock tractor configuration, matched implements, and SKD or CBU container plan.",
      step2Title: "30% deposit & production",
      step2Desc: "Assembly and seven-point bench inspection completed within 15-25 days.",
      step3Title: "Live video factory acceptance",
      step3Desc: "Verify engine plates, hydraulic lift, and cold start on live WhatsApp video before balance.",
      step4Title: "Free loading & MSDS shipment",
      step4Desc: "Free factory container loading with battery MSDS, CO, and PVOC or SONCAP clearance files.",
      loadingHeading: "Cut ocean freight with steel-frame SKD loading",
      plannerModelLabel: "Chassis series",
      packingLabel: "Packing method",
      packSkd: "Steel-frame SKD",
      packCbu: "Assembled CBU",
      plannerImplLabel: "Include matched implements in the same shipment",
      applyPlanBtn: "Use this plan in quote",
      metricUnitsLabel: "Units per 40HQ container",
      metricSavingsLabel: "Ocean freight saving vs assembled",
      metricAssemblyLabel: "Yard re-assembly time",
      metricPartsLabel: "Factory loading & battery compliance",
      quoteHeading: "Get a factory FOB Qingdao quote",
      termsLead: "Direct production across six assembly lines with full export documentation and live WhatsApp workshop walkthroughs before balance payment.",
      term1Title: "Factory address & scale",
      term1Desc: "Weifang, Shandong, China. 60-mu plant with 6 production lines across 12 series (8 to 300 HP).",
      term2Title: "Port & free loading",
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
      submitBtn: "Prepare WhatsApp inquiry",
      previewHeading: "Ready to send on WhatsApp",
      copyBtn: "Copy message",
      openWaBtn: "Open in WhatsApp",
      closeBtn: "Close",
      modalQuoteBtn: "Request quote for this series",
      modalWaLink: "Chat on WhatsApp",
      footerNote: "Factory in Weifang, Shandong, China. 8-300 HP tractors across 12 chassis series, matched implements, and SKD export FOB Qingdao.",
      footerLocation: "Factory: Weifang, Shandong, China",
      waFloatText: "WhatsApp"
    },
    zh: {
      navModels: "全系列车型",
      navImplements: "农具与质保",
      navFactory: "工厂与装柜",
      navQuote: "获取 FOB 报价",
      heroTitle: "源头工厂直发 重载机械拖拉机",
      heroCopy: "覆盖 8 至 300 马力全系列 12 大底盘，出厂七道严检，青岛港 FOB 装柜直发。",
      heroCta: "获取 FOB 报价",
      modelsHeading: "8 至 300 马力全系列 12 大工厂底盘",
      catCore: "主力 40-120 马力",
      catHeavy: "重型 160-300 马力",
      catCompact: "小型与手扶 8-35 马力",
      catAll: "全部 12 个系列",
      setupCanopy: "安全架遮阳棚",
      setupCabin: "空调驾驶室",
      fullSpecs: "完整参数",
      selectQuote: "选此机型询价",
      implementsHeading: "全套配套农具、出厂检测与终身成本价配件",
      kitAfrica: "非洲旱田重载套装",
      kitSea: "东南亚水田与庄园套装",
      partsHeading: "出厂质检与售后配件保障",
      partsIntro: "每台车出厂均过七道检测，随柜配齐易损件及英文图册，质保期后终身成本价供应配件。",
      factoryHeading: "6 条现代产线 专为海外出口打造",
      fact1Title: "山东潍坊 60 亩厂区与 6 条总装线",
      fact1Desc: "工厂位于中国山东潍坊，6 条总装线覆盖 8 马力手扶到 300 马力重型四驱拖拉机，全系列规模化排产。",
      fact2Title: "出厂七项严格检测",
      fact2Desc: "包含外观、动力、操控、电气、液压、性能与可靠性测试，合格才装柜。",
      fact3Title: "电池 MSDS 与海运鉴定齐全",
      fact3Desc: "提前备好蓄电池运输危险性鉴定书及 MSDS 报告，确保目的港顺利清关。",
      fact4Title: "OEM 贴牌与经销商防跳单保护",
      fact4Desc: "支持定制机罩颜色与 OEM 品牌贴牌，严格保护合作代理商客户隐私。",
      step1Title: "1. 确认底盘与 FOB 报价",
      step1Desc: "锁死机型配置、配套农具以及 SKD/CBU 装柜方案。",
      step2Title: "2. 30% 定金排产",
      step2Desc: "15-25 天完成总装与出厂七项质检测试。",
      step3Title: "3. 视频看厂验收",
      step3Desc: "付尾款前通过 WhatsApp 实时视频核对发动机铭牌、液压升降和冷启动。",
      step4Title: "4. 免费装柜发运",
      step4Desc: "工厂免费铁架或工艺轮装柜，配齐 MSDS、CO 原产地证及 PVOC 商检资料。",
      loadingHeading: "铁架 SKD 装柜 大幅压低海运费",
      plannerModelLabel: "选择底盘系列",
      packingLabel: "装箱方式",
      packSkd: "铁架 SKD 拆装",
      packCbu: "整机 CBU 装柜",
      plannerImplLabel: "同柜加装配套农机具",
      applyPlanBtn: "按此装柜方案询价",
      metricUnitsLabel: "40 尺高柜可装数量",
      metricSavingsLabel: "单台海运费节省",
      metricAssemblyLabel: "到港组装耗时",
      metricPartsLabel: "免费装柜与合规文件",
      quoteHeading: "获取青岛港 FOB 出厂报价",
      termsLead: "6 条产线直发，配齐出口报关清关单证，支持付尾款前 WhatsApp 实时视频验厂。",
      term1Title: "工厂地址与规模",
      term1Desc: "中国山东潍坊，60 亩现代化厂区，6 条产线覆盖 8 至 300 马力 12 大系列",
      term2Title: "装运港与免费装柜",
      term3Title: "海运合规文件",
      term3Desc: "配齐蓄电池海运危险性鉴定书与 MSDS 报告，清关无忧",
      term4Title: "质保与终身配件",
      term4Desc: "1 年内非人为损坏免费供配件（买家承担运费），过保后终身成本价供应配件",
      term5Title: "OEM 定制与客户保护",
      term5Desc: "支持外观机罩定制与 OEM 贴牌，严守商业保密不越过代理商",
      term6Title: "出货前验货",
      term6Desc: "生产完成后提供实拍照片或 WhatsApp 实时视频验收",
      labelName: "您的称呼",
      labelWhatsapp: "WhatsApp 号码",
      labelPort: "目的港",
      labelSeries: "意向底盘系列",
      labelQty: "采购数量",
      labelCabin: "驾驶室配置",
      labelImpl: "需要配套的农机具",
      labelNotes: "补充说明（选填）",
      submitBtn: "生成 WhatsApp 询盘",
      previewHeading: "已生成英文询盘内容",
      copyBtn: "复制内容",
      openWaBtn: "打开 WhatsApp 发送",
      closeBtn: "关闭",
      modalQuoteBtn: "按此型号发起询价",
      modalWaLink: "直接 WhatsApp 沟通",
      footerNote: "工厂地址：中国山东潍坊。8-300 马力 12 大系列拖拉机、配套农机具与 SKD 集装箱出口（青岛港出运）。",
      footerLocation: "工厂地址：中国山东潍坊",
      waFloatText: "WhatsApp"
    },
    fr: {
      navModels: "Modeles",
      navImplements: "Equipements",
      navFactory: "Usine & chargement",
      navQuote: "Devis FOB",
      heroTitle: "Tracteurs d'usine pour terrains difficiles",
      heroCopy: "Tracteurs 4x4 de 8 a 300 ch sur douze chassis d'usine, controles sur sept points avant expedition FOB Qingdao.",
      heroCta: "Demander un devis FOB",
      modelsHeading: "Douze series de tracteurs de 8 a 300 ch",
      catCore: "Gamme 40-120 ch",
      catHeavy: "Lourds 160-300 ch",
      catCompact: "Compacts 8-35 ch",
      catAll: "Les 12 series",
      setupCanopy: "Auvent ROPS",
      setupCabin: "Cabine clim.",
      fullSpecs: "Fiche technique",
      selectQuote: "Choisir pour devis",
      implementsHeading: "Outils adaptes, controle usine et pieces a vie",
      kitAfrica: "Kit Afrique terre seche",
      kitSea: "Kit Asie & vergers",
      partsHeading: "Garantie usine et support pieces",
      partsIntro: "Chaque machine passe sept tests en usine avant mise en conteneur, avec un an de garantie pieces et fourniture a prix coutant a vie.",
      factoryHeading: "Six lignes d'assemblage dediees a l'export",
      fact1Title: "Usine a Weifang, Shandong (6 lignes)",
      fact1Desc: "Base de production de 60 mu a Weifang, Shandong, Chine, couvrant 12 series de 8 ch jusqu'aux tracteurs 4x4 lourds de 300 ch.",
      fact2Title: "Controle en 7 points",
      fact2Desc: "Verification moteur, hydraulique, electricite, transmission et fiabilite avant chargement.",
      fact3Title: "MSDS batterie & conformite mer",
      fact3Desc: "Certificats de transport maritime de batterie prets pour un dedouanement fluide.",
      fact4Title: "OEM & protection des distributeurs",
      fact4Desc: "Capots et marque OEM sur mesure avec stricte non-concurrence envers nos revendeurs.",
      step1Title: "1. Valider chassis & devis FOB",
      step1Desc: "Confirmer la configuration, les outils et le plan conteneur SKD ou CBU.",
      step2Title: "2. Acompte 30% & production",
      step2Desc: "Assemblage et controle complet sous 15 a 25 jours.",
      step3Title: "3. Inspection video en direct",
      step3Desc: "Verification sur WhatsApp video en direct avant reglement du solde.",
      step4Title: "4. Chargement gratuit & MSDS",
      step4Desc: "Mise en conteneur offerte avec certificats MSDS, CO et PVOC/SONCAP.",
      loadingHeading: "Reduisez le fret maritime en cadre acier SKD",
      plannerModelLabel: "Serie de chassis",
      packingLabel: "Mode d'emballage",
      packSkd: "Cadre acier SKD",
      packCbu: "Monte CBU",
      plannerImplLabel: "Inclure les outils adaptes dans le conteneur",
      applyPlanBtn: "Utiliser ce plan",
      metricUnitsLabel: "Unites par conteneur 40HQ",
      metricSavingsLabel: "Economie de fret vs monte",
      metricAssemblyLabel: "Temps de remontage",
      metricPartsLabel: "Chargement usine & MSDS",
      quoteHeading: "Obtenir un devis usine FOB Qingdao",
      termsLead: "Production directe sur six lignes avec documents export complets et inspection video WhatsApp avant solde.",
      term1Title: "Adresse et capacite usine",
      term1Desc: "Weifang, Shandong, Chine. Usine de 60 mu avec 6 lignes sur 12 series (8 a 300 ch).",
      term2Title: "Port & chargement offert",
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
      submitBtn: "Preparer demande WhatsApp",
      previewHeading: "Pret a envoyer sur WhatsApp",
      copyBtn: "Copier",
      openWaBtn: "Ouvrir WhatsApp",
      closeBtn: "Fermer",
      modalQuoteBtn: "Demander un devis",
      modalWaLink: "Discuter sur WhatsApp",
      footerNote: "Usine a Weifang, Shandong, Chine. Tracteurs 8-300 ch, outils agricoles et exportation SKD FOB Qingdao.",
      footerLocation: "Usine : Weifang, Shandong, Chine",
      waFloatText: "WhatsApp"
    },
    es: {
      navModels: "Modelos",
      navImplements: "Implementos",
      navFactory: "Fabrica y carga",
      navQuote: "Cotizar FOB",
      heroTitle: "Tractores de fabrica para suelo duro",
      heroCopy: "Tractores de 8 a 300 HP en doce chasis de catalogo, con siete pruebas de calidad antes de embarcar FOB Qingdao.",
      heroCta: "Solicitar cotizacion FOB",
      modelsHeading: "Doce series de tractores de 8 a 300 HP",
      catCore: "Linea 40-120 HP",
      catHeavy: "Pesados 160-300 HP",
      catCompact: "Compactos 8-35 HP",
      catAll: "Las 12 series",
      setupCanopy: "Techo ROPS",
      setupCabin: "Cabina A/C",
      fullSpecs: "Ficha completa",
      selectQuote: "Cotizar modelo",
      implementsHeading: "Implementos, inspeccion y repuestos de por vida",
      kitAfrica: "Kit campo seco Africa",
      kitSea: "Kit arroz y huertos",
      partsHeading: "Garantia de fabrica y repuestos",
      partsIntro: "Cada tractor supera siete controles antes de embalar, con 1 ano de repuestos gratis por falla de fabrica y costo de planta de por vida.",
      factoryHeading: "Seis lineas de ensamblaje para exportacion",
      fact1Title: "Planta en Weifang, Shandong (6 lineas)",
      fact1Desc: "Base industrial de 60 mu en Weifang, Shandong, China, fabricando 12 series desde motocultores de 8 HP hasta tractores 4x4 de 300 HP.",
      fact2Title: "Prueba de 7 puntos",
      fact2Desc: "Revision de motor, transmision, sistema hidraulico, electrico y fiabilidad antes de cargar.",
      fact3Title: "Certificado MSDS de bateria",
      fact3Desc: "Reportes maritimos de bateria listos antes del embarque para un despacho sin trabas.",
      fact4Title: "Marca OEM y proteccion comercial",
      fact4Desc: "Opciones de capot y marca OEM con estricto respeto al distribuidor.",
      step1Title: "1. Definir chasis y precio FOB",
      step1Desc: "Confirmar configuracion, implementos y carga SKD o CBU.",
      step2Title: "2. Anticipo 30% y produccion",
      step2Desc: "Ensamblaje e inspeccion de 7 puntos listos en 15 a 25 dias.",
      step3Title: "3. Inspeccion por video en vivo",
      step3Desc: "Revise placas, levante hidraulico y arranque en vivo por WhatsApp antes del saldo.",
      step4Title: "4. Carga gratis y embarque MSDS",
      step4Desc: "Carga en contenedor sin costo en fabrica con MSDS, CO y soporte PVOC.",
      loadingHeading: "Ahorre flete maritimo con carga SKD en marco de acero",
      plannerModelLabel: "Serie de chasis",
      packingLabel: "Tipo de embalaje",
      packSkd: "Marco acero SKD",
      packCbu: "Armado CBU",
      plannerImplLabel: "Incluir implementos en el mismo contenedor",
      applyPlanBtn: "Usar este plan en cotizacion",
      metricUnitsLabel: "Unidades por contenedor 40HQ",
      metricSavingsLabel: "Ahorro de flete vs armado",
      metricAssemblyLabel: "Tiempo de armado en destino",
      metricPartsLabel: "Carga gratis y certificado MSDS",
      quoteHeading: "Solicitar cotizacion FOB Qingdao",
      termsLead: "Produccion directa en seis lineas con documentacion de exportacion completa y video en vivo desde planta antes del pago final.",
      term1Title: "Direccion y capacidad de planta",
      term1Desc: "Weifang, Shandong, China. Planta de 60 mu con 6 lineas y 12 series de 8 a 300 HP.",
      term2Title: "Puerto y carga gratis",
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
      submitBtn: "Preparar consulta WhatsApp",
      previewHeading: "Listo para enviar por WhatsApp",
      copyBtn: "Copiar texto",
      openWaBtn: "Abrir WhatsApp",
      closeBtn: "Cerrar",
      modalQuoteBtn: "Cotizar esta serie",
      modalWaLink: "Escribir por WhatsApp",
      footerNote: "Planta en Weifang, Shandong, China. Tractores de 8-300 HP, implementos y exportacion SKD FOB Qingdao.",
      footerLocation: "Planta: Weifang, Shandong, China",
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
    footerWhatsapp: document.getElementById("footerWhatsapp"),
    footerEmail: document.getElementById("footerEmail"),
    waFloat: document.getElementById("waFloat"),
    termPort: document.getElementById("termPort"),
    modelsGrid: document.getElementById("modelsGrid"),
    categoryFilter: document.getElementById("categoryFilter"),
    setupToggle: document.getElementById("setupToggle"),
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
    quoteForm: document.getElementById("quoteForm"),
    quoteModel: document.getElementById("quoteModel"),
    quoteOrderType: document.getElementById("quoteOrderType"),
    quoteCabin: document.getElementById("quoteCabin"),
    formError: document.getElementById("formError"),
    inquiryPreview: document.getElementById("inquiryPreview"),
    previewText: document.getElementById("previewText"),
    copyMsgBtn: document.getElementById("copyMsgBtn"),
    whatsappLaunchLink: document.getElementById("whatsappLaunchLink"),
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

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (I18N[state.lang] && I18N[state.lang][key]) {
        el.textContent = I18N[state.lang][key];
      }
    });
    renderModels();
  }

  function hydrateBrand() {
    els.brandWordmark.textContent = cfg.brandName;
    els.footerWordmark.textContent = cfg.brandName;
    els.termPort.textContent =
      cfg.portOfLoading +
      " with free factory container loading (strapped CBU, steel-frame SKD, or temporary craft wheels)";
    els.footerWhatsapp.textContent = "WhatsApp: " + cfg.whatsappDisplay;
    els.footerWhatsapp.href = "https://wa.me/" + cfg.whatsappNumber;
    els.waFloat.href =
      "https://wa.me/" +
      cfg.whatsappNumber +
      "?text=" +
      encodeURIComponent("Hello " + cfg.brandName + ", I would like an FOB Qingdao tractor quotation.");
    els.footerEmail.textContent = cfg.email;
    els.footerEmail.href = "mailto:" + cfg.email;
    document.title = cfg.brandName + " | Factory Direct 8-300 HP Tractor Export";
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

    filtered.forEach(function (m) {
      const article = document.createElement("article");
      article.className = "model-item";
      const setupText = isCabin ? m.setupCabin : m.setupCanopy;
      const loadLabel = m.shippingMode === "bulk" ? "Shipping" : "40HQ loading";

      article.innerHTML =
        '<div class="model-photo-wrap">' +
          '<img src="' + m.image + '?v=10" alt="' + m.imageAlt + '" width="1200" height="800" loading="lazy">' +
        "</div>" +
        '<div class="model-body">' +
          '<div class="model-header">' +
          "<h3>" + m.name + "</h3>" +
          '<span class="model-hp">' + m.hpLabel + "</span>" +
        "</div>" +
        '<p class="model-benefit">' + m.benefitLine + "</p>" +
        '<dl class="spec-list">' +
          '<div class="spec-row"><dt>Weight &amp; size</dt><dd>' + m.weightDims + "</dd></div>" +
          '<div class="spec-row"><dt>Engine</dt><dd>' + m.engine + "</dd></div>" +
          '<div class="spec-row"><dt>Gearbox</dt><dd>' + m.gearbox + "</dd></div>" +
          '<div class="spec-row"><dt>' + loadLabel + "</dt><dd>" + m.skdLabel + "</dd></div>" +
          '<div class="spec-row"><dt>Cabin setup</dt><dd>' + setupText + "</dd></div>" +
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
    const m = cfg.models.find(function (item) {
      return item.id === modelId;
    });
    if (!m) return;

    state.modalModelId = m.id;
    els.specModalTitle.textContent = m.name;
    els.specModalSub.textContent = m.hpLabel + " | " + m.benefitLine;
    els.specModalImg.src = m.image + "?v=10";
    els.specModalImg.alt = m.imageAlt;
    els.specModalWaLink.href =
      "https://wa.me/" +
      cfg.whatsappNumber +
      "?text=" +
      encodeURIComponent("Hello " + cfg.brandName + ", please send FOB price and specs for " + m.name + ".");

    const rows = [
      ["Weight & dimensions", m.weightDims],
      ["Wheelbase & tread", m.wheelbase],
      ["Ground clearance", m.groundClearance],
      ["Ballast", m.ballast],
      ["Engine & emission", m.engine],
      ["Gearbox", m.gearbox],
      ["Clutch", m.clutch],
      ["Tires", m.tires],
      ["Hitch & hydraulics", m.hitch],
      ["PTO speed", m.pto],
      ["40HQ / shipping", m.skdLabel + " / " + m.cbuLabel],
      ["Optional upgrades", m.optionalUpgrades]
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
    items.forEach(function (item) {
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
    (cfg.warrantyAndParts || []).forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      els.partsList.appendChild(li);
    });
  }

  function populateSelects() {
    const groups = [
      { key: "core", label: "40-120 HP Core 4WD" },
      { key: "heavy", label: "160-300 HP Heavy-Duty 4WD" },
      { key: "compact", label: "8-35 HP Compact & Walking" }
    ];

    groups.forEach(function (g) {
      const og1 = document.createElement("optgroup");
      og1.label = g.label;
      const og2 = document.createElement("optgroup");
      og2.label = g.label;

      cfg.models
        .filter(function (m) {
          return m.category === g.key;
        })
        .forEach(function (m) {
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

    els.plannerModel.value = state.plannerModelId;
    els.quoteModel.value = state.plannerModelId;
  }

  function updatePlanner() {
    const model = cfg.models.find(function (m) {
      return m.id === state.plannerModelId;
    }) || cfg.models[0];

    if (model.shippingMode === "bulk") {
      els.metricUnits.textContent = model.skdLabel;
      els.metricSavings.textContent = "Oversized 10-ton frame (bulk / Ro-Ro vessel)";
      els.metricAssembly.textContent = model.reassemblyHours;
      els.metricParts.textContent = state.includeImplements
        ? "Port loading coordination + Battery MSDS report + matched implements"
        : "Port loading coordination + Battery MSDS report included";
      return;
    }

    const isSkd = state.packing === "skd";
    els.metricUnits.textContent = isSkd ? model.skdLabel : model.cbuLabel;
    els.metricSavings.textContent = isSkd
      ? "Up to " + model.skdSavingsPct + "% per unit"
      : "Baseline assembled rate";
    els.metricAssembly.textContent = isSkd
      ? model.reassemblyHours
      : "Strapped CBU, ready to drive off";
    els.metricParts.textContent = state.includeImplements
      ? "Free factory container loading + Battery MSDS report + matched implements"
      : "Free factory container loading + Battery MSDS report included";
  }

  function selectModelForQuote(modelId) {
    const model = cfg.models.find(function (m) {
      return m.id === modelId;
    });
    els.quoteModel.value = modelId;
    if (model && model.shippingMode === "bulk") {
      els.quoteOrderType.value = "Bulk carrier / Ro-Ro shipment";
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
        els.quoteOrderType.value = "Bulk carrier / Ro-Ro shipment";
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
        els.formError.textContent = "Please enter your name, WhatsApp number, and destination port.";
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
          els.copyMsgBtn.textContent = "Copied";
          setTimeout(function () {
            els.copyMsgBtn.textContent = t("copyBtn");
          }, 1800);
        });
      }
    });
  }

  hydrateBrand();
  handleScrollHeader();
  populateSelects();
  renderModels();
  renderImplements();
  renderParts();
  updatePlanner();
  bindEvents();
})();
