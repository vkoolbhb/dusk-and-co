(() => {
  'use strict';

  // Resolve assets relative to this script, so the shop works from docs/, docs/nl/ and docs/de/.
  const scriptSrc = document.currentScript?.src || document.baseURI;
  const assetUrl = path => new URL(path, scriptSrc).href;
  const pageLang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  const lang = ['en', 'nl', 'de'].includes(pageLang) ? pageLang : 'en';
  const locale = { en: 'en-IE', nl: 'nl-NL', de: 'de-DE' }[lang];

  const responsible = {
    en: 'Building Healthy Bodies B.V., De Lelie 4, 0002, 4322 NP Scharendijke, the Netherlands.',
    nl: 'Building Healthy Bodies B.V., De Lelie 4, 0002, 4322 NP Scharendijke, Nederland.',
    de: 'Building Healthy Bodies B.V., De Lelie 4, 0002, 4322 NP Scharendijke, Niederlande.'
  };

  const translations = {
    en: {
      products: {
        spray: {
          name: 'Magnesium Spray', alt: 'Dusk & Co. magnesium spray in an amber glass bottle',
          introduction: 'Magnesium chloride from Dutch soil and Dutch spring water, hand-filled in a dark glass bottle. A fragrance-free body spray to keep by your bedside.',
          details: [
            ['Ingredients', 'Aqua, Magnesium Chloride. Made with Dutch spring water and magnesium chloride from Dutch soil. Fragrance-free.'],
            ['How to use', 'Use 3–5 sprays on the skin, for example on the soles of your feet or your legs. Switch spots. Let it absorb; rinse off after 20 minutes if you like.'],
            ['Things to know', 'For external use only. Do not use on dry skin or small wounds. Keep out of reach of children. Store in a cool, dry place away from direct sunlight.'],
            ['Responsible person', responsible.en]
          ]
        },
        flakes: {
          name: 'Magnesium Bath Flakes', alt: 'Dusk & Co. magnesium bath flakes in a resealable pouch',
          introduction: 'Mineral flakes of magnesium chloride from Dutch soil. Dissolve them in a warm bath or fill a basin for an evening foot soak.',
          details: [
            ['Ingredients', 'Magnesium Chloride. Magnesium chloride flakes from Dutch soil.'],
            ['How to use', 'Add 250–500 g to a warm bath, or 50–100 g to a foot bath. Swirl to dissolve the flakes, then soak for 20–30 minutes.'],
            ['Care & storage', 'Reseal the pouch and store in a dry place. For external use. Use in a regular bath or basin. The salts can affect metal parts in electric foot baths and whirlpools. Keep out of reach of children.'],
            ['Responsible person', responsible.en]
          ]
        },
        set: {
          name: 'The Evening Set', size: 'Spray 100 ml + Bath Flakes 1 kg', alt: 'Dusk & Co. Magnesium Spray and Magnesium Bath Flakes',
          introduction: 'The magnesium spray for your bedside and the bath flakes for your bath, together in one set.',
          details: [['Responsible person', responsible.en]]
        }
      },
      countries: { NL: 'Netherlands', BE: 'Belgium', DE: 'Germany' },
      deliveryNL: '3–5 working days', deliveryBEDE: '3–7 working days',
      items: n => `${n} ${n === 1 ? 'item' : 'items'}`,
      openBag: n => `Open bag, ${n} ${n === 1 ? 'item' : 'items'}`,
      closePanel: 'Close panel',
      quantityFor: name => `Quantity for ${name}`,
      decrease: name => `Decrease quantity of ${name}`,
      increase: name => `Increase quantity of ${name}`,
      addToBag: 'Add to bag',
      shipTo: 'Ship to',
      qty: 'Qty',
      removeLabel: name => `Remove ${name} from your bag`,
      remove: 'Remove',
      checkoutTitle: 'Checkout preview',
      bagTitle: 'Your bag',
      empty: 'Your bag is empty.',
      explore: 'Explore the collection',
      previewNote: 'This is a private shop preview. Payments and delivery options will be available when the shop opens.',
      backToBag: 'Back to bag',
      previewCheckout: 'Preview checkout',
      linesLabel: 'Products in bag',
      subtotal: 'Subtotal',
      shipping: 'Shipping',
      free: 'Free',
      total: 'Total',
      inclVat: 'incl. VAT',
      freeShippingHint: amount => `Add ${amount} more for free shipping.`,
      continueShopping: 'Continue shopping',
      added: name => `${name} added to your bag.`,
      maximum: 'Your bag already holds the maximum quantity for this item.',
      removed: name => `${name} removed.`,
      shippingTo: (place, cost) => `Shipping to ${place}: ${cost || 'free'}.`
    },
    nl: {
      products: {
        spray: {
          name: 'Magnesiumspray', alt: 'Dusk & Co. magnesiumspray in een amberkleurige glazen fles',
          introduction: 'Magnesiumchloride uit de Nederlandse bodem en Nederlands bronwater, met de hand afgevuld in een donkere glazen fles. Een parfumvrije bodyspray, voor op je nachtkastje.',
          details: [
            ['Ingrediënten', 'Aqua, Magnesium Chloride. Gemaakt met Nederlands bronwater en magnesiumchloride uit de Nederlandse bodem. Parfumvrij.'],
            ['Gebruik', '3–5 sprays op de huid, bijvoorbeeld op je voetzolen of benen. Wissel van plek. Laat intrekken; eventueel na 20 minuten afspoelen.'],
            ['Goed om te weten', 'Alleen voor uitwendig gebruik. Niet gebruiken op droge huid of wondjes. Buiten bereik van kinderen bewaren. Koel, droog en buiten direct zonlicht bewaren.'],
            ['Verantwoordelijke persoon', responsible.nl]
          ]
        },
        flakes: {
          name: 'Magnesium-badvlokken', alt: 'Dusk & Co. magnesium-badvlokken in een hersluitbare zak',
          introduction: 'Mineraalvlokken van magnesiumchloride uit de Nederlandse bodem. Los ze op in een warm bad, of vul een teiltje voor een voetenbad in de avond.',
          details: [
            ['Ingrediënten', 'Magnesium Chloride. Magnesiumchloridevlokken uit de Nederlandse bodem.'],
            ['Gebruik', 'Doe 250–500 g in een warm bad, of 50–100 g in een voetenbad. Roer tot de vlokken zijn opgelost en neem er 20–30 minuten de tijd voor.'],
            ['Bewaren & goed om te weten', 'Sluit de zak goed af en bewaar hem op een droge plek. Voor uitwendig gebruik. Gebruik in een gewoon bad of teiltje. De zouten kunnen metalen onderdelen van elektrische voetenbaden en bubbelbaden aantasten. Buiten bereik van kinderen bewaren.'],
            ['Verantwoordelijke persoon', responsible.nl]
          ]
        },
        set: {
          name: 'The Evening Set', size: 'Spray 100 ml + badvlokken 1 kg', alt: 'Dusk & Co. Magnesiumspray en Magnesium-badvlokken',
          introduction: 'De magnesiumspray voor op je nachtkastje en de badvlokken voor in bad, samen in één set.',
          details: [['Verantwoordelijke persoon', responsible.nl]]
        }
      },
      countries: { NL: 'Nederland', BE: 'België', DE: 'Duitsland' },
      deliveryNL: '3–5 werkdagen', deliveryBEDE: '3–7 werkdagen',
      items: n => `${n} ${n === 1 ? 'artikel' : 'artikelen'}`,
      openBag: n => `Winkelmand openen, ${n} ${n === 1 ? 'artikel' : 'artikelen'}`,
      closePanel: 'Venster sluiten',
      quantityFor: name => `Aantal voor ${name}`,
      decrease: name => `Aantal van ${name} verlagen`,
      increase: name => `Aantal van ${name} verhogen`,
      addToBag: 'In winkelmand',
      shipTo: 'Verzenden naar',
      qty: 'Aantal',
      removeLabel: name => `${name} uit je winkelmand verwijderen`,
      remove: 'Verwijderen',
      checkoutTitle: 'Afrekenen (voorbeeld)',
      bagTitle: 'Je winkelmand',
      empty: 'Je winkelmand is leeg.',
      explore: 'Bekijk de collectie',
      previewNote: 'Dit is een besloten voorbeeld van de winkel. Betalen en bezorgopties zijn beschikbaar zodra de winkel opengaat.',
      backToBag: 'Terug naar winkelmand',
      previewCheckout: 'Naar afrekenen (voorbeeld)',
      linesLabel: 'Producten in winkelmand',
      subtotal: 'Subtotaal',
      shipping: 'Verzendkosten',
      free: 'Gratis',
      total: 'Totaal',
      inclVat: 'incl. btw',
      freeShippingHint: amount => `Nog ${amount} tot gratis verzending.`,
      continueShopping: 'Verder winkelen',
      added: name => `${name} is toegevoegd aan je winkelmand.`,
      maximum: 'Je winkelmand bevat al het maximale aantal van dit artikel.',
      removed: name => `${name} verwijderd.`,
      shippingTo: (place, cost) => `Verzending naar ${place}: ${cost || 'gratis'}.`
    },
    de: {
      products: {
        spray: {
          name: 'Magnesiumspray', alt: 'Dusk & Co. Magnesiumspray in einer bernsteinfarbenen Glasflasche',
          introduction: 'Magnesiumchlorid aus niederländischem Boden und niederländisches Quellwasser, von Hand in eine dunkle Glasflasche abgefüllt. Ein unparfümiertes Körperspray für deinen Nachttisch.',
          details: [
            ['Inhaltsstoffe', 'Aqua, Magnesium Chloride. Hergestellt mit niederländischem Quellwasser und Magnesiumchlorid aus niederländischem Boden. Parfümfrei.'],
            ['Anwendung', '3–5 Sprühstöße auf die Haut, zum Beispiel auf die Fußsohlen oder Beine. Wechsle die Stelle. Einziehen lassen; bei Bedarf nach 20 Minuten abspülen.'],
            ['Gut zu wissen', 'Nur zur äußerlichen Anwendung. Nicht auf trockener Haut oder kleinen Wunden anwenden. Außerhalb der Reichweite von Kindern aufbewahren. Kühl, trocken und vor direktem Sonnenlicht geschützt aufbewahren.'],
            ['Verantwortliche Person', responsible.de]
          ]
        },
        flakes: {
          name: 'Magnesium-Badeflocken', alt: 'Dusk & Co. Magnesium-Badeflocken in einem wiederverschließbaren Beutel',
          introduction: 'Mineralflocken: Magnesiumchlorid aus niederländischem Boden. Löse sie in einem warmen Bad auf oder fülle eine Schüssel für ein abendliches Fußbad.',
          details: [
            ['Inhaltsstoffe', 'Magnesium Chloride. Magnesiumchlorid-Flocken aus niederländischem Boden.'],
            ['Anwendung', '250–500 g in ein warmes Vollbad oder 50–100 g in ein Fußbad geben. Umrühren, bis sich die Flocken aufgelöst haben, und 20–30 Minuten baden.'],
            ['Aufbewahrung & Hinweise', 'Beutel wieder verschließen und trocken lagern. Nur zur äußerlichen Anwendung. In einer normalen Badewanne oder Schüssel verwenden. Die Salze können Metallteile in elektrischen Fußbädern und Whirlpools angreifen. Außerhalb der Reichweite von Kindern aufbewahren.'],
            ['Verantwortliche Person', responsible.de]
          ]
        },
        set: {
          name: 'The Evening Set', size: 'Spray 100 ml + Badeflocken 1 kg', alt: 'Dusk & Co. Magnesiumspray und Magnesium-Badeflocken',
          introduction: 'Das Magnesiumspray für deinen Nachttisch und die Badeflocken für dein Bad, zusammen in einem Set.',
          details: [['Verantwortliche Person', responsible.de]]
        }
      },
      countries: { NL: 'Niederlande', BE: 'Belgien', DE: 'Deutschland' },
      deliveryNL: '3–5 Werktage', deliveryBEDE: '3–7 Werktage',
      items: n => `${n} Artikel`,
      openBag: n => `Warenkorb öffnen, ${n} Artikel`,
      closePanel: 'Fenster schließen',
      quantityFor: name => `Menge für ${name}`,
      decrease: name => `Menge von ${name} verringern`,
      increase: name => `Menge von ${name} erhöhen`,
      addToBag: 'In den Warenkorb',
      shipTo: 'Lieferung nach',
      qty: 'Menge',
      removeLabel: name => `${name} aus dem Warenkorb entfernen`,
      remove: 'Entfernen',
      checkoutTitle: 'Kasse (Vorschau)',
      bagTitle: 'Dein Warenkorb',
      empty: 'Dein Warenkorb ist leer.',
      explore: 'Zur Kollektion',
      previewNote: 'Dies ist eine private Vorschau des Shops. Zahlung und Versandoptionen sind verfügbar, sobald der Shop öffnet.',
      backToBag: 'Zurück zum Warenkorb',
      previewCheckout: 'Zur Kasse (Vorschau)',
      linesLabel: 'Produkte im Warenkorb',
      subtotal: 'Zwischensumme',
      shipping: 'Versandkosten',
      free: 'Kostenlos',
      total: 'Gesamt',
      inclVat: 'inkl. MwSt.',
      freeShippingHint: amount => `Noch ${amount} bis zum kostenlosen Versand.`,
      continueShopping: 'Weiter einkaufen',
      added: name => `${name} wurde in den Warenkorb gelegt.`,
      maximum: 'Dein Warenkorb enthält bereits die Höchstmenge dieses Artikels.',
      removed: name => `${name} entfernt.`,
      shippingTo: (place, cost) => `Versand nach ${place}: ${cost || 'kostenlos'}.`
    }
  };
  const text = translations[lang];

  function initialiseShop() {
    const stock = {
      spray: { size: '100 ml', price: 1995, image: assetUrl('assets/spray.webp'), ...text.products.spray },
      flakes: { size: '1 kg', price: 2495, image: assetUrl('assets/flakes.webp'), ...text.products.flakes },
      // Bundle: its own product with its own price (separately €44.90). Not part of the product pop-up routes.
      set: { price: 3995, image: assetUrl('assets/spray.webp'), ...text.products.set }
    };
    const productIds = Object.keys(stock);
    const currency = new Intl.NumberFormat(locale, {style: 'currency', currency: 'EUR'});
    const money = cents => currency.format(cents / 100);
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
        el.setAttribute('aria-label', text.openBag(total));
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

    const closeButton = `<button type="button" class="dusk-shop-close" data-shop-close aria-label="${text.closePanel}"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>`;

    function stepper(value, kind, name) {
      return `<div class="dusk-shop-stepper" role="group" aria-label="${text.quantityFor(name)}">
        <button type="button" data-shop-step="-1" data-step-kind="${kind}" aria-label="${text.decrease(name)}" ${value <= 1 ? 'disabled' : ''}>−</button>
        <span aria-live="polite" aria-atomic="true">${value}</span>
        <button type="button" data-shop-step="1" data-step-kind="${kind}" aria-label="${text.increase(name)}" ${value >= 99 ? 'disabled' : ''}>+</button></div>`;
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
          <div class="dusk-shop-product-actions">${stepper(productQuantity, 'product', item.name)}<button type="button" class="dusk-shop-primary" data-add-selected="${id}">${text.addToBag}</button></div>
          <div class="dusk-shop-accordion">${accordions}</div>
        </div></div>`;
    }

    const countryKey = 'dusk-co-country-v1';
    const shippingRates = {
      NL: { name: text.countries.NL, cost: 695, freeFrom: 3500, delivery: text.deliveryNL },
      BE: { name: text.countries.BE, cost: 995, freeFrom: 4995, delivery: text.deliveryBEDE },
      DE: { name: text.countries.DE, cost: 995, freeFrom: 4995, delivery: text.deliveryBEDE }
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
      return `<div class="dusk-shop-country"><label for="dusk-shop-country">${text.shipTo}</label>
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
          <p>${item.size}${review ? ` · ${text.qty} ${cart[id]}` : ''}</p>
          ${review ? '' : stepper(cart[id], id, item.name)}</div>
          <div class="dusk-shop-line-end"><span>${money(item.price * cart[id])}</span>
          ${review ? '' : `<button type="button" class="dusk-shop-text" data-shop-remove="${id}" aria-label="${text.removeLabel(item.name)}">${text.remove}</button>`}</div>
        </li>`;
      }).join('');
    }

    function renderBag(review = false) {
      dialog.dataset.panel = 'bag';
      const hasItems = productIds.some(id => cart[id]);
      const title = review && hasItems ? text.checkoutTitle : text.bagTitle;
      const count = productIds.reduce((sum, id) => sum + (cart[id] || 0), 0);
      const start = `${closeButton}<div class="dusk-shop-bag"><header class="dusk-shop-bag-header">
        <p class="dusk-shop-kicker">Dusk &amp; Co.</p><h2 id="dusk-shop-title" tabindex="-1">${title}</h2></header>`;
      if (!hasItems) {
        dialog.innerHTML = `${start}<div class="dusk-shop-empty"><p>${text.empty}</p><button class="dusk-shop-primary" type="button" data-shop-browse>${text.explore}</button></div></div>`;
        return;
      }
      const update = !review && justAdded ? `<p class="dusk-shop-added" role="status">${justAdded}</p>` : '';
      const info = review ? `<p class="dusk-shop-preview-note">${text.previewNote}</p>` : '';
      const action = review
        ? `<button type="button" class="dusk-shop-primary" data-shop-view="bag">${text.backToBag}</button>`
        : `<button type="button" class="dusk-shop-primary" data-shop-view="checkout-preview">${text.previewCheckout}</button>`;
      dialog.innerHTML = `${start}${update}${info}<ul class="dusk-shop-lines" aria-label="${text.linesLabel}">${cartItems(review)}</ul>
        <div class="dusk-shop-totals">${review ? '' : countryPicker()}<p><span>${text.subtotal} <small>(${text.items(count)})</small></span><strong>${money(totalCost())}</strong></p>
        <p><span>${text.shipping} <small>(${shippingLabel()})</small></span><strong>${shippingCost() ? money(shippingCost()) : text.free}</strong></p>
        <p><span>${text.total} <small>(${text.inclVat})</small></span><strong>${money(totalCost() + shippingCost())}</strong></p>
        ${shippingCost() ? `<p class="dusk-shop-preview-note">${text.freeShippingHint(money(shippingRates[country].freeFrom - totalCost()))}</p>` : ''}${action}
        ${review ? '' : `<button type="button" class="dusk-shop-subtle" data-shop-browse>${text.continueShopping}</button>`}</div></div>`;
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
      // Pages without a product grid (product pages) send "Explore the collection" to the shop page.
      if (browse && !collection) { location.href = 'shop.html'; return; }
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
      justAdded = added ? text.added(stock[id].name) : text.maximum;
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
        announcement.textContent = text.removed(stock[id].name);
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
      announcement.textContent = text.shippingTo(shippingRates[country].name, shippingCost() ? money(shippingCost()) : '');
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
