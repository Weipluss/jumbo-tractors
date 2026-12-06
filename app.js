(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const state = {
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
    brandWordmark: document.getElementById("brandWordmark"),
    footerWordmark: document.getElementById("footerWordmark"),
    footerWhatsapp: document.getElementById("footerWhatsapp"),
    footerEmail: document.getElementById("footerEmail"),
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
    specModalList: document.getElementById("specModalList"),
    specModalQuoteBtn: document.getElementById("specModalQuoteBtn")
  };

  function hydrateBrand() {
    els.brandWordmark.textContent = cfg.brandName;
    els.footerWordmark.textContent = cfg.brandName;
    els.termPort.textContent =
      cfg.portOfLoading +
      " with free factory container loading (strapped CBU, steel-frame SKD, or temporary craft wheels)";
    els.footerWhatsapp.textContent = "WhatsApp: " + cfg.whatsappDisplay;
    els.footerWhatsapp.href = "https://wa.me/" + cfg.whatsappNumber;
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
          '<img src="' + m.image + '?v=7" alt="' + m.imageAlt + '" width="1200" height="800" loading="lazy">' +
        "</div>" +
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
          '<button type="button" class="model-select-link" data-open-specs="' + m.id + '">Full specs</button>' +
          '<button type="button" class="model-select-link" data-select-model="' + m.id + '">Select for quote</button>' +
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
            els.copyMsgBtn.textContent = "Copy message";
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
