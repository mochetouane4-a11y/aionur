(() => {
  "use strict";

  const WHATSAPP_NUMBER = "213564253354";
  const PRICE = 2200;
  const CART_KEY = "aionur_cart_v1";

  // موديل واحد بسبعة ألوان. كل لون يبقى خياراً داخل صفحة المنتج.
  const PRODUCTS = [
    { id: "green-gold",     img: "images/watch-green-gold.jpg",     dot: ["#1f5a3c", "#c9a34e"], tone: "two", badge: true,
      ar: "أخضر وذهبي", fr: "Vert & or" },
    { id: "blue-dark",      img: "images/watch-blue-dark.jpg",      dot: ["#22336e", "#c9cdd3"], tone: "silver",
      ar: "أزرق داكن", fr: "Bleu nuit" },
    { id: "blue-light",     img: "images/watch-blue-light.jpg",     dot: ["#6d8fd0", "#c9cdd3"], tone: "silver",
      ar: "أزرق فاتح", fr: "Bleu ciel" },
    { id: "two-tone-black", img: "images/watch-two-tone-black.jpg", dot: ["#1a1a1a", "#c9a34e"], tone: "two",
      ar: "أسود وذهبي", fr: "Noir & or" },
    { id: "black-silver",   img: "images/watch-black-silver.jpg",   dot: ["#1c1c1e", "#c9cdd3"], tone: "silver",
      ar: "أسود وفضي", fr: "Noir & argent" },
    { id: "black",          img: "images/watch-black.jpg",          dot: ["#0e0e10", "#2b2b2e"], tone: "black",
      ar: "أسود كامل", fr: "Noir intégral" },
    { id: "white",          img: "images/watch-white.jpg",          dot: ["#e8e6e1", "#c9cdd3"], tone: "silver",
      ar: "فضي فاتح", fr: "Argent clair" },
  ];

  // تبقى هذه القائمة معرفة للتوافق مع بقية المشروع، لكن فلاتر الألوان مخفية
  // لأن الألوان أصبحت خيارات داخل صفحة الساعة الواحدة.
  const FILTERS = [
    { id: "all", ar: "الكل", fr: "Tout" },
    { id: "silver", ar: "سوار فضي", fr: "Bracelet argent" },
    { id: "two", ar: "فضي وذهبي", fr: "Bicolore or" },
    { id: "black", ar: "أسود كامل", fr: "Tout noir" },
  ];

  const T = {
    ar: {
      topbar: "الدفع عند الاستلام · التوصيل إلى جميع الولايات",
      nav_shop: "المتجر", nav_why: "لماذا نحن", nav_faq: "الأسئلة الشائعة", nav_contact: "تواصل معنا",
      hero_eyebrow: "مجموعة Classic — 7 ألوان", hero_title: "الوقت يليق بك",
      hero_lead: "ساعات مختارة بعناية تجمع بين الأناقة والبساطة. اختر لونك المفضّل، واطلب في دقيقة، وادفع عند الاستلام.",
      hero_cta: "تسوّق الآن", from: "ابتداءً من",
      t1: "الدفع عند الاستلام", t1s: "لا تدفع إلا بعد استلام طلبك",
      t2: "توصيل لكل الولايات", t2s: "تفاصيل التوصيل تُؤكَّد عند الطلب",
      t3: "طلب سريع عبر WhatsApp", t3s: "نرد عليك لتأكيد الطلب",
      shop_title: "المتجر", shop_sub: "ساعة Classic واحدة بسبعة ألوان. اضغط على الساعة لاختيار اللون المناسب لك.",
      disclaimer: "ملاحظة: هذه الساعات ليست منتجات Rolex أصلية ولا تحمل ضمان العلامة. الصور حقيقية للمنتج المتوفر.",
      why_title: "أسلوبك يبدأ من التفاصيل",
      why_p: "في AIONUR نختار ساعات وإكسسوارات تضيف لمسة مميزة إلى إطلالتك. نصف كل منتج بصدق، ونرسل لك صوراً حقيقية قبل التأكيد إن رغبت.",
      w1: "سوار معدني متين وتصميم كلاسيكي يناسب كل المناسبات", w2: "سبعة ألوان للميناء لتختار ما يناسب ذوقك", w3: "تغليف أنيق مناسب للهدايا",
      faq_title: "الأسئلة الشائعة",
      q1: "كيف أطلب؟", a1: "اختر اللون، أضف الساعة إلى السلة، ثم املأ معلوماتك واضغط «إرسال الطلب عبر WhatsApp». ستصلنا رسالة بتفاصيل طلبك ونتواصل معك للتأكيد.",
      q2: "كيف يتم الدفع؟", a2: "الدفع نقداً عند الاستلام، بعد أن تستلم طلبك.",
      q3: "كم تكلفة ومدة التوصيل؟", a3: "تختلف حسب الولاية، ونؤكدها لك عند التواصل معك قبل الإرسال.",
      q4: "هل الساعات أصلية؟", a4: "لا، هذه الساعات ليست منتجات Rolex أصلية. نصف منتجاتنا بدقة ونرسل صوراً حقيقية لها.",
      contact_title: "لديك سؤال؟", contact_p: "راسلنا لمعرفة التوفر وتفاصيل الطلب والتوصيل.", contact_cta: "تواصل عبر WhatsApp",
      rights: "جميع الحقوق محفوظة.",
      qv_desc: "ساعة بتصميم كلاسيكي، علبة معدنية وإطار مضلّع، سوار معدني بلون فضي أو ثنائي اللون. ليست ساعة Rolex أصلية.",
      color: "اللون", qty: "الكمية", add: "أضف إلى السلة", buy_now: "اطلب الآن",
      cart: "سلة التسوق", empty: "سلتك فارغة حالياً.", your_info: "معلومات التوصيل",
      f_name: "الاسم الكامل", f_phone: "رقم الهاتف", f_wilaya: "الولاية", f_city: "البلدية",
      f_address: "العنوان (اختياري)", f_notes: "ملاحظات (اختياري)",
      subtotal: "المجموع", ship_note: "تكلفة التوصيل تُضاف وتُؤكَّد عند الاتصال بك. الدفع عند الاستلام.",
      send: "إرسال الطلب عبر WhatsApp",
      model: "ساعة كلاسيك", best: "الأكثر طلباً", view: "عرض الساعة", remove: "حذف",
      added: "تمت الإضافة إلى السلة ✓", sent: "تم فتح WhatsApp — أرسل الرسالة لتأكيد طلبك",
      err_fields: "يرجى ملء الاسم ورقم الهاتف والولاية والبلدية.", err_phone: "يرجى إدخال رقم هاتف صحيح.",
      err_empty: "سلتك فارغة.", cart_aria: "السلة",
      wa_hello: "مرحباً AIONUR، أريد الاستفسار عن منتج من المتجر.",
      wa_order: "مرحباً AIONUR، أريد تأكيد هذا الطلب:", wa_items: "المنتجات", wa_total: "المجموع (بدون التوصيل)",
      wa_name: "الاسم", wa_phone: "الهاتف", wa_wilaya: "الولاية", wa_city: "البلدية", wa_address: "العنوان", wa_notes: "ملاحظات",
      wa_pay: "الدفع عند الاستلام",
    },
    fr: {
      topbar: "Paiement à la livraison · Livraison dans toutes les wilayas",
      nav_shop: "Boutique", nav_why: "Pourquoi nous", nav_faq: "FAQ", nav_contact: "Contact",
      hero_eyebrow: "Collection Classic — 7 couleurs", hero_title: "Le temps vous va si bien",
      hero_lead: "Des montres choisies avec soin, entre élégance et simplicité. Choisissez votre couleur, commandez en une minute et payez à la livraison.",
      hero_cta: "Acheter maintenant", from: "À partir de",
      t1: "Paiement à la livraison", t1s: "Vous payez à la réception",
      t2: "Livraison partout", t2s: "Détails confirmés lors de la commande",
      t3: "Commande rapide WhatsApp", t3s: "Nous vous recontactons pour confirmer",
      shop_title: "La boutique", shop_sub: "Une seule montre Classic en sept couleurs. Cliquez sur la montre pour choisir votre couleur.",
      disclaimer: "Note : ces montres ne sont pas des Rolex authentiques et ne bénéficient pas de la garantie de la marque. Photos réelles du produit disponible.",
      why_title: "Votre style commence par les détails",
      why_p: "Chez AIONUR, nous sélectionnons des montres et accessoires qui apportent une touche distinctive à votre look. Chaque produit est décrit honnêtement, avec photos réelles sur demande.",
      w1: "Bracelet métallique solide et design classique pour toutes les occasions", w2: "Sept couleurs de cadran selon votre goût", w3: "Emballage élégant, idéal pour offrir",
      faq_title: "Questions fréquentes",
      q1: "Comment commander ?", a1: "Choisissez la couleur, ajoutez la montre au panier, remplissez vos informations puis appuyez sur « Envoyer la commande via WhatsApp ». Nous vous recontactons pour confirmer.",
      q2: "Comment payer ?", a2: "En espèces, à la livraison, après réception de votre commande.",
      q3: "Frais et délais de livraison ?", a3: "Ils varient selon la wilaya et vous sont confirmés avant l'envoi.",
      q4: "Les montres sont-elles authentiques ?", a4: "Non, ces montres ne sont pas des Rolex authentiques. Nous décrivons nos produits avec précision et envoyons des photos réelles.",
      contact_title: "Une question ?", contact_p: "Écrivez-nous pour la disponibilité, la commande et la livraison.", contact_cta: "Contacter sur WhatsApp",
      rights: "Tous droits réservés.",
      qv_desc: "Montre au design classique, boîtier métallique et lunette cannelée, bracelet acier argenté ou bicolore. Ce n'est pas une Rolex authentique.",
      color: "Couleur", qty: "Quantité", add: "Ajouter au panier", buy_now: "Commander",
      cart: "Votre panier", empty: "Votre panier est vide.", your_info: "Informations de livraison",
      f_name: "Nom complet", f_phone: "Téléphone", f_wilaya: "Wilaya", f_city: "Commune",
      f_address: "Adresse (facultatif)", f_notes: "Remarques (facultatif)",
      subtotal: "Sous-total", ship_note: "Frais de livraison confirmés lors de l'appel. Paiement à la livraison.",
      send: "Envoyer la commande via WhatsApp",
      model: "Montre Classic", best: "Le plus demandé", view: "Voir la montre", remove: "Retirer",
      added: "Ajouté au panier ✓", sent: "WhatsApp est ouvert — envoyez le message pour confirmer",
      err_fields: "Veuillez renseigner le nom, le téléphone, la wilaya et la commune.", err_phone: "Veuillez saisir un numéro valide.",
      err_empty: "Votre panier est vide.", cart_aria: "Panier",
      wa_hello: "Bonjour AIONUR, je souhaite me renseigner sur un produit de la boutique.",
      wa_order: "Bonjour AIONUR, je souhaite confirmer cette commande :", wa_items: "Articles", wa_total: "Total (hors livraison)",
      wa_name: "Nom", wa_phone: "Téléphone", wa_wilaya: "Wilaya", wa_city: "Commune", wa_address: "Adresse", wa_notes: "Remarques",
      wa_pay: "Paiement à la livraison",
    },
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const byId = id => PRODUCTS.find(p => p.id === id);
  const fmt = n => n.toLocaleString("en-US") + " DA";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let lang = localStorage.getItem("aionur_lang") === "fr" ? "fr" : "ar";
  let filter = "all";
  let cart = loadCart();
  let qv = { id: PRODUCTS[0].id, qty: 1 };
  let lastFocus = null;

  const t = k => T[lang][k] ?? T.ar[k] ?? k;
  const name = p => `${t("model")} — ${p[lang]}`;
  const dotStyle = p => `background:linear-gradient(135deg,${p.dot[0]} 0 55%,${p.dot[1]} 55%)`;
  const waUrl = text => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(raw) ? raw.filter(l => byId(l.id) && l.qty > 0).map(l => ({ id: l.id, qty: Math.min(20, l.qty | 0) })) : [];
    } catch {
      return [];
    }
  }

  const saveCart = () => localStorage.setItem(CART_KEY, JSON.stringify(cart));

  /* ---------- اللغة ---------- */
  function applyLang() {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    $("#langBtn").textContent = lang === "ar" ? "FR" : "عربي";
    $("#cartBtn").setAttribute("aria-label", t("cart_aria"));
    $$(".wa-link").forEach(a => (a.href = waUrl(t("wa_hello"))));
    renderFilters();
    renderProducts();
    renderCart();
    if (!$("#quickView").hidden) renderQuickView();
  }

  /* ---------- المتجر: بطاقة واحدة فقط ---------- */
  function renderFilters() {
    const filters = $("#filters");
    if (!filters) return;
    filters.innerHTML = "";
    filters.hidden = true;
  }

  function renderProducts() {
    const p = PRODUCTS[0];

    $("#products").innerHTML = `
      <article class="card">
        <button class="card-media" type="button"
          data-view="${p.id}"
          aria-label="${esc(t("view"))}: ${esc(t("model"))}">
          <img src="${p.img}" alt="${esc(t("model"))}"
            loading="lazy" width="865" height="1536">
          <span class="badge">${esc(t("best"))}</span>
          <span class="quick">${esc(t("view"))}</span>
        </button>
        <div class="card-body">
          <h3>${esc(t("model"))}</h3>
          <div class="card-color">${PRODUCTS.length} ${lang === "ar" ? "ألوان متاحة" : "couleurs disponibles"}</div>
          <div class="card-foot">
            <span class="price">${fmt(PRICE)}</span>
            <button class="add-btn" type="button"
              data-view="${p.id}" aria-label="${esc(t("view"))}">+</button>
          </div>
        </div>
      </article>`;
  }

  /* ---------- عرض الساعة واختيار اللون ---------- */
  function renderQuickView() {
    const p = byId(qv.id);
    if (!p) return;

    const img = $("#qvImg");
    img.src = p.img;
    img.alt = name(p);
    $("#qvTitle").textContent = t("model");
    $("#qvColor").textContent = p[lang];
    $("#qvQtyVal").textContent = qv.qty;

    $("#qvSwatches").innerHTML = PRODUCTS.map(s => `
      <button class="swatch" type="button"
        data-swatch="${s.id}"
        style="${dotStyle(s)}"
        aria-pressed="${s.id === qv.id}"
        aria-label="${esc(s[lang])}"
        title="${esc(s[lang])}"></button>
    `).join("");
  }

  /* ---------- السلة ---------- */
  function addToCart(id, qty = 1) {
    const line = cart.find(l => l.id === id);
    if (line) line.qty = Math.min(20, line.qty + qty);
    else cart.push({ id, qty });
    saveCart();
    renderCart();

    const c = $("#cartCount");
    c.classList.remove("bump");
    void c.offsetWidth;
    c.classList.add("bump");
    setTimeout(() => c.classList.remove("bump"), 300);
  }

  function setQty(id, qty) {
    if (qty <= 0) cart = cart.filter(l => l.id !== id);
    else {
      const l = cart.find(x => x.id === id);
      if (l) l.qty = Math.min(20, qty);
    }
    saveCart();
    renderCart();
  }

  const count = () => cart.reduce((n, l) => n + l.qty, 0);
  const total = () => count() * PRICE;

  function renderCart() {
    $("#cartCount").textContent = count();
    const empty = cart.length === 0;
    $("#cartEmpty").hidden = !empty;
    $("#checkout").hidden = empty;
    $("#cartFoot").hidden = empty;
    $("#cartTotal").textContent = fmt(total());

    $("#cartItems").innerHTML = cart.map(l => {
      const p = byId(l.id);
      return `<div class="line">
        <img src="${p.img}" alt="">
        <div>
          <h5>${esc(t("model"))}</h5>
          <div class="card-color">
            <span class="dot" style="${dotStyle(p)}"></span>${esc(p[lang])}
          </div>
          <div class="qty">
            <button type="button" data-line="${p.id}" data-step="-1" aria-label="-">−</button>
            <span>${l.qty}</span>
            <button type="button" data-line="${p.id}" data-step="1" aria-label="+">+</button>
          </div>
        </div>
        <div class="line-end">
          <strong>${fmt(l.qty * PRICE)}</strong>
          <button class="remove" type="button" data-remove="${p.id}">${esc(t("remove"))}</button>
        </div>
      </div>`;
    }).join("");
  }

  /* ---------- النوافذ الجانبية ---------- */
  function openPanel(el) {
    closePanels(false);
    lastFocus = document.activeElement;
    $("#overlay").hidden = false;
    el.hidden = false;
    document.body.classList.add("locked");
    const f = el.querySelector("[data-close]");
    if (f) f.focus({ preventScroll: true });
  }

  function closePanels(restore = true) {
    $("#overlay").hidden = true;
    $("#quickView").hidden = true;
    $("#cart").hidden = true;
    document.body.classList.remove("locked");
    if (restore && lastFocus) lastFocus.focus({ preventScroll: true });
  }

  function openQuickView(id) {
    qv = { id, qty: 1 };
    renderQuickView();
    openPanel($("#quickView"));
  }

  const openCart = () => {
    renderCart();
    openPanel($("#cart"));
  };

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ---------- إتمام الطلب عبر WhatsApp ---------- */
  function submitOrder(e) {
    e.preventDefault();
    const form = $("#checkout");
    const err = $("#formError");
    const data = Object.fromEntries(new FormData(form).entries());
    Object.keys(data).forEach(k => (data[k] = String(data[k]).trim()));

    $$("input", form).forEach(i => i.removeAttribute("aria-invalid"));

    if (!cart.length) {
      err.textContent = t("err_empty");
      err.hidden = false;
      return;
    }

    const missing = ["name", "phone", "wilaya", "city"].filter(k => !data[k]);
    if (missing.length) {
      missing.forEach(k => form.elements[k].setAttribute("aria-invalid", "true"));
      err.textContent = t("err_fields");
      err.hidden = false;
      form.elements[missing[0]].focus();
      return;
    }

    const digits = data.phone.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 13) {
      form.elements.phone.setAttribute("aria-invalid", "true");
      err.textContent = t("err_phone");
      err.hidden = false;
      form.elements.phone.focus();
      return;
    }

    err.hidden = true;

    const lines = cart.map(l =>
      `• ${t("model")} — ${byId(l.id)[lang]} × ${l.qty} = ${fmt(l.qty * PRICE)}`
    );

    const msg = [
      t("wa_order"), "",
      `*${t("wa_items")}:*`, ...lines,
      `*${t("wa_total")}:* ${fmt(total())}`, "",
      `${t("wa_name")}: ${data.name}`,
      `${t("wa_phone")}: ${data.phone}`,
      `${t("wa_wilaya")}: ${data.wilaya}`,
      `${t("wa_city")}: ${data.city}`,
      data.address ? `${t("wa_address")}: ${data.address}` : null,
      data.notes ? `${t("wa_notes")}: ${data.notes}` : null,
      "", t("wa_pay"),
    ].filter(v => v != null).join("\n");

    window.open(waUrl(msg), "_blank", "noopener");
    toast(t("sent"));
  }

  /* ---------- أحداث النقر ---------- */
  document.addEventListener("click", e => {
    const el = e.target.closest(
      "[data-view],[data-add],[data-filter],[data-swatch],[data-step],[data-remove],[data-close]"
    );
    if (!el) return;

    const d = el.dataset;

    if (d.view) {
      openQuickView(d.view);
    } else if (d.add) {
      addToCart(d.add);
      toast(t("added"));
    } else if (d.filter) {
      filter = d.filter;
      renderFilters();
      renderProducts();
    } else if (d.swatch) {
      qv.id = d.swatch;
      renderQuickView();
    } else if (d.remove) {
      setQty(d.remove, 0);
    } else if (d.step && d.line) {
      const l = cart.find(x => x.id === d.line);
      if (l) setQty(d.line, l.qty + Number(d.step));
    } else if (d.step) {
      qv.qty = Math.max(1, Math.min(20, qv.qty + Number(d.step)));
      $("#qvQtyVal").textContent = qv.qty;
    } else if ("close" in d) {
      if (el.tagName === "A") {
        closePanels(false);
        return;
      }
      closePanels();
    }
  });

  $("#overlay").addEventListener("click", () => closePanels());
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closePanels();
  });

  $("#cartBtn").addEventListener("click", openCart);

  $("#qvAdd").addEventListener("click", () => {
    addToCart(qv.id, qv.qty);
    closePanels();
    toast(t("added"));
  });

  $("#qvBuy").addEventListener("click", () => {
    addToCart(qv.id, qv.qty);
    openCart();
  });

  $("#checkout").addEventListener("submit", submitOrder);

  $("#langBtn").addEventListener("click", () => {
    lang = lang === "ar" ? "fr" : "ar";
    localStorage.setItem("aionur_lang", lang);
    applyLang();
  });

  applyLang();
})();
