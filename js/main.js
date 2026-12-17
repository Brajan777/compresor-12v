/**
 * D.WORLD DW-H0216 — Interactive Landing Page Scripts
 * Vanilla ES6+ | Zero dependencies
 */

const WA_PHONE = '50200000000';
const DEFAULT_BUNDLE = '1 Compresor DW-H0216 — Q179';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  initScrollReveal(prefersReducedMotion.matches);
  initMobileDrawer();
  initHeroVideo();
  initAngleSwitcher();
  initPsiCalculator(prefersReducedMotion.matches);
  initOrderForms();
  initStickerParallax(prefersReducedMotion);
});

/**
 * 1. Scroll Reveal Animations via IntersectionObserver
 */
function initScrollReveal(reducedMotion) {
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  if (!revealElements.length) return;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // Assign staggered transitionDelay based on data-delay or sibling index
  revealElements.forEach((el) => {
    const customDelay = el.dataset.delay;
    if (customDelay !== undefined && customDelay !== '') {
      el.style.transitionDelay = /^\d+$/.test(customDelay)
        ? `${customDelay}ms`
        : customDelay;
      return;
    }

    const parent = el.parentElement;
    if (!parent) return;

    const revealSiblings = Array.from(parent.children).filter((child) =>
      child.classList.contains('reveal')
    );
    const siblingIndex = revealSiblings.indexOf(el);
    if (siblingIndex > 0) {
      const delayMs = Math.min(siblingIndex * 70, 350);
      el.style.transitionDelay = `${delayMs}ms`;
    }
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * 2. Mobile Drawer Menu
 */
function initMobileDrawer() {
  const plusBtn = document.getElementById('plusBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (!plusBtn || !mobileDrawer) return;

  const setDrawerState = (isOpen) => {
    mobileDrawer.classList.toggle('is-open', isOpen);
    plusBtn.setAttribute('aria-expanded', String(isOpen));
    if (mobileDrawer.hasAttribute('aria-hidden')) {
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    }
  };

  plusBtn.addEventListener('click', () => {
    const isOpen = !mobileDrawer.classList.contains('is-open');
    setDrawerState(isOpen);
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerState(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
      setDrawerState(false);
      plusBtn.focus();
    }
  });
}

/**
 * 3. Hero Product Video Controls (Play/Pause & Mute/Unmute)
 */
function initHeroVideo() {
  const video = document.getElementById('heroVideo');
  const playBtn = document.getElementById('togglePlayBtn');
  const muteBtn = document.getElementById('toggleMuteBtn');

  if (!video) return;

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (video.paused) {
        video.play().catch(() => {});
        playBtn.textContent = 'Pausar Video';
        playBtn.classList.add('is-active');
        playBtn.setAttribute('aria-pressed', 'false');
      } else {
        video.pause();
        playBtn.textContent = 'Reproducir Video';
        playBtn.classList.remove('is-active');
        playBtn.setAttribute('aria-pressed', 'true');
      }
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      video.muted = !video.muted;
      if (video.muted) {
        muteBtn.textContent = 'Activar Sonido';
        muteBtn.classList.remove('is-active');
        muteBtn.setAttribute('aria-pressed', 'false');
      } else {
        muteBtn.textContent = 'Silenciar';
        muteBtn.classList.add('is-active');
        muteBtn.setAttribute('aria-pressed', 'true');
      }
    });
  }
}

/**
 * 4. Product Angle Switcher (Front / Angle)
 */
function initAngleSwitcher() {
  const viewFrontBtn = document.getElementById('viewFrontBtn');
  const viewAngleBtn = document.getElementById('viewAngleBtn');
  const imgFront = document.getElementById('imgFront');
  const imgAngle = document.getElementById('imgAngle');

  if (!viewFrontBtn || !viewAngleBtn || !imgFront || !imgAngle) return;

  const setActiveView = (view) => {
    const isFront = view === 'front';

    viewFrontBtn.classList.toggle('is-active', isFront);
    viewAngleBtn.classList.toggle('is-active', !isFront);
    viewFrontBtn.setAttribute('aria-pressed', String(isFront));
    viewAngleBtn.setAttribute('aria-pressed', String(!isFront));

    imgFront.classList.toggle('is-active', isFront);
    imgAngle.classList.toggle('is-active', !isFront);
  };

  viewFrontBtn.addEventListener('click', () => setActiveView('front'));
  viewAngleBtn.addEventListener('click', () => setActiveView('angle'));
}

/**
 * 5. Interactive Vehicle PSI & Time Calculator
 */
function initPsiCalculator(reducedMotion) {
  const tabs = Array.from(document.querySelectorAll('.psi-tab'));
  const psiValue = document.getElementById('psiValue');
  const timeValue = document.getElementById('timeValue');
  const psiNote = document.getElementById('psiNote');

  if (!tabs.length || !psiValue || !timeValue || !psiNote) return;

  const targets = [psiValue, timeValue, psiNote];
  let swapTimeoutId = null;

  const updateReadout = (tab) => {
    const nextPsi = tab.dataset.psi ?? '';
    const nextTime = tab.dataset.time ?? '';
    const nextNote = tab.dataset.note ?? '';

    if (reducedMotion) {
      psiValue.textContent = nextPsi;
      timeValue.textContent = nextTime;
      psiNote.textContent = nextNote;
      return;
    }

    if (swapTimeoutId) {
      clearTimeout(swapTimeoutId);
    }

    targets.forEach((el) => {
      el.style.transition = 'opacity 140ms ease, transform 140ms ease';
      el.style.opacity = '0';
      el.style.transform = 'translateY(4px) scale(0.97)';
    });

    swapTimeoutId = window.setTimeout(() => {
      psiValue.textContent = nextPsi;
      timeValue.textContent = nextTime;
      psiNote.textContent = nextNote;

      requestAnimationFrame(() => {
        targets.forEach((el) => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0) scale(1)';
        });
      });
    }, 110);
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.classList.contains('is-active')) return;

      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute(t.getAttribute('role') === 'tab' ? 'aria-selected' : 'aria-pressed', 'false');
      });

      tab.classList.add('is-active');
      tab.setAttribute(tab.getAttribute('role') === 'tab' ? 'aria-selected' : 'aria-pressed', 'true');
      updateReadout(tab);
    });
  });
}

