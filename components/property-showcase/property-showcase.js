function createPropertyShowcase(options) {
  var image = options.image || "";
  var price = options.price || "";
  var address = options.address || "";
  var unitNo = options.unitNo || "";
  var amenities = options.amenities || [];

  var amenitiesHTML = amenities
    .map(function (item) {
      return (
        '<div class="pshowcase__amenity">' +
          '<div class="pshowcase__amenity-icon">' +
            '<i data-icon="' + item.icon + '"></i>' +
          '</div>' +
          '<p class="pshowcase__amenity-value">' + item.value + "</p>" +
        "</div>"
      );
    })
    .join("");

  return (
    '<section class="pshowcase">' +
      '<div class="pshowcase__banner">' +

        '<div class="pshowcase__card">' +
          '<div class="pshowcase__image-wrap">' +
            '<img class="pshowcase__image" src="' + image + '" alt="Property image" loading="lazy">' +
            '<div class="pshowcase__coin-badge">' +
              '<i data-icon="./images/icons/coin_1.svg"></i>' +
            '</div>' +
          '</div>' +
          '<div class="pshowcase__info">' +
            '<p class="pshowcase__price">' + price + "</p>" +
            '<p class="pshowcase__address">' + address + "</p>" +
            '<div class="pshowcase__amenities">' +
              amenitiesHTML +
            "</div>" +
          "</div>" +
        "</div>" +

        '<div class="pshowcase__unit">' +
          '<p class="pshowcase__unit-label">UNIT NO.</p>' +
          '<p class="pshowcase__unit-no">' + unitNo + "</p>" +
        "</div>" +

      "</div>" +
    "</section>"
  );
}