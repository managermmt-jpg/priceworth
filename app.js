// PriceWorth | يستاهل سعره — Interactive Bilingual App Logic (200+ Products Ready)

(function () {
  // Optional: Paste a published Google Sheets CSV URL here after Phase 5 hosting
  // to auto-sync 200+ live products directly from Google Sheets without redeploying.
  const GOOGLE_SHEET_CSV_URL = "";
  const PAGE_SIZE = 12;

  const CURRENCIES = {
    USD: { rate: 1, symbol: "$" },
    SAR: { rate: 3.75, symbol: "ر.س" },
    AED: { rate: 3.67, symbol: "د.إ" }
  };

  const I18N = {
    ar: {
      brandSub: "يستاهل سعره",
      themeLabel: "اختر ألوان الموقع للمعاينة:",
      themeNavy: "كحلي الثقة",
      themeEmerald: "زمردي التوفير",
      themeCrimson: "فحمي عصري",
      langBtn: "EN",
      savedBtn: "المحفوظات",
      heroEyebrow: "PriceWorth • رصد يومي للخصومات الحقيقية",
      heroTitle: "أسعار لمنتجات تستاهل الشراء",
      heroDesc:
        "نختار لك يومياً فقط المنتجات الأعلى تقييماً والأكثر قيمة من أمازون وشي إن ونون وغيرها عند انخفاض أسعارها فعلياً — بلا خصومات وهمية.",
      heroCta: "تصفّح أقوى العروض الآن",
      heroHow: "كيف نختار المنتجات؟",
      statProducts: "منتجات مختارة بدقة",
      statDiscount: "متوسط التوفير الفعلي",
      statRating: "الحد الأدنى للتقييم",
      spotlightBadge: "لقطة اليوم",
      catAll: "عروض اليوم (الكل)",
      catElectronics: "الإلكترونيات والأجهزة",
      catFashion: "الأزياء والجمال",
      catHome: "المنزل والمطبخ",
      searchPlaceholder: "ابحث عن منتج، سماعة، حقيبة، قلاية...",
      allStores: "كل المتاجر",
      sortDiscount: "الأعلى خصماً",
      sortRating: "الأعلى تقييماً",
      sortPriceLow: "الأقل سعراً",
      resultsTitle: "أقوى الصفقات التي تستاهل سعرها",
      resultsSavedTitle: "المنتجات المحفوظة لديك",
      showingCount: (n) => `${n} منتج مطابق`,
      showingProgress: (shown, total) => `عرض ${shown} من أصل ${total} منتج`,
      loadMoreBtn: "عرض المزيد من المنتجات",
      loadMoreRemaining: (rem) => `عرض المزيد (${rem} متبقٍ)`,
      customBanner: (n) => `معاينة قائمة مستوردة محلياً (${n} منتج) — لإلغاء المعاينة والعودة للقائمة الأساسية افتح إدارة المنتجات.`,
      offLabel: (p) => `خصم ${p}%`,
      saveLabel: (s) => `توفّر ${s}`,
      ctaStore: (s) => `عرض في ${s}`,
      emptyTitle: "لم نجد منتجات تطابق بحثك حالياً",
      emptyDesc: "جرّب تغيير كلمة البحث أو اختيار قسم آخر.",
      resetFilters: "عرض جميع العروض",
      whyTitle: "لماذا يثق المتسوقون في PriceWorth؟",
      why1Title: "نرفض الخصومات الوهمية",
      why1Desc: "نراجع السعر الحقيقي قبل العرض حتى لا تشتري إلا عند هبوط سعر فعلي ومضمون.",
      why2Title: "الأعلى تقييماً فقط",
      why2Desc: "لا نعرض أي منتج قبل التحقق من تقييمات المشترين الفعليين وجودة التقييم.",
      why3Title: "شراء مباشر وآمن",
      why3Desc: "يتم الشراء مباشرة من المتجر الرسمي مثل أمازون أو شي إن أو نون بكل أمان.",
      footerNote: "PriceWorth | يستاهل سعره — أسعار لمنتجات تستاهل الشراء من أشهر المتاجر العالمية.",
      linkManager: "إدارة المنتجات (200+)",
      linkAbout: "عن الموقع",
      linkDisclosure: "إفصاح العمولة",
      linkPrivacy: "الخصوصية",
      disclosure:
        "إفصاح شفاف: يحتوي هذا الموقع على روابط تسويق بالعمولة (Affiliate Links). عند شرائك من خلال هذه الروابط، قد نحصل على عمولة بسيطة من المتجر دون أي تكلفة إضافية عليك. الأسعار والتوافر قابلان للتغيير في المتجر الأصلي.",
      modalWhy: "لماذا يستاهل هذا المنتج الشراء؟",
      modalPreviewNote: "معاينة رابط العمولة (يتم استبداله برابطك الرسمي في المرحلة 4):",
      modalGoStore: (s) => `الانتقال لشراء المنتج من ${s}`,
      modalSaved: "تم الحفظ",
      modalSave: "حفظ للمراجعة",
      catNames: {
        electronics: "إلكترونيات",
        fashion: "أزياء وجمال",
        home: "منزل ومطبخ"
      },
      infoContent: {
        about: {
          title: "عن موقع PriceWorth | يستاهل سعره",
          body: [
            "أنشأنا PriceWorth بهدف بسيط: اختصار وقتك وحماية ميزانيتك من المنتجات الرديئة أو العروض المبالغ فيها.",
            "نراقب أفضل العروض في متاجر عالمية موثوقة مثل أمازون وشي إن ونون، ونرشح فقط ما يستاهل سعره فعلاً."
          ]
        },
        disclosure: {
          title: "إفصاح روابط التسويق بالعمولة",
          body: [
            "يدعم هذا الموقع استمراره وتحديثه اليومي عبر برامج التسويق بالعمولة (مثل برنامج Amazon Associates وبرامج المتاجر الأخرى).",
            "عند نقرك على رابط منتج وإتمام الشراء من المتجر، قد نحصل على عمولة رمزية دون أي زيادة في السعر الذي تدفعه إطلاقاً.",
            "لا تؤثر العمولة أبداً على اختيارنا للمنتجات؛ المعيار الأول هو القيمة والتقييم الحقيقي."
          ]
        },
        privacy: {
          title: "سياسة الخصوصية",
          body: [
            "نحترم خصوصيتك بالكامل. في هذه النسخة، تُحفظ قائمة المنتجات المفضلة ولغة العرض محلياً داخل متصفحك فقط (LocalStorage).",
            "عند الانتقال لأي متجر خارجي مثل أمازون أو شي إن، تخضع عملية الشراء لسياسة الخصوصية والشروط الخاصة بذلك المتجر."
          ]
        }
      }
    },
    en: {
      brandSub: "Smart Verified Drops",
      themeLabel: "Preview Color Theme:",
      themeNavy: "Trust Navy",
      themeEmerald: "Smart Emerald",
      themeCrimson: "Modern Crimson",
      langBtn: "عربي",
      savedBtn: "Saved",
      heroEyebrow: "PriceWorth • Daily Verified Price Drops",
      heroTitle: "Prices for Products Worth Buying",
      heroDesc:
        "We handpick only top-rated, high-value products from Amazon, Shein, Noon & more right when their price genuinely drops—no fake discounts.",
      heroCta: "Explore Top Deals",
      heroHow: "How We Pick",
      statProducts: "Curated Winners",
      statDiscount: "Avg. Real Savings",
      statRating: "Min. Buyer Rating",
      spotlightBadge: "Pick of the Day",
      catAll: "Today's Deals (All)",
      catElectronics: "Electronics & Tech",
      catFashion: "Fashion & Beauty",
      catHome: "Home & Kitchen",
      searchPlaceholder: "Search products, headphones, bags, air fryers...",
      allStores: "All Stores",
      sortDiscount: "Highest Discount",
      sortRating: "Top Rated",
      sortPriceLow: "Lowest Price",
      resultsTitle: "Best Deals Truly Worth Your Money",
      resultsSavedTitle: "Your Saved Picks",
      showingCount: (n) => `${n} products found`,
      showingProgress: (shown, total) => `Showing ${shown} of ${total} products`,
      loadMoreBtn: "Load More Products",
      loadMoreRemaining: (rem) => `Load More (${rem} remaining)`,
      customBanner: (n) => `Previewing locally imported catalog (${n} products) — open Product Manager to reset or export.`,
      offLabel: (p) => `${p}% OFF`,
      saveLabel: (s) => `Save ${s}`,
      ctaStore: (s) => `Buy on ${s}`,
      emptyTitle: "No matching deals found right now",
      emptyDesc: "Try a different keyword or switch categories.",
      resetFilters: "Show All Deals",
      whyTitle: "Why Shoppers Trust PriceWorth",
      why1Title: "No Fake Discounts",
      why1Desc: "We track real baseline prices so you only see genuine drops worth grabbing.",
      why2Title: "Top-Rated Only",
      why2Desc: "Every product is vetted through verified buyer reviews and durability feedback.",
      why3Title: "Direct & Safe Checkout",
      why3Desc: "You always buy straight from the official store—Amazon, Shein, Noon & more.",
      footerNote: "PriceWorth — Prices for Products Worth Buying from top global stores.",
      linkManager: "Product Manager (200+)",
      linkAbout: "About",
      linkDisclosure: "Affiliate Disclosure",
      linkPrivacy: "Privacy",
      disclosure:
        "Disclosure: This site uses affiliate links. When you buy through links on PriceWorth, we may earn a small commission at no extra cost to you. Prices and availability are subject to change on the merchant site.",
      modalWhy: "Why It's Worth Buying",
      modalPreviewNote: "Affiliate Link Preview (replaced with your real tracking ID in Phase 4):",
      modalGoStore: (s) => `Continue to ${s} Deal`,
      modalSaved: "Saved",
      modalSave: "Save for Later",
      catNames: {
        electronics: "Electronics",
        fashion: "Fashion & Beauty",
        home: "Home & Kitchen"
      },
      infoContent: {
        about: {
          title: "About PriceWorth",
          body: [
            "PriceWorth was built with one goal: save your time and protect your wallet from low-quality items and inflated discounts.",
            "We monitor trusted global stores like Amazon, Shein, and Noon—featuring only products genuinely worth their price."
          ]
        },
        disclosure: {
          title: "Affiliate Link Disclosure",
          body: [
            "PriceWorth is supported by affiliate partnerships (including programs like Amazon Associates and partner networks).",
            "If you click a deal link and make a purchase, we may earn a small commission at zero extra cost to you.",
            "Commissions never decide what gets featured—verified value and buyer ratings come first."
          ]
        },
        privacy: {
          title: "Privacy Policy",
          body: [
            "We respect your privacy. Your language, currency, theme preference, and saved items are stored locally in your browser only.",
            "When you click through to Amazon, Shein, or Noon, that store's privacy policy and checkout terms apply."
          ]
        }
      }
    }
  };

  function loadInitialProducts() {
    try {
      const customRaw = localStorage.getItem("pw_custom_products");
      if (customRaw) {
        const parsed = JSON.parse(customRaw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return { list: parsed, isCustom: true };
        }
      }
    } catch (_) {
      // ignore corrupted local storage
    }
    return { list: window.PRICEWORTH_PRODUCTS || [], isCustom: false };
  }

  let catalogMeta = loadInitialProducts();
  let products = catalogMeta.list;

  const state = {
    lang: localStorage.getItem("pw_lang") || "ar",
    currency: localStorage.getItem("pw_currency") || "USD",
    theme: localStorage.getItem("pw_theme") || "emerald",
    category: "all",
    store: "all",
    sort: "discount",
    search: "",
    showSavedOnly: false,
    visibleCount: PAGE_SIZE,
    savedIds: JSON.parse(localStorage.getItem("pw_saved") || "[]")
  };

  function formatMoney(usd) {
    const cur = CURRENCIES[state.currency] || CURRENCIES.USD;
    const val = Number(usd) * cur.rate;
    const rounded = state.currency === "USD" ? val.toFixed(2) : Math.round(val).toString();
    return state.currency === "USD" ? `$${rounded}` : `${rounded} ${cur.symbol}`;
  }

  function discountPct(p) {
    if (!p.oldPriceUSD || p.oldPriceUSD <= p.priceUSD) return 0;
    return Math.round(((p.oldPriceUSD - p.priceUSD) / p.oldPriceUSD) * 100);
  }

  function t() {
    return I18N[state.lang];
  }

  function renderCustomBanner() {
    const existing = document.getElementById("customCatalogBanner");
    if (existing) existing.remove();
    if (!catalogMeta.isCustom) return;
    const banner = document.createElement("div");
    banner.id = "customCatalogBanner";
    banner.className = "custom-catalog-banner";
    banner.textContent = t().customBanner(products.length);
    document.body.prepend(banner);
  }

  function syncStoreOptions() {
    const select = document.getElementById("storeFilter");
    const stores = [...new Set(products.map((p) => p.store).filter(Boolean))].sort();
    const prev = state.store;
    select.innerHTML =
      `<option value="all">${t().allStores}</option>` +
      stores.map((s) => `<option value="${s}">${s}</option>`).join("");
    select.value = stores.includes(prev) ? prev : "all";
    state.store = select.value;
  }

  function updateCategoryCounts() {
    const counts = { all: products.length, electronics: 0, fashion: 0, home: 0 };
    products.forEach((p) => {
      if (counts[p.category] !== undefined) counts[p.category] += 1;
    });
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    set("countAll", counts.all);
    set("countElectronics", counts.electronics);
    set("countFashion", counts.fashion);
    set("countHome", counts.home);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.querySelectorAll(".theme-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.theme === state.theme);
    });
    localStorage.setItem("pw_theme", state.theme);
  }

  function applyLang() {
    const isAr = state.lang === "ar";
    document.documentElement.lang = state.lang;
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    localStorage.setItem("pw_lang", state.lang);

    const dict = t();
    document.title = isAr
      ? "PriceWorth | يستاهل سعره — أسعار لمنتجات تستاهل الشراء"
      : "PriceWorth — Prices for Products Worth Buying";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (typeof dict[key] === "string") el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (typeof dict[key] === "string") el.placeholder = dict[key];
    });

    renderCustomBanner();
    syncStoreOptions();
    updateCategoryCounts();
    renderSavedBtn();
    renderSpotlight();
    renderProducts();
  }

  function renderSavedBtn() {
    const btn = document.getElementById("savedFilterBtn");
    const countEl = document.getElementById("savedCount");
    countEl.textContent = state.savedIds.length;
    btn.classList.toggle("has-items", state.showSavedOnly);
  }

  function renderSpotlight() {
    const spot = products.find((p) => p.featured) || products[0];
    if (!spot) return;
    const dict = t();
    const el = document.getElementById("heroSpotlight");
    el.innerHTML = `
      <div class="spotlight-media">
        <img src="${spot.image}" alt="${spot.title[state.lang] || spot.title.en || spot.title.ar}" />
        <span class="spotlight-badge">${dict.spotlightBadge} • <span dir="ltr">-${discountPct(spot)}%</span></span>
        <span class="spotlight-store">${spot.store}</span>
      </div>
      <div class="spotlight-title">${spot.title[state.lang] || spot.title.en || spot.title.ar}</div>
      <div class="spotlight-meta">
        <div class="price-row">
          <span class="price-now">${formatMoney(spot.priceUSD)}</span>
          <span class="price-old">${formatMoney(spot.oldPriceUSD)}</span>
        </div>
        <span class="rating">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>
          ${spot.rating}
        </span>
      </div>
    `;
    el.onclick = () => openProductModal(spot.id);
  }

  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    const list = products.filter((p) => {
      if (state.showSavedOnly && !state.savedIds.includes(p.id)) return false;
      if (state.category !== "all" && p.category !== state.category) return false;
      if (state.store !== "all" && p.store !== state.store) return false;
      if (q) {
        const hay = `${p.title.ar || ""} ${p.title.en || ""} ${p.reason.ar || ""} ${p.reason.en || ""} ${p.store} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === "discount") {
      list.sort((a, b) => discountPct(b) - discountPct(a));
    } else if (state.sort === "rating") {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0) || (b.reviews || 0) - (a.reviews || 0));
    } else if (state.sort === "priceLow") {
      list.sort((a, b) => a.priceUSD - b.priceUSD);
    }
    return list;
  }

  function renderProducts() {
    const dict = t();
    const allFiltered = getFilteredProducts();
    const shownList = allFiltered.slice(0, state.visibleCount);
    const grid = document.getElementById("productGrid");
    const heading = document.getElementById("resultsHeading");
    const count = document.getElementById("resultsCount");
    const loadMoreWrap = document.getElementById("loadMoreWrap");

    heading.textContent = state.showSavedOnly ? dict.resultsSavedTitle : dict.resultsTitle;
    count.textContent = dict.showingCount(allFiltered.length);

    if (!allFiltered.length) {
      loadMoreWrap.hidden = true;
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3 style="margin:0 0 6px;color:var(--text);">${dict.emptyTitle}</h3>
          <p style="margin:0 0 16px;">${dict.emptyDesc}</p>
          <button class="btn-primary" type="button" id="resetFiltersBtn">${dict.resetFilters}</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFiltersBtn");
      if (resetBtn) {
        resetBtn.onclick = () => {
          state.category = "all";
          state.store = "all";
          state.search = "";
          state.showSavedOnly = false;
          state.visibleCount = PAGE_SIZE;
          document.getElementById("searchInput").value = "";
          document.getElementById("storeFilter").value = "all";
          document.querySelectorAll(".tab-btn").forEach((b) =>
            b.classList.toggle("active", b.dataset.category === "all")
          );
          renderSavedBtn();
          renderProducts();
        };
      }
      return;
    }

    grid.innerHTML = shownList
      .map((p) => {
        const off = discountPct(p);
        const saved = state.savedIds.includes(p.id);
        const savings = formatMoney(Math.max(0, p.oldPriceUSD - p.priceUSD));
        const title = p.title[state.lang] || p.title.en || p.title.ar;
        const reason = p.reason[state.lang] || p.reason.en || p.reason.ar || "";
        return `
          <article class="product-card">
            <div class="card-media" data-open="${p.id}">
              <img src="${p.image}" alt="${title}" loading="lazy" />
              ${off > 0 ? `<span class="discount-chip">${dict.offLabel(off)}</span>` : ""}
              <button class="wishlist-btn ${saved ? "saved" : ""}" type="button" data-save="${p.id}" aria-label="Save">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
              <span class="store-tag">${p.store}</span>
            </div>
            <div class="card-body">
              <div class="card-category-rating">
                <span class="cat-label">${dict.catNames[p.category] || p.category}</span>
                <span class="rating">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>
                  ${p.rating}
                  <span class="rating-count">(${Number(p.reviews || 0).toLocaleString()})</span>
                </span>
              </div>
              <h3 class="card-title" data-open="${p.id}">${title}</h3>
              <p class="card-reason">${reason}</p>
              <div class="card-footer">
                <div>
                  <div class="price-row">
                    <span class="price-now">${formatMoney(p.priceUSD)}</span>
                    ${p.oldPriceUSD > p.priceUSD ? `<span class="price-old">${formatMoney(p.oldPriceUSD)}</span>` : ""}
                  </div>
                  ${p.oldPriceUSD > p.priceUSD ? `<span class="savings-note">${dict.saveLabel(savings)}</span>` : ""}
                </div>
                <button class="deal-cta" type="button" data-open="${p.id}">
                  ${dict.ctaStore(p.store)}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Load More Pagination bar
    if (allFiltered.length > PAGE_SIZE || allFiltered.length > shownList.length) {
      const rem = Math.max(0, allFiltered.length - shownList.length);
      const pct = Math.round((shownList.length / allFiltered.length) * 100);
      loadMoreWrap.hidden = false;
      document.getElementById("loadMoreMeta").textContent = dict.showingProgress(
        shownList.length,
        allFiltered.length
      );
      document.getElementById("loadMoreBar").style.width = `${pct}%`;
      const btn = document.getElementById("loadMoreBtn");
      btn.hidden = rem === 0;
      btn.textContent = dict.loadMoreRemaining(rem);
    } else {
      loadMoreWrap.hidden = true;
    }

    grid.querySelectorAll("[data-open]").forEach((el) => {
      el.addEventListener("click", () => openProductModal(el.dataset.open));
    });
    grid.querySelectorAll("[data-save]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleSave(btn.dataset.save);
      });
    });
  }

  function toggleSave(id) {
    const idx = state.savedIds.indexOf(id);
    if (idx === -1) state.savedIds.push(id);
    else state.savedIds.splice(idx, 1);
    localStorage.setItem("pw_saved", JSON.stringify(state.savedIds));
    renderSavedBtn();
    renderProducts();
  }

  function openProductModal(id) {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    const dict = t();
    const off = discountPct(p);
    const saved = state.savedIds.includes(p.id);
    const title = p.title[state.lang] || p.title.en || p.title.ar;
    const points = (p.highlights && p.highlights[state.lang]) || [];
    const content = document.getElementById("modalContent");

    content.innerHTML = `
      <div class="modal-grid">
        <div class="modal-img">
          <img src="${p.image}" alt="${title}" />
        </div>
        <div class="modal-body">
          <div class="card-category-rating">
            <span class="cat-label">${p.store} • ${dict.catNames[p.category] || p.category}</span>
            <span class="rating">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>
              ${p.rating} (${Number(p.reviews || 0).toLocaleString()})
            </span>
          </div>
          <h2 style="margin:0;font-size:1.25rem;line-height:1.3;">${title}</h2>
          <div class="price-row">
            <span class="price-now" style="font-size:1.5rem;">${formatMoney(p.priceUSD)}</span>
            ${p.oldPriceUSD > p.priceUSD ? `<span class="price-old">${formatMoney(p.oldPriceUSD)}</span>` : ""}
            ${off > 0 ? `<span class="discount-chip" style="position:static;">${dict.offLabel(off)}</span>` : ""}
          </div>
          ${points.length ? `<strong style="font-size:0.88rem;">${dict.modalWhy}</strong>
          <ul class="modal-points">${points.map((pt) => `<li>${pt}</li>`).join("")}</ul>` : ""}
          <div class="affiliate-preview-box">
            <div>${dict.modalPreviewNote}</div>
            <code>${p.affiliateUrl}</code>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px;">
            <a href="${p.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener" class="btn-primary" style="text-decoration:none;flex:1;justify-content:center;">
              ${dict.modalGoStore(p.store)}
            </a>
            <button type="button" class="lang-btn" id="modalSaveBtn" style="height:auto;padding:10px 14px;">
              ${saved ? dict.modalSaved : dict.modalSave}
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("modalSaveBtn").onclick = () => {
      toggleSave(p.id);
      openProductModal(p.id);
    };

    document.getElementById("modalBackdrop").hidden = false;
  }

  function openInfoModal(type) {
    const info = t().infoContent[type];
    if (!info) return;
    document.getElementById("modalContent").innerHTML = `
      <div class="info-modal-body">
        <h2>${info.title}</h2>
        ${info.body.map((line) => `<p>${line}</p>`).join("")}
      </div>
    `;
    document.getElementById("modalBackdrop").hidden = false;
  }

  function closeModal() {
    document.getElementById("modalBackdrop").hidden = true;
  }

  // Optional Google Sheets CSV sync for hosted sites
  function parseSimpleCSV(text) {
    const rows = [];
    let row = [], cell = "", inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i], next = text[i + 1];
      if (inQuotes) {
        if (c === '"' && next === '"') { cell += '"'; i++; }
        else if (c === '"') inQuotes = false;
        else cell += c;
      } else {
        if (c === '"') inQuotes = true;
        else if (c === ",") { row.push(cell); cell = ""; }
        else if (c === "\n" || c === "\r") {
          if (c === "\r" && next === "\n") i++;
          row.push(cell);
          if (row.some((v) => v.trim() !== "")) rows.push(row);
          row = []; cell = "";
        } else cell += c;
      }
    }
    if (cell.length || row.length) {
      row.push(cell);
      if (row.some((v) => v.trim() !== "")) rows.push(row);
    }
    if (rows.length < 2) return [];
    const headers = rows[0].map((h) => h.trim().replace(/^\uFEFF/, ""));
    return rows.slice(1).map((vals, idx) => {
      const o = {};
      headers.forEach((h, i) => { o[h] = (vals[i] || "").trim(); });
      return {
        id: o.id || `item-${idx + 1}`,
        store: o.store || "Amazon",
        category: (o.category || "electronics").toLowerCase(),
        image: o.image_url || "assets/headphones.jpg",
        priceUSD: parseFloat(o.price_usd) || 0,
        oldPriceUSD: parseFloat(o.old_price_usd) || 0,
        rating: parseFloat(o.rating) || 4.5,
        reviews: parseInt(o.reviews, 10) || 0,
        featured: String(o.featured).toLowerCase() === "true",
        affiliateUrl: o.affiliate_url || "#",
        title: { ar: o.title_ar || o.title_en, en: o.title_en || o.title_ar },
        reason: { ar: o.reason_ar || o.reason_en, en: o.reason_en || o.reason_ar },
        highlights: {
          ar: (o.highlights_ar || "").split("|").map((s) => s.trim()).filter(Boolean),
          en: (o.highlights_en || "").split("|").map((s) => s.trim()).filter(Boolean)
        }
      };
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("currencySelect").value = state.currency;
    document.getElementById("currencySelect").addEventListener("change", (e) => {
      state.currency = e.target.value;
      localStorage.setItem("pw_currency", state.currency);
      renderSpotlight();
      renderProducts();
    });

    document.getElementById("langToggleBtn").addEventListener("click", () => {
      state.lang = state.lang === "ar" ? "en" : "ar";
      applyLang();
    });

    document.querySelectorAll(".theme-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.theme = btn.dataset.theme;
        applyTheme();
      });
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.category;
        state.showSavedOnly = false;
        state.visibleCount = PAGE_SIZE;
        document.querySelectorAll(".tab-btn").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderSavedBtn();
        renderProducts();
      });
    });

    document.getElementById("savedFilterBtn").addEventListener("click", () => {
      state.showSavedOnly = !state.showSavedOnly;
      state.visibleCount = PAGE_SIZE;
      renderSavedBtn();
      renderProducts();
      document.getElementById("dealsSection").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("searchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      state.visibleCount = PAGE_SIZE;
      renderProducts();
    });

    document.getElementById("storeFilter").addEventListener("change", (e) => {
      state.store = e.target.value;
      state.visibleCount = PAGE_SIZE;
      renderProducts();
    });

    document.getElementById("sortSelect").addEventListener("change", (e) => {
      state.sort = e.target.value;
      state.visibleCount = PAGE_SIZE;
      renderProducts();
    });

    document.getElementById("loadMoreBtn").addEventListener("click", () => {
      state.visibleCount += PAGE_SIZE;
      renderProducts();
    });

    document.querySelectorAll("[data-info]").forEach((btn) => {
      btn.addEventListener("click", () => openInfoModal(btn.dataset.info));
    });

    document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "modalBackdrop") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    document.getElementById("exploreDealsBtn").addEventListener("click", () => {
      document.getElementById("dealsSection").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("howWePickBtn").addEventListener("click", () => {
      document.getElementById("trustSection").scrollIntoView({ behavior: "smooth" });
    });

    applyTheme();
    applyLang();

    if (GOOGLE_SHEET_CSV_URL) {
      fetch(GOOGLE_SHEET_CSV_URL)
        .then((r) => r.text())
        .then((csv) => {
          const synced = parseSimpleCSV(csv);
          if (synced.length) {
            products = synced;
            catalogMeta = { list: synced, isCustom: false };
            syncStoreOptions();
            updateCategoryCounts();
            renderSpotlight();
            renderProducts();
          }
        })
        .catch(() => {});
    }
  });
})();
