// const ownerWhatsApp = "918874154462";
// const ownerEmail = "uniquehomepatientcareprivateli@gmail.com";


const ownerWhatsApp = "918874154462";      
const ownerEmail = "uniquehomepatientcareprivateli@gmail.com";      

// Reusable Drag-to-Scroll Helper for Horizontal Sliders
function enableDragScroll(sliderEl, getTimerFn) {
    if (!sliderEl) return;
    let isDown = false;
    let startX = 0;
    let startScrollLeft = 0;

    sliderEl.addEventListener("mousedown", (e) => {
        if (e.button !== 0) return;
        isDown = true;
        startX = e.pageX - sliderEl.offsetLeft;
        startScrollLeft = sliderEl.scrollLeft;
        const timer = typeof getTimerFn === "function" ? getTimerFn() : null;
        if (timer) clearInterval(timer);
    });

    window.addEventListener("mouseup", () => {
        isDown = false;
    });

    sliderEl.addEventListener("mousemove", (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - sliderEl.offsetLeft;
        const walk = (x - startX) * 1.4;
        sliderEl.scrollLeft = startScrollLeft - walk;
    });
}

// Left Side Mobile Drawer Logic (60vw, Smooth Slide, Backdrop Touch Close)
const mobileDrawerBackdrop = document.getElementById("mobileDrawerBackdrop");
const mobileDrawerPanel = document.getElementById("mobileDrawerPanel");

function openMobileDrawer() {
    if (!mobileDrawerBackdrop || !mobileDrawerPanel) return;
    mobileDrawerBackdrop.classList.remove("hidden");
    requestAnimationFrame(() => {
        mobileDrawerBackdrop.classList.remove("opacity-0");
        mobileDrawerPanel.classList.remove("-translate-x-full");
    });
    document.body.style.overflow = "hidden";
}

function closeMobileDrawer() {
    if (!mobileDrawerBackdrop || !mobileDrawerPanel) return;
    mobileDrawerPanel.classList.add("-translate-x-full");
    mobileDrawerBackdrop.classList.add("opacity-0");
    document.body.style.overflow = "";
    setTimeout(() => {
        mobileDrawerBackdrop.classList.add("hidden");
    }, 300);
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (mobileDrawerBackdrop && !mobileDrawerBackdrop.classList.contains("hidden")) {
            closeMobileDrawer();
        }
        closeModal();
    }
});

// Hero Banner Slider Logic (Exact Pixel Width + GPU translate3d, 2.5s Auto-Slide + Hand/Mouse Swipe)
let currentBannerIndex = 0;
const bannerViewport = document.getElementById("heroBannerViewport");
const bannerSlider = document.getElementById("heroBannerSlider");
const bannerSlides = bannerSlider ? Array.from(bannerSlider.children) : [];
const bannerDots = document.querySelectorAll("#heroBannerDots button");
const totalBannerSlides = bannerSlides.length;
let bannerAutoSlideTimer;

function getBannerSlideWidth() {
    return (bannerViewport && bannerViewport.clientWidth) || window.innerWidth;
}

function syncBannerSlideSizes() {
    const slideWidth = getBannerSlideWidth();
    bannerSlides.forEach((slide) => {
        slide.style.width = `${slideWidth}px`;
        slide.style.minWidth = `${slideWidth}px`;
        slide.style.maxWidth = `${slideWidth}px`;
    });
}

function updateBannerDots() {
    bannerDots.forEach((dot, idx) => {
        if (idx === currentBannerIndex) {
            dot.className = "w-6 h-2.5 rounded-full bg-white transition-all";
        } else {
            dot.className = "w-2.5 h-2.5 rounded-full bg-white/50 hover:bg-white/80 transition-all";
        }
    });
}

function updateBannerPosition(offsetPx = 0) {
    if (!bannerSlider || totalBannerSlides === 0) return;
    const slideWidth = getBannerSlideWidth();
    const translateX = -(currentBannerIndex * slideWidth) + offsetPx;
    bannerSlider.style.transform = `translate3d(${translateX}px, 0, 0)`;
    updateBannerDots();
}

