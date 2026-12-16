/**
 * CHO MARAWI PORTAL - ANIMATIONS MODULE
 * Interactive UI micro-interactions, button transitions, and verification effects.
 *
 * Architecture: Object-Oriented (OOP) with modular subchild managers:
 * - ButtonAnimator
 * - IconMorpher
 * - ElementTransition
 * - ChartSlidebarAnimator
 */

// START - ButtonAnimator: Handles dynamic state transitions, progress spinners, and morphing for action buttons
class ButtonAnimator {
  /**
   * Morphs a button into an animated rounded emerald verified check badge
   * Displays only a clean centered rounded verified checkmark (no text)
   * @param {HTMLElement|string} button - Target button element or selector
   * @param {Object} options - Configuration options
   * @returns {Promise<void>} Resolves when animation completes
   */
  async toSuccessCheck(button, options = {}) {
    const btn = typeof button === 'string' ? document.querySelector(button) : button;
    if (!btn) return;

    const {
      duration = 600,
      glow = true
    } = options;

    // Smoothly transition background and border colors to emerald
    btn.classList.remove(
      'bg-cho-blue-800',
      'hover:bg-cho-blue-900',
      'bg-cho-blue-900',
      'hover:opacity-90',
      'active:opacity-85'
    );
    btn.classList.add(
      'bg-emerald-600',
      'hover:bg-emerald-700',
      'text-white',
      'transition-all',
      'duration-500',
      'scale-[1.01]'
    );

    if (glow) {
      btn.classList.add('shadow-lg', 'shadow-emerald-500/30', 'ring-4', 'ring-emerald-300/40');
    }

    // Render centered verified check icon ONLY with smooth scale-in checkmark (no extra text)
    btn.innerHTML = `
      <span class="inline-flex items-center justify-center transform transition-all duration-300 ease-out scale-100">
        <span class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 shadow-inner">
          <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
      </span>
    `;

    return new Promise((resolve) => setTimeout(resolve, duration));
  }

  /**
   * Resets a button back to default state
   * @param {HTMLElement|string} button
   * @param {string} originalHtml
   */
  reset(button, originalHtml = '') {
    const btn = typeof button === 'string' ? document.querySelector(button) : button;
    if (!btn) return;

    btn.classList.remove(
      'bg-emerald-600',
      'hover:bg-emerald-700',
      'shadow-emerald-500/30',
      'ring-4',
      'ring-emerald-300/40',
      'scale-[1.01]'
    );
    btn.classList.add('bg-cho-blue-800', 'hover:bg-cho-blue-900');
    if (originalHtml) {
      btn.innerHTML = originalHtml;
    }
  }

  /**
   * Binds subtle hover + click emphasis (slight scale-up + bolder text) on target buttons,
   * reverting cleanly back to static state when not hovered.
   * @param {string} selector
   */
  bindHoverEmphasis(selector = '[data-cho-drawer-target="drawer-nip-load"]:not(#cho-nip-action-load-card)') {
    const targets = document.querySelectorAll(selector);
    targets.forEach((btn) => {
      if (btn.dataset.choHoverEmphasisBound === '1') return;
      btn.dataset.choHoverEmphasisBound = '1';

      btn.classList.add('transition-all', 'duration-200', 'ease-out');
      const textEls = btn.querySelectorAll('h3, span, p');

      const applyEmphasis = (scaleClass = 'scale-[1.02]') => {
        btn.classList.remove('scale-[1.02]', 'scale-[1.04]');
        btn.classList.add(scaleClass, 'shadow-md', 'font-extrabold');
        textEls.forEach((el) => {
          if (el.dataset.choOrigWeight === undefined) {
            const orig = ['font-normal', 'font-medium', 'font-semibold', 'font-bold'].find((c) => el.classList.contains(c)) || '';
            el.dataset.choOrigWeight = orig;
          }
          if (el.dataset.choOrigWeight) {
            el.classList.remove(el.dataset.choOrigWeight);
          }
          el.classList.add('font-extrabold');
        });
      };

      const clearEmphasis = () => {
        btn.classList.remove('scale-[1.02]', 'scale-[1.04]', 'shadow-md', 'font-extrabold');
        textEls.forEach((el) => {
          el.classList.remove('font-extrabold');
          if (el.dataset.choOrigWeight) {
            el.classList.add(el.dataset.choOrigWeight);
          }
        });
      };

      btn.addEventListener('mouseenter', () => applyEmphasis('scale-[1.02]'));
      btn.addEventListener('mousedown', () => applyEmphasis('scale-[1.04]'));
      btn.addEventListener('mouseup', () => {
        if (btn.matches(':hover')) applyEmphasis('scale-[1.02]');
      });
      btn.addEventListener('mouseleave', clearEmphasis);
      btn.addEventListener('blur', clearEmphasis);
    });
  }
}
// END - ButtonAnimator

