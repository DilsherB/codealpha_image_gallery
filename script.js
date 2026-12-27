const images = [
  {
    title: "Alpine Dawn",
    category: "nature",
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Misty Pine Forest",
    category: "nature",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Desert Dunes at Dusk",
    category: "nature",
    src: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Glass Atrium",
    category: "architecture",
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Geometric Facade",
    category: "architecture",
    src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Minimalist Concrete",
    category: "architecture",
    src: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Venice Canal Morning",
    category: "travel",
    src: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Santorini Horizon",
    category: "travel",
    src: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Kyoto Lantern Street",
    category: "travel",
    src: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Developer Workspace",
    category: "technology",
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Circuit Macro",
    category: "technology",
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Neon Server Corridor",
    category: "technology",
    src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
  },
];

// DOM Elements
const galleryGrid = document.getElementById("galleryGrid");
const filterGroup = document.getElementById("filterGroup");
const resultCount = document.getElementById("resultCount");

const lightbox = document.getElementById("lightbox");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxCounter = document.getElementById("lightboxCounter");

// State
let activeFilter = "all";
let filteredImages = [...images];
let currentIndex = 0;

// Render Gallery Cards
function renderGallery() {
  filteredImages =
    activeFilter === "all"
      ? [...images]
      : images.filter((item) => item.category === activeFilter);

  resultCount.textContent = `${filteredImages.length} ${
    filteredImages.length === 1 ? "photo" : "photos"
  }`;

  galleryGrid.innerHTML = "";

  filteredImages.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "gallery-card";
    card.tabIndex = 0;
    card.style.animationDelay = `${index * 0.04}s`;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open ${item.title}`);

    card.innerHTML = `
      <img src="${item.src}" alt="${item.title}" loading="lazy" />
      <div class="card-overlay">
        <span class="card-badge">${item.category}</span>
        <h3 class="card-title">${item.title}</h3>
      </div>
    `;

    card.addEventListener("click", () => openLightbox(index));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(index);
      }
    });

    galleryGrid.appendChild(card);
  });
}

// Lightbox Functions
function updateLightboxContent() {
  const item = filteredImages[currentIndex];
  if (!item) return;

  lightboxImg.src = item.src;
  lightboxImg.alt = item.title;
  lightboxTitle.textContent = item.title;
  lightboxCategory.textContent = item.category;
  lightboxCounter.textContent = `${currentIndex + 1} / ${filteredImages.length}`;
}

function openLightbox(index) {
  currentIndex = index;
  updateLightboxContent();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showNext() {
  currentIndex = (currentIndex + 1) % filteredImages.length;
  updateLightboxContent();
}

function showPrev() {
  currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
  updateLightboxContent();
}

// Event Listeners
filterGroup.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;

  document.querySelectorAll(".filter-btn").forEach((b) => {
    b.classList.remove("active");
    b.setAttribute("aria-selected", "false");
  });

  btn.classList.add("active");
  btn.setAttribute("aria-selected", "true");
  activeFilter = btn.dataset.filter;
  renderGallery();
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", closeLightbox);
lightboxNext.addEventListener("click", showNext);
lightboxPrev.addEventListener("click", showPrev);

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;

  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") showNext();
  if (e.key === "ArrowLeft") showPrev();
});

// Initial Render
renderGallery();