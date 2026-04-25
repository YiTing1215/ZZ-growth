const yearButtons = document.querySelectorAll(".year-chip");
const yearCards = document.querySelectorAll(".year-card");
const months = [
  "1月",
  "2月",
  "3月",
  "4月",
  "5月",
  "6月",
  "7月",
  "8月",
  "9月",
  "10月",
  "11月",
  "12月",
];

const memoryStories = {
  2026: {
    1: "寫下這個月 ZZ 的小故事，例如第一次學會的新動作、最喜歡的遊戲，或一家人一起完成的事。",
  },
  2025: {
    1: "這裡可以記錄當月的成長變化、可愛語錄、旅行或節日回憶。",
  },
  2024: {
    1: "把這個月珍貴的開始寫下來，未來回看會很有溫度。",
  },
  2023: {
    1: "這裡可以整理 2023 年 1 月的照片、影片和故事。",
  },
  2022: {
    1: "這裡可以整理 2022 年 1 月的照片、影片和故事。",
  },
  2021: {
    1: "從這個月開始，慢慢留下 ZZ 的成長足跡。",
  },
};

const photosPerMonth = 50;

function padMonth(month) {
  return String(month).padStart(2, "0");
}

function createPhotoFigure(year, monthLabel, paddedMonth, photoIndex) {
  const paddedPhoto = String(photoIndex).padStart(2, "0");
  const photo = `assets/photos/${year}-${paddedMonth}-${paddedPhoto}.jpg`;

  return `
    <figure>
      <img src="${photo}" alt="ZZ ${year} 年 ${monthLabel}照片 ${photoIndex}" onerror="this.closest('figure').classList.add('missing-media')">
      <figcaption>${year} ${monthLabel}照片 ${photoIndex}</figcaption>
    </figure>
  `;
}

function createMonthCard(year, month) {
  const monthNumber = month + 1;
  const paddedMonth = padMonth(monthNumber);
  const story = memoryStories[year]?.[monthNumber] || "在這裡記錄這個月的故事：新的表情、喜歡的事、家人的一句話，或任何想留下來的小片段。";
  const video = `assets/videos/${year}-${paddedMonth}.mp4`;
  const photoFigures = Array.from({ length: photosPerMonth }, (_, index) => (
    createPhotoFigure(year, months[month], paddedMonth, index + 1)
  )).join("");

  return `
    <article class="month-card">
      <div class="month-heading">
        <span>${paddedMonth}</span>
        <h4>${months[month]}</h4>
      </div>
      <div class="month-body">
        <div class="month-story">
          <p class="eyebrow">Story</p>
          <p>${story}</p>
        </div>
        <div class="month-media">
          ${photoFigures}
          <div class="month-video">
            <video controls preload="metadata">
              <source src="${video}" type="video/mp4">
            </video>
            <p>影片檔名：<code>${year}-${paddedMonth}.mp4</code></p>
          </div>
        </div>
      </div>
    </article>
  `;
}

document.querySelectorAll("[data-months-for]").forEach((container) => {
  const year = container.dataset.monthsFor;
  container.innerHTML = months.map((_, index) => createMonthCard(year, index)).join("");
});

yearButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedYear = button.dataset.year;

    yearButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    yearCards.forEach((card) => {
      const shouldShow = selectedYear === "all" || card.dataset.year === selectedYear;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});