function goToBannerSlide(index) {
    if (!bannerSlider || totalBannerSlides === 0) return;
    syncBannerSlideSizes();
    currentBannerIndex = ((index % totalBannerSlides) + totalBannerSlides) % totalBannerSlides;
    bannerSlider.style.transition = "transform 700ms ease-in-out";
    updateBannerPosition(0);
    resetBannerTimer();
}

function moveBannerSlide(direction) {
    goToBannerSlide(currentBannerIndex + direction);
}

function startBannerAutoSlide() {
    clearInterval(bannerAutoSlideTimer);
    bannerAutoSlideTimer = setInterval(() => {
        goToBannerSlide(currentBannerIndex + 1);
    }, 2500);
}

function resetBannerTimer() {
    clearInterval(bannerAutoSlideTimer);
    startBannerAutoSlide();
}

let isBannerDragging = false;
let bannerStartX = 0;
let bannerDeltaX = 0;

function handleBannerDragStart(clientX) {
    if (!bannerSlider) return;
    syncBannerSlideSizes();
    isBannerDragging = true;
    bannerStartX = clientX;
    bannerDeltaX = 0;
    clearInterval(bannerAutoSlideTimer);
    bannerSlider.style.transition = "none";
}

function handleBannerDragMove(clientX) {
    if (!isBannerDragging) return;
    bannerDeltaX = clientX - bannerStartX;
    updateBannerPosition(bannerDeltaX);
}

function handleBannerDragEnd() {
    if (!isBannerDragging || !bannerSlider) return;
    isBannerDragging = false;
    bannerSlider.style.transition = "transform 700ms ease-in-out";

    const swipeThreshold = Math.min(80, getBannerSlideWidth() * 0.15);
    if (bannerDeltaX < -swipeThreshold) {
        goToBannerSlide(currentBannerIndex + 1);
    } else if (bannerDeltaX > swipeThreshold) {
        goToBannerSlide(currentBannerIndex - 1);
    } else {
        updateBannerPosition(0);
        resetBannerTimer();
    }
    bannerDeltaX = 0;
}

if (bannerViewport) {
    bannerViewport.addEventListener("touchstart", (e) => {
        if (e.touches.length === 1) handleBannerDragStart(e.touches[0].clientX);
    }, { passive: true });

    bannerViewport.addEventListener("touchmove", (e) => {
        if (isBannerDragging && e.touches.length === 1) handleBannerDragMove(e.touches[0].clientX);
    }, { passive: true });

    bannerViewport.addEventListener("touchend", handleBannerDragEnd);

    bannerViewport.addEventListener("mousedown", (e) => {
        if (e.button === 0) handleBannerDragStart(e.clientX);
    });

    bannerViewport.addEventListener("mouseenter", () => {
        if (!isBannerDragging) clearInterval(bannerAutoSlideTimer);
    });

    bannerViewport.addEventListener("mouseleave", () => {
        if (!isBannerDragging) startBannerAutoSlide();
    });
}

window.addEventListener("mousemove", (e) => {
    if (isBannerDragging) handleBannerDragMove(e.clientX);
});

window.addEventListener("mouseup", handleBannerDragEnd);

window.addEventListener("resize", () => {
    syncBannerSlideSizes();
    if (bannerSlider) bannerSlider.style.transition = "none";
    updateBannerPosition(0);
});

if (bannerSlider && totalBannerSlides > 0) {
    syncBannerSlideSizes();
    updateBannerDots();
    startBannerAutoSlide();
}

