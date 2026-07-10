/* Sterling Kart — Vanilla JS */
(() => {
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const inr = n => "₹" + n.toLocaleString("en-IN");

  /* ---------- Product data with categories ---------- */
  const allProducts = [
    { name: "Aurea Solitaire Ring", desc: "18k gold · 0.5 ct VVS diamond", price: 184000, old: 215000, img: "ring.jpg", rating: 4.9, reviews: 412, tag: "Trending", category: "ring" },
    { name: "Perla Pearl Drop", desc: "Akoya pearl · 18k gold chain", price: 89500, img: "necklace.jpg", rating: 4.8, reviews: 286, tag: "Hot", category: "necklace" },
    { name: "Étoile Tennis Bracelet", desc: "Pavé diamonds · 18k yellow gold", price: 124000, img: "bracelet.jpg", rating: 4.9, reviews: 198, tag: "Trending", category: "bracelet" },
    { name: "Mehr Diamond Earring", desc: "Vintage motif · ethically sourced", price: 67500, img: "earring.jpg", rating: 4.7, reviews: 154, tag: "New", category: "earring" },
    { name: "Crystal Solitaire Studs", desc: "0.3 ct each · 4-prong setting", price: 42500, old: 49900, img: "studs.jpg", rating: 4.9, reviews: 521, tag: "Best", category: "earring" },
    { name: "Lumière Silver Pendant", desc: "925 silver · lab-grown diamond", price: 12999, img: "pendant.jpg", rating: 4.8, reviews: 387, tag: "Hot", category: "necklace" },
    { name: "Kundan Bridal Choker", desc: "Polki diamonds · 22k gold plate", price: 248000, img: "kundan.jpg", rating: 4.9, reviews: 612, rank: 1, category: "necklace" },
    { name: "Solitaire Engagement Ring", desc: "1 ct VVS · platinum band", price: 324000, img: "ring.jpg", rating: 5.0, reviews: 489, rank: 2, category: "ring" },
    { name: "Heritage Polki Earrings", desc: "Uncut diamonds · pearl drop", price: 156000, img: "earring.jpg", rating: 4.9, reviews: 358, rank: 3, category: "earring" },
    { name: "Mens Signet Ring", desc: "22k gold · onyx inlay", price: 98000, img: "mens-ring.jpg", rating: 4.8, reviews: 224, rank: 4, category: "ring" },
  ];

  const trending = allProducts.filter(p => p.tag);
  const bestSellers = allProducts.filter(p => p.rank);

  const cardHTML = (p, i, opts = {}) => `
    <article class="product" data-id="${p.name.replace(/\s+/g,'-')}" data-price="${p.price}" data-category="${p.category || 'ring'}">
      <div class="product-media">
        ${opts.rank ? `<div class="rank-badge">${p.rank}</div>` : (p.tag ? `<span class="tag-pill">${p.tag}</span>` : "")}
        <button class="wish-btn" aria-label="Wishlist"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></button>
        <button class="quick-view" aria-label="Quick view"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/></svg></button>
        <img src="assets/${p.img}" alt="${p.name}" loading="lazy" width="300" height="300" />
        <span class="zoom-hint">Zoom</span>
        <button class="bag-pill">Add to Bag +</button>
      </div>
      <div class="product-info">
        <div class="p-rating"><span class="stars">${"★".repeat(Math.round(p.rating))}${"☆".repeat(5-Math.round(p.rating))}</span> ${p.rating.toFixed(1)} (${p.reviews})</div>
        <h3 class="p-name">${p.name}</h3>
        <p class="p-desc">${p.desc}</p>
        <div class="p-price">${inr(p.price)} ${p.old ? `<s>${inr(p.old)}</s>` : ""}</div>
      </div>
    </article>`;

  $("#trendingTrack").innerHTML = trending.map((p, i) => cardHTML(p, i)).join("");
  $("#bestSellersGrid").innerHTML = bestSellers.map((p, i) => cardHTML(p, i, { rank: true })).join("");
  /* mark all product cards as reveal */
  $$("#trendingTrack .product, #bestSellersGrid .product").forEach((el, i) => { el.classList.add("reveal"); el.setAttribute("data-reveal", ""); el.style.setProperty("--d", (i*120)+"ms"); });

  /* ---------- Navbar ---------- */
  const nav = $("#navbar");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Back to Top ---------- */
  const backToTop = $("#backToTop");
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 600);
  }, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const burger = $("#hamburger"), links = $("#navLinks");
  burger.addEventListener("click", () => { 
    burger.classList.toggle("active"); 
    links.classList.toggle("open"); 
    const isOpen = burger.classList.contains("active");
    burger.setAttribute("aria-expanded", isOpen); 
    document.body.style.overflow = isOpen ? "hidden" : "";
  });
  $$("#navLinks a").forEach(a => a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = $(href);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
    burger.classList.remove("active"); links.classList.remove("open"); 
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }));

  const sections = $$("section[id]");
  const navLinks = $$(".nav-links a");
  const highlightNav = () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(sec => {
      const top = sec.offsetTop, height = sec.offsetHeight, id = sec.getAttribute("id");
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + id);
        });
      }
    });
  };
  window.addEventListener("scroll", highlightNav, { passive: true });
  highlightNav();

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const d = e.target.dataset.delay || 0;
        e.target.style.setProperty("--d", d + "ms");
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
  $$("[data-reveal], .reveal").forEach(el => io.observe(el));

  /* ---------- Carousel ---------- */
  const track = $("#trendingTrack");
  $$(".carousel-nav .round-btn").forEach(b => b.addEventListener("click", () => {
    track.scrollBy({ left: parseInt(b.dataset.dir) * 340, behavior: "smooth" });
  }));

  /* ---------- Wishlist + Bag + Cart ---------- */
  const toast = $("#toast");
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg; toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  };

  let wishlist = JSON.parse(localStorage.getItem("sk-wish") || "[]");
  const saveWish = () => localStorage.setItem("sk-wish", JSON.stringify(wishlist));
  
  const updateWishlistUI = () => {
    const count = wishlist.length;
    const badge = $(".wishlist-count") || null;
    if (badge) badge.textContent = count;
  };

  const openWishlistModal = () => {
    const modal = $("#wishlistModal");
    const container = $("#wishlistItems");
    if (wishlist.length === 0) {
      container.innerHTML = '<p class="wishlist-empty">Your wishlist is empty</p>';
    } else {
      container.innerHTML = wishlist.map((item, i) => `
        <div class="wishlist-item">
          <img class="wishlist-item-img" src="assets/${item.img}" alt="${item.name}" />
          <div class="wishlist-item-info">
            <div class="wishlist-item-name">${item.name}</div>
            <div class="wishlist-item-desc">${item.desc}</div>
            <div class="wishlist-item-price">${inr(item.price)}</div>
            <div class="wishlist-item-remove" data-idx="${i}">Remove</div>
          </div>
        </div>`).join("");
    }
    modal.classList.add("open");
  };

  $$(".wish-btn").forEach(btn => {
    const id = btn.closest(".product").dataset.id;
    if (wishlist.some(w => w.id === id)) btn.classList.add("active");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const product = btn.closest(".product");
      const item = { id, name: product.querySelector(".p-name").textContent, desc: product.querySelector(".p-desc").textContent, price: parseInt(product.dataset.price), img: product.querySelector("img").src.split("/").pop() };
      btn.classList.toggle("active");
      if (btn.classList.contains("active")) { 
        wishlist.push(item); 
        showToast("Added to wishlist ♡"); 
      } else { 
        wishlist = wishlist.filter(w => w.id !== id); 
        showToast("Removed from wishlist"); 
      }
      saveWish();
    });
  });

  $(".icon-btn[aria-label='Wishlist']").addEventListener("click", openWishlistModal);
  $(".wishlist-close").addEventListener("click", () => $("#wishlistModal").classList.remove("open"));
  $("#wishlistModal").addEventListener("click", (e) => { if (e.target.id === "wishlistModal") $("#wishlistModal").classList.remove("open"); });
  $("#wishlistItems").addEventListener("click", (e) => {
    if (e.target.classList.contains("wishlist-item-remove")) {
      wishlist.splice(parseInt(e.target.dataset.idx), 1);
      saveWish(); openWishlistModal(); showToast("Removed from wishlist");
    }
  });

