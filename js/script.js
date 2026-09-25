/* ==========================================================================
   ALWIN YASH AND EYSHU — LADIES ONLY DRESSES
   script.js · Vanilla JavaScript (no libraries)

   Sections
   1.  Configuration & constants
   2.  Product data
   3.  Utilities
   4.  State + storage
   5.  Product rendering
   6.  Filtering & search
   7.  Cart
   8.  Wishlist
   9.  Product modal
   10. Overlays (mobile menu, drawers, search)
   11. Navigation & smooth scroll
   12. Misc (newsletter, toasts, reveal, sticky header)
   13. Boot
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Configuration & constants ========================================= */

  var CONFIG = {
    currency: "₹",                 // Indian Rupee symbol
    freeShippingOver: 1500,
    shippingFee: 99,
    maxQty: 10,
    storageKeys: {
      cart: "ayes_cart",
      wishlist: "ayes_wishlist"
    }
  };

  var SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

  /* 2. Product data ======================================================
     Edit this array to change products, prices, ratings and images.
     Keep image paths inside assets/images/products/ so they are easy to
     replace with real photography.
     ==================================================================== */

  var products = [
    {
      id: 1,
      name: "Floral Midi Dress",
      category: "Dresses",
      price: 1999,
      oldPrice: 2499,
      image: "assets/images/products/dress-01.jpg",
      rating: 5,
      reviews: 124,
      badge: "New",
      isNew: true,
      isFavorite: false,
      colors: [{ name: "Ivory", hex: "#f2e9dc" }, { name: "Rose", hex: "#e6cdc8" }],
      description: "A soft cotton midi dress with a delicate print, a relaxed waist and finished with a soft gathered skirt. Made for daytime plans and long summer evenings."
    },
    {
      id: 2,
      name: "Elegant Green Dress",
      category: "Dresses",
      price: 1799,
      image: "assets/images/products/dress-02.jpg",
      rating: 4,
      reviews: 89,
      badge: "New",
      isNew: true,
      isFavorite: false,
      colors: [{ name: "Olive", hex: "#7b8570" }, { name: "Deep Green", hex: "#54604d" }],
      description: "An understated olive-green shift dress with a clean neckline and lightweight breathable fabric. Cut to flatter, styled to go anywhere."
    },
    {
      id: 3,
      name: "Soft Pink Wrap Dress",
      category: "Dresses",
      price: 2199,
      image: "assets/images/products/dress-03.jpg",
      rating: 5,
      reviews: 156,
      badge: "New",
      isNew: true,
      isFavorite: false,
      colors: [{ name: "Blush", hex: "#eccfcb" }, { name: "Cream", hex: "#efe4d6" }],
      description: "A flattering wrap dress in a soft blush tone with a tie waist and elegant drape. An easy one-piece answer for workdays and dinners alike."
    },
    {
      id: 4,
      name: "Blue Ruffle Dress",
      category: "Dresses",
      price: 1899,
      image: "assets/images/products/dress-04.jpg",
      rating: 4,
      reviews: 73,
      badge: "New",
      isNew: true,
      isFavorite: false,
      colors: [{ name: "Dusty Blue", hex: "#a9bacb" }],
      description: "Delicate ruffles, a fitted bodice and a light flutter sleeve. A pretty blue dress with just enough detail to feel special."
    },
    {
      id: 5,
      name: "Classic Black Maxi Dress",
      category: "Dresses",
      price: 2499,
      image: "assets/images/products/dress-05.jpg",
      rating: 5,
      reviews: 211,
      badge: "New",
      isNew: true,
      isFavorite: false,
      colors: [{ name: "Black", hex: "#2b2a28" }],
      description: "Our signature maxi in a fluid, crease-resistant weave. A timeless silhouette with a modest slit and covered back — an occasion wardrobe in one piece."
    },
    {
      id: 6,
      name: "Floral Summer Dress",
      category: "Dresses",
      price: 1599,
      image: "assets/images/products/dress-06.jpg",
      rating: 4,
      reviews: 64,
      isNew: false,
      isFavorite: false,
      colors: [{ name: "Ivory", hex: "#f2e9dc" }, { name: "Sage", hex: "#a9b39c" }],
      description: "A breezy summer dress with a small-scale floral print, cap sleeves and an elasticated back for an easy, comfortable fit."
    },
    {
      id: 7,
      name: "Ivory Kurti & Pant Set",
      category: "Kurtis & Sets",
      price: 1699,
      image: "assets/images/products/kurti-01.jpg",
      rating: 5,
      reviews: 142,
      isNew: false,
      isFavorite: false,
      colors: [{ name: "Ivory", hex: "#f2e9dc" }],
      description: "A handloom-feel kurti with straight pants in a warm ivory tone. A graceful two-piece set for festivals, family days and everything between."
    },
    {
      id: 8,
      name: "Printed Rayon Kurti",
      category: "Kurtis & Sets",
      price: 899,
      image: "assets/images/products/kurti-02.jpg",
      rating: 4,
      reviews: 187,
      isNew: false,
      isFavorite: false,
      colors: [{ name: "Sand", hex: "#d8c6ac" }, { name: "Indigo", hex: "#6b7285" }],
      description: "A fluid rayon kurti with a subtle all-over print, side slits and a relaxed cut that keeps its shape all day."
    },
    {
      id: 9,
      name: "Beige Straight Kurta",
      category: "Kurtis & Sets",
      price: 1199,
      image: "assets/images/products/kurti-03.jpg",
      rating: 4,
      reviews: 98,
      isNew: false,
      isFavorite: false,
      colors: [{ name: "Beige", hex: "#e0d3bf" }],
      description: "A minimal straight kurta in a soft beige with a fine tonal stripe. Pair with leggings, palazzos or denim."
    },
    {
      id: 10,
      name: "Ribbed Tank Top",
      category: "Tops & Tunics",
      price: 999,
      image: "assets/images/products/top-01.jpg",
      rating: 4,
      reviews: 203,
      isNew: false,
      isFavorite: true,
      colors: [{ name: "Ivory", hex: "#f2e9dc" }, { name: "Black", hex: "#2b2a28" }, { name: "Olive", hex: "#7b8570" }],
      description: "A ribbed everyday tank with a close, comfortable fit and a clean scoop neck. The layer that works under almost everything."
    },
    {
      id: 11,
      name: "Olive Utility Tunic",
      category: "Tops & Tunics",
      price: 1099,
      image: "assets/images/products/top-02.jpg",
      rating: 5,
      reviews: 121,
      isNew: false,
      isFavorite: false,
      colors: [{ name: "Olive", hex: "#7b8570" }],
      description: "A utility-inspired tunic with a stand collar and two-pocket detail, in a muted olive that pairs easily with denim and linen."
    },
    {
      id: 12,
      name: "Classic Jacket",
      category: "Jackets & Shrugs",
      price: 2299,
      image: "assets/images/products/jacket-01.jpg",
      rating: 5,
      reviews: 176,
      badge: "Bestseller",
      isNew: false,
      isFavorite: true,
      colors: [{ name: "Taupe", hex: "#b8aa9a" }, { name: "Charcoal", hex: "#4a4843" }],
      description: "A softly structured jacket with a relaxed shoulder and hidden fastening. The layer that turns a simple outfit into a finished one."
    },
    {
      id: 13,
      name: "Linen Shrug",
      category: "Jackets & Shrugs",
      price: 1299,
      image: "assets/images/products/jacket-02.jpg",
      rating: 4,
      reviews: 84,
      isNew: false,
      isFavorite: false,
      colors: [{ name: "Natural", hex: "#e6dcc9" }],
      description: "A featherlight linen-blend shrug with a raw-edge finish. Easy to throw over a dress, kurti or top on cooler evenings."
    },
    {
      id: 14,
      name: "Elegant Shoulder Bag",
      category: "Bags & Purses",
      price: 1499,
      image: "assets/images/products/bag-01.jpg",
      rating: 5,
      reviews: 168,
      isNew: false,
      isFavorite: true,
      colors: [{ name: "Tan", hex: "#c3a37c" }, { name: "Black", hex: "#2b2a28" }],
      description: "A structured shoulder bag with a slim adjustable strap and a soft suede-like finish. Sized for the essentials, styled for everything."
    },
    {
      id: 15,
      name: "Everyday Tote",
      category: "Bags & Purses",
      price: 1999,
      image: "assets/images/products/bag-02.jpg",
      rating: 4,
      reviews: 112,
      isNew: false,
      isFavorite: true,
      colors: [{ name: "Natural", hex: "#e2d6c1" }],
      description: "A roomy everyday tote in a sturdy canvas blend with reinforced handles and an interior pocket. Strong enough for the market, simple enough for work."
    },
    {
      id: 16,
      name: "Structured Satchel",
      category: "Bags & Purses",
      price: 2699,
      image: "assets/images/products/bag-03.jpg",
      rating: 5,
      reviews: 59,
      isNew: false,
      isFavorite: false,
      colors: [{ name: "Stone", hex: "#cdc0ac" }],
      description: "A polished satchel with a firm base, brass-toned hardware and a detachable crossbody strap. A considered shape for a considered wardrobe."
    },
    {
      id: 17,
      name: "Silk Dupatta Scarf",
      category: "Accessories",
      price: 799,
      image: "assets/images/products/acc-01.jpg",
      rating: 4,
      reviews: 141,
      isNew: false,
      isFavorite: false,
      colors: [{ name: "Gold", hex: "#cdb389" }, { name: "Blush", hex: "#eccfcb" }],
      description: "A light silk-blend dupatta with a fine printed border. Drapes softly and adds a finishing note to any kurti or dress."
    },
    {
      id: 18,
      name: "Gold Hoop Earrings",
      category: "Accessories",
      price: 599,
      image: "assets/images/products/acc-02.jpg",
      rating: 5,
      reviews: 227,
      badge: "Bestseller",
      isNew: false,
      isFavorite: false,
      colors: [{ name: "Gold", hex: "#c8a96a" }, { name: "Silver", hex: "#c4c6c8" }],
      description: "Lightweight polished hoop earrings with a secure clasp. A small, everyday piece of jewellery that always looks considered."
    }
  ];

  /* 3. Utilities ========================================================= */

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  };

  function formatPrice(value) {
    return CONFIG.currency + Number(value).toLocaleString("en-IN");
  }

  function getProduct(id) {
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === id) return products[i];
    }
    return null;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function ratingMarkup(rating, reviews, showCount) {
    var stars = "";
    for (var i = 1; i <= 5; i++) {
      stars += '<svg class="icon" aria-hidden="true"><use href="#' +
        (i <= rating ? "i-star" : "i-star-o") + '"></use></svg>';
    }
    var label = "Rated " + rating + " out of 5" +
      (showCount && reviews ? " from " + reviews + " reviews" : "");
    return '<span class="rating" role="img" aria-label="' + label + '">' + stars +
      (showCount && reviews ? '<span class="rating__count">(' + reviews + ')</span>' : "") +
      "</span>";
  }

  function lazyAttrs(src, alt, width, height) {
    return 'src="' + src + '" alt="' + escapeHtml(alt) + '" width="' + width +
      '" height="' + height + '" loading="lazy" decoding="async"';
  }

  var toastTimer;
  function showToast(message) {
    var toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function clampQty(value) {
    var n = parseInt(value, 10);
    if (isNaN(n) || n < 1) n = 1;
    if (n > CONFIG.maxQty) n = CONFIG.maxQty;
    return n;
  }

  /* 4. State + storage =================================================== */

  var state = {
    cart: [],       // [{ id, size, color, qty }]
    wishlist: [],   // [id]
    filter: "all",
    modalProduct: null,
    lastFocused: null
  };

  function loadCart() {
    try {
      var raw = localStorage.getItem(CONFIG.storageKeys.cart);
      state.cart = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(state.cart)) state.cart = [];
    } catch (err) {
      state.cart = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CONFIG.storageKeys.cart, JSON.stringify(state.cart));
    } catch (err) { /* storage unavailable — cart stays in memory */ }
  }

  function loadWishlist() {
    try {
      var raw = localStorage.getItem(CONFIG.storageKeys.wishlist);
      state.wishlist = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(state.wishlist)) state.wishlist = [];
    } catch (err) {
      state.wishlist = [];
    }
  }

  function saveWishlist() {
    try {
      localStorage.setItem(CONFIG.storageKeys.wishlist, JSON.stringify(state.wishlist));
    } catch (err) { /* ignore */ }
  }

  function isWishlisted(id) {
    return state.wishlist.indexOf(id) !== -1;
  }

  /* 5. Product rendering ================================================= */

  function productCardMarkup(product, options) {
    var opts = options || {};
    var wished = isWishlisted(product.id);
    var oldPrice = product.oldPrice
      ? '<s>' + formatPrice(product.oldPrice) + "</s>"
      : "";

    return (
      '<li class="product-card">' +
        '<div class="product-card__media">' +
          (product.badge ? '<span class="product-card__badge">' + escapeHtml(product.badge) + "</span>" : "") +
          '<button class="wish-btn' + (wished ? " is-active" : "") + '" type="button" data-wish="' + product.id +
            '" aria-pressed="' + wished + '" aria-label="' +
            (wished ? "Remove " : "Add to wishlist: ") + escapeHtml(product.name) + '">' +
            '<svg class="icon" aria-hidden="true"><use href="#' +
              (wished ? "i-heart-fill" : "i-heart") + '"></use></svg>' +
          "</button>" +
          '<img ' + lazyAttrs(product.image, escapeHtml(product.name), 800, 1000) + ">" +
          (opts.quick === false ? "" :
            '<button class="product-card__quick" type="button" data-quick="' + product.id +
              '">Quick View</button>') +
        "</div>" +
        '<div class="product-card__body">' +
          '<p class="product-card__cat">' + escapeHtml(product.category) + "</p>" +
          '<h3 class="product-card__name">' +
            '<button type="button" class="linklike" data-quick="' + product.id + '">' +
              escapeHtml(product.name) +
            "</button>" +
          "</h3>" +
          ratingMarkup(product.rating, product.reviews, true) +
          '<div class="product-card__meta">' +
            '<p class="product-card__price">' + oldPrice + formatPrice(product.price) + "</p>" +
          "</div>" +
        "</div>" +
      "</li>"
    );
  }

  function renderProducts() {
    var newGrid = $("#newArrivalsGrid");
    if (newGrid) {
      newGrid.innerHTML = products
        .filter(function (p) { return p.isNew; })
        .map(function (p) { return productCardMarkup(p); })
        .join("");
    }

    var favGrid = $("#favoritesGrid");
    if (favGrid) {
      favGrid.innerHTML = products
        .filter(function (p) { return p.isFavorite; })
        .slice(0, 4)
        .map(function (p) { return productCardMarkup(p); })
        .join("");
    }

    renderShopGrid();
  }

  function renderShopGrid() {
    var grid = $("#shopGrid");
    if (!grid) return;

    var list = products.filter(function (p) {
      return state.filter === "all" || p.category === state.filter;
    });

    grid.innerHTML = list.map(function (p) { return productCardMarkup(p); }).join("");

    var empty = $("#shopEmpty");
    if (empty) empty.hidden = list.length !== 0;

    var count = $("#shopResultCount");
    if (count) {
      count.textContent = state.filter === "all"
        ? "Every piece, in one place."
        : list.length + " " + (list.length === 1 ? "style" : "styles") + " in " + state.filter + ".";
    }

    $$(".filter-chip").forEach(function (chip) {
      var active = chip.getAttribute("data-filter") === state.filter;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  /* 6. Filtering & search ================================================ */

  function applyFilter(category) {
    state.filter = category || "all";
    renderShopGrid();
  }

  function searchProducts(query) {
    var q = String(query || "").trim().toLowerCase();
    if (!q) return [];
    return products.filter(function (p) {
      return (
        p.name.toLowerCase().indexOf(q) !== -1 ||
        p.category.toLowerCase().indexOf(q) !== -1 ||
        p.description.toLowerCase().indexOf(q) !== -1 ||
        p.colors.some(function (c) { return c.name.toLowerCase().indexOf(q) !== -1; })
      );
    });
  }

  function renderSearchResults(query) {
    var list = $("#searchResults");
    var status = $("#searchStatus");
    if (!list || !status) return;

    var results = searchProducts(query);
    list.innerHTML = "";

    if (!String(query || "").trim()) {
      status.textContent = "";
      return;
    }

    if (!results.length) {
      status.textContent = "No products found.";
      return;
    }

    status.textContent = results.length + (results.length === 1 ? " product" : " products") + " found.";

    list.innerHTML = results.map(function (p) {
      return (
        '<li><button class="search-result" type="button" data-quick="' + p.id + '">' +
          '<img ' + lazyAttrs(p.image, escapeHtml(p.name), 76, 95) + ">" +
          "<span>" +
            '<span class="search-result__cat">' + escapeHtml(p.category) + "</span>" +
            '<span class="search-result__name">' + escapeHtml(p.name) + "</span>" +
            '<span class="search-result__price">' + formatPrice(p.price) + "</span>" +
          "</span>" +
        "</button></li>"
      );
    }).join("");
  }

  /* 7. Cart ============================================================== */

  function cartKey(item) {
    return item.id + "|" + item.size + "|" + item.color;
  }

  function addToCart(id, size, color, qty) {
    var product = getProduct(id);
    if (!product) return;

    var item = {
      id: id,
      size: size || "M",
      color: color || (product.colors[0] ? product.colors[0].name : "Default"),
      qty: clampQty(qty || 1)
    };

    var existing = null;
    for (var i = 0; i < state.cart.length; i++) {
      if (cartKey(state.cart[i]) === cartKey(item)) { existing = state.cart[i]; break; }
    }

    if (existing) {
      existing.qty = clampQty(existing.qty + item.qty);
    } else {
      state.cart.push(item);
    }

    saveCart();
    updateCart();
    showToast(product.name + " added to bag");
  }

  function removeFromCart(index) {
    if (index < 0 || index >= state.cart.length) return;
    var removed = state.cart.splice(index, 1)[0];
    saveCart();
    updateCart();
    var product = getProduct(removed.id);
    showToast((product ? product.name : "Item") + " removed");
  }

  function setCartQty(index, qty) {
    if (index < 0 || index >= state.cart.length) return;
    state.cart[index].qty = clampQty(qty);
    saveCart();
    updateCart();
  }

  function cartTotals() {
    var subtotal = 0;
    var count = 0;
    state.cart.forEach(function (item) {
      var product = getProduct(item.id);
      if (!product) return;
      subtotal += product.price * item.qty;
      count += item.qty;
    });
    var shipping = subtotal === 0 || subtotal >= CONFIG.freeShippingOver ? 0 : CONFIG.shippingFee;
    return { subtotal: subtotal, shipping: shipping, total: subtotal + shipping, count: count };
  }

  function updateCartCount() {
    var totals = cartTotals();
    ["#cartCount"].forEach(function (sel) {
      var el = $(sel);
      if (!el) return;
      el.textContent = totals.count;
      el.hidden = totals.count === 0;
    });
    var drawerCount = $("#drawerCartCount");
    if (drawerCount) drawerCount.textContent = totals.count ? "(" + totals.count + ")" : "";
  }

  function updateCart() {
    var list = $("#cartItems");
    if (list) {
      list.innerHTML = state.cart.map(function (item, index) {
        var product = getProduct(item.id);
        if (!product) return "";
        return (
          '<li class="cart-item">' +
            '<div class="cart-item__media"><img ' +
              lazyAttrs(product.image, escapeHtml(product.name), 82, 102) + "></div>" +
            "<div>" +
              '<h3 class="cart-item__name">' + escapeHtml(product.name) + "</h3>" +
              '<p class="cart-item__variant">' + escapeHtml(item.size) + " · " + escapeHtml(item.color) + "</p>" +
              '<div class="cart-item__row">' +
                '<div class="qty">' +
                  '<button class="qty__btn" type="button" data-cart-dec="' + index + '" aria-label="Decrease quantity of ' + escapeHtml(product.name) + '">' +
                    '<svg class="icon icon--sm" aria-hidden="true"><use href="#i-minus"></use></svg></button>' +
                  '<input class="qty__value" type="number" min="1" max="' + CONFIG.maxQty + '" value="' + item.qty +
                    '" data-cart-input="' + index + '" aria-label="Quantity of ' + escapeHtml(product.name) + '">' +
                  '<button class="qty__btn" type="button" data-cart-inc="' + index + '" aria-label="Increase quantity of ' + escapeHtml(product.name) + '">' +
                    '<svg class="icon icon--sm" aria-hidden="true"><use href="#i-plus"></use></svg></button>' +
                "</div>" +
                '<p class="cart-item__price">' + formatPrice(product.price * item.qty) + "</p>" +
              "</div>" +
              '<div class="cart-item__row">' +
                '<button class="cart-item__remove" type="button" data-cart-remove="' + index + '">' +
                  '<svg class="icon icon--sm" aria-hidden="true"><use href="#i-trash"></use></svg> Remove</button>' +
              "</div>" +
            "</div>" +
          "</li>"
        );
      }).join("");
    }

    var empty = $("#cartEmpty");
    if (empty) empty.hidden = state.cart.length !== 0;

    var summary = $("#cartSummary");
    if (summary) summary.hidden = state.cart.length === 0;

    var totals = cartTotals();
    var subtotalEl = $("#cartSubtotal");
    var shippingEl = $("#cartShipping");
    var totalEl = $("#cartTotal");
    var noteEl = $("#cartShippingNote");
    if (subtotalEl) subtotalEl.textContent = formatPrice(totals.subtotal);
    if (shippingEl) shippingEl.textContent = totals.shipping === 0 ? "Free" : formatPrice(totals.shipping);
    if (totalEl) totalEl.textContent = formatPrice(totals.total);
    if (noteEl) {
      noteEl.textContent = totals.shipping === 0
        ? "You have unlocked free shipping."
        : "Add " + formatPrice(CONFIG.freeShippingOver - totals.subtotal) + " more for free shipping.";
    }

    updateCartCount();
  }

  /* 8. Wishlist ========================================================== */

  function addToWishlist(id) {
    if (isWishlisted(id)) return;
    state.wishlist.push(id);
    saveWishlist();
    updateWishlistCount();
    updateWishlistButtons(id);
    var product = getProduct(id);
    showToast((product ? product.name : "Item") + " saved to wishlist");
  }

  function removeFromWishlist(id) {
    var index = state.wishlist.indexOf(id);
    if (index === -1) return;
    state.wishlist.splice(index, 1);
    saveWishlist();
    updateWishlistCount();
    updateWishlistButtons(id);
    var product = getProduct(id);
    showToast((product ? product.name : "Item") + " removed from wishlist");
  }

  function toggleWishlist(id) {
    if (isWishlisted(id)) removeFromWishlist(id);
    else addToWishlist(id);
    renderWishlist();
  }

  function updateWishlistButtons(id) {
    $$('[data-wish="' + id + '"]').forEach(function (btn) {
      var active = isWishlisted(id);
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      var use = btn.querySelector("use");
      if (use) use.setAttribute("href", active ? "#i-heart-fill" : "#i-heart");
      var product = getProduct(id);
      if (product) {
        btn.setAttribute("aria-label",
          (active ? "Remove from wishlist: " : "Add to wishlist: ") + product.name);
      }
    });

    var modalBtn = $("#modalWishlist");
    if (modalBtn && state.modalProduct) {
      var wished = isWishlisted(state.modalProduct);
      modalBtn.textContent = wished ? "Remove from Wishlist" : "Add to Wishlist";
    }
  }

  function updateWishlistCount() {
    var el = $("#wishlistCount");
    if (el) {
      el.textContent = state.wishlist.length;
      el.hidden = state.wishlist.length === 0;
    }
    var drawerCount = $("#drawerWishCount");
    if (drawerCount) {
      drawerCount.textContent = state.wishlist.length ? "(" + state.wishlist.length + ")" : "";
    }
  }

  function renderWishlist() {
    var list = $("#wishlistItems");
    if (!list) return;

    list.innerHTML = state.wishlist.map(function (id) {
      var product = getProduct(id);
      if (!product) return "";
      return (
        '<li class="cart-item">' +
          '<div class="cart-item__media"><img ' +
            lazyAttrs(product.image, escapeHtml(product.name), 82, 102) + "></div>" +
          "<div>" +
            '<h3 class="cart-item__name">' + escapeHtml(product.name) + "</h3>" +
            '<p class="cart-item__variant">' + escapeHtml(product.category) + "</p>" +
            '<div class="cart-item__row">' +
              '<p class="cart-item__price">' + formatPrice(product.price) + "</p>" +
              '<button class="btn btn--sm" type="button" data-wish-add-cart="' + product.id + '">Add to Bag</button>' +
            "</div>" +
            '<div class="cart-item__row">' +
              '<button class="cart-item__remove" type="button" data-wish-remove="' + product.id + '">' +
                '<svg class="icon icon--sm" aria-hidden="true"><use href="#i-trash"></use></svg> Remove</button>' +
            "</div>" +
          "</div>" +
        "</li>"
      );
    }).join("");

    var empty = $("#wishlistEmpty");
    if (empty) empty.hidden = state.wishlist.length !== 0;
    var foot = $("#wishlistFoot");
    if (foot) foot.hidden = state.wishlist.length === 0;

    updateWishlistCount();
  }

  /* 9. Product modal ===================================================== */

  function openProductModal(id) {
    var product = getProduct(id);
    if (!product) return;
    state.modalProduct = product;

    var image = $("#modalImage");
    if (image) {
      image.src = product.image;
      image.alt = product.name;
    }

    $("#modalCategory").textContent = product.category;
    $("#modalProductName").textContent = product.name;
    $("#modalPrice").textContent =
      (product.oldPrice ? formatPrice(product.oldPrice) + " " : "") + formatPrice(product.price);
    $("#modalDescription").textContent = product.description;
    $("#modalRating").innerHTML = ratingMarkup(product.rating, product.reviews, true);

    renderModalSizes(product);
    renderModalColors(product);

    var qtyInput = $("#modalQtyValue");
    if (qtyInput) qtyInput.value = 1;

    updateWishlistButtons(product.id);

    openOverlay("productModal");
  }

  function closeProductModal() {
    closeOverlay("productModal");
    state.modalProduct = null;
  }

  function renderModalSizes(product) {
    var wrap = $("#modalSizes");
    if (!wrap) return;
    var available = product.sizes || SIZES;
    wrap.innerHTML = available.map(function (size) {
      return '<button class="size-btn' + (size === "M" ? " is-active" : "") +
        '" type="button" data-size="' + size + '" aria-pressed="' +
        (size === "M") + '">' + size + "</button>";
    }).join("");
    $("#modalSizeSelected").textContent = "M";
  }

  function renderModalColors(product) {
    var wrap = $("#modalColors");
    if (!wrap) return;
    wrap.innerHTML = (product.colors || []).map(function (color, i) {
      return '<button class="color-btn' + (i === 0 ? " is-active" : "") +
        '" type="button" data-color="' + escapeHtml(color.name) + '" aria-pressed="' + (i === 0) + '">' +
        '<span class="color-swatch" style="background:' + color.hex + '"></span>' +
        escapeHtml(color.name) + "</button>";
    }).join("");
    $("#modalColorSelected").textContent = product.colors[0] ? product.colors[0].name : "";
  }

  function currentSize() {
    var active = $("#modalSizes .size-btn.is-active");
    return active ? active.getAttribute("data-size") : "M";
  }

  function currentColor() {
    var active = $("#modalColors .color-btn.is-active");
    return active ? active.getAttribute("data-color") : "";
  }

  /* 10. Overlays ========================================================= */

  var openOverlays = [];

  /* Guards against a quick open → close (or close → open) racing the
     CSS transition: every state change bumps the token, so stale timeouts
     and stale animation frames are ignored. */
  function bumpToken(el) {
    el.__token = (el.__token || 0) + 1;
    return el.__token;
  }

  function openOverlay(id) {
    var el = $("#" + id);
    if (!el) return;
    if (openOverlays.indexOf(id) !== -1) return;

    if (!openOverlays.length) state.lastFocused = document.activeElement;

    el.hidden = false;
    var token = bumpToken(el);

    /* next frame so the transition runs */
    requestAnimationFrame(function () {
      if (el.__token === token) el.classList.add("is-open");
    });

    openOverlays.push(id);
    document.body.classList.add("is-locked");

    var trigger = $('[aria-controls="' + id + '"]');
    if (trigger) trigger.setAttribute("aria-expanded", "true");

    var focusTarget = el.querySelector("[data-autofocus]") ||
      el.querySelector("input:not([type=hidden]), button:not(.modal__close)");
    if (focusTarget) setTimeout(function () {
      if (el.__token === token && !el.hidden) focusTarget.focus();
    }, 60);
  }

  function closeOverlay(id) {
    var el = $("#" + id);
    if (!el || el.hidden) return;

    if (id === "productModal") state.modalProduct = null;

    var token = bumpToken(el);
    el.classList.remove("is-open");
    openOverlays = openOverlays.filter(function (item) { return item !== id; });

    var trigger = $('[aria-controls="' + id + '"]');
    if (trigger) trigger.setAttribute("aria-expanded", "false");

    if (!openOverlays.length) {
      document.body.classList.remove("is-locked");
      if (state.lastFocused && typeof state.lastFocused.focus === "function") {
        state.lastFocused.focus();
      }
    }

    setTimeout(function () {
      if (el.__token === token && !el.classList.contains("is-open")) el.hidden = true;
    }, 380);
  }

  function closeTopOverlay() {
    if (openOverlays.length) closeOverlay(openOverlays[openOverlays.length - 1]);
  }

  function openCart() { openOverlay("cartDrawer"); }
  function closeCart() { closeOverlay("cartDrawer"); }
  function openMobileMenu() { openOverlay("mobileMenu"); }
  function closeMobileMenu() { closeOverlay("mobileMenu"); }
  function openSearch() {
    renderSearchResults($("#searchInput") ? $("#searchInput").value : "");
    openOverlay("searchOverlay");
  }
  function closeSearch() { closeOverlay("searchOverlay"); }

  /* 11. Navigation & smooth scroll ======================================= */

  function headerOffset() {
    var header = $("#siteHeader");
    return header ? header.offsetHeight : 80;
  }

  function scrollToTarget(target) {
    var top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset() - 8;
    window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
  }

  function initScrollLinks() {
    document.addEventListener("click", function (event) {
      var link = event.target.closest("a[data-scroll]");
      if (!link) return;

      var hash = link.getAttribute("href") || "";
      if (hash.charAt(0) !== "#" || hash.length < 2) return;

      var target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();

      var filter = link.getAttribute("data-filter");
      if (filter) applyFilter(filter);

      // close any open drawer so the destination is visible
      while (openOverlays.length) closeOverlay(openOverlays[openOverlays.length - 1]);

      if (history.replaceState) history.replaceState(null, "", hash);
      scrollToTarget(target);
    });
  }

  /* 12. Misc ============================================================= */

  function initStickyHeader() {
    var header = $("#siteHeader");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.pageYOffset > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initReveal() {
    var items = $$(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    items.forEach(function (item) { observer.observe(item); });
  }

  function initNewsletter() {
    var form = $("#newsletterForm");
    var message = $("#newsletterMessage");
    if (!form || !message) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = $("#newsletterEmail");
      var value = (input.value || "").trim();

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        message.textContent = "Please enter a valid email address.";
        input.focus();
        return;
      }

      message.textContent = "Thank you — you're on the list.";
      input.value = "";
      showToast("Subscribed to the newsletter");
    });
  }

  function initComingSoon() {
    document.addEventListener("click", function (event) {
      var el = event.target.closest("[data-coming]");
      if (!el) return;
      event.preventDefault();
      showToast(el.getAttribute("data-coming") + " — page coming soon");
    });
  }

  function initGlobalEvents() {
    // Buttons
    $("#burgerBtn") && $("#burgerBtn").addEventListener("click", openMobileMenu);
    $("#cartBtn") && $("#cartBtn").addEventListener("click", openCart);
    $("#wishlistBtn") && $("#wishlistBtn").addEventListener("click", function () {
      renderWishlist();
      openOverlay("wishlistDrawer");
    });
    $("#searchBtn") && $("#searchBtn").addEventListener("click", openSearch);
    $("#checkoutBtn") && $("#checkoutBtn").addEventListener("click", function () {
      closeCart();
      openOverlay("checkoutNotice");
    });

    var searchForm = $("#searchForm");
    if (searchForm) {
      searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        renderSearchResults($("#searchInput").value);
      });
      $("#searchInput").addEventListener("input", function (event) {
        renderSearchResults(event.target.value);
      });
    }

    // Close controls are handled by the delegated listener below
    // so that both static and dynamically rendered buttons work.

    // Escape closes the top-most overlay; Tab stays trapped inside it
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && openOverlays.length) {
        closeTopOverlay();
        return;
      }

      if (event.key !== "Tab" || !openOverlays.length) return;

      var overlay = $("#" + openOverlays[openOverlays.length - 1]);
      if (!overlay) return;

      var focusables = $$(
        'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
        overlay
      ).filter(function (el) { return el.offsetParent !== null; });

      if (!focusables.length) return;

      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (!overlay.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    // Delegated actions
    document.addEventListener("click", function (event) {
      var t = event.target;

      var closeBtn = t.closest("[data-close]");
      if (closeBtn && closeBtn.closest(".overlay")) {
        closeOverlay(closeBtn.closest(".overlay").id);
        return;
      }

      var quick = t.closest("[data-quick]");
      if (quick) {
        openProductModal(parseInt(quick.getAttribute("data-quick"), 10));
        return;
      }

      var wish = t.closest("[data-wish]");
      if (wish) {
        toggleWishlist(parseInt(wish.getAttribute("data-wish"), 10));
        return;
      }

      var inc = t.closest("[data-cart-inc]");
      if (inc) {
        var i = parseInt(inc.getAttribute("data-cart-inc"), 10);
        setCartQty(i, state.cart[i].qty + 1);
        return;
      }

      var dec = t.closest("[data-cart-dec]");
      if (dec) {
        var j = parseInt(dec.getAttribute("data-cart-dec"), 10);
        if (state.cart[j].qty <= 1) removeFromCart(j);
        else setCartQty(j, state.cart[j].qty - 1);
        return;
      }

      var rm = t.closest("[data-cart-remove]");
      if (rm) {
        removeFromCart(parseInt(rm.getAttribute("data-cart-remove"), 10));
        return;
      }

      var wishRm = t.closest("[data-wish-remove]");
      if (wishRm) {
        removeFromWishlist(parseInt(wishRm.getAttribute("data-wish-remove"), 10));
        renderWishlist();
        return;
      }

      var wishAdd = t.closest("[data-wish-add-cart]");
      if (wishAdd) {
        addToCart(parseInt(wishAdd.getAttribute("data-wish-add-cart"), 10));
        return;
      }

      var size = t.closest("[data-size]");
      if (size) {
        $$("#modalSizes .size-btn").forEach(function (b) {
          b.classList.toggle("is-active", b === size);
          b.setAttribute("aria-pressed", b === size ? "true" : "false");
        });
        $("#modalSizeSelected").textContent = size.getAttribute("data-size");
        return;
      }

      var color = t.closest("[data-color]");
      if (color) {
        $$("#modalColors .color-btn").forEach(function (b) {
          b.classList.toggle("is-active", b === color);
          b.setAttribute("aria-pressed", b === color ? "true" : "false");
        });
        $("#modalColorSelected").textContent = color.getAttribute("data-color");
        return;
      }

      var qtyBtn = t.closest("[data-qty]");
      if (qtyBtn) {
        var input = $("#modalQtyValue");
        if (input) input.value = clampQty(parseInt(input.value, 10) + parseInt(qtyBtn.getAttribute("data-qty"), 10));
        return;
      }

      var chip = t.closest(".filter-chip");
      if (chip) {
        applyFilter(chip.getAttribute("data-filter"));
      }
    });

    // Quantity inputs inside the cart drawer
    document.addEventListener("change", function (event) {
      var input = event.target.closest("[data-cart-input]");
      if (input) {
        setCartQty(parseInt(input.getAttribute("data-cart-input"), 10), input.value);
      }
    });

    // Wishlist "add all"
    var addAll = $("#wishlistAddAllBtn");
    if (addAll) {
      addAll.addEventListener("click", function () {
        if (!state.wishlist.length) return;
        state.wishlist.forEach(function (id) { addToCart(id); });
        showToast("Wishlist added to bag");
      });
    }

    // Product modal actions
    var modalAdd = $("#modalAddToCart");
    if (modalAdd) {
      modalAdd.addEventListener("click", function () {
        if (!state.modalProduct) return;
        var qty = parseInt($("#modalQtyValue").value, 10);
        addToCart(state.modalProduct.id, currentSize(), currentColor(), qty);
        closeProductModal();
        openCart();
      });
    }

    var modalWish = $("#modalWishlist");
    if (modalWish) {
      modalWish.addEventListener("click", function () {
        if (!state.modalProduct) return;
        toggleWishlist(state.modalProduct.id);
        renderWishlist();
      });
    }
  }

  /* 13. Boot ============================================================= */

  function init() {
    loadCart();
    loadWishlist();

    renderProducts();
    updateCart();
    renderWishlist();
    updateWishlistCount();

    initScrollLinks();
    initStickyHeader();
    initReveal();
    initNewsletter();
    initComingSoon();
    initGlobalEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