// Hero Form Submission (Direct Email Delivery + WhatsApp Option)
async function submitHeroForm(e) {
    e.preventDefault();
    const name = document.getElementById("hName").value.trim();
    const phone = document.getElementById("hPhone").value.trim();
    const service = document.getElementById("hService").value;
    const sendMethod = document.querySelector('input[name="sendMethod"]:checked').value;
    const statusEl = document.getElementById("heroFormStatus");
    const submitBtn = document.getElementById("heroSubmitBtn");

    statusEl.className = "text-xs font-medium rounded-xl px-3.5 py-2.5 bg-slate-100 text-slate-700";
    statusEl.textContent = "Processing your request...";
    submitBtn.disabled = true;

    if (sendMethod === "email") {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 7000);

        try {
            const response = await fetch(`https://formsubmit.co/ajax/${ownerEmail}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                signal: controller.signal,
                body: JSON.stringify({
                    _subject: `New Patient Enquiry: ${service}`,
                    Name: name,
                    Phone: phone,
                    Service: service
                })
            });

            clearTimeout(timeoutId);
            const data = await response.json().catch(() => ({}));

            if (response.ok && data.success !== "false") {
                statusEl.className = "text-xs font-medium rounded-xl px-3.5 py-2.5 bg-emerald-50 text-emerald-800 border border-emerald-200";
                statusEl.textContent = "Request sent to Email! Our coordinator will contact you shortly.";
                document.getElementById("heroForm").reset();
            } else {
                throw new Error(data.message || "Email service fallback");
            }
        } catch (_) {
            clearTimeout(timeoutId);
            const subject = `New Patient Enquiry: ${service}`;
            const body = `Name: ${name}\r\nPhone: ${phone}\r\nService: ${service}`;
            statusEl.className = "text-xs font-medium rounded-xl px-3.5 py-2.5 bg-amber-50 text-amber-900 border border-amber-200";
            statusEl.innerHTML = `Email server slow/blocked hai. <a href="mailto:${ownerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}" class="underline font-semibold">Yahan click karke Gmail/Mail se bhejein</a> ya WhatsApp option chunein.`;
        }
    } else {
        const msg = `*New Patient Enquiry*\n*Name:* ${name}\n*Phone:* ${phone}\n*Service:* ${service}`;
        window.open(`https://wa.me/${ownerWhatsApp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
        statusEl.className = "text-xs font-medium rounded-xl px-3.5 py-2.5 bg-emerald-50 text-emerald-800 border border-emerald-200";
        statusEl.textContent = "WhatsApp opened with your enquiry details.";
        document.getElementById("heroForm").reset();
    }

    submitBtn.disabled = false;
}
// Booking Modal Handlers
const bookingModal = document.getElementById("bookingModal");
const modalTitle = document.getElementById("modalTitle");
const modalServiceInput = document.getElementById("mServiceInput");

function openModal(serviceName) {
    if (!bookingModal) return;
    if (modalTitle) modalTitle.textContent = `Book: ${serviceName}`;
    if (modalServiceInput) modalServiceInput.value = serviceName;
    bookingModal.classList.remove("hidden");
    bookingModal.classList.add("flex");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    if (!bookingModal) return;
    bookingModal.classList.remove("flex");
    bookingModal.classList.add("hidden");
    if (!mobileDrawerBackdrop || mobileDrawerBackdrop.classList.contains("hidden")) {
        document.body.style.overflow = "";
    }
}

if (bookingModal) {
    bookingModal.addEventListener("click", (e) => {
        if (e.target === bookingModal) {
            closeModal();
        }
    });
}

function submitModalForm(e) {
    e.preventDefault();
    const name = document.getElementById("mName").value.trim();
    const phone = document.getElementById("mPhone").value.trim();
    const service = modalServiceInput ? modalServiceInput.value : "Healthcare Service";

    const msg = `*Equipment/Service Enquiry*\n*Name:* ${name}\n*Phone:* ${phone}\n*Item:* ${service}`;
    window.open(`https://wa.me/${ownerWhatsApp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    document.getElementById("modalForm").reset();
    closeModal();
}

// Equipment Slider Logic (Exact Card Step Scroll)
const eqSlider = document.getElementById("equipmentSlider");
let eqAutoSlideInterval;

function getEquipmentStep() {
    if (!eqSlider) return 320;
    const firstCard = eqSlider.firstElementChild;
    if (!firstCard) return eqSlider.clientWidth || 320;
    const gap = parseFloat(window.getComputedStyle(eqSlider).gap) || 24;
    return firstCard.getBoundingClientRect().width + gap;
}

function scrollEquipmentTo(leftPos) {
    if (!eqSlider) return;
    const maxScroll = Math.max(0, eqSlider.scrollWidth - eqSlider.clientWidth);
    const clamped = Math.min(maxScroll, Math.max(0, leftPos));
    eqSlider.scrollTo({
        left: clamped,
        behavior: "smooth"
    });
}

function slideEquipments(direction) {
    if (!eqSlider) return;
    const step = getEquipmentStep();
    const maxScroll = Math.max(0, eqSlider.scrollWidth - eqSlider.clientWidth);
    if (direction === "left") {
        const target = eqSlider.scrollLeft <= 6 ? maxScroll : eqSlider.scrollLeft - step;
        scrollEquipmentTo(target);
    } else {
        const target = eqSlider.scrollLeft + eqSlider.clientWidth >= eqSlider.scrollWidth - 10 ? 0 : eqSlider.scrollLeft + step;
        scrollEquipmentTo(target);
    }
    startEqAutoSlide();
}

function startEqAutoSlide() {
    clearInterval(eqAutoSlideInterval);
    if (!eqSlider) return;
    eqAutoSlideInterval = setInterval(() => {
        const step = getEquipmentStep();
        const target = eqSlider.scrollLeft + eqSlider.clientWidth >= eqSlider.scrollWidth - 10 ? 0 : eqSlider.scrollLeft + step;
        scrollEquipmentTo(target);
    }, 3000);
    return eqAutoSlideInterval;
}

if (eqSlider) {
    eqSlider.addEventListener("mouseenter", () => clearInterval(eqAutoSlideInterval));
    eqSlider.addEventListener("mouseleave", () => startEqAutoSlide());
    eqSlider.addEventListener("touchstart", () => clearInterval(eqAutoSlideInterval), { passive: true });
    eqSlider.addEventListener("touchend", () => startEqAutoSlide(), { passive: true });
    enableDragScroll(eqSlider, () => eqAutoSlideInterval);
    startEqAutoSlide();
}

// Gallery Slider Logic (3.5s Auto-Scroll + Smooth Arrows + Touch/Mouse Swipe)
(function initGallerySlider() {
    const slider = document.getElementById("gallerySlider");
    const prevBtn = document.getElementById("galleryPrevBtn");
    const nextBtn = document.getElementById("galleryNextBtn");
    if (!slider) return;

    const cards = Array.from(slider.children);
    let currentIndex = 0;
    let autoTimer = null;
    let snapTimer = null;

    function getCardStep() {
        const first = cards[0];
        if (!first) return slider.clientWidth || 320;
        const gap = parseFloat(window.getComputedStyle(slider).gap) || 24;
        return first.getBoundingClientRect().width + gap;
    }

    function getMaxIndex() {
        const step = getCardStep();
        const maxScroll = Math.max(0, slider.scrollWidth - slider.clientWidth);
        if (!step || maxScroll <= 2) return 0;
        return Math.max(0, Math.min(cards.length - 1, Math.round(maxScroll / step)));
    }

    function goToSlide(targetIdx, smooth = true) {
        const maxIdx = getMaxIndex();
        if (targetIdx < 0) {
            currentIndex = maxIdx;
        } else if (targetIdx > maxIdx) {
            currentIndex = 0;
        } else {
            currentIndex = targetIdx;
        }

        const step = getCardStep();
        const maxScroll = Math.max(0, slider.scrollWidth - slider.clientWidth);
        const leftPos = Math.min(maxScroll, Math.max(0, currentIndex * step));

        clearTimeout(snapTimer);
        slider.style.scrollSnapType = "none";
        slider.scrollTo({
            left: leftPos,
            behavior: smooth ? "smooth" : "auto"
        });

        snapTimer = setTimeout(() => {
            slider.style.scrollSnapType = "x mandatory";
        }, 500);
    }

    function startAutoScroll() {
        clearInterval(autoTimer);
        autoTimer = setInterval(() => {
            goToSlide(currentIndex + 1, true);
        }, 3500);
    }

    function stepSlide(direction) {
        const next = direction === "left" ? currentIndex - 1 : currentIndex + 1;
        goToSlide(next, true);
        startAutoScroll();
    }

    window.slideGallery = stepSlide;

    if (prevBtn) {
        prevBtn.addEventListener("click", (e) => {
            e.preventDefault();
            stepSlide("left");
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", (e) => {
            e.preventDefault();
            stepSlide("right");
        });
    }

    let isSwiping = false;
    let startX = 0;
    let startScrollLeft = 0;
    let deltaX = 0;

    function onSwipeStart(clientX) {
        isSwiping = true;
        startX = clientX;
        startScrollLeft = slider.scrollLeft;
        deltaX = 0;
        clearInterval(autoTimer);
        clearTimeout(snapTimer);
        slider.style.scrollSnapType = "none";
        slider.style.scrollBehavior = "auto";
    }

    function onSwipeMove(clientX) {
        if (!isSwiping) return;
        deltaX = clientX - startX;
        slider.scrollLeft = startScrollLeft - deltaX * 1.15;
    }

    function onSwipeEnd() {
        if (!isSwiping) return;
        isSwiping = false;
        slider.style.scrollBehavior = "";

        const step = getCardStep();
        const currentPosIdx = step > 0 ? Math.round(slider.scrollLeft / step) : currentIndex;

        if (deltaX < -40) {
            goToSlide(currentPosIdx + 1, true);
        } else if (deltaX > 40) {
            goToSlide(currentPosIdx - 1, true);
        } else {
            goToSlide(currentPosIdx, true);
        }

        deltaX = 0;
        startAutoScroll();
    }

    slider.addEventListener("touchstart", (e) => {
        if (e.touches.length === 1) onSwipeStart(e.touches[0].clientX);
    }, { passive: true });

    slider.addEventListener("touchmove", (e) => {
        if (isSwiping && e.touches.length === 1) onSwipeMove(e.touches[0].clientX);
    }, { passive: true });

    slider.addEventListener("touchend", onSwipeEnd);

    slider.addEventListener("mousedown", (e) => {
        if (e.button === 0) onSwipeStart(e.clientX);
    });

    window.addEventListener("mousemove", (e) => {
        if (isSwiping) onSwipeMove(e.clientX);
    });

    window.addEventListener("mouseup", onSwipeEnd);

    slider.addEventListener("mouseenter", () => {
        if (!isSwiping) clearInterval(autoTimer);
    });

    slider.addEventListener("mouseleave", () => {
        if (!isSwiping) startAutoScroll();
    });

    window.addEventListener("resize", () => {
        goToSlide(currentIndex, false);
    });

    startAutoScroll();
})();

// Interactive Map Initialization (Baljeet Nagar, Patel Nagar, New Delhi)
(function initBaljeetNagarMap() {
    const mapContainer = document.getElementById("baljeetNagarMap");
    if (!mapContainer || typeof L === "undefined") return;

    const lat = 28.6545;
    const lng = 77.1635;

    const map = L.map("baljeetNagarMap", {
        center: [lat, lng],
        zoom: 15,
        scrollWheelZoom: false
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);

    const marker = L.marker([lat, lng]).addTo(map);
    marker.bindPopup(
        "<strong>Unique Home Patient Care Pvt. Ltd.</strong><br>Baljeet Nagar, Patel Nagar, New Delhi - 110008"
    ).openPopup();

    window.addEventListener("resize", () => {
        map.invalidateSize();
    });
})();