// START - IconMorpher: Handles SVG path transitions, rotations, and icon swaps
class IconMorpher {
  /**
   * Rotates an element 360 degrees
   * @param {HTMLElement|string} element
   * @param {number} durationMs
   */
  rotate(element, durationMs = 400) {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return;
    el.style.transition = `transform ${durationMs}ms cubic-bezier(0.4, 0, 0.2, 1)`;
    el.style.transform = 'rotate(360deg)';
    setTimeout(() => {
      el.style.transform = '';
    }, durationMs);
  }

  /**
   * Pulses an element subtly to attract attention
   * @param {HTMLElement|string} element
   */
  pulse(element) {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return;
    el.classList.add('animate-pulse');
    setTimeout(() => el.classList.remove('animate-pulse'), 1500);
  }
}
// END - IconMorpher

// START - ElementTransition: Handles element fade, slide, and stagger transitions
class ElementTransition {
  /**
   * Fades out an element smoothly
   * @param {HTMLElement|string} element
   * @param {number} durationMs
   * @returns {Promise<void>}
   */
  fadeOut(element, durationMs = 300) {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return Promise.resolve();

    return new Promise((resolve) => {
      el.style.transition = `opacity ${durationMs}ms ease-out`;
      el.style.opacity = '0';
      setTimeout(() => {
        el.classList.add('hidden');
        resolve();
      }, durationMs);
    });
  }

  /**
   * Fades in an element smoothly
   * @param {HTMLElement|string} element
   * @param {number} durationMs
   * @returns {Promise<void>}
   */
  fadeIn(element, durationMs = 300) {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return Promise.resolve();

    el.classList.remove('hidden');
    el.style.opacity = '0';
    el.style.transition = `opacity ${durationMs}ms ease-in`;

    return new Promise((resolve) => {
      requestAnimationFrame(() => {
        el.style.opacity = '1';
        setTimeout(resolve, durationMs);
      });
    });
  }
}
// END - ElementTransition

// START - MoneyCounterRunner: Smoothly animates numerical/money values using requestAnimationFrame easeOutCubic
class MoneyCounterRunner {
  /**
   * Rolls a numeric value from startVal to endVal with tabular-nums .font-money styling
   * @param {HTMLElement|string} target
   * @param {number} endVal
   * @param {Object} options
   */
  rollTo(target, endVal, options = {}) {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;

    const {
      duration = 750,
      decimals = 0,
      prefix = '',
      suffix = '',
      startVal = 0
    } = options;

    const finalNum = Number(endVal) || 0;
    const initialNum = Number(startVal) || 0;

    if (el._choRollRaf) {
      cancelAnimationFrame(el._choRollRaf);
    }

    el.classList.add('font-money');
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = initialNum + (finalNum - initialNum) * eased;

      const formatted = decimals > 0
        ? current.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
        : Math.round(current).toLocaleString();

      el.textContent = `${prefix}${formatted}${suffix}`;

      if (progress < 1) {
        el._choRollRaf = requestAnimationFrame(step);
      } else {
        const finalFormatted = decimals > 0
          ? finalNum.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
          : Math.round(finalNum).toLocaleString();
        el.textContent = `${prefix}${finalFormatted}${suffix}`;
        el._choRollRaf = null;
      }
    };

    el._choRollRaf = requestAnimationFrame(step);
  }
}
// END - MoneyCounterRunner

// START - BannerAnimator: Smooth enter/exit transitions for offline & notification banners
class BannerAnimator {
  // START - fadeIn: Smoothly reveals a banner with opacity + slight upward slide
  fadeIn(el) {
    if (!el) return;
    el.classList.remove('hidden');
    el.classList.add('opacity-0', 'translate-y-2', 'transition-all', 'duration-300', 'ease-out');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.classList.remove('opacity-0', 'translate-y-2');
      });
    });
  }
  // END - fadeIn

  // START - dissolveOut: Smoothly animates banner dismissal before callback
  dissolveOut(el, onDone) {
    if (!el) {
      if (typeof onDone === 'function') onDone();
      return;
    }
    el.classList.add('transition-all', 'duration-250', 'ease-in', 'opacity-0', 'translate-y-2', 'scale-95', 'pointer-events-none');
    window.setTimeout(() => {
      if (typeof onDone === 'function') onDone();
    }, 260);
  }
  // END - dissolveOut
}
// END - BannerAnimator

