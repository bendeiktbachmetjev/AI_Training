const slides = Array.isArray(window.PRESENTATION_SLIDES) ? window.PRESENTATION_SLIDES : [];

let currentSlide = 0;
let navOpen = false;
let isTransitioning = false;

const titleEl = document.getElementById("slide-title");
const subtitleEl = document.getElementById("slide-subtitle");
const contentEl = document.getElementById("slide-content");
const quoteEl = document.getElementById("slide-quote");
const bulletsEl = document.getElementById("slide-bullets");
const sectionsEl = document.getElementById("slide-sections");
const imagesEl = document.getElementById("slide-images");
const iconsEl = document.getElementById("slide-icons");
const chartEl = document.getElementById("slide-chart");
const comparisonEl = document.getElementById("slide-comparison");
const stageEl = document.querySelector(".stage");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const navEl = document.getElementById("bottom-nav");
const toggleNavBtn = document.getElementById("toggle-nav-btn");

const EXIT_DURATION = 300;

function applyStageVariant(slide) {
  const isContentRich =
    Boolean(slide.quote) ||
    (Array.isArray(slide.bullets) && slide.bullets.length > 0) ||
    (Array.isArray(slide.sections) && slide.sections.length > 0) ||
    (Array.isArray(slide.images) && slide.images.length > 0) ||
    (Array.isArray(slide.icons) && slide.icons.length > 0) ||
    Boolean(slide.chartImage) ||
    (Array.isArray(slide.modelComparison) && slide.modelComparison.length > 0);
  const isTopAligned = slide.verticalAlign === "top";
  const isEmphasis = Boolean(slide.emphasis);
  const variant = slide.styleVariant || "";

  stageEl.classList.toggle("content-rich", isContentRich);
  stageEl.classList.toggle("align-top", isTopAligned);
  stageEl.classList.toggle("emphasis-slide", isEmphasis);
  stageEl.classList.toggle("question-slide", variant === "question");
  stageEl.classList.toggle("context-slide", variant === "context-comparison");
}

function renderSlide() {
  const slide = slides[currentSlide];

  stageEl.classList.remove("slide-exit-left", "slide-exit-right", "slide-enter");
  applyStageVariant(slide);
  void stageEl.offsetWidth;
  stageEl.classList.add("slide-enter");

  titleEl.textContent = slide.title;
  const hasSubtitle = Boolean(slide.subtitle);
  subtitleEl.textContent = hasSubtitle ? slide.subtitle : "";
  subtitleEl.style.display = hasSubtitle ? "block" : "none";
  renderSlideContent(slide);
  renderNav();
}

async function transitionToSlide(targetIndex) {
  if (slides.length === 0 || isTransitioning || targetIndex === currentSlide) {
    return;
  }
  isTransitioning = true;

  const exitClass = targetIndex > currentSlide ? "slide-exit-left" : "slide-exit-right";

  stageEl.classList.remove("slide-enter", "slide-exit-left", "slide-exit-right");
  void stageEl.offsetWidth;
  stageEl.classList.add(exitClass);

  await new Promise((resolve) => setTimeout(resolve, EXIT_DURATION));

  currentSlide = targetIndex;
  renderSlide();
  isTransitioning = false;
}

