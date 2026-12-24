/* ==========================================================================
   EstateView PH — Interactive Listings, Filtering, Favorites & Viewing Form
   ========================================================================== */

const PROPERTIES = [
  {
    id: "north-olympus-qc",
    title: "Prime Commercial–Residential Property Along North Olympus Ave",
    location: "Lot 7 Block 26, Olympus Ave., North Olympus, Quezon City",
    region: "Quezon City",
    type: "Commercial-Residential",
    badge: "Price Reduced",
    badgeClass: "reduced",
    price: 16000000,
    oldPrice: 18000000,
    priceNote: "Cash Payment Only",
    lotSqm: 150,
    floorSqm: 250,
    specLabel1: "Year Built",
    specValue1: "2015",
    specLabel2: "Parking",
    specValue2: "Up to 3 Vehicles",
    image: "assets/olympus-property.jpg",
    mapUrl: "https://maps.app.goo.gl/YzSPqZi9Bs2fXeKt8?g_st=ifm",
    contactPhone: "0956-871-5265",
    summary:
      "Two-storey income-ready main-road property approx. 600m from Olympus Gate with 2 commercial spaces, rear studio, and 2nd-floor residence.",
    description:
      "A rare opportunity to own a high-value commercial–residential property strategically located along the main road of North Olympus—ideal for business income, excellent accessibility, and comfortable living in one address. Non-flood area, approx. 600 meters from Olympus Gate. Owner is moving to Tagaytay.",
    breakdownLeftTitle: "Ground & Second Floor Layout",
    breakdownLeft: [
      "Ground Floor: 2 commercial spaces fronting the main road (shops, offices, or rental income)",
      "Ground Floor: 1 covered car garage + spacious rear studio-type room",
      "Ground Floor: Kitchen / laundry area and 1 toilet & bath",
      "Second Floor: Open-concept living, dining, and kitchen + 2 toilet & bath",
      "Parking: 1 covered garage + space for up to 2 additional vehicles in front",
    ],
    breakdownRightTitle: "Nearby Landmarks & Terms",
    breakdownRight: [
      "Near S&R, Landers, Robinsons, Ayala Fairview Terraces & SM Fairview",
      "Close to fast-food chains, groceries, schools, and daily essentials",
      "Clean Title & Updated Real Property Tax (RPT)",
      "Capital Gains Tax (CGT) shouldered by Seller",
      "DST, registration, transfer tax & other fees shouldered by Buyer",
      "One-time cash payment only (no bank financing or installment)",
    ],
    viewingNote:
      "Viewing Guidelines: Direct buyers only (no viewing for brokers or agents). Valid government-issued ID required prior to viewing for security purposes.",
  },
  {
    id: "plantacion-meridienne-lipa",
    title: "Plantacion Meridienne Fully Furnished House & Lot",
    location: "Plantacion Meridienne, Lipa City, Batangas",
    region: "Lipa",
    type: "House & Lot",
    badge: "Fully Furnished",
    badgeClass: "furnished",
    price: 9300000,
    oldPrice: null,
    priceNote: "Negotiable",
    lotSqm: 263,
    floorSqm: 160,
    specLabel1: "Bedrooms / T&B",
    specValue1: "4 Beds • 2 T&B",
    specLabel2: "Garage",
    specValue2: "2-Car Garage",
    image: "assets/lipa-property.jpg",
    mapUrl: null,
    contactPhone: "+63 956 871 5265 / +63 923 172 7350",
    summary:
      "263 sqm corner lot two-storey Floridian-inspired home in a 43-hectare gated Vista Land community. All furniture and appliances included.",
    description:
      "Spacious, move-in-ready two-storey residence inside Plantacion Meridienne—an established 43-hectare master-planned gated residential community by the Vista Land Group. Ideal for families, retirees, balikbayans, and OFWs seeking Lipa City's cooler climate away from Metro Manila congestion.",
    breakdownLeftTitle: "House & Lot Features",
    breakdownLeft: [
      "263 sqm corner lot with spacious yard, patio, and balcony",
      "Approx. 160 sqm floor area including outdoor spaces",
      "4 bedrooms and 2 toilets & baths",
      "2-car garage, full-size kitchen, and separate service kitchen",
      "Fully furnished — all furniture and appliances included",
    ],
    breakdownRightTitle: "Subdivision Amenities & Terms",
    breakdownRight: [
      "Gated community with 24/7 security, clubhouse, and swimming pool",
      "Basketball & tennis courts, parks, and children's playgrounds",
      "Accessible to shopping malls, hospitals, schools, and STAR Tollway",
      "Clean Title, ready to transfer",
      "Capital Gains Tax (CGT) shouldered by Seller; other transfer expenses by Buyer",
    ],
    viewingNote:
      "For inquiries and private viewing appointments, contact +63 956 871 5265 or +63 923 172 7350.",
  },
];

