function createCTAContactSection(options) {
  var label = options.label || "Contact with us";
  var heading = options.heading || "Looking For To Buy A Property?";
  var description = options.description || "";
  var features = options.features || [];
  var formTitle = options.formTitle || "Contact Us";
  var formNameLabel = options.formNameLabel || "Name";
  var formNamePlaceholder = options.formNamePlaceholder || "Enter your name";
  var formEmailLabel = options.formEmailLabel || "Email";
  var formEmailPlaceholder = options.formEmailPlaceholder || "Enter your email";
  var formMessageLabel = options.formMessageLabel || "Message";
  var formMessagePlaceholder = options.formMessagePlaceholder || "Enter your message";
  var formBtnText = options.formBtnText || "Send";

  var featuresHTML = features
    .map(function (f) {
      return (
        '<li class="ctac__feature">' +
          '<span class="ctac__check">' +
            '<svg class="ctac__check-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
              '<path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"></path>' +
            "</svg>" +
          "</span>" +
          '<span class="ctac__feature-text">' + f + "</span>" +
        "</li>"
      );
    })
    .join("");

  return (
    '<section class="ctac" id="contact">' +
      '<div class="ctac__container">' +

        '<header class="ctac__header">' +
          '<p class="ctac__label">' + label + "</p>" +
          '<h2 class="ctac__heading">' + heading + "</h2>" +
        "</header>" +

        '<div class="ctac__content">' +

          '<div class="ctac__left">' +
            '<p class="ctac__description">' + description + "</p>" +
            '<ul class="ctac__features">' +
              featuresHTML +
            "</ul>" +

            '<div class="ctac__shapes">' +
              '<div class="ctac__shape ctac__shape--orange"></div>' +
              '<div class="ctac__shape ctac__shape--dark"></div>' +
              '<div class="ctac__shape ctac__shape--gray-main"></div>' +
              '<div class="ctac__shape ctac__shape--gray-sub"></div>' +
            "</div>" +
          "</div>" +

          '<div class="ctac__right">' +
            '<form class="ctac__form" onsubmit="return false;">' +

              '<h3 class="ctac__form-title">' + formTitle + "</h3>" +

              '<div class="ctac__field">' +
                '<label class="ctac__field-label" for="ctac-name">' + formNameLabel + "</label>" +
                '<input class="ctac__input" id="ctac-name" type="text" placeholder="' + formNamePlaceholder + '" required>' +
              "</div>" +

              '<div class="ctac__field">' +
                '<label class="ctac__field-label" for="ctac-email">' + formEmailLabel + "</label>" +
                '<input class="ctac__input" id="ctac-email" type="email" placeholder="' + formEmailPlaceholder + '" required>' +
              "</div>" +

              '<div class="ctac__field">' +
                '<label class="ctac__field-label" for="ctac-message">' + formMessageLabel + "</label>" +
                '<textarea class="ctac__textarea" id="ctac-message" placeholder="' + formMessagePlaceholder + '" rows="4"></textarea>' +
              "</div>" +

              '<button class="ctac__form-btn" type="submit">' + formBtnText + "</button>" +

            "</form>" +
          "</div>" +

        "</div>" +
      "</div>" +
    "</section>"
  );
}