// START - PlaceholderTyper: Loop typing placeholder animation for search inputs
class PlaceholderTyper {
  /**
   * Animates placeholder text in a loop across multiple sample phrases
   * @param {string} selector
   * @param {string[]} phrases
   * @param {Object} options
   */
  bind(
    selector = '#cho-nip2-brgy-search',
    phrases = [
      'Search barangay (e.g. Tuca)...',
      'Try "Poblacion" or "Banggolo"...',
      'Search "Basak Malutlut" or "Dulay"...',
      'Select a barangay to calculate totals...'
    ],
    options = {}
  ) {
    const input = document.querySelector(selector);
    if (!input || input.dataset.choTyperBound === '1' || !phrases.length) return;
    input.dataset.choTyperBound = '1';

    const typeSpeed = options.typeSpeed ?? 45;
    const deleteSpeed = options.deleteSpeed ?? 25;
    const pauseMs = options.pauseMs ?? 1200;

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    const tick = () => {
      if (document.activeElement === input || input.value.trim().length > 0) {
        window.setTimeout(tick, 350);
        return;
      }

      const current = phrases[phraseIdx];
      if (!isDeleting) {
        charIdx += 1;
        input.setAttribute('placeholder', `${current.slice(0, charIdx)}|`);
        if (charIdx >= current.length) {
          input.setAttribute('placeholder', current);
          isDeleting = true;
          window.setTimeout(tick, pauseMs);
          return;
        }
        window.setTimeout(tick, typeSpeed);
      } else {
        charIdx -= 1;
        input.setAttribute('placeholder', charIdx > 0 ? `${current.slice(0, charIdx)}|` : '');
        if (charIdx <= 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          window.setTimeout(tick, 260);
          return;
        }
        window.setTimeout(tick, deleteSpeed);
      }
    };

    tick();
  }

  // START - runSearchSpinner: Shows a brief loading spinner on the search button before executing callback
  runSearchSpinner(button, onComplete, duration = 380) {
    const btn = typeof button === 'string' ? document.querySelector(button) : button;
    if (!btn) {
      if (typeof onComplete === 'function') onComplete();
      return;
    }

    if (btn.dataset.choSpinning === '1') return;
    btn.dataset.choSpinning = '1';

    const originalHtml = btn.innerHTML;
    btn.disabled = true;
    btn.classList.add('opacity-90', 'cursor-wait');
    btn.innerHTML = `
      <svg class="w-3.5 h-3.5 animate-spin shrink-0 text-white" fill="none" viewBox="0 0 24 24" aria-hidden="true">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
      </svg>
      <span>Searching...</span>
    `;

    window.setTimeout(() => {
      if (typeof onComplete === 'function') onComplete();
      btn.innerHTML = originalHtml;
      btn.disabled = false;
      btn.classList.remove('opacity-90', 'cursor-wait');
      delete btn.dataset.choSpinning;
    }, duration);
  }
  // END - runSearchSpinner
}
// END - PlaceholderTyper

