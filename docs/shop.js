(() => {
  'use strict';

  function initialiseShop() {
    const stock = {
      spray: {
        name: 'Magnesium Spray', size: '100 ml', price: 1995,
        image: 'assets/spray.webp', alt: 'Dusk & Co. magnesium spray in an amber glass bottle',
        introduction: 'Zechstein magnesium chloride and Dutch spring water, hand-filled in a dark glass bottle. An unscented body spray to keep by your bedside.',
        details: [
          ['Ingredients', 'Aqua, Magnesium Chloride. Made with Dutch spring water and Zechstein magnesium chloride. Fragrance-free.'],
          ['How to use', 'Spray onto the soles of your feet or your legs and gently massage in. Use 5–10 sprays per application. Let the spray dry before putting on socks.'],
          ['Things to know', 'For external use. Avoid eyes, broken or irritated skin, and freshly shaved areas. You may notice a tingling sensation. If your skin feels uncomfortable, rinse with water. Keep out of reach of children.']
          ,['Responsible person', 'Building Healthy Bodies B.V., De Lelie 4, 0002, 4322 NP Scharendijke, the Netherlands.']
        ]
      },
      flakes: {
        name: 'Magnesium Bath Flakes', size: '1 kg', price: 2495,
        image: 'assets/flakes.webp', alt: 'Dusk & Co. magnesium bath flakes in a resealable pouch',
        introduction: 'Mineral flakes from the Zechstein formation in the Netherlands. Dissolve them in a warm bath or fill a basin for an evening foot soak.',
        details: [
          ['Ingredients', 'Magnesium Chloride. Zechstein magnesium chloride flakes.'],
          ['How to use', 'Add 250–500 g to a warm bath, or 50–100 g to a foot bath. Swirl to dissolve the flakes, then soak for 20–30 minutes.'],
          ['Care & storage', 'Reseal the pouch and store in a dry place. For external use. Use in a regular bath or basin. The salts can affect metal parts in electric foot baths and whirlpools. Keep out of reach of children.']
          ,['Responsible person', 'Building Healthy Bodies B.V., De Lelie 4, 0002, 4322 NP Scharendijke, the Netherlands.']
        ]
      }
    };
    const productIds = Object.keys(stock);
    const money = cents => '€' + (cents / 100).toFixed(2);
    const storageKey = 'dusk-co-bag-v1';
    const routes = ['product-spray', 'product-flakes', 'bag', 'checkout-preview'];
    let previousFocus;
    let view = '';
    let productQuantity = 1;
    let storageAvailable = true;
    let cart = readCart();
    let cleanedRouteHash = '';
    let closing = false;
    let justAdded = '';

    const dialog = document.createElement('dialog');
    dialog.className = 'dusk-shop-panel';
    dialog.setAttribute('aria-labelledby', 'dusk-shop-title');
    document.body.append(dialog);
    const announcement = document.createElement('span');
    announcement.className = 'dusk-shop-visually-hidden';
    announcement.setAttribute('role', 'status');
    document.body.append(announcement);

    function readCart(fallback = {}) {
      if (!storageAvailable) return fallback;
      const clean = {};
      try {
        const stored = JSON.parse(localStorage.getItem(storageKey) || '{}');
        for (const id of productIds) {
          const count = stored && stored[id];
          if (Number.isSafeInteger(count) && count > 0) clean[id] = Math.min(99, count);
        }
      } catch { storageAvailable = false; return fallback; }
      return clean;
    }

    function syncBag() {
      const total = productIds.reduce((sum, id) => sum + (cart[id] || 0), 0);
      document.querySelectorAll('[data-bag-count]').forEach(el => { el.textContent = total; });
      document.querySelectorAll('[data-bag]').forEach(el => {
        el.setAttribute('aria-label', `Open bag, ${total} ${total === 1 ? 'item' : 'items'}`);
        el.setAttribute('aria-haspopup', 'dialog');
      });
    }

    function updateCount(id, delta) {
      if (!Object.hasOwn(stock, id)) return 0;
      cart = readCart(cart);
      const before = cart[id] || 0;
      const after = delta === null ? 0 : Math.max(0, Math.min(99, before + delta));
      if (after) cart[id] = after;
      else delete cart[id];
      if (storageAvailable) {
        try { localStorage.setItem(storageKey, JSON.stringify(cart)); } catch { storageAvailable = false; }
      }
      syncBag();
      return after - before;
    }

    const closeButton = '<button type="button" class="dusk-shop-close" data-shop-close aria-label="Close panel"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>';

    function stepper(value, kind, name) {
      return `<div class="dusk-shop-stepper" role="group" aria-label="Quantity for ${name}">
        <button type="button" data-shop-step="-1" data-step-kind="${kind}" aria-label="Decrease quantity of ${name}" ${value <= 1 ? 'disabled' : ''}>−</button>
        <span aria-live="polite" aria-atomic="true">${value}</span>
        <button type="button" data-shop-step="1" data-step-kind="${kind}" aria-label="Increase quantity of ${name}" ${value >= 99 ? 'disabled' : ''}>+</button></div>`;
    }

    function renderProduct(id) {
      const item = stock[id];
      const accordions = item.details.map(([heading, body]) =>
        `<details><summary>${heading}</summary><p>${body}</p></details>`).join('');
      dialog.dataset.panel = 'product';
      dialog.innerHTML = `${closeButton}<div class="dusk-shop-product">
        <div class="dusk-shop-product-image"><img src="${item.image}" alt="${item.alt}"></div>
        <div class="dusk-shop-product-info">
          <p class="dusk-shop-kicker">Dusk &amp; Co. · ${item.size}</p>
          <h2 id="dusk-shop-title" tabindex="-1">${item.name}</h2>
          <p class="dusk-shop-price">${money(item.price)}</p><p class="dusk-shop-copy">${item.introduction}</p>
          <div class="dusk-shop-product-actions">${stepper(productQuantity, 'product', item.name)}<button type="button" class="dusk-shop-primary" data-add-selected="${id}">Add to bag</button></div>
          <div class="dusk-shop-accordion">${accordions}</div>
        </div></div>`;
    }

    const countryKey = 'dusk-co-country-v1';
    const shippingRates = {
      NL: { name: 'Netherlands', cost: 695, freeFrom: 3500, delivery: '3–5 working days' },
      BE: { name: 'Belgium', cost: 995, freeFrom: 4995, delivery: '3–7 working days' },
      DE: { name: 'Germany', cost: 995, freeFrom: 4995, delivery: '3–7 working days' }
    };
    let country = readCountry();

    function readCountry() {
      try {
        const stored = localStorage.getItem(countryKey);
        return Object.hasOwn(shippingRates, stored) ? stored : 'NL';
      } catch { return 'NL'; }
    }

    function saveCountry(code) {
      if (!Object.hasOwn(shippingRates, code)) return;
      country = code;
      try { localStorage.setItem(countryKey, code); } catch { /* keep the choice for this visit only */ }
    }

    function shippingCost() {
      const sub = totalCost();
      const rate = shippingRates[country];
      return sub === 0 || sub >= rate.freeFrom ? 0 : rate.cost;
    }

    function shippingLabel() {
      const rate = shippingRates[country];
      return rate.delivery ? `${rate.name}, ${rate.delivery}` : rate.name;
    }

    function countryPicker() {
      const options = Object.entries(shippingRates).map(([code, rate]) =>
        `<option value="${code}"${code === country ? ' selected' : ''}>${rate.name}</option>`).join('');
      return `<div class="dusk-shop-country"><label for="dusk-shop-country">Ship to</label>
        <select id="dusk-shop-country" data-shop-country>${options}</select></div>`;
    }

    function totalCost() {
      return productIds.reduce((sum, id) => sum + (cart[id] || 0) * stock[id].price, 0);
    }

    function cartItems(review) {
      return productIds.filter(id => cart[id]).map(id => {
        const item = stock[id];
        return `<li class="dusk-shop-line">
          <img src="${item.image}" alt="" width="74" height="94">
          <div class="dusk-shop-line-info"><h3>${item.name}</h3>
          <p>${item.size}${review ? ' · Qty ' + cart[id] : ''}</p>
          ${review ? '' : stepper(cart[id], id, item.name)}</div>
          <div class="dusk-shop-line-end"><span>${money(item.price * cart[id])}</span>
          ${review ? '' : `<button type="button" class="dusk-shop-text" data-shop-remove="${id}" aria-label="Remove ${item.name} from your bag">Remove</button>`}</div>
        </li>`;
      }).join('');
    }

    function renderBag(review = false) {
      dialog.dataset.panel = 'bag';
      const hasItems = productIds.some(id => cart[id]);
      const title = review && hasItems ? 'Checkout preview' : 'Your bag';
      const count = productIds.reduce((sum, id) => sum + (cart[id] || 0), 0);
      const start = `${closeButton}<div class="dusk-shop-bag"><header class="dusk-shop-bag-header">
        <p class="dusk-shop-kicker">Dusk &amp; Co.</p><h2 id="dusk-shop-title" tabindex="-1">${title}</h2></header>`;
      if (!hasItems) {
        dialog.innerHTML = `${start}<div class="dusk-shop-empty"><p>Your bag is empty.</p><button class="dusk-shop-primary" type="button" data-shop-browse>Explore the collection</button></div></div>`;
        return;
      }
      const update = !review && justAdded ? `<p class="dusk-shop-added" role="status">${justAdded}</p>` : '';
      const info = review ? '<p class="dusk-shop-preview-note">This is a private shop preview. Payments and delivery options will be available when the shop opens.</p>' : '';
      const action = review
        ? '<button type="button" class="dusk-shop-primary" data-shop-view="bag">Back to bag</button>'
        : '<button type="button" class="dusk-shop-primary" data-shop-view="checkout-preview">Preview checkout</button>';
      dialog.innerHTML = `${start}${update}${info}<ul class="dusk-shop-lines" aria-label="Products in bag">${cartItems(review)}</ul>
        <div class="dusk-shop-totals">${review ? '' : countryPicker()}<p><span>Subtotal <small>(${count} ${count === 1 ? 'item' : 'items'})</small></span><strong>${money(totalCost())}</strong></p>
        <p><span>Shipping <small>(${shippingLabel()})</small></span><strong>${shippingCost() ? money(shippingCost()) : 'Free'}</strong></p>
        <p><span>Total <small>(incl. VAT)</small></span><strong>${money(totalCost() + shippingCost())}</strong></p>
        ${shippingCost() ? `<p class="dusk-shop-preview-note">Add ${money(shippingRates[country].freeFrom - totalCost())} more for free shipping.</p>` : ''}${action}
        ${review ? '' : '<button type="button" class="dusk-shop-subtle" data-shop-browse>Continue shopping</button>'}</div></div>`;
    }

    function focusTitle() {
      dialog.querySelector('#dusk-shop-title')?.focus({preventScroll: true});
    }

    function syncView() {
      const hash = location.hash.slice(1);
      if (!routes.includes(hash)) {
        if (dialog.open) dialog.close();
        view = '';
        closing = false;
        justAdded = '';
        return;
      }
      if (!view) previousFocus = document.activeElement;
      if (view !== hash) productQuantity = 1;
      view = hash;
      if (view.startsWith('product-')) renderProduct(view.slice(8));
      else renderBag(view === 'checkout-preview');
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
      focusTitle();
    }

    function go(nextView) {
      if (!routes.includes(nextView)) return;
      const newHash = '#' + nextView;
      if (location.hash !== newHash) {
        const inShop = routes.includes(location.hash.slice(1));
        if (!inShop) cleanedRouteHash = location.hash;
        const state = { ...(history.state || {}), duskShopRoute: inShop ? Boolean(history.state?.duskShopRoute) : true };
        history[inShop ? 'replaceState' : 'pushState'](state, '', newHash);
      }
      syncView();
    }

    function closeShop(browse) {
      if (closing) return;
      closing = true;
      const previousHash = history.state?.duskShopRoute ? cleanedRouteHash : '';
      const collection = browse && document.getElementById('collection');
      const restoredHash = collection ? '#collection' : previousHash;
      const state = { ...(history.state || {}) };
      delete state.duskShopRoute;
      // Replace the panel entry so a directly linked product can also be closed.
      history.replaceState(state, '', location.pathname + location.search + restoredHash);
      syncView();
      if (collection) {
        collection.scrollIntoView({behavior: 'instant'});
        collection.querySelector('a, button')?.focus({preventScroll: true});
      } else if (previousFocus?.isConnected) {
        previousFocus.focus({preventScroll: true});
      }
    }

    function add(id, quantity) {
      if (!Object.hasOwn(stock, id)) return;
      const added = updateCount(id, quantity);
      justAdded = added ? `${stock[id].name} added to your bag.` : 'Your bag already holds the maximum quantity for this item.';
      go('bag');
    }

    document.addEventListener('click', event => {
      const target = event.target.closest?.('[data-product], [data-add], [data-bag]');
      if (!target || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const id = target.dataset.product || target.dataset.add;
      if (!target.hasAttribute('data-bag') && !Object.hasOwn(stock, id)) return;
      event.preventDefault();
      if (target.hasAttribute('data-bag')) { justAdded = ''; go('bag'); }
      else if (target.hasAttribute('data-add')) add(id, 1);
      else go('product-' + id);
    });

    dialog.addEventListener('click', event => {
      if (event.target === dialog) {
        const box = dialog.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeShop(false);
        return;
      }
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-shop-close')) { closeShop(false); return; }
      if (button.hasAttribute('data-shop-browse')) { closeShop(true); return; }
      if (button.dataset.shopView) { justAdded = ''; go(button.dataset.shopView); return; }
      if (button.dataset.addSelected) { add(button.dataset.addSelected, productQuantity); return; }
      if (button.dataset.shopRemove) {
        const id = button.dataset.shopRemove;
        updateCount(id, null); justAdded = ''; renderBag();
        announcement.textContent = stock[id].name + ' removed.';
        focusTitle();
        return;
      }
      if (button.dataset.shopStep) {
        const kind = button.dataset.stepKind;
        const step = Number(button.dataset.shopStep);
        if (kind === 'product') {
          productQuantity = Math.max(1, Math.min(99, productQuantity + step));
          // Keep open product details in place when a quantity changes.
          button.parentElement.outerHTML = stepper(productQuantity, 'product', stock[view.slice(8)].name);
        } else if (Object.hasOwn(stock, kind)) {
          updateCount(kind, step);
          justAdded = ''; renderBag();
        }
        const group = dialog.querySelector(`[data-step-kind="${kind}"]`)?.parentElement;
        const focusTarget = group?.querySelector(`[data-shop-step="${step}"]:not(:disabled)`) || group?.querySelector('button:not(:disabled)');
        focusTarget?.focus({preventScroll: true});
      }
    });

    dialog.addEventListener('change', event => {
      const select = event.target.closest?.('[data-shop-country]');
      if (!select) return;
      saveCountry(select.value);
      justAdded = '';
      renderBag(view === 'checkout-preview');
      dialog.querySelector('[data-shop-country]')?.focus({preventScroll: true});
      announcement.textContent = `Shipping to ${shippingRates[country].name}: ${shippingCost() ? money(shippingCost()) : 'free'}.`;
    });

    dialog.addEventListener('cancel', event => { event.preventDefault(); closeShop(false); });
    window.addEventListener('hashchange', syncView);
    window.addEventListener('storage', event => {
      if (event.key !== storageKey && event.key !== countryKey && event.key !== null) return;
      cart = readCart();
      country = readCountry();
      syncBag();
      if (view === 'bag' || view === 'checkout-preview') { renderBag(view === 'checkout-preview'); focusTitle(); }
    });
    syncBag();
    syncView();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialiseShop, {once:true});
  else initialiseShop();
})();
