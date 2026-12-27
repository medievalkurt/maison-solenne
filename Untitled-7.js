(() => {
  const packages = window.TOUR_PACKAGES || [];
  const money = value => `KES ${Number(value).toLocaleString("en-KE")}`;
  const params = new URLSearchParams(location.search);
  const esc = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const header = document.querySelector("#site-header");
  if (header) {
    header.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="site-header"><div class="container nav-wrap">
        <a class="brand" href="index.html">Acacia <span>Trails</span></a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">Menu</button>
        <nav id="primary-nav" aria-label="Main navigation">
          <a href="index.html">Home</a><a href="packages.html">Packages</a><a href="about.html">About &amp; Contact</a>
        </nav>
      </div></header>`;
    const toggle = header.querySelector(".menu-toggle");
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      header.querySelector("nav").classList.toggle("nav-open", !open);
    });
  }

  const footer = document.querySelector("#site-footer");
  if (footer) footer.innerHTML = `
    <footer class="site-footer"><div class="container footer-inner">
      <p><strong>Acacia Trails</strong> · Sample tour company website</p>
      <p>All prices are illustrative examples in Kenyan shillings per person.</p>
      <a href="about.html">Contact us</a>
    </div></footer>`;

  const image = label => `<div class="photo-placeholder" role="img" aria-label="${esc(label)}"><span>${esc(label)}</span></div>`;
  const card = item => `<article class="package-card">
    <a class="card-photo-link" href="package.html?id=${encodeURIComponent(item.id)}" aria-label="View ${esc(item.title)}">${image(item.image)}</a>
    <div class="card-body"><p class="eyebrow">${esc(item.country)} · ${esc(item.type)}</p>
      <h3><a href="package.html?id=${encodeURIComponent(item.id)}">${esc(item.title)}</a></h3>
      <p>${esc(item.description)}</p>
      <div class="card-meta"><span>${item.duration} days</span><strong>${money(item.price)} <small>/ person</small></strong></div>
    </div></article>`;

  const featured = document.querySelector("#featured-packages");
  if (featured) featured.innerHTML = packages.slice(0, 3).map(card).join("");

  const homeSearch = document.querySelector("#home-search");
  if (homeSearch) homeSearch.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(homeSearch);
    const query = new URLSearchParams();
    for (const key of ["country", "type", "budget"]) if (data.get(key)) query.set(key, data.get(key));
    location.href = `packages.html?${query}`;
  });

  const results = document.querySelector("#package-results");
  const filterForm = document.querySelector("#package-filters");
  if (results && filterForm) {
    for (const key of ["country", "type", "budget"]) {
      const value = params.get(key);
      if (value && filterForm.elements[key]) filterForm.elements[key].value = value;
    }
    const searchInput = filterForm.elements.q;
    if (params.get("q")) searchInput.value = params.get("q");

    const updateResults = () => {
      const data = new FormData(filterForm);
      const country = data.get("country"), type = data.get("type");
      const duration = Number(data.get("duration")) || Infinity;
      const budget = Number(data.get("budget")) || Infinity;
      const query = String(data.get("q") || "").trim().toLowerCase();
      let list = packages.filter(item =>
        (!country || item.country === country) &&
        (!type || item.type === type) &&
        item.duration <= duration &&
        item.price <= budget &&
        (!query || `${item.title} ${item.country} ${item.type} ${item.description}`.toLowerCase().includes(query))
      );
      if (data.get("sort") === "price-asc") list.sort((a, b) => a.price - b.price);
      if (data.get("sort") === "price-desc") list.sort((a, b) => b.price - a.price);
      results.innerHTML = list.length ? list.map(card).join() : `<p class="empty-state">No packages match those filters. Try changing your choices.</p>`;
      document.querySelector("#results-count").textContent = `${list.length} package${list.length === 1 ? "" : "s"} found`;
    };
    filterForm.addEventListener("input", updateResults);
    filterForm.addEventListener("change", updateResults);
    filterForm.addEventListener("reset", () => setTimeout(updateResults, 0));
    updateResults();
  }

  const detail = document.querySelector("#detail-content");
  const selected = packages.find(item => item.id === params.get("id")) || packages[0];
  if (detail) {
    if (!params.get("id") || !packages.some(item => item.id === params.get("id"))) {
      detail.innerHTML = `<p>Choose a package to see its details.</p><a class="button" href="packages.html">Browse packages</a>`;
    } else {
      document.title = `${selected.title} | Acacia Trails`;
      const list = items => `<ul>${items.map(value => `<li>${esc(value)}</li>`).join("")}</ul>`;
      detail.innerHTML = `
        <h1>${esc(selected.title)}</h1>
        <p class="intro">${esc(selected.description)}</p>
        ${image(selected.image)}
        <div class="detail-grid">
          <div>
            <h2>Sample itinerary · ${selected.duration} days</h2>
            <ol class="itinerary">${selected.itinerary.map((day, i) => `<li><strong>Day ${i + 1}</strong><span>${esc(day)}</span></li>`).join("")}</ol>
            <div class="two-col">
              <section><h2>Inclusions</h2>${list(selected.inclusions)}</section>
              <section><h2>Exclusions</h2>${list(selected.exclusions)}</section>
            </div>
            <h2>Gallery</h2>
            <div class="gallery">${[selected.image, `${selected.title} landscape`, `${selected.country} local experience`].map(image).join("")}</div>
          </div>
          <aside class="price-box">
            <p class="eyebrow">Example price · per person</p>
            <p class="price-large">${money(selected.price)}</p>
            <p>Adult example rate. Child example rate: ${money(selected.childPrice)}.</p>
            <label>Adults <input id="calc-adults" type="number" min="0" value="2"></label>
            <label>Children <input id="calc-children" type="number" min="0" value="0"></label>
            <p class="total-line">Estimated total <strong id="calc-total"></strong></p>
            <p class="form-hint">Illustrative estimate only; final quote may vary.</p>
            <a class="button full-width" href="booking.html?id=${encodeURIComponent(selected.id)}">Enquire / book</a>
          </aside>
        </div>`;
      const updateTotal = () => {
        const adults = Math.max(0, Number(document.querySelector("#calc-adults").value) || 0);
        const children = Math.max(0, Number(document.querySelector("#calc-children").value) || 0);
        document.querySelector("#calc-total").textContent = money(adults * selected.price + children * selected.childPrice);
      };
      document.querySelector("#calc-adults").addEventListener("input", updateTotal);
      document.querySelector("#calc-children").addEventListener("input", updateTotal);
      updateTotal();
    }
  }

  const bookingForm = document.querySelector("#booking-form");
  if (bookingForm) {
    const bookingPackage = packages.find(item => item.id === params.get("id"));
    const summary = document.querySelector("#booking-summary");
    if (bookingPackage) {
      summary.innerHTML = `<strong>Selected package:</strong> ${esc(bookingPackage.title)} — example adult rate ${money(bookingPackage.price)} per person.`;
      bookingForm.dataset.package = bookingPackage.id;
    } else {
      summary.textContent = "No package selected. You can still send a general trip enquiry.";
    }

    const dateField = bookingForm.elements.travelDate;
    dateField.min = new Date().toISOString().slice(0, 10);
    bookingForm.addEventListener("submit", event => {
      event.preventDefault();
      const message = document.querySelector("#booking-message");
      const data = new FormData(bookingForm);
      const phone = String(data.get("phone") || "").replace(/[\s()-]/g, "");
      const validPhone = /^(07|01)\d{8}$/.test(phone) || /^\+254[17]\d{8}$/.test(phone);
      const adults = Number(data.get("adults"));
      const children = Number(data.get("children"));
      if (!bookingForm.reportValidity()) return;
      if (!validPhone) {
        message.className = "error-message";
        message.textContent = "Enter a valid Kenyan number: 07XX…, 01XX… or +254…";
        bookingForm.elements.phone.focus();
        return;
      }
      if (adults < 1 || children < 0) {
        message.className = "error-message";
        message.textContent = "Please enter at least one adult and a valid number of children.";
        return;
      }
      message.className = "success-message";
      message.textContent = "Demo confirmation: your enquiry has been recorded on this page. No booking or payment was made.";
      bookingForm.reset();
      dateField.min = new Date().toISOString().slice(0, 10);
    });
  }

  const contactForm = document.querySelector("#contact-form");
  if (contactForm) contactForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    document.querySelector("#contact-message").className = "success-message";
    document.querySelector("#contact-message").textContent = "Thanks. This demo form does not send data to a server.";
    contactForm.reset();
  });
})();