// State
const state = {
  search: "",
  type: "all",
  maxPrice: "all",
  sort: "featured",
  savedOnly: false,
  favorites: new Set(JSON.parse(localStorage.getItem("estateview_ph_favorites") || "[]")),
};

// Elements
const listingsGrid = document.getElementById("listingsGrid");
const emptyState = document.getElementById("emptyState");
const resultsSummary = document.getElementById("resultsSummary");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const emptyResetBtn = document.getElementById("emptyResetBtn");

const searchInput = document.getElementById("searchInput");
const typeSelect = document.getElementById("typeSelect");
const priceSelect = document.getElementById("priceSelect");
const sortSelect = document.getElementById("sortSelect");
const heroSearchForm = document.getElementById("heroSearchForm");

const filterPills = document.querySelectorAll(".pill[data-filter]");
const savedFilterBtn = document.getElementById("savedFilterBtn");
const savedCountBadge = document.getElementById("savedCountBadge");
const savedPillCount = document.getElementById("savedPillCount");
const navSavedBtn = document.getElementById("navSavedBtn");
const mobileSavedBtn = document.getElementById("mobileSavedBtn");

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

const propertyModal = document.getElementById("propertyModal");
const modalBody = document.getElementById("modalBody");
const modalCloseBtn = document.getElementById("modalCloseBtn");

const tourForm = document.getElementById("tourForm");
const tourProperty = document.getElementById("tourProperty");
const tourDate = document.getElementById("tourDate");
const formConfirmation = document.getElementById("formConfirmation");

// Helpers
const formatPHP = (amount) =>
  new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(amount);

function persistFavorites() {
  localStorage.setItem("estateview_ph_favorites", JSON.stringify([...state.favorites]));
  const count = state.favorites.size;
  savedCountBadge.textContent = count;
  savedPillCount.textContent = count;
}

