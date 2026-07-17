function createStatsSection(options) {
  var headingLine1 = options.headingLine1 || "We build more projects";
  var headingLine2 = options.headingLine2 || "successful";
  var locations = options.locations || [];
  var newsletterPlaceholder = options.newsletterPlaceholder || "Enter your email here";
  var newsletterBtn = options.newsletterBtn || "Subscribe";

  var locationsHTML = locations
    .map(function (loc) {
      return (
        '<div class="stats__card">' +
          '<p class="stats__city">' + loc.city + "</p>" +
          '<button class="stats__card-btn">' +
            (loc.btnText || "See more") +
            ' <span class="stats__card-arrow">&#8250;</span>' +
          "</button>" +
        "</div>"
      );
    })
    .join("");

  return (
    '<section class="stats">' +
      '<div class="stats__container">' +

        '<h2 class="stats__heading">' +
          headingLine1 + "<br>" + headingLine2 +
        "</h2>" +

        '<div class="stats__grid">' +
          locationsHTML +
        "</div>" +

        '<div class="stats__newsletter">' +
          '<form class="stats__form" onsubmit="return false;">' +
            '<div class="stats__form-left">' +
              '<svg class="stats__email-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
                '<path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>' +
              "</svg>" +
              '<input class="stats__input" type="email" placeholder="' + newsletterPlaceholder + '" required>' +
            "</div>" +
            '<button class="stats__btn" type="submit">' + newsletterBtn + "</button>" +
          "</form>" +
        "</div>" +

      "</div>" +
    "</section>"
  );
}