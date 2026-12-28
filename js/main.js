    const products = [
      { id: 'cleanser', name: 'Cloudmilk Cleanser', category: 'Cleanse', detail: 'Oat + calendula · 150 ml', price: 28, tag: 'Bestseller', image: 'photo-1556229010-6c3f2c9ca5f8' },
      { id: 'serum', name: 'First Light Serum', category: 'Treat', detail: 'Vitamin C + kakadu plum · 30 ml', price: 42, tag: 'New', image: 'photo-1608248543803-ba4f8c70ae0b' },
      { id: 'cream', name: 'Soft Focus Cream', category: 'Moisturize', detail: 'Ceramides + squalane · 50 ml', price: 36, tag: '', image: 'photo-1601049541289-9b1b7bbbfe19' },
      { id: 'oil', name: 'Evening Ritual Oil', category: 'Moisturize', detail: 'Rosehip + evening primrose · 30 ml', price: 39, tag: '', image: 'photo-1608571423902-eed4a5ad8108' }
    ];
    const bag = new Map();
try { JSON.parse(localStorage.getItem('bag') || '[]').forEach(([id, q]) => { if (products.some(p => p.id === id) && Number.isInteger(q) && q > 0) bag.set(id, q); }); } catch {}
    const money = amount => `$${amount.toFixed(2)}`;
    const imageUrl = (id, width = 720) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
    const productGrid = document.querySelector('#product-grid');
    const bagCount = document.querySelector('#bag-count');
    const cartPanel = document.querySelector('#cart-panel');
    const overlay = document.querySelector('#overlay');
    const toast = document.querySelector('#toast');
    let toastTimer;

    function renderProducts(category = 'All') {
      const visible = category === 'All' ? products : products.filter(product => product.category === category);
      productGrid.innerHTML = visible.map(product => `
        <article class="product-card">
          <div class="product-image">
            <img src="${imageUrl(product.image)}" alt="${product.name}" loading="lazy">
            ${product.tag ? `<span class="tag">${product.tag}</span>` : ''}
            <button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to bag">+</button>
          </div>
          <div class="product-meta"><span class="product-name">${product.name}</span><span class="product-price">${money(product.price)}</span></div>
          <div class="product-detail">${product.detail}</div>
        </article>`).join('');
    }

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
    }

    function renderCart() {
      const entries = [...bag.entries()];
try { localStorage.setItem('bag', JSON.stringify(entries)); } catch {}
      const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
      const total = entries.reduce((sum, [id, quantity]) => sum + products.find(product => product.id === id).price * quantity, 0);
      bagCount.textContent = count;
      document.querySelector('#cart-heading-count').textContent = `(${count})`;
      document.querySelector('#cart-total').textContent = money(total);
      document.querySelector('#checkout').disabled = count === 0;
      document.querySelector('#cart-items').innerHTML = entries.length ? entries.map(([id, quantity]) => {
        const product = products.find(item => item.id === id);
        return `<div class="cart-item"><img src="${imageUrl(product.image, 180)}" alt=""><div><div class="cart-item-name">${product.name}</div><div class="cart-item-price">${quantity} × ${money(product.price)}</div></div><button class="remove-item" type="button" data-remove="${id}" aria-label="Remove ${product.name}">Remove</button></div>`;
      }).join('') : '<p class="cart-empty">Your bag is taking a little breather.</p>';
    }

    function setCartOpen(open) {
      cartPanel.classList.toggle('open', open);
      overlay.classList.toggle('open', open);
      cartPanel.setAttribute('aria-hidden', String(!open));
      cartPanel.inert = !open;
      document.querySelectorAll('.announcement, .site-header, main, footer').forEach(el => { el.inert = open; });
      document.body.style.overflow = open ? 'hidden' : '';
      document.querySelector(open ? '.close-cart' : '.bag-button').focus({ preventScroll: true });
    }

    document.querySelector('.filters').addEventListener('click', event => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      document.querySelectorAll('.filter').forEach(filter => {
        const active = filter === button;
        filter.classList.toggle('active', active);
        filter.setAttribute('aria-pressed', String(active));
      });
      renderProducts(button.dataset.filter);
    });

    productGrid.addEventListener('click', event => {
      const button = event.target.closest('[data-add]');
      if (!button) return;
      const id = button.dataset.add;
      bag.set(id, (bag.get(id) || 0) + 1);
      renderCart();
      showToast(`${products.find(product => product.id === id).name} added to your bag`);
    });

    document.querySelector('.bag-button').addEventListener('click', () => setCartOpen(true));
    document.querySelector('.close-cart').addEventListener('click', () => setCartOpen(false));
    overlay.addEventListener('click', () => setCartOpen(false));
    document.querySelector('#cart-items').addEventListener('click', event => {
      const button = event.target.closest('[data-remove]');
      if (!button) return;
      bag.delete(button.dataset.remove);
      renderCart();
      document.querySelector('.close-cart').focus();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && cartPanel.classList.contains('open')) setCartOpen(false);
    });
    document.querySelector('#checkout').addEventListener('click', () => showToast('Checkout is ready to connect to your store platform.'));
    document.querySelector('#signup-form').addEventListener('submit', event => {
      event.preventDefault();
      document.querySelector('#signup-status').textContent = 'You’re on the list. Look out for a note from us soon.';
      event.currentTarget.reset();
    });

    renderProducts();
    renderCart();

    document.querySelector('.ritual').addEventListener('click', event => {
      const step = event.target.closest('[data-ritual]');
      if (step) document.querySelector(`[data-filter="${step.dataset.ritual}"]`).click();
    });