function getFilteredProperties() {
  const query = state.search.trim().toLowerCase();

  const filtered = PROPERTIES.filter((item) => {
    const searchable = [
      item.title,
      item.location,
      item.region,
      item.type,
      item.summary,
      item.description,
      ...item.breakdownLeft,
      ...item.breakdownRight,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = !query || searchable.includes(query);
    const matchesType = state.type === "all" || item.type === state.type;
    const matchesPrice = state.maxPrice === "all" || item.price <= Number(state.maxPrice);
    const matchesSaved = !state.savedOnly || state.favorites.has(item.id);

    return matchesSearch && matchesType && matchesPrice && matchesSaved;
  });

  if (state.sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sort === "lot-desc") {
    filtered.sort((a, b) => b.lotSqm - a.lotSqm);
  }

  return filtered;
}

function syncFilterUI() {
  filterPills.forEach((pill) => {
    pill.classList.toggle("active", !state.savedOnly && pill.dataset.filter === state.type);
  });
  savedFilterBtn.classList.toggle("active", state.savedOnly);
  typeSelect.value = state.type;
  priceSelect.value = state.maxPrice;
  searchInput.value = state.search;

  const hasActiveFilters =
    state.search.trim() !== "" ||
    state.type !== "all" ||
    state.maxPrice !== "all" ||
    state.savedOnly;
  resetFiltersBtn.hidden = !hasActiveFilters;
}

function renderListings() {
  const items = getFilteredProperties();
  syncFilterUI();

  resultsSummary.textContent =
    items.length === 1 ? "Showing 1 property" : `Showing ${items.length} properties`;

  if (items.length === 0) {
    listingsGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  listingsGrid.innerHTML = items
    .map((item) => {
      const isSaved = state.favorites.has(item.id);
      return `
        <article class="property-card" data-id="${item.id}">
          <div class="card-media">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <div class="card-badges">
              <span class="status-badge ${item.badgeClass}">${item.badge}</span>
              <span class="status-badge">${item.type}</span>
            </div>
            <button
              type="button"
              class="favorite-btn ${isSaved ? "saved" : ""}"
              data-fav-id="${item.id}"
              aria-label="${isSaved ? "Remove from saved" : "Save property"}"
              aria-pressed="${isSaved}"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </button>
          </div>
          <div class="card-body">
            <div class="card-price-row">
              <span class="card-price">${formatPHP(item.price)}</span>
              ${item.oldPrice ? `<span class="card-old-price">${formatPHP(item.oldPrice)}</span>` : ""}
              <span class="card-price-note">${item.priceNote}</span>
            </div>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-location">${item.location}</p>
            <p class="card-summary">${item.summary}</p>
            <div class="card-specs">
              <span>Lot: ${item.lotSqm} sqm</span>
              <span>&bull;</span>
              <span>Floor: ~${item.floorSqm} sqm</span>
              <span>&bull;</span>
              <span>${item.specValue2}</span>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-outline btn-sm view-details-btn" data-view-id="${item.id}">
                View Full Details
              </button>
              ${
                item.mapUrl
                  ? `<a href="${item.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Google Maps</a>`
                  : `<button type="button" class="btn btn-primary btn-sm quick-book-btn" data-book-id="${item.id}">Book Viewing</button>`
              }
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function openPropertyModal(propertyId) {
  const item = PROPERTIES.find((p) => p.id === propertyId);
  if (!item) return;

  const isSaved = state.favorites.has(item.id);

  modalBody.innerHTML = `
    <img src="${item.image}" alt="${item.title}" class="modal-hero-img" />
    <div class="modal-details">
      <div class="modal-header-row">
        <div>
          <p class="eyebrow">${item.type} &bull; ${item.region}</p>
          <h2 id="modalTitle">${item.title}</h2>
          <p class="card-location">${item.location}</p>
        </div>
        <div>
          <div class="modal-price">${formatPHP(item.price)}</div>
          ${item.oldPrice ? `<div class="card-old-price">From ${formatPHP(item.oldPrice)}</div>` : ""}
          <span class="card-price-note">${item.priceNote}</span>
        </div>
      </div>

      <p>${item.description}</p>

      <div class="modal-specs-grid">
        <div class="modal-spec">
          <span>Lot Area</span>
          <strong>${item.lotSqm} sqm</strong>
        </div>
        <div class="modal-spec">
          <span>Floor Area</span>
          <strong>Approx. ${item.floorSqm} sqm</strong>
        </div>
        <div class="modal-spec">
          <span>${item.specLabel1}</span>
          <strong>${item.specValue1}</strong>
        </div>
        <div class="modal-spec">
          <span>${item.specLabel2}</span>
          <strong>${item.specValue2}</strong>
        </div>
      </div>

      <div class="modal-sections-grid">
        <div class="modal-box">
          <h4>${item.breakdownLeftTitle}</h4>
          <ul class="modal-list">
            ${item.breakdownLeft.map((line) => `<li>${line}</li>`).join("")}
          </ul>
        </div>
        <div class="modal-box">
          <h4>${item.breakdownRightTitle}</h4>
          <ul class="modal-list">
            ${item.breakdownRight.map((line) => `<li>${line}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="modal-notice">
        <strong>Viewing &amp; Inquiry Notes:</strong> ${item.viewingNote}
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="modalBookTourBtn" data-book-id="${item.id}">
          Schedule Viewing
        </button>
        ${
          item.mapUrl
            ? `<a href="${item.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Open Google Maps</a>`
            : ""
        }
        <button type="button" class="btn btn-outline" id="modalFavBtn" data-fav-id="${item.id}">
          ${isSaved ? "Saved" : "Save Property"}
        </button>
      </div>
    </div>
  `;

  propertyModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closePropertyModal() {
  propertyModal.hidden = true;
  document.body.style.overflow = "";
}

function toggleFavorite(id) {
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
  } else {
    state.favorites.add(id);
  }
  persistFavorites();
  renderListings();
}

function resetAllFilters() {
  state.search = "";
  state.type = "all";
  state.maxPrice = "all";
  state.savedOnly = false;
  renderListings();
}

function initTourForm() {
  tourProperty.innerHTML = PROPERTIES.map(
    (p) => `<option value="${p.id}">${p.title} (${formatPHP(p.price)})</option>`
  ).join("");

  const today = new Date().toISOString().split("T")[0];
  tourDate.min = today;
  tourDate.value = today;
}

// Event Listeners
heroSearchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.search = searchInput.value;
  state.type = typeSelect.value;
  state.maxPrice = priceSelect.value;
  state.savedOnly = false;
  renderListings();
  document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
});

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    state.savedOnly = false;
    state.type = pill.dataset.filter;
    renderListings();
  });
});

savedFilterBtn.addEventListener("click", () => {
  state.savedOnly = !state.savedOnly;
  renderListings();
});

[navSavedBtn, mobileSavedBtn].forEach((btn) => {
  btn.addEventListener("click", () => {
    state.savedOnly = true;
    renderListings();
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
  });
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  renderListings();
});

[resetFiltersBtn, emptyResetBtn].forEach((btn) => {
  btn.addEventListener("click", resetAllFilters);
});

document.querySelectorAll(".neighborhood-card").forEach((card) => {
  card.addEventListener("click", () => {
    state.search = card.dataset.region;
    state.type = "all";
    state.savedOnly = false;
    renderListings();
    document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
  });
});

listingsGrid.addEventListener("click", (e) => {
  const favBtn = e.target.closest("[data-fav-id]");
  if (favBtn) {
    toggleFavorite(favBtn.dataset.favId);
    return;
  }

  const viewBtn = e.target.closest("[data-view-id]");
  if (viewBtn) {
    openPropertyModal(viewBtn.dataset.viewId);
    return;
  }

  const quickBookBtn = e.target.closest("[data-book-id]");
  if (quickBookBtn) {
    tourProperty.value = quickBookBtn.dataset.bookId;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  }
});

modalBody.addEventListener("click", (e) => {
  const favBtn = e.target.closest("#modalFavBtn");
  if (favBtn) {
    const id = favBtn.dataset.favId;
    toggleFavorite(id);
    favBtn.textContent = state.favorites.has(id) ? "Saved" : "Save Property";
    return;
  }

  const bookBtn = e.target.closest("#modalBookTourBtn");
  if (bookBtn) {
    tourProperty.value = bookBtn.dataset.bookId;
    closePropertyModal();
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  }
});

modalCloseBtn.addEventListener("click", closePropertyModal);
propertyModal.addEventListener("click", (e) => {
  if (e.target === propertyModal) closePropertyModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !propertyModal.hidden) {
    closePropertyModal();
  }
});

mobileMenuBtn.addEventListener("click", () => {
  const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
  mobileMenuBtn.setAttribute("aria-expanded", String(!isExpanded));
  mobileNav.hidden = isExpanded;
});

document.querySelectorAll(".mobile-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

tourForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("tourName").value.trim();
  const phone = document.getElementById("tourPhone").value.trim();
  const selectedOption = tourProperty.options[tourProperty.selectedIndex]?.text || "Selected Property";
  const date = tourDate.value;

  formConfirmation.hidden = false;
  formConfirmation.innerHTML = `
    <strong>Viewing request noted, ${name}.</strong><br />
    We have logged your request for <em>${selectedOption}</em> on <strong>${date}</strong> (${phone}). For immediate confirmation, you may also text or call <strong>0956-871-5265</strong>.
  `;
  tourForm.reset();
  initTourForm();
});

// Initialize
document.getElementById("yearSpan").textContent = new Date().getFullYear();
persistFavorites();
initTourForm();
renderListings();
