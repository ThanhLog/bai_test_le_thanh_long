// ===== APP ENTRY POINT =====
// Lắp ráp cards & footer vào #app
// Header đã được render trong index.html (trước icon-loader)

(function () {
  var app = document.getElementById('app');
  if (!app) return;

  // --- 1. Section: Bài viết nổi bật (HTML tĩnh) ---
  // Dùng staticArticles từ data.js, render sẵn ra HTML string
  var staticCardsHTML = staticArticles.map(createCard).join('');
  var featuredSection = '\
    <section class="section">\
      <h2 class="section__title">Bài viết nổi bật (HTML tĩnh)</h2>\
      <div class="card-grid">\
        ' + staticCardsHTML + '\
      </div>\
    </section>';

  // --- 2. Section: Bài viết mới nhất (JS render) ---
  // Tạo container rỗng, lát renderCards() sẽ đổ vào
  var latestSection = '\
    <section class="section">\
      <h2 class="section__title">Bài viết mới nhất (JS render)</h2>\
      <div class="card-grid" id="jsCardGrid"></div>\
    </section>';

  // --- 3. Footer ---
  var footerHTML = createFooter({
    copyright: '© 2026 My Blog — Lê Thành Long. Tất cả các quyền được bảo lưu.',
  });

  // --- Lắp ráp toàn bộ app ---
  app.innerHTML = '\
    <main class="container">\
      ' + featuredSection + '\
      ' + latestSection + '\
    </main>\
    ' + footerHTML;

  // --- Render cards động vào container #jsCardGrid ---
  renderCards(document.getElementById('jsCardGrid'), dynamicArticles);
})();
