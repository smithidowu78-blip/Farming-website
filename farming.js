// ==========================================
// KUDZEZ OLD TOWN FARM - COMPLETE JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // ------------------------------------------
    // HELPERS
    // ------------------------------------------
    function formatNaira(amount) {
        return "₦" + Number(amount || 0).toLocaleString("en-NG");
    }

    const toastEl = document.getElementById("toast");
    let toastTimer;

    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove("show");
        }, 3200);
    }

    // ------------------------------------------
    // 1. HEADER, SCROLL PROGRESS & BACK TO TOP
    // ------------------------------------------
    const siteHeader = document.getElementById("siteHeader");
    const scrollProgress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");
    const sections = document.querySelectorAll("main section[id]");
    const navAnchors = document.querySelectorAll(".nav-links a");

    function handleScroll() {
        const scrollTop = window.scrollY;
        const docHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        if (siteHeader) {
            siteHeader.classList.toggle("scrolled", scrollTop > 40);
        }

        if (scrollProgress && docHeight > 0) {
            scrollProgress.style.width =
                Math.min((scrollTop / docHeight) * 100, 100) + "%";
        }

        if (backToTop) {
            backToTop.classList.toggle("show", scrollTop > 420);
        }

        let currentId = "home";
        sections.forEach(section => {
            if (scrollTop >= section.offsetTop - 160) {
                currentId = section.id;
            }
        });

        navAnchors.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentId
            );
        });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });
        });
    }

    // ------------------------------------------
    // 2. MOBILE NAVIGATION
    // ------------------------------------------
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    function closeMobileMenu() {
        if (!navLinks || !menuToggle) return;
        navLinks.classList.remove("mobile-open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("mobile-open");
            menuToggle.classList.toggle("open", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMobileMenu);
        });

        document.addEventListener("click", event => {
            if (
                navLinks.classList.contains("mobile-open") &&
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMobileMenu();
            }
        });
    }

    // ------------------------------------------
    // 3. HERO SLIDESHOW
    // ------------------------------------------
    const heroSlides = document.querySelectorAll(".hero-slide");
    const heroDots = document.querySelectorAll(".hero-dot");
    const heroPrev = document.getElementById("heroPrev");
    const heroNext = document.getElementById("heroNext");
    const heroSection = document.querySelector(".hero");
    let currentSlide = 0;
    let slideInterval;

    function goToSlide(index) {
        if (!heroSlides.length) return;
        currentSlide = (index + heroSlides.length) % heroSlides.length;

        heroSlides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });
        heroDots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });
    }

    function startSlideshow() {
        if (prefersReducedMotion || heroSlides.length < 2) return;
        clearInterval(slideInterval);
        slideInterval = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 6000);
    }

    function stopSlideshow() {
        clearInterval(slideInterval);
    }

    if (heroNext) {
        heroNext.addEventListener("click", () => {
            goToSlide(currentSlide + 1);
            startSlideshow();
        });
    }

    if (heroPrev) {
        heroPrev.addEventListener("click", () => {
            goToSlide(currentSlide - 1);
            startSlideshow();
        });
    }

    heroDots.forEach(dot => {
        dot.addEventListener("click", () => {
            goToSlide(Number(dot.dataset.slide));
            startSlideshow();
        });
    });

    if (heroSection) {
        heroSection.addEventListener("mouseenter", stopSlideshow);
        heroSection.addEventListener("mouseleave", startSlideshow);
    }

    startSlideshow();

    // ------------------------------------------
    // 4. SCROLL REVEAL ANIMATIONS
    // ------------------------------------------
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && !prefersReducedMotion) {
        const revealObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add("show"));
    }

    // ------------------------------------------
    // 5. ANIMATED STATISTICS COUNTERS
    // ------------------------------------------
    const counters = document.querySelectorAll("[data-count]");

    if ("IntersectionObserver" in window && !prefersReducedMotion) {
        const counterObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    const target = Number(el.dataset.count);
                    if (!Number.isFinite(target)) return;

                    const duration = 1800;
                    const startTime = performance.now();

                    function step(now) {
                        const progress = Math.min((now - startTime) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        el.textContent = Math.floor(target * eased).toLocaleString();
                        if (progress < 1) {
                            requestAnimationFrame(step);
                        } else {
                            el.textContent = target.toLocaleString();
                        }
                    }

                    requestAnimationFrame(step);
                    counterObserver.unobserve(el);
                });
            },
            { threshold: 0.45 }
        );

        counters.forEach(counter => counterObserver.observe(counter));
    } else {
        counters.forEach(counter => {
            counter.textContent = Number(counter.dataset.count).toLocaleString();
        });
    }

    // ------------------------------------------
    // 6. PRODUCT FILTER & LIVE SEARCH
    // ------------------------------------------
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productSearch = document.getElementById("productSearch");
    const productCards = document.querySelectorAll(".product-card");
    const noProductsMsg = document.getElementById("noProductsMsg");
    let activeCategory = "all";

    function filterProducts() {
        const query = (productSearch ? productSearch.value : "")
            .trim()
            .toLowerCase();
        let visibleCount = 0;

        productCards.forEach(card => {
            const category = card.dataset.category;
            const name = (card.dataset.name || "").toLowerCase();
            const description = (card.dataset.description || "").toLowerCase();

            const matchesCategory =
                activeCategory === "all" || category === activeCategory;
            const matchesSearch =
                !query || name.includes(query) || description.includes(query);

            const show = matchesCategory && matchesSearch;
            card.classList.toggle("hidden", !show);
            if (show) {
                card.classList.add("show");
                visibleCount++;
            }
        });

        if (noProductsMsg) {
            noProductsMsg.hidden = visibleCount > 0;
        }
    }

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.dataset.filter;
            filterProducts();
        });
    });

    if (productSearch) {
        productSearch.addEventListener("input", filterProducts);
    }

    // ------------------------------------------
    // 7. ORDER BASKET (CART) WITH LOCAL STORAGE
    // ------------------------------------------
    const STORAGE_KEY = "kudzez_farm_basket_v1";
    const cartToggle = document.getElementById("cartToggle");
    const cartClose = document.getElementById("cartClose");
    const cartDrawer = document.getElementById("cartDrawer");
    const drawerBackdrop = document.getElementById("drawerBackdrop");
    const cartItemsContainer = document.getElementById("cartItems");
    const cartCountEl = document.getElementById("cartCount");
    const cartTotalEl = document.getElementById("cartTotal");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const clearCartBtn = document.getElementById("clearCartBtn");

    let cart = [];

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) cart = JSON.parse(saved);
        if (!Array.isArray(cart)) cart = [];
    } catch {
        cart = [];
    }

    function saveCart() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        } catch {
            // Ignore storage errors in restricted browsing modes
        }
    }

    function openCart() {
        if (!cartDrawer || !drawerBackdrop) return;
        cartDrawer.classList.add("open");
        cartDrawer.setAttribute("aria-hidden", "false");
        drawerBackdrop.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function closeCart() {
        if (!cartDrawer || !drawerBackdrop) return;
        cartDrawer.classList.remove("open");
        cartDrawer.setAttribute("aria-hidden", "true");
        drawerBackdrop.hidden = true;
        document.body.style.overflow = "";
    }

    function renderCart() {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        const totalPrice = cart.reduce(
            (sum, item) => sum + item.price * item.qty,
            0
        );

        if (cartCountEl) cartCountEl.textContent = totalItems;
        if (cartTotalEl) cartTotalEl.textContent = formatNaira(totalPrice);
        if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;
        if (clearCartBtn) clearCartBtn.hidden = cart.length === 0;

        if (!cartItemsContainer) return;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="cart-empty">
                    <span aria-hidden="true">🌾</span>
                    <p>Your basket is currently empty.</p>
                    <small>Add fresh produce from our Products section to prepare your order.</small>
                </div>
            `;
            return;
        }

        cartItemsContainer.innerHTML = "";

        cart.forEach(item => {
            const row = document.createElement("div");
            row.className = "cart-item";

            const img = document.createElement("img");
            img.src = item.image;
            img.alt = item.name;

            const info = document.createElement("div");
            info.className = "cart-item-info";

            const title = document.createElement("strong");
            title.textContent = item.name;

            const meta = document.createElement("small");
            meta.textContent = `${formatNaira(item.price)} / ${item.unit}`;

            const controls = document.createElement("div");
            controls.className = "cart-item-controls";

            const minusBtn = document.createElement("button");
            minusBtn.type = "button";
            minusBtn.className = "cart-qty-btn";
            minusBtn.textContent = "−";
            minusBtn.setAttribute("aria-label", `Decrease quantity of ${item.name}`);
            minusBtn.addEventListener("click", () => updateCartQty(item.id, -1));

            const qtySpan = document.createElement("span");
            qtySpan.textContent = String(item.qty);

            const plusBtn = document.createElement("button");
            plusBtn.type = "button";
            plusBtn.className = "cart-qty-btn";
            plusBtn.textContent = "+";
            plusBtn.setAttribute("aria-label", `Increase quantity of ${item.name}`);
            plusBtn.addEventListener("click", () => updateCartQty(item.id, 1));

            controls.append(minusBtn, qtySpan, plusBtn);
            info.append(title, meta, controls);

            const removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "cart-remove-btn";
            removeBtn.textContent = "✕";
            removeBtn.setAttribute("aria-label", `Remove ${item.name}`);
            removeBtn.addEventListener("click", () => removeFromCart(item.id));

            row.append(img, info, removeBtn);
            cartItemsContainer.appendChild(row);
        });
    }

    function addToCart(product, qty = 1) {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.qty += qty;
        } else {
            cart.push({ ...product, qty });
        }
        saveCart();
        renderCart();
        showToast(`Added ${qty} × ${product.name} to your basket`);
    }

    function updateCartQty(id, delta) {
        const item = cart.find(entry => entry.id === id);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) {
            cart = cart.filter(entry => entry.id !== id);
        }
        saveCart();
        renderCart();
    }

    function removeFromCart(id) {
        cart = cart.filter(entry => entry.id !== id);
        saveCart();
        renderCart();
    }

    if (cartToggle) cartToggle.addEventListener("click", openCart);
    if (cartClose) cartClose.addEventListener("click", closeCart);
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeCart);

    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", () => {
            cart = [];
            saveCart();
            renderCart();
            showToast("Order basket cleared");
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            if (cart.length === 0) return;

            const summaryLines = cart.map(
                item =>
                    `- ${item.name} (${item.qty} ${item.unit}${item.qty > 1 ? "s" : ""}): ${formatNaira(item.price * item.qty)}`
            );
            const totalPrice = cart.reduce(
                (sum, item) => sum + item.price * item.qty,
                0
            );

            const messageField = document.getElementById("message");
            const subjectField = document.getElementById("subject");
            if (subjectField) subjectField.value = "Produce Order";
            if (messageField) {
                messageField.value =
                    "Hello Kudzez Old Town Farm, I would like to order:\n\n" +
                    summaryLines.join("\n") +
                    `\n\nEstimated Total: ${formatNaira(totalPrice)}\n\nPlease confirm availability and delivery details.`;
            }

            closeCart();
            const contactSection = document.getElementById("contact");
            if (contactSection) {
                contactSection.scrollIntoView({
                    behavior: prefersReducedMotion ? "auto" : "smooth"
                });
            }
            if (messageField) {
                setTimeout(() => messageField.focus(), 500);
            }
            showToast("Order summary added to the contact form!");
        });
    }

    function getProductFromCard(card) {
        return {
            id: card.dataset.id,
            name: card.dataset.name,
            category: card.dataset.category,
            price: Number(card.dataset.price),
            unit: card.dataset.unit,
            image: card.dataset.image,
            description: card.dataset.description
        };
    }

    productCards.forEach(card => {
        const addBtn = card.querySelector(".add-cart-btn");
        if (addBtn) {
            addBtn.addEventListener("click", () => {
                addToCart(getProductFromCard(card), 1);
            });
        }
    });

    renderCart();

    // ------------------------------------------
    // 8. PRODUCT QUICK VIEW MODAL
    // ------------------------------------------
    const productModal = document.getElementById("productModal");
    const modalClose = document.getElementById("modalClose");
    const modalImage = document.getElementById("modalImage");
    const modalCat = document.getElementById("modalCat");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");
    const modalPrice = document.getElementById("modalPrice");
    const modalQtyEl = document.getElementById("modalQty");
    const modalQtyMinus = document.getElementById("modalQtyMinus");
    const modalQtyPlus = document.getElementById("modalQtyPlus");
    const modalAddBtn = document.getElementById("modalAddBtn");

    let activeProduct = null;
    let modalQty = 1;

    function openProductModal(product) {
        if (!productModal) return;
        activeProduct = product;
        modalQty = 1;

        modalImage.src = product.image;
        modalImage.alt = product.name;
        modalCat.textContent = product.category.replace("-", " ");
        modalTitle.textContent = product.name;
        modalDesc.textContent = product.description;
        modalPrice.textContent = `${formatNaira(product.price)} / ${product.unit}`;
        modalQtyEl.textContent = "1";

        productModal.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function closeProductModal() {
        if (!productModal) return;
        productModal.hidden = true;
        document.body.style.overflow = "";
        activeProduct = null;
    }

    productCards.forEach(card => {
        const qvBtn = card.querySelector(".quick-view-btn");
        if (qvBtn) {
            qvBtn.addEventListener("click", () => {
                openProductModal(getProductFromCard(card));
            });
        }
    });

    if (modalClose) modalClose.addEventListener("click", closeProductModal);
    if (productModal) {
        productModal.addEventListener("click", event => {
            if (event.target === productModal) closeProductModal();
        });
    }

    if (modalQtyMinus) {
        modalQtyMinus.addEventListener("click", () => {
            modalQty = Math.max(1, modalQty - 1);
            modalQtyEl.textContent = String(modalQty);
        });
    }

    if (modalQtyPlus) {
        modalQtyPlus.addEventListener("click", () => {
            modalQty += 1;
            modalQtyEl.textContent = String(modalQty);
        });
    }

    if (modalAddBtn) {
        modalAddBtn.addEventListener("click", () => {
            if (!activeProduct) return;
            addToCart(activeProduct, modalQty);
            closeProductModal();
        });
    }

    // ------------------------------------------
    // 9. GALLERY LIGHTBOX
    // ------------------------------------------
    const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");
    let currentGalleryIndex = 0;

    function showLightboxImage(index) {
        if (!galleryItems.length) return;
        currentGalleryIndex =
            (index + galleryItems.length) % galleryItems.length;
        const item = galleryItems[currentGalleryIndex];
        const img = item.querySelector("img");
        if (!img) return;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = item.dataset.caption || img.alt;
    }

    function openLightbox(index) {
        if (!lightbox) return;
        showLightboxImage(index);
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.hidden = true;
        document.body.style.overflow = "";
    }

    galleryItems.forEach((item, index) => {
        item.setAttribute("tabindex", "0");
        item.setAttribute("role", "button");
        item.addEventListener("click", () => openLightbox(index));
        item.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(index);
            }
        });
    });

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) {
        lightboxPrev.addEventListener("click", () =>
            showLightboxImage(currentGalleryIndex - 1)
        );
    }
    if (lightboxNext) {
        lightboxNext.addEventListener("click", () =>
            showLightboxImage(currentGalleryIndex + 1)
        );
    }
    if (lightbox) {
        lightbox.addEventListener("click", event => {
            if (event.target === lightbox) closeLightbox();
        });
    }

    // GLOBAL KEYBOARD CONTROLS (Escape & Arrow keys)
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            if (lightbox && !lightbox.hidden) closeLightbox();
            if (productModal && !productModal.hidden) closeProductModal();
            if (cartDrawer && cartDrawer.classList.contains("open")) closeCart();
            closeMobileMenu();
        } else if (lightbox && !lightbox.hidden) {
            if (event.key === "ArrowRight") {
                showLightboxImage(currentGalleryIndex + 1);
            } else if (event.key === "ArrowLeft") {
                showLightboxImage(currentGalleryIndex - 1);
            }
        }
    });

    // ------------------------------------------
    // 10. FAQ ACCORDION
    // ------------------------------------------
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        if (!question) return;

        question.addEventListener("click", () => {
            const wasOpen = item.classList.contains("open");

            faqItems.forEach(other => {
                other.classList.remove("open");
                const otherBtn = other.querySelector(".faq-question");
                if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
            });

            if (!wasOpen) {
                item.classList.add("open");
                question.setAttribute("aria-expanded", "true");
            }
        });
    });

    // ------------------------------------------
    // 11. CONTACT FORM & NEWSLETTER
    // ------------------------------------------
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }
            const name = document.getElementById("fullName").value.trim();
            showToast(
                `Thank you, ${name}! Your message is ready — connect a backend to send it live.`
            );
            contactForm.reset();
        });
    }

    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", event => {
            event.preventDefault();
            if (!newsletterForm.checkValidity()) {
                newsletterForm.reportValidity();
                return;
            }
            showToast(
                "Subscribed! Connect a newsletter service to send harvest updates."
            );
            newsletterForm.reset();
        });
    }

    // ------------------------------------------
    // 12. IMAGE FALLBACK & FOOTER YEAR
    // ------------------------------------------
    document.querySelectorAll("img").forEach(img => {
        img.addEventListener(
            "error",
            () => {
                if (img.dataset.fallbackApplied) return;
                img.dataset.fallbackApplied = "true";
                img.src =
                    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80";
            },
            { once: true }
        );
    });

    const yearEl = document.querySelector("[data-year]");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    console.log("🌱 KUDZEZ OLD TOWN FARM website initialized successfully!");
});