function renderSlideContent(slide) {
  const hasQuote = Boolean(slide.quote);
  const hasBullets = Array.isArray(slide.bullets) && slide.bullets.length > 0;
  const hasSections = Array.isArray(slide.sections) && slide.sections.length > 0;
  const hasImages = Array.isArray(slide.images) && slide.images.length > 0;
  const hasIcons = Array.isArray(slide.icons) && slide.icons.length > 0;
  const hasChart = Boolean(slide.chartImage);
  const hasComparison = Array.isArray(slide.modelComparison) && slide.modelComparison.length > 0;
  const hasContent = hasQuote || hasBullets || hasSections || hasImages || hasIcons || hasChart || hasComparison;
  const useEqualRows = Boolean(slide.equalRows) && hasImages && hasIcons;
  const hideImageCaptions = Boolean(slide.hideImageCaptions);

  contentEl.style.display = hasContent ? "block" : "none";
  contentEl.classList.toggle("equal-rows", useEqualRows);

  if (hasQuote) {
    quoteEl.innerHTML = `"${slide.quote}"<br /><span class="quote-author">- ${slide.quoteAuthor || ""}</span>`;
    quoteEl.style.display = "block";
  } else {
    quoteEl.textContent = "";
    quoteEl.style.display = "none";
  }

  bulletsEl.innerHTML = "";
  if (hasBullets) {
    slide.bullets.forEach((bullet, bulletIndex) => {
      const item = document.createElement("li");
      item.className = "bullet-item";
      item.style.animationDelay = `${0.08 + bulletIndex * 0.06}s`;
      item.textContent = bullet;
      bulletsEl.appendChild(item);
    });
    bulletsEl.style.display = "block";
  } else {
    bulletsEl.style.display = "none";
  }

  sectionsEl.innerHTML = "";
  if (hasSections) {
    slide.sections.forEach((section, sectionIndex) => {
      const item = document.createElement("li");
      item.className = "section-item";
      item.style.animationDelay = `${0.1 + sectionIndex * 0.06}s`;
      item.textContent = section;
      sectionsEl.appendChild(item);
    });
    sectionsEl.style.display = "grid";
  } else {
    sectionsEl.style.display = "none";
  }

  imagesEl.innerHTML = "";
  if (hasImages) {
    imagesEl.classList.toggle("is-three", slide.images.length === 3);
    imagesEl.classList.toggle("is-four", slide.images.length === 4);
    imagesEl.classList.toggle("no-captions", hideImageCaptions);
    slide.images.forEach((image, imageIndex) => {
      const figure = document.createElement("figure");
      figure.className = "person-card" + (image.featured ? " featured" : "");
      figure.style.animationDelay = `${0.16 + imageIndex * 0.08}s`;
      figure.innerHTML = `
        <img src="${image.src}" alt="${image.alt}" loading="lazy" data-fit="${image.fit || "cover"}" />
        <figcaption>${image.caption}</figcaption>
      `;
      imagesEl.appendChild(figure);
    });
    imagesEl.style.display = "grid";
  } else {
    imagesEl.classList.remove("is-three");
    imagesEl.classList.remove("is-four");
    imagesEl.classList.remove("no-captions");
    imagesEl.style.display = "none";
  }

  iconsEl.innerHTML = "";
  if (hasIcons) {
    iconsEl.classList.toggle("is-four", slide.icons.length === 4);
    slide.icons.forEach((icon, iconIndex) => {
      const item = document.createElement("figure");
      item.className = "icon-card";
      item.style.animationDelay = `${0.2 + iconIndex * 0.06}s`;
      item.innerHTML = `<img src="${icon.src}" alt="${icon.alt}" loading="lazy" />`;
      iconsEl.appendChild(item);
    });
    iconsEl.style.display = "grid";
  } else {
    iconsEl.classList.remove("is-four");
    iconsEl.style.display = "none";
  }

  chartEl.innerHTML = "";
  if (hasChart) {
    const img = document.createElement("img");
    img.src = slide.chartImage.src;
    img.alt = slide.chartImage.alt || "Chart";
    img.loading = "lazy";
    chartEl.appendChild(img);
    chartEl.style.display = "block";
  } else {
    chartEl.style.display = "none";
  }

  comparisonEl.innerHTML = "";
  if (hasComparison) {
    const columns = Array.isArray(slide.comparisonColumns) ? slide.comparisonColumns : [];
    const table = document.createElement("table");
    table.className = "comparison-table";

    if (columns.length > 0) {
      const thead = document.createElement("thead");
      const headerRow = document.createElement("tr");
      columns.forEach((column) => {
        const th = document.createElement("th");
        th.textContent = column;
        headerRow.appendChild(th);
      });
      thead.appendChild(headerRow);
      table.appendChild(thead);
    }

    const tbody = document.createElement("tbody");
    slide.modelComparison.forEach((entry) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${entry.model}</td>
        <td>${entry.tokens}</td>
        <td>${entry.pages}</td>
        <td>${entry.volume}</td>
      `;
      tbody.appendChild(row);
    });
    table.appendChild(tbody);

    comparisonEl.appendChild(table);
    comparisonEl.style.display = "block";
  } else {
    comparisonEl.style.display = "none";
  }
}

function renderNav() {
  navEl.innerHTML = "";

  slides.forEach((slide, index) => {
    const button = document.createElement("button");
    button.className = "slide-link" + (index === currentSlide ? " active" : "");
    button.innerHTML = `
      <strong>Slide ${index + 1}</strong>
      <small>${slide.title}</small>
    `;

    button.addEventListener("click", async () => {
      await transitionToSlide(index);
    });

    navEl.appendChild(button);
  });
}

function updateNavState() {
  navEl.classList.toggle("open", navOpen);
}

prevBtn.addEventListener("click", async () => {
  const target = (currentSlide - 1 + slides.length) % slides.length;
  await transitionToSlide(target);
});

nextBtn.addEventListener("click", async () => {
  const target = (currentSlide + 1) % slides.length;
  await transitionToSlide(target);
});

toggleNavBtn.addEventListener("click", () => {
  navOpen = !navOpen;
  updateNavState();
});

if (slides.length > 0) {
  renderSlide();
} else {
  titleEl.textContent = "No slides loaded";
  subtitleEl.style.display = "none";
  contentEl.style.display = "none";
}

updateNavState();