/* Cart */
  let cart = JSON.parse(localStorage.getItem("sk-cart") || "[]");
  const cartDrawer = $("#cartDrawer");
  const cartItemsEl = $("#cartItems");
  const cartTotalEl = $("#cartTotal");
  let bagCount = 0;

  const saveCart = () => localStorage.setItem("sk-cart", JSON.stringify(cart));
  const updateCartUI = () => {
    bagCount = cart.reduce((sum, item) => sum + item.qty, 0);
    $("#bagCount").textContent = bagCount;
    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p class="cart-empty">Your bag is empty</p>';
      cartTotalEl.textContent = "₹0";
    } else {
      const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
      cartTotalEl.textContent = inr(total);
      cartItemsEl.innerHTML = cart.map((item, i) => `
        <div class="cart-item">
          <img class="cart-item-img" src="assets/${item.img}" alt="${item.name}" />
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-desc">${item.desc}</div>
            <div class="cart-item-price">${inr(item.price)}</div>
            <div class="qty-controls">
              <button class="qty-btn qty-minus" data-idx="${i}">−</button>
              <span class="cart-item-qty">Qty: ${item.qty}</span>
              <button class="qty-btn qty-plus" data-idx="${i}">+</button>
            </div>
            <div class="cart-item-remove" data-idx="${i}">Remove</div>
          </div>
        </div>`).join("");
    }
  };
  updateCartUI();

  $(".bag-btn").addEventListener("click", () => cartDrawer.classList.add("open"));
  $(".cart-close").addEventListener("click", () => cartDrawer.classList.remove("open"));
  cartDrawer.addEventListener("click", (e) => { if (e.target === cartDrawer) cartDrawer.classList.remove("open"); });
  cartItemsEl.addEventListener("click", (e) => {
    if (e.target.classList.contains("cart-item-remove")) {
      cart.splice(parseInt(e.target.dataset.idx), 1);
      saveCart(); updateCartUI();
      showToast("Item removed");
    }
    if (e.target.classList.contains("qty-plus")) {
      const idx = parseInt(e.target.dataset.idx);
      cart[idx].qty++;
      saveCart(); updateCartUI();
    }
    if (e.target.classList.contains("qty-minus")) {
      const idx = parseInt(e.target.dataset.idx);
      if (cart[idx].qty > 1) {
        cart[idx].qty--;
      } else {
        cart.splice(idx, 1);
      }
      saveCart(); updateCartUI();
    }
  });

  $$(".bag-pill").forEach(b => b.addEventListener("click", (e) => {
    const p = e.target.closest(".product");
    const item = { name: p.querySelector(".p-name").textContent, desc: p.querySelector(".p-desc").textContent, price: parseInt(p.dataset.price || 0), img: p.querySelector("img").src.split("/").pop(), qty: 1 };
    const existing = cart.find(c => c.name === item.name);
    if (existing) { existing.qty++; }
    else { cart.push(item); }
    saveCart(); updateCartUI();
    $("#bagCount").animate([{transform:"scale(1)"},{transform:"scale(1.6)"},{transform:"scale(1)"}],{duration:400});
    showToast("Added to bag ✦");
  }));

  /* ---------- Search Modal ---------- */
  const searchModal = $("#searchModal");
  const searchInput = $("#searchInput");
  const searchResults = $("#searchResults");
  let searchCategory = "all";

  $(".icon-btn[aria-label='Search']").addEventListener("click", () => searchModal.classList.add("open"));
  $(".search-close").addEventListener("click", () => searchModal.classList.remove("open"));
  searchModal.addEventListener("click", (e) => { if (e.target === searchModal) searchModal.classList.remove("open"); });

  const performSearch = (query) => {
    const q = query.toLowerCase().trim();
    let filtered = allProducts;
    if (searchCategory !== "all") filtered = filtered.filter(p => p.category === searchCategory);
    if (q) filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
    
    if (filtered.length === 0) {
      searchResults.innerHTML = '<p class="search-hint">No products found. Try a different search.</p>';
    } else {
      searchResults.innerHTML = filtered.map(p => `
        <div class="search-result-item" data-name="${p.name}">
          <img class="search-result-img" src="assets/${p.img}" alt="${p.name}" />
          <div class="search-result-info">
            <div class="search-result-name">${p.name}</div>
            <div class="search-result-price">${inr(p.price)}</div>
          </div>
        </div>`).join("");
    }
  };

  searchInput.addEventListener("input", (e) => performSearch(e.target.value));
  searchResults.addEventListener("click", (e) => {
    const item = e.target.closest(".search-result-item");
    if (item) {
      searchModal.classList.remove("open");
      showToast(`Added ${item.dataset.name} to bag`);
    }
  });

  $$(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      searchCategory = btn.dataset.category;
      performSearch(searchInput.value);
    });
  });

  /* ---------- Countdown (ends 5 days from first visit) ---------- */
  let end = parseInt(localStorage.getItem("sk-cdEnd") || "0");
  if (!end || end < Date.now()) { end = Date.now() + 5*24*60*60*1000; localStorage.setItem("sk-cdEnd", end); }
  const cd = $("#countdown");
  const dEl = $("[data-d]", cd), hEl = $("[data-h]", cd), mEl = $("[data-m]", cd), sEl = $("[data-s]", cd);
  const pad = n => String(Math.max(0,n)).padStart(2,"0");
  const tick = () => {
    const t = end - Date.now();
    if (t <= 0) { dEl.textContent=hEl.textContent=mEl.textContent=sEl.textContent="00"; return; }
    dEl.textContent = pad(Math.floor(t/86400000));
    hEl.textContent = pad(Math.floor(t/3600000)%24);
    mEl.textContent = pad(Math.floor(t/60000)%60);
    sEl.textContent = pad(Math.floor(t/1000)%60);
  };
  tick(); setInterval(tick, 1000);

  /* ---------- Newsletter ---------- */
  $("#nlForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = e.target.querySelector("input").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast("Please enter a valid email"); return; }
    e.target.reset();
    showToast("Welcome to the house ✦");
  });

  /* ---------- Hero parallax ---------- */
  const heroImg = $("#heroImg");
  const hero = $(".hero");
  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left)/r.width - .5;
    const y = (e.clientY - r.top)/r.height - .5;
    heroImg.style.transform = `scale(1.06) translate(${x*-18}px, ${y*-18}px)`;
  });
  hero.addEventListener("mouseleave", () => heroImg.style.transform = "");

  /* ---------- Count-up ---------- */
  const cu = $("#countUp");
  const cuTarget = 230;
  const cuObs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      cuObs.disconnect();
      const start = performance.now(), dur = 1800;
      const step = (t) => {
        const p = Math.min(1, (t-start)/dur);
        const eased = 1 - Math.pow(1-p, 3);
        cu.textContent = Math.floor(eased*cuTarget);
        if (p<1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  cuObs.observe(cu);
})();
