function createCard(article) {
  return (
    '<article class="card">' +
    '<div class="card__background"></div>' +
    '<div class="card__body">' +
    '<h3 class="card__title">' +
    article.title +
    "</h3>" +
    '<p class="card__desc">' +
    article.locations +
    "</p>" +
    '<div class="card__footer">' +
    '<p class="card__price">$' +
    article.price +
    "</p>" +
    '<button class="card__button">' +
    '<i data-icon="./images/icons/arrow_line_right.svg"></i>' +
    "</button>" +
    "</div>" +
    "</div>" +
    "</article>"
  );
}

function renderCards(container, articles) {
  if (!container) return;
  container.innerHTML = articles.map(createCard).join("");
}