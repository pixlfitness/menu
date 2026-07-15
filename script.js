// ============================================================
// Pixl Bar — renders the landing page and the category page
// from menu-data.js. No other file needs editing.
// ============================================================

const itemHTML = (item) => `
  <li>
    <div class="item-main">
      ${item.name}
      ${item.note ? `<span class="item-note">${item.note}</span>` : ""}
    </div>
    <span class="price">${item.price}</span>
  </li>`;

// ---------- Landing page: build category sections ----------
const menuRoot = document.getElementById("menu");
if (menuRoot && typeof MENU !== "undefined") {
  Object.entries(MENU).forEach(([slug, cat]) => {
    const preview = cat.items.map(itemHTML).join("");

    const section = document.createElement("section");
    section.className = "category fade";
    section.innerHTML = `
      <div class="category-body">
        <span class="category-number">${cat.number}</span>
        <h2>${cat.title}</h2>
        <p class="category-tagline">${cat.tagline}</p>
        <div class="category-image">
          <img src="${cat.image}" alt="${cat.imageAlt}" loading="lazy" />
        </div>
        <ul class="menu-list">${preview}</ul>
      </div>`;
    menuRoot.appendChild(section);
  });
}

// ---------- Category page: fill template from ?cat= ----------
const catImage = document.getElementById("cat-image");
if (catImage && typeof MENU !== "undefined") {
  const slug = new URLSearchParams(location.search).get("cat");
  const cat = MENU[slug];

  if (!cat) {
    location.replace("index.html");
  } else {
    document.title = `${cat.title} — Pixl Bar`;
    catImage.src = cat.image;
    catImage.alt = cat.imageAlt;
    document.getElementById("cat-number").textContent = `${cat.number} — ${cat.title}`;
    document.getElementById("cat-headline").innerHTML = cat.headline;
    document.getElementById("cat-story").textContent = cat.story;
    document.getElementById("cat-items").innerHTML = cat.items.map(itemHTML).join("");
  }
}

// ---------- Subtle fade-in on scroll ----------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".fade").forEach((el) => observer.observe(el));
