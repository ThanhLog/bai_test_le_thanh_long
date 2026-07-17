function createTestimonialsSection(options) {
  var heading = options.heading || "";
  var description = options.description || "";
  var testimonials = options.testimonials || [];

  var slidesHTML = testimonials
    .map(function (item, index) {
      var starsHTML = "";
      var rating = item.rating || 5;
      for (var i = 0; i < rating; i++) {
        starsHTML +=
          '<i data-icon="./images/icons/star.svg" class="tsti__star"></i>';
      }

      var imagesHTML = "";
      if (item.images && item.images.length) {
        imagesHTML = item.images
          .map(function (img, i) {
            var cls = i === 0 ? "tsti__img-front" : "tsti__img-back";
            return (
              '<div class="' +
              cls +
              '">' +
              '<img src="' +
              img +
              '" alt="Testimonial image" loading="lazy">' +
              "</div>"
            );
          })
          .join("");
      } else {
        imagesHTML =
          '<div class="tsti__img-front"></div>' +
          '<div class="tsti__img-back"></div>';
      }

      var isActive = index === 0 ? " tsti__slide--active" : "";

      return (
        '<div class="tsti__slide' +
        isActive +
        '">' +
          '<div class="tsti__images">' +
            imagesHTML +
          "</div>" +
          '<div class="tsti__content">' +
            '<i data-icon="./images/icons/quotation_mark.svg" class="tsti__quote-icon"></i>' +
            '<p class="tsti__quote">' +
            item.quote +
            "</p>" +
            '<div class="tsti__stars">' +
            starsHTML +
            "</div>" +
            '<h2 class="tsti__name">' +
            item.name +
            "</h2>" +
            '<p class="tsti__role">' +
            item.role +
            "</p>" +
          "</div>" +
        "</div>"
      );
    })
    .join("");

  return (
    '<section class="tsti">' +
      '<div class="tsti__container">' +
        '<h1 class="tsti__heading">' +
        heading +
        "</h1>" +
        '<p class="tsti__description">' +
        description +
        "</p>" +
        '<div class="tsti__carousel">' +

          '<button class="tsti__arrow tsti__arrow--left" aria-label="Previous">' +
            '<i data-icon="./images/icons/arrow_line_left.svg"></i>' +
          "</button>" +

          '<div class="tsti__slides">' +
            slidesHTML +
          "</div>" +

          '<button class="tsti__arrow tsti__arrow--right" aria-label="Next">' +
            '<i data-icon="./images/icons/arrow_line_right.svg"></i>' +
          "</button>" +

        "</div>" +
      "</div>" +
    "</section>"
  );
}