// START - ChartSlidebarAnimator: Smooth two-phase glide/fade switcher between Chart 1 and Chart 2
class ChartSlidebarAnimator {
  // START - init: Binds top switcher button between 18 Antigens Performance and Barangay FIC Cluster Bar
  init(containerSelector = '#cho-nip-chart-slidebar') {
    const container = document.querySelector(containerSelector);
    if (!container || container.dataset.choSlidebarBound === '1') return;
    container.dataset.choSlidebarBound = '1';

    this.container = container;
    this.slidesWrap = container.querySelector('#cho-nip-chart-slides-wrap');
    this.slide1 = container.querySelector('#cho-nip-chart-slide-1');
    this.slide2 = container.querySelector('#cho-nip-chart-slide-2');
    this.slide2Skeleton = container.querySelector('#cho-nip-slide2-skeleton');
    this.slide2Content = container.querySelector('#cho-nip-slide2-content');
    this.btn = container.querySelector('#cho-nip-chart-slide-btn');
    this.btnLabel = container.querySelector('#cho-nip-chart-slide-btn-label');
    this.btnIconNext = container.querySelector('#cho-nip-chart-slide-icon-next');
    this.btnIconPrev = container.querySelector('#cho-nip-chart-slide-icon-prev');
    this.expandBtn = container.querySelector('#cho-nip-chart-expand-btn');
    this.expandBtnLabel = container.querySelector('#cho-nip-chart-expand-btn-label');
    this.expandIcon = container.querySelector('#cho-nip-chart-expand-icon');
    this.collapseIcon = container.querySelector('#cho-nip-chart-collapse-icon');
    this.activeIndex = 0;
    this.isExpanded = container.dataset.expanded === 'true';
    this.isAnimating = false;

    if (!this.slide1 || !this.slide2 || !this.btn) return;

    this.btn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggle();
    });

    if (this.expandBtn) {
      this.expandBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleExpand();
      });
    }

    this.applyExpandState(this.isExpanded, false);
  }
  // END - init

  // START - toggleExpand: Switches between 2x1 Grid (default) and Enlarged full-width Slidebar
  toggleExpand() {
    if (this.isAnimating) return;
    this.isExpanded = !this.isExpanded;
    this.applyExpandState(this.isExpanded, true);
  }
  // END - toggleExpand

  // START - applyExpandState: Toggles 2x1 Grid vs Enlarged Slidebar layout and button visibility
  applyExpandState(expanded, notify = true) {
    if (!this.container) return;
    this.container.dataset.expanded = String(expanded);

    if (this.slidesWrap) {
      ['grid', 'grid-cols-1', 'lg:grid-cols-2', 'gap-4', 'items-stretch'].forEach((cls) => {
        this.slidesWrap.classList.toggle(cls, !expanded);
      });
      this.slidesWrap.classList.toggle('block', expanded);
    }

    // In 2x1 Grid default: disable & hide Next/Prev slidebar button and show both charts side-by-side
    // In Enlarged mode: enable & show Next/Prev slidebar button and use single-slide switcher
    if (this.btn) {
      this.btn.disabled = !expanded;
      this.btn.setAttribute('aria-disabled', String(!expanded));
      this.btn.classList.toggle('hidden', !expanded);
    }

    if (!expanded) {
      [this.slide1, this.slide2].forEach((slide) => {
        if (!slide) return;
        slide.classList.remove('hidden', 'opacity-0', '-translate-x-3', 'translate-x-3', 'scale-[0.99]');
        slide.classList.add('opacity-100');
        slide.setAttribute('aria-hidden', 'false');
      });
      if (this.slide2Skeleton) this.slide2Skeleton.classList.add('hidden');
      if (this.slide2Content) this.slide2Content.classList.remove('hidden');
    } else {
      this.applyState(this.activeIndex, false);
    }

    if (this.expandBtn) {
      this.expandBtn.setAttribute('aria-expanded', String(expanded));
      this.expandBtn.setAttribute('aria-label', expanded ? 'Switch back to 2x1 grid view' : 'Enlarge chart to full slidebar view');
      this.expandBtn.setAttribute('title', expanded ? 'Back to 2x1 Grid' : 'Enlarge Chart');
      this.expandBtn.classList.toggle('bg-white', !expanded);
      this.expandBtn.classList.toggle('hover:bg-slate-50', !expanded);
      this.expandBtn.classList.toggle('text-slate-700', !expanded);
      this.expandBtn.classList.toggle('border-slate-300', !expanded);
      this.expandBtn.classList.toggle('bg-slate-800', expanded);
      this.expandBtn.classList.toggle('hover:bg-slate-900', expanded);
      this.expandBtn.classList.toggle('text-white', expanded);
      this.expandBtn.classList.toggle('border-slate-800', expanded);
    }

    if (this.expandIcon) this.expandIcon.classList.toggle('hidden', expanded);
    if (this.collapseIcon) this.collapseIcon.classList.toggle('hidden', !expanded);
    if (this.expandBtnLabel) {
      this.expandBtnLabel.textContent = expanded ? '2x1 Grid' : 'Enlarge';
    }

    if (notify) {
      this.container.dispatchEvent(new CustomEvent('cho:chart-slidebar-expand', { detail: { expanded } }));
      window.dispatchEvent(new Event('resize'));
    }
  }
  // END - applyExpandState

  // START - toggle: Switches between Chart 1 (0) and Chart 2 (1) when Enlarged
  toggle() {
    if (!this.isExpanded || this.isAnimating) return;
    this.goTo(this.activeIndex === 0 ? 1 : 0);
  }
  // END - toggle

  // START - goTo: Runs smooth fade/glide transition to the target chart card when Enlarged
  goTo(index = 0) {
    if (!this.isExpanded) return;
    const nextIdx = index === 1 ? 1 : 0;
    if (nextIdx === this.activeIndex || this.isAnimating) return;
    this.activeIndex = nextIdx;
    this.applyState(nextIdx, true);
  }
  // END - goTo

  // START - applyState: Executes smooth two-phase enter/exit transition and updates button state
  applyState(index, animate = true) {
    if (!this.slide1 || !this.slide2 || !this.btn) return;

    const showSecond = index === 1;
    const outgoing = showSecond ? this.slide1 : this.slide2;
    const incoming = showSecond ? this.slide2 : this.slide1;
    const outOffset = showSecond ? '-translate-x-3' : 'translate-x-3';
    const inOffset = showSecond ? 'translate-x-3' : '-translate-x-3';

    this.updateButtonUI(showSecond);

    if (!animate) {
      outgoing.classList.add('hidden', 'opacity-0');
      incoming.classList.remove('hidden', 'opacity-0', '-translate-x-3', 'translate-x-3', 'scale-[0.99]');
      incoming.classList.add('opacity-100');
      this.slide1.setAttribute('aria-hidden', String(showSecond));
      this.slide2.setAttribute('aria-hidden', String(!showSecond));
      return;
    }

    this.isAnimating = true;
    outgoing.classList.add('transition-all', 'duration-200', 'ease-in', 'opacity-0', outOffset, 'scale-[0.99]');

    window.setTimeout(() => {
      outgoing.classList.add('hidden');
      outgoing.classList.remove('opacity-100', outOffset, 'scale-[0.99]', 'duration-200', 'ease-in');

      if (showSecond && this.slide2Skeleton && this.slide2Content) {
        this.slide2Skeleton.classList.remove('hidden');
        this.slide2Content.classList.add('hidden');
      }

      incoming.classList.remove('hidden', 'opacity-100');
      incoming.classList.add('transition-all', 'duration-300', 'ease-out', 'opacity-0', inOffset, 'scale-[0.99]');

      this.slide1.setAttribute('aria-hidden', String(showSecond));
      this.slide2.setAttribute('aria-hidden', String(!showSecond));

      window.dispatchEvent(new Event('resize'));
      this.container?.dispatchEvent(new CustomEvent('cho:chart-slidebar-change', { detail: { index } }));

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          incoming.classList.remove('opacity-0', inOffset, 'scale-[0.99]');
          incoming.classList.add('opacity-100');
          window.setTimeout(() => {
            if (showSecond && this.slide2Skeleton && this.slide2Content) {
              this.slide2Skeleton.classList.add('hidden');
              this.slide2Content.classList.remove('hidden');
            }
            this.isAnimating = false;
            window.dispatchEvent(new Event('resize'));
          }, showSecond ? 280 : 300);
        });
      });
    }, 180);
  }
  // END - applyState

  // START - updateButtonUI: Updates switcher button color, arrow direction, and label
  updateButtonUI(showSecond) {
    if (!this.btn) return;

    this.btn.classList.toggle('bg-emerald-600', !showSecond);
    this.btn.classList.toggle('hover:bg-emerald-700', !showSecond);
    this.btn.classList.toggle('bg-indigo-600', showSecond);
    this.btn.classList.toggle('hover:bg-indigo-700', showSecond);

    if (this.btnIconNext) this.btnIconNext.classList.toggle('hidden', showSecond);
    if (this.btnIconPrev) this.btnIconPrev.classList.toggle('hidden', !showSecond);

    if (this.btnLabel) {
      this.btnLabel.textContent = showSecond ? 'Back to Previous Chart' : 'Go to Next Chart';
    }
    this.btn.setAttribute('title', showSecond
      ? 'Back to 18 Antigens Performance Chart'
      : 'Go to Next Chart: Barangay FIC Cluster Bar');
  }
  // END - updateButtonUI
}
// END - ChartSlidebarAnimator

// START - Animations: Master OOP orchestrator containing subchild functionality
class Animations {
  constructor() {
    this.button = new ButtonAnimator();
    this.icon = new IconMorpher();
    this.transition = new ElementTransition();
    this.counter = new MoneyCounterRunner();
    this.banner = new BannerAnimator();
    this.placeholderTyper = new PlaceholderTyper();
    this.chartSlidebar = new ChartSlidebarAnimator();
  }

  init() {
    this.button.bindHoverEmphasis('[data-cho-drawer-target="drawer-nip-load"]:not(#cho-nip-action-load-card)');
    this.placeholderTyper.bind('#cho-nip2-brgy-search');
    this.chartSlidebar.init('#cho-nip-chart-slidebar');
  }
}
// END - Animations

export const AppAnimations = new Animations();