/**
 * Shared helpers for Modal & Inline Order Checkout
 */
function readOrderFields(form, fieldIds) {
  const formData = new FormData(form);
  const readValue = (name, fallbackId) => {
    const fromData = formData.get(name);
    if (typeof fromData === 'string' && fromData.trim()) {
      return fromData.trim();
    }
    const el = fallbackId ? document.getElementById(fallbackId) : null;
    return el?.value?.trim() || '';
  };

  return {
    bundle: readValue('bundle', fieldIds.bundle) || DEFAULT_BUNDLE,
    name: readValue('name', fieldIds.name),
    phone: readValue('phone', fieldIds.phone),
    address: readValue('address', fieldIds.address),
  };
}

function buildOrderWhatsAppHref({ bundle, name, phone, address }) {
  const message =
    `Hola! Quiero confirmar mi pedido contra entrega:\n` +
    `• Producto: ${bundle}\n` +
    `• Nombre: ${name}\n` +
    `• Teléfono: ${phone}\n` +
    `• Dirección: ${address}`;
  return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`;
}

function handleOrderSubmission({ form, successEl, summaryEl, waLinkEl, fieldIds }) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const orderData = readOrderFields(form, fieldIds);

    if (summaryEl) {
      summaryEl.textContent = `${orderData.name}, registramos tu pedido (${orderData.bundle}) para entrega en ${orderData.address}.`;
    }

    if (waLinkEl) {
      waLinkEl.href = buildOrderWhatsAppHref(orderData);
    }

    form.hidden = true;
    form.style.display = 'none';

    successEl.hidden = false;
    successEl.style.display = '';
    successEl.classList.add('is-visible');
  });
}

/**
 * 6. Order Forms (Modal Checkout + Inline On-Page Checkout)
 */
function initOrderForms() {
  const orderModal = document.getElementById('orderModal');
  const closeOrderModal = document.getElementById('closeOrderModal');
  const orderForm = document.getElementById('orderForm');
  const orderSuccess = document.getElementById('orderSuccess');
  const openTriggers = document.querySelectorAll('.open-order-modal');

  if (orderModal) {
    let lastFocusedElement = null;

    const openModal = () => {
      lastFocusedElement = document.activeElement;
      orderModal.classList.add('is-open');
      orderModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      const firstInput = orderModal.querySelector('input, select, textarea, button');
      if (firstInput) {
        requestAnimationFrame(() => firstInput.focus());
      }
    };

    const closeModal = () => {
      if (!orderModal.classList.contains('is-open')) return;
      orderModal.classList.remove('is-open');
      orderModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';

      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    };

    openTriggers.forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
      });

      if (trigger.tagName !== 'BUTTON' && trigger.tagName !== 'A') {
        trigger.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal();
          }
        });
      }
    });

    if (closeOrderModal) {
      closeOrderModal.addEventListener('click', closeModal);
    }

    orderModal.addEventListener('click', (e) => {
      if (e.target === orderModal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && orderModal.classList.contains('is-open')) {
        closeModal();
      }
    });

    if (orderForm && orderSuccess) {
      handleOrderSubmission({
        form: orderForm,
        successEl: orderSuccess,
        summaryEl: document.getElementById('orderSummaryText'),
        waLinkEl: document.getElementById('waConfirmLink'),
        fieldIds: {
          bundle: 'orderBundle',
          name: 'orderName',
          phone: 'orderPhone',
          address: 'orderAddress',
        },
      });
    }
  }

  const inlineOrderForm = document.getElementById('inlineOrderForm');
  const inlineSuccess = document.getElementById('inlineSuccess');
  const inlineBundleInput = document.getElementById('inlineBundle');
  const checkoutTotal = document.getElementById('checkoutTotal');
  const bundleCards = Array.from(document.querySelectorAll('.bundle-card'));

  const orderBundleSelect = document.getElementById('orderBundle');

  if (bundleCards.length && inlineBundleInput) {
    bundleCards.forEach((card) => {
      card.addEventListener('click', () => {
        bundleCards.forEach((c) => c.classList.remove('is-active'));
        card.classList.add('is-active');
        const selectedBundle = card.dataset.bundle || '';
        inlineBundleInput.value = selectedBundle;
        if (checkoutTotal && card.dataset.price) {
          checkoutTotal.textContent = card.dataset.price;
        }
        if (orderBundleSelect && selectedBundle) {
          const matchingOption = Array.from(orderBundleSelect.options).find((opt) =>
            opt.value.includes(selectedBundle.split('—')[0].trim())
          );
          if (matchingOption) {
            orderBundleSelect.value = matchingOption.value;
          }
        }
      });
    });
  }

  const selectComboRescateBtn = document.getElementById('selectComboRescateBtn');
  if (selectComboRescateBtn && bundleCards.length) {
    selectComboRescateBtn.addEventListener('click', () => {
      const targetCard = bundleCards.find((c) => (c.dataset.bundle || '').includes('Kit'));
      if (targetCard) {
        targetCard.click();
      }
      const checkoutSection = document.getElementById('pedir');
      if (checkoutSection) {
        checkoutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      const inlineName = document.getElementById('inlineName');
      if (inlineName) {
        setTimeout(() => inlineName.focus({ preventScroll: true }), 450);
      }
    });
  }

  if (inlineOrderForm && inlineSuccess) {
    handleOrderSubmission({
      form: inlineOrderForm,
      successEl: inlineSuccess,
      summaryEl: document.getElementById('inlineSummaryText'),
      waLinkEl: document.getElementById('inlineWaLink'),
      fieldIds: {
        bundle: 'inlineBundle',
        name: 'inlineName',
        phone: 'inlinePhone',
        address: 'inlineAddress',
      },
    });
  }
}

/**
 * 7. Subtle Sticker Mouse Parallax (Desktop only, respects reduced motion)
 */
function initStickerParallax(reducedMotionQuery) {
  const heroBand = document.querySelector('.band-hero');
  if (!heroBand) return;

  const stickers = Array.from(heroBand.querySelectorAll('.sticker'));
  if (!stickers.length) return;

  const desktopPointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  let rafId = null;

  const resetStickers = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    stickers.forEach((sticker) => {
      sticker.style.translate = '0px 0px';
      sticker.style.setProperty('--parallax-x', '0px');
      sticker.style.setProperty('--parallax-y', '0px');
    });
  };

  stickers.forEach((sticker) => {
    sticker.style.transition = sticker.style.transition
      ? `${sticker.style.transition}, translate 260ms cubic-bezier(0.22, 1, 0.36, 1)`
      : 'translate 260ms cubic-bezier(0.22, 1, 0.36, 1)';
  });

  heroBand.addEventListener('pointermove', (e) => {
    if (
      reducedMotionQuery.matches ||
      !desktopPointerQuery.matches ||
      e.pointerType !== 'mouse'
    ) {
      return;
    }

    const rect = heroBand.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    if (rafId) cancelAnimationFrame(rafId);

    rafId = requestAnimationFrame(() => {
      stickers.forEach((sticker, index) => {
        const depth = 5 + (index % 3) * 2;
        const direction = index % 2 === 0 ? 1 : -1;
        const offsetX = (normX * depth * direction).toFixed(2);
        const offsetY = (normY * depth * direction).toFixed(2);

        sticker.style.translate = `${offsetX}px ${offsetY}px`;
        sticker.style.setProperty('--parallax-x', `${offsetX}px`);
        sticker.style.setProperty('--parallax-y', `${offsetY}px`);
      });
    });
  });

  heroBand.addEventListener('pointerleave', resetStickers);

  reducedMotionQuery.addEventListener('change', (e) => {
    if (e.matches) resetStickers();
  });